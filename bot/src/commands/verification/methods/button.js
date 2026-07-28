const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

module.exports = {
  key: 'button',
  label: 'Button Verification',

  async start(ctx, session) {
    await ctx.reply(replyPayload([
      container([
        section([textDisplay('## Verification Required\nClick the button below to verify your identity.')]),
        actionRow([require('../../../components/v2/buttonPresets').verify(session.id)])
      ], config.colors.primary)
    ]));
  },

  async handleResponse(ctx, session) {
    await verificationService.completeVerification(session, ctx.member, this);
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
};
