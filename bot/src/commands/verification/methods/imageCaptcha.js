const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

module.exports = {
  key: 'imageCaptcha',
  label: 'Image Captcha',

  async start(ctx, session) {
    const { generate } = require('../../../utils/captcha/imageCaptcha');
    const captcha = await generate();

    session.captchaAnswer = captcha.answer;

    await ctx.reply(replyPayload([
      container([
        section([textDisplay('## Image Captcha\nType the text shown in the image in chat.')]),
        { type: 12, url: captcha.imageUrl },
        actionRow([require('../../../components/v2/buttonPresets').cancel(session.id)])
      ], config.colors.primary)
    ]));
  },

  async handleResponse(ctx, session, input) {
    if (input?.toUpperCase().trim() === session.captchaAnswer?.toUpperCase()) {
      await verificationService.completeVerification(session, ctx.member, this);
      return true;
    }
    return false;
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
};
