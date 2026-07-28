const { container, section, textDisplay, replyPayload } = require('../v2');
const config = require('../../config');
const verificationService = require('../../services/verificationService');

module.exports = {
  namespace: 'verify',

  async execute(interaction, { action, payload, client }) {
    if (action === 'click') {
      const member = interaction.member;
      const guild = interaction.guild;

      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
      try {
        const session = await prisma.verificationSession.findUnique({ where: { id: payload } });
        if (!session || session.status !== 'pending') {
          return interaction.update(replyPayload([
            container([section([textDisplay('## Session Expired\nThis verification session has expired or already been completed.')])], config.colors.warning)
          ]));
        }

        await verificationService.completeVerification(session, member, { key: 'button' });

        return interaction.update(replyPayload([
          container([section([textDisplay(`## Verification Successful\nYou have been verified in **${guild.name}**.`)])], config.colors.success)
        ]));
      } finally {
        await prisma.$disconnect();
      }
    }

    if (action === 'emoji') {
      const parts = payload.split(':');
      const sessionId = parts[0];
      const selectedEmoji = parts.slice(1).join(':');

      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
      try {
        const session = await prisma.verificationSession.findUnique({ where: { id: sessionId } });
        if (!session || session.status !== 'pending') {
          return interaction.update(replyPayload([
            container([section([textDisplay('This session has expired.')])], config.colors.warning)
          ]));
        }

        const method = require('../../commands/verification/methods/emojiCaptcha');
        const result = await method.handleResponse(interaction, session, selectedEmoji);

        if (result === true) {
          return interaction.update(replyPayload([
            container([section([textDisplay('## Verification Successful\nYou have been verified.')])], config.colors.success)
          ]));
        }

        return interaction.update(replyPayload([
          container([section([textDisplay('Incorrect selection. Please try again.')])], config.colors.danger)
        ]));
      } finally {
        await prisma.$disconnect();
      }
    }

    if (action === 'cancel') {
      return interaction.update(replyPayload([
        container([section([textDisplay('Verification cancelled.')])], config.colors.neutral)
      ]));
    }
  }
};
