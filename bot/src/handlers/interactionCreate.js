const { container, section, textDisplay, replyPayload } = require('../components/v2');
const config = require('../config');
const logger = require('../utils/logger');
const cooldowns = require('../utils/cooldowns');
const { canUseCommand } = require('../utils/permissions');
const { commandExecutor } = require('./commandExecutor');
const componentRouter = require('./componentRouter');

const handler = {
  event: 'interactionCreate',

  async execute(client, interaction) {
    if (interaction.isCommand() || interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      if (!canUseCommand(interaction.member, command)) {
        return interaction.reply(replyPayload([
          container([section([textDisplay('You do not have permission to use this command.')])], config.colors.danger)
        ], { ephemeral: true }));
      }

      const cooldown = cooldowns.check(interaction.user.id, command.name);
      if (cooldown > 0) {
        return interaction.reply(replyPayload([
          container([section([textDisplay(`Please wait ${cooldown} second(s) before using this command again.`)])], config.colors.warning)
        ], { ephemeral: true }));
      }

      cooldowns.set(interaction.user.id, command.name, command.cooldown);

      const args = interaction.options.data.map(o => o.value);

      await commandExecutor(client, command, {
        author: interaction.user,
        member: interaction.member,
        guild: interaction.guild,
        channel: interaction.channel,
        client,
        args,
        isSlash: true,
        interaction,
        commandName: command.name
      });
    }

    if (interaction.isButton() || interaction.isStringSelectMenu() || interaction.isModalSubmit()) {
      await componentRouter(client, interaction);
    }
  }
};

module.exports = handler;
