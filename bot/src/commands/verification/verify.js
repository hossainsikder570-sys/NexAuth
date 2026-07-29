const { container, section, textDisplay, replyPayload } = require('../../components/v2');
const config = require('../../config');
const verificationService = require('../../services/verificationService');
const prisma = require('../../database/client');

// Whitelisted verification method map to prevent dynamic path injection
const allowedMethods = {
  button: require('./methods/button'),
  captchaText: require('./methods/captchaText'),
  math: require('./methods/math'),
  word: require('./methods/word'),
  multiStep: require('./methods/multiStep')
};

module.exports = {
  name: 'verify',
  description: 'Start the verification process',
  category: 'verification',
  ownerOnly: false,
  devOnly: false,
  cooldown: 10,

  slash: {
    options: []
  },

  prefix: {
    aliases: ['v', 'start']
  },

  async execute(ctx) {
    const settings = await getSettings(ctx.guild.id);
    if (!settings || !settings.verificationEnabled) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay('## Verification Disabled\nVerification is not enabled in this server.')])
        ], config.colors.warning)
      ]));
    }

    const method = allowedMethods[settings.verificationMethod] || allowedMethods.button;
    if (!method) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay('## Not Configured\nNo valid verification method is configured.')])
        ], config.colors.warning)
      ]));
    }

    const result = await verificationService.startVerification(ctx.guild, ctx.member, method);

    if (result.error) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay(result.error)])
        ], config.colors.warning)
      ]));
    }

    await method.start(ctx, result.session);
  }
};

async function getSettings(guildId) {
  return await prisma.guildSettings.findUnique({ where: { guildId } });
}
