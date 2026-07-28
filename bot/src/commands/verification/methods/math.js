const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

module.exports = {
  key: 'math',
  label: 'Math Captcha',

  async start(ctx, session) {
    const { generate } = require('../../../utils/captcha/mathCaptcha');
    const settings = await getSettings(ctx.guild.id);
    const captcha = generate(settings?.captchaDifficulty || 'medium');

    session.captchaAnswer = captcha.answer;
    session.captchaQuestion = captcha.question;

    await ctx.reply(replyPayload([
      container([
        section([textDisplay('## Math Captcha\nSolve the equation and type the answer in chat.')]),
        section([textDisplay(`**${captcha.question}**`)]),
        actionRow([require('../../../components/v2/buttonPresets').cancel(session.id)])
      ], config.colors.primary)
    ]));
  },

  async handleResponse(ctx, session, input) {
    if (input?.trim() === session.captchaAnswer) {
      await verificationService.completeVerification(session, ctx.member, this);
      return true;
    }
    return false;
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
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
