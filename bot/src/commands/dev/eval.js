const { container, section, textDisplay, replyPayload } = require('../../components/v2');
const config = require('../../config');
const logger = require('../../utils/logger');

module.exports = {
  name: 'eval',
  description: 'Execute arbitrary JavaScript',
  category: 'dev',
  ownerOnly: true,
  devOnly: true,
  cooldown: 0,

  slash: {
    options: [{
      type: 3,
      name: 'code',
      description: 'Code to execute',
      required: true
    }]
  },

  prefix: {
    aliases: ['ev']
  },

  async execute(ctx) {
    if (!config.dev.evalEnabled) {
      return ctx.reply(replyPayload([
        container([section([textDisplay('Eval is disabled. Set `EVAL_ENABLED=true` to enable it.')])], config.colors.danger)
      ]));
    }

    const code = ctx.isSlash
      ? ctx.interaction.options.getString('code')
      : ctx.args.join(' ');

    if (!code) {
      return ctx.reply(replyPayload([
        container([section([textDisplay('Please provide code to execute.')])], config.colors.danger)
      ]));
    }

    try {
      const result = await eval(code);
      const output = typeof result === 'string' ? result : JSON.stringify(result, null, 2);
      const trimmed = output.length > 1990 ? output.slice(0, 1990) : (output || 'undefined');

      return ctx.reply(replyPayload([
        container([section([textDisplay('```js\n' + trimmed + '\n```')])], config.colors.success)
      ]));
    } catch (error) {
      return ctx.reply(replyPayload([
        container([section([textDisplay('```js\n' + (error.stack || error.message) + '\n```')])], config.colors.danger)
      ]));
    }
  }
};
