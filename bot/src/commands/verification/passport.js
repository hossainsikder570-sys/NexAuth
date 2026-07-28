const { container, section, textDisplay, separator, replyPayload } = require('../../components/v2');
const config = require('../../config');

const riskColor = { low: 0x00e676, medium: 0xffab00, high: 0xff1744 };

module.exports = {
  name: 'passport',
  description: 'View your verification passport',
  category: 'verification',
  ownerOnly: false,
  devOnly: false,
  cooldown: 5,

  slash: {
    options: []
  },

  prefix: {
    aliases: ['p', 'id']
  },

  async execute(ctx) {
    const passportService = require('../../services/passportService');
    const userPassports = await passportService.getForUser(ctx.author.id);

    if (!userPassports || userPassports.length === 0) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay("## No Passport Found\nYou don't have any passports yet. Use `/verify` to get verified.")])
        ], config.colors.neutral)
      ]));
    }

    const passport = userPassports[0];

    const sections = [
      textDisplay(`# Verification Passport\n-# ${passport.verificationId}`),
      separator('small', false),
      section([textDisplay(`**Status** — ${passport.status}`)]),
      section([textDisplay(`**Verified At** — <t:${Math.floor(new Date(passport.verifiedAt).getTime() / 1000)}:R>`)]),
      section([textDisplay(`**Method** — ${passport.method}`)]),
      section([textDisplay(`**Account Age** — ${passport.accountAgeAtVerification ? `${passport.accountAgeAtVerification} days` : 'Unknown'}`)]),
      section([textDisplay(`**Risk Level** — ${passport.riskLevel}`)])
    ];

    if (passport.revokedAt) {
      sections.push(
        separator('small', false),
        section([textDisplay(`**Revoked** — ${passport.revokeReason || 'No reason provided'}\n<t:${Math.floor(new Date(passport.revokedAt).getTime() / 1000)}:R>`)])
      );
    }

    if (passport.expiresAt) {
      const expired = new Date(passport.expiresAt) < new Date();
      sections.push(
        section([textDisplay(`**Expires** — ${expired ? 'Expired' : `<t:${Math.floor(new Date(passport.expiresAt).getTime() / 1000)}:R>`}`)])
      );
    }

    await ctx.reply(replyPayload([
      container(sections, riskColor[passport.riskLevel] || config.colors.primary)
    ]));
  }
};
