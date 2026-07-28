const { container, section, textDisplay, separator, replyPayload } = require('../../components/v2');
const config = require('../../config');

module.exports = {
  name: 'ping',
  description: 'Check bot latency',
  category: 'general',
  ownerOnly: false,
  devOnly: false,
  cooldown: 3,

  slash: {
    options: []
  },

  prefix: {
    aliases: ['pong', 'latency']
  },

  async execute(ctx) {
    const latency = Date.now() - (ctx.message?.createdTimestamp || ctx.interaction?.createdTimestamp || Date.now());
    const wsPing = ctx.client.ws.ping;

    await ctx.reply(replyPayload([
      container([
        textDisplay(`## ${config.bot.name} — Latency`),
        separator('small', false),
        section([textDisplay(`**Roundtrip** — ${latency}ms`)]),
        section([textDisplay(`**WebSocket** — ${wsPing}ms`)])
      ], config.colors.primary)
    ]));
  }
};
