const { PermissionFlagsBits } = require('discord.js');
const { container, section, textDisplay, separator, replyPayload } = require('../../components/v2');
const config = require('../../config');
const passportService = require('../../services/passportService');
const verificationService = require('../../services/verificationService');
const auditService = require('../../utils/auditService');

module.exports = {
  name: 'admin-verify',
  description: 'Admin verification commands',
  category: 'admin',
  ownerOnly: false,
  devOnly: false,
  cooldown: 0,

  slash: {
    options: [
      {
        type: 1,
        name: 'force',
        description: 'Force-verify a member',
        options: [{
          type: 6,
          name: 'user',
          description: 'The user to verify',
          required: true
        }]
      },
      {
        type: 1,
        name: 'revoke',
        description: 'Revoke a passport',
        options: [{
          type: 3,
          name: 'id',
          description: 'Passport verification ID',
          required: true
        }]
      },
      {
        type: 1,
        name: 'logs',
        description: 'View recent verification logs'
      }
    ]
  },

  prefix: {
    aliases: ['adminverify', 'averify']
  },

  async execute(ctx) {
    if (!ctx.member.permissions.has(PermissionFlagsBits.Administrator) && !config.bot.ownerIds.includes(ctx.author.id)) {
      return ctx.reply(replyPayload([
        container([
          section([textDisplay('You need Administrator permission to use this command.')])
        ], config.colors.danger)
      ]));
    }

    const subcommand = ctx.args[0]?.toLowerCase();

    if (!subcommand && ctx.isSlash) {
      const sub = ctx.interaction.options.getSubcommand();
      return handleSubcommand(ctx, sub);
    }

    return handleSubcommand(ctx, subcommand);
  }
};

async function handleSubcommand(ctx, sub) {
  switch (sub) {
    case 'force': {
      const user = ctx.isSlash
        ? ctx.interaction.options.getUser('user')
        : ctx.message?.mentions.users.first();

      if (!user) {
        return ctx.reply(replyPayload([
          container([section([textDisplay('Please specify a user.')])], config.colors.danger)
        ]));
      }

      const member = await ctx.guild.members.fetch(user.id).catch(() => null);
      if (!member) {
        return ctx.reply(replyPayload([
          container([section([textDisplay('User is not in this server.')])], config.colors.danger)
        ]));
      }

      const session = {
        id: `force-${Date.now()}`,
        guildId: ctx.guild.id,
        userId: user.id,
        method: 'admin-force'
      };

      const result = await verificationService.completeVerification(session, member, { key: 'admin-force' });

      await auditService.log('admin.force-verify', {
        guildId: ctx.guild.id,
        userId: user.id,
        target: user.id,
        metadata: { adminId: ctx.author.id }
      });

      return ctx.reply(replyPayload([
        container([
          section([textDisplay(`Force-verified ${user.tag}. Passport: \`${result.passport.verificationId}\``)])
        ], config.colors.success)
      ]));
    }

    case 'revoke': {
      const verificationId = ctx.isSlash
        ? ctx.interaction.options.getString('id')
        : ctx.args[1];

      if (!verificationId) {
        return ctx.reply(replyPayload([
          container([section([textDisplay('Please provide a verification ID.')])], config.colors.danger)
        ]));
      }

      const passport = await passportService.getById(verificationId);
      if (!passport) {
        return ctx.reply(replyPayload([
          container([section([textDisplay('Passport not found.')])], config.colors.danger)
        ]));
      }

      await passportService.revoke(verificationId, 'Revoked by administrator');

      await auditService.log('admin.revoke-passport', {
        guildId: ctx.guild.id,
        userId: ctx.author.id,
        target: verificationId,
        metadata: { revokedUserId: passport.userId }
      });

      return ctx.reply(replyPayload([
        container([
          section([textDisplay(`Passport \`${verificationId}\` revoked.`)])
        ], config.colors.success)
      ]));
    }

    case 'logs': {
      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
      try {
        const logs = await prisma.verificationLog.findMany({
          where: { guildId: ctx.guild.id },
          orderBy: { createdAt: 'desc' },
          take: 10
        });

        if (logs.length === 0) {
          return ctx.reply(replyPayload([
            container([section([textDisplay('No verification logs found.')])], config.colors.neutral)
          ]));
        }

        const logLines = logs.map(l =>
          `\`${l.createdAt.toLocaleDateString()}\` ${l.type} — <@${l.userId}> ${l.status}`
        );

        return ctx.reply(replyPayload([
          container([
            textDisplay('# Recent Verification Logs'),
            separator('small', false),
            ...logLines.map(line => section([textDisplay(line)]))
          ], config.colors.primary)
        ]));
      } finally {
        await prisma.$disconnect();
      }
    }

    default:
      return ctx.reply(replyPayload([
        container([
          section([textDisplay('Available subcommands: `force`, `revoke`, `logs`')])
        ], config.colors.warning)
      ]));
  }
}
