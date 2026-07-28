const { container, section, textDisplay, replyPayload } = require('../../components/v2');
const config = require('../../config');
const verificationService = require('../../services/verificationService');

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

    const method = getMethod(settings.verificationMethod);
    if (!method) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay('## Not Configured\nNo verification method is configured.')])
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
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.guildSettings.findUnique({ where: { guildId } });
  } finally {
    await prisma.$disconnect();
  }
}

function getMethod(methodKey) {
  try {
    return require(`./methods/${methodKey}`);
  } catch {
    return null;
  }
}
