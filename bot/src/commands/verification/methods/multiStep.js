const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

module.exports = {
  key: 'multiStep',
  label: 'Multi-Step Verification',

  async start(ctx, session) {
    const settings = await getSettings(ctx.guild.id);
    const chain = parseChain(settings?.multiStepChain);

    session.stepIndex = 0;
    session.steps = chain;

    await runStep(ctx, session);
  },

  async handleResponse(ctx, session, input) {
    const step = session.steps?.[session.stepIndex];
    if (!step) return false;

    const method = getMethodByKey(step);
    if (!method) return false;

    const result = await method.handleResponse(ctx, session, input);
    if (result === true) {
      session.stepIndex++;
      if (session.stepIndex >= (session.steps?.length || 0)) {
        await verificationService.completeVerification(session, ctx.member, this);
        return true;
      }
      await runStep(ctx, session);
      return 'next';
    }
    return false;
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
};

async function runStep(ctx, session) {
  const stepKey = session.steps[session.stepIndex];
  const method = getMethodByKey(stepKey);
  if (!method) {
    await verificationService.failVerification(session, ctx.member, 'Invalid step in chain');
    return;
  }

  await ctx.editReply(replyPayload([
    container([
      section([textDisplay(`**Step ${session.stepIndex + 1} of ${session.steps.length}** — ${method.label}`)])
    ], config.colors.primary)
  ]));

  await method.start(ctx, session);
}

function parseChain(chainStr) {
  if (!chainStr) return ['button', 'captchaText'];
  try {
    const parsed = JSON.parse(chainStr);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {}
  return ['button', 'captchaText'];
}

function getMethodByKey(key) {
  const methods = {
    button: require('./button'),
    captchaText: require('./captchaText'),
    word: require('./word'),
    math: require('./math'),
    imageCaptcha: require('./imageCaptcha'),
    emoji: require('./emojiCaptcha')
  };
  return methods[key] || null;
}

async function getSettings(guildId) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.guildSettings.findUnique({ where: { guildId } });
  } finally {
    await prisma.$disconnect();
  }
}
