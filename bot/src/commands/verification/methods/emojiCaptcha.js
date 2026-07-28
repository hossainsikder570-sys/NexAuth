const crypto = require('crypto');
const { container, section, textDisplay, actionRow, replyPayload } = require('../../../components/v2');
const config = require('../../../config');
const verificationService = require('../../../services/verificationService');

const emojiPool = ['apple', 'banana', 'cherry', 'grape', 'lemon', 'mango', 'peach', 'pear'];

module.exports = {
  key: 'emoji',
  label: 'Emoji Captcha',

  async start(ctx, session) {
    const target = emojiPool[crypto.randomInt(0, emojiPool.length)];
    const options = shuffle([...emojiPool]).slice(0, 4);
    if (!options.includes(target)) options[0] = target;
    const shuffled = shuffle(options);

    session.captchaAnswer = target;

    const emojiButtons = shuffled.map(opt =>
      require('../../../components/v2/buttonPresets').secondary(opt, `verify:emoji:${session.id}:${opt}`)
    );

    await ctx.reply(replyPayload([
      container([
        section([textDisplay(`## Emoji Captcha\nSelect **${target}** from the options below.`)])
      ], config.colors.primary),
      container([
        actionRow(emojiButtons),
        actionRow([require('../../../components/v2/buttonPresets').cancel(session.id)])
      ])
    ]));
  },

  async handleResponse(ctx, session, input) {
    if (input === session.captchaAnswer) {
      await verificationService.completeVerification(session, ctx.member, this);
      return true;
    }
    return false;
  },

  async onSuccess(session) {},

  async onFailure(session, reason) {}
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
