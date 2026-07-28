const { container, section, textDisplay, replyPayload } = require('../components/v2');
const config = require('../config');
const logger = require('../utils/logger');
const cooldowns = require('../utils/cooldowns');
const { canUseCommand } = require('../utils/permissions');
const { commandExecutor } = require('./commandExecutor');

const handler = {
  event: 'messageCreate',

  async execute(client, message) {
    if (message.author.bot || message.webhookId) return;
    if (!message.guild) return;

    let prefix = config.bot.defaultPrefix;

    if (config.bot.allowMention) {
      const mentionRegex = new RegExp(`^<@!?${client.user.id}>`);
      if (mentionRegex.test(message.content)) {
        prefix = message.content.match(mentionRegex)[0];
      }
    }

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift();
    if (!commandName) {
      if (prefix !== config.bot.defaultPrefix) {
        return message.reply(replyPayload([
          container([
            section([textDisplay(`Hi! My prefix is \`${config.bot.defaultPrefix}\`. Use \`${config.bot.defaultPrefix}help\` to see my commands.`)])
          ], config.colors.primary)
        ]));
      }
      return;
    }

    const lowerName = commandName.toLowerCase();
    const command = client.commands.get(lowerName) ||
      client.commands.find(c => c.prefix?.aliases?.includes(lowerName));
    if (!command) return;

    if (!canUseCommand(message.member, command)) {
      return message.reply(replyPayload([
        container([section([textDisplay('You do not have permission to use this command.')])], config.colors.danger)
      ]));
    }

    const cooldown = cooldowns.check(message.author.id, command.name);
    if (cooldown > 0) {
      return message.reply(replyPayload([
        container([section([textDisplay(`Please wait ${cooldown} second(s) before using this command again.`)])], config.colors.warning)
      ]));
    }

    cooldowns.set(message.author.id, command.name, command.cooldown);

    await commandExecutor(client, command, {
      author: message.author,
      member: message.member,
      guild: message.guild,
      channel: message.channel,
      client,
      args,
      isSlash: false,
      message,
      commandName: command.name
    });
  }
};

module.exports = handler;
