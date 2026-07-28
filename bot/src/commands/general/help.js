const { container, section, textDisplay, separator, replyPayload } = require('../../components/v2');
const config = require('../../config');

module.exports = {
  name: 'help',
  description: 'Show available commands',
  category: 'general',
  ownerOnly: false,
  devOnly: false,
  cooldown: 3,

  slash: {
    options: []
  },

  prefix: {
    aliases: ['commands', 'h']
  },

  async execute(ctx) {
    const commands = [...ctx.client.commands.values()];
    const categories = [...new Set(commands.map(c => c.category))];

    const sections = [];
    let isFirst = true;

    for (const cat of categories) {
      const catCommands = commands.filter(c => c.category === cat && !c.ownerOnly && !c.devOnly);
      if (catCommands.length === 0) continue;

      if (!isFirst) {
        sections.push(separator('medium', true));
      }
      isFirst = false;

      sections.push(
        textDisplay(`## ${cat.charAt(0).toUpperCase() + cat.slice(1)}`),
        separator('small', false)
      );

      for (const cmd of catCommands) {
        const aliases = cmd.prefix?.aliases?.length ? ` *(${cmd.prefix.aliases.map(a => '`' + a + '`').join(', ')})*` : '';
        sections.push(
          section(
            [textDisplay(`**\`${config.bot.defaultPrefix}${cmd.name}\`** — ${cmd.description || 'No description'}${aliases}`)]
          )
        );
      }
    }

    sections.unshift(
      textDisplay(`# ${config.bot.name} — Commands\n-# Prefix: \`${config.bot.defaultPrefix}\` | Use \`/help\` for slash commands`),
      separator('small', false)
    );

    sections.push(
      separator('medium', true),
      textDisplay(`-# ${config.bot.name} — ${new Date().getFullYear()}`)
    );

    const payload = replyPayload([container(sections, config.colors.primary)]);
    if (!ctx.isSlash) payload.content = `Use \`${config.bot.defaultPrefix}help\``;

    await ctx.reply(payload);
  }
};
