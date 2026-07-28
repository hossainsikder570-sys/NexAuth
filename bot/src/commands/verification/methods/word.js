const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

module.exports = {
  key: 'word',
  label: 'Word Unscramble',

  async start(ctx, session) {
    const { generate } = require('../../../utils/captcha/wordCaptcha');
    const captcha = generate();

    session.captchaAnswer = captcha.answer;
    session.captchaQuestion = captcha.question;

    await ctx.reply(replyPayload([
      container([
        section([textDisplay('## Word Unscramble\nUnscramble the word and type it in chat.')]),
        section([textDisplay(`**${captcha.question}**`)]),
        actionRow([require('../../../components/v2/buttonPresets').cancel(session.id)])
      ], config.colors.primary)
    ]));
  },

  async handleResponse(ctx, session, input) {
    if (input?.toLowerCase().trim() === session.captchaAnswer?.toLowerCase()) {
      await verificationService.completeVerification(session, ctx.member, this);
      return true;
    }
    return false;
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
};
