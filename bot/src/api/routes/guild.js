const prisma = require('../../database/client');
const logger = require('../../utils/logger');

async function guildRoutes(server) {
  server.get('/guild/:id', { preHandler: server.requireAuth }, async (request, reply) => {
    const { id } = request.params;

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== id) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    try {
      let guild = await prisma.guild.findUnique({
        where: { id },
        include: {
          settings: true,
          premiumStatus: true,
          _count: {
            select: {
              passports: true,
              verificationLogs: true,
              apiKeys: true,
              webhookConfigs: true
            }
          }
        }
      });

      if (!guild) {
        guild = await prisma.guild.create({
          data: {
            id,
            settings: { create: {} }
          },
          include: {
            settings: true,
            premiumStatus: true,
            _count: {
              select: {
                passports: true,
                verificationLogs: true,
                apiKeys: true,
                webhookConfigs: true
              }
            }
          }
        });
      }

      return { success: true, data: guild };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to fetch guild: ${error.message}` });
    }
  });

  server.put('/guild/:id/settings', { preHandler: server.requireAuth }, async (request, reply) => {
    const { id } = request.params;
    const body = request.body || {};

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== id) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    try {
      const updatedSettings = await prisma.guildSettings.upsert({
        where: { guildId: id },
        update: {
          verificationEnabled: body.verificationEnabled !== undefined ? body.verificationEnabled : undefined,
          verificationMethod: body.verificationMethod || undefined,
          verifiedRoleId: body.verifiedRoleId || undefined,
          unverifiedRoleId: body.unverifiedRoleId || undefined,
          autoKick: body.autoKick !== undefined ? body.autoKick : undefined,
          timeoutMinutes: body.timeoutMinutes !== undefined ? parseInt(body.timeoutMinutes) : undefined,
          embedTitle: body.embedTitle || undefined,
          embedDescription: body.embedDescription || undefined,
          embedColor: body.embedColor || undefined,
          customDomain: body.customDomain || undefined,
          portalLogoUrl: body.portalLogoUrl || undefined
        },
        create: {
          guildId: id,
          verificationEnabled: body.verificationEnabled ?? true,
          verificationMethod: body.verificationMethod || 'button',
          verifiedRoleId: body.verifiedRoleId || null,
          unverifiedRoleId: body.unverifiedRoleId || null,
          autoKick: body.autoKick ?? false,
          timeoutMinutes: parseInt(body.timeoutMinutes) || 10,
          embedTitle: body.embedTitle || 'Verification Required',
          embedDescription: body.embedDescription || 'Click the button below to verify your identity.',
          embedColor: body.embedColor || '#00FF66'
        }
      });

      logger.api(`Settings updated for guild ${id}`);
      return { success: true, data: updatedSettings };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to save settings: ${error.message}` });
    }
  });
}

module.exports = guildRoutes;
