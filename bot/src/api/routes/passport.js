const logger = require('../../utils/logger');
const passportService = require('../../services/passportService');

async function passportRoutes(server) {
  server.get('/passport/:verificationId', { preHandler: server.requireAuth }, async (request, reply) => {
    const { verificationId } = request.params;

    const passport = await passportService.getById(verificationId);
    if (!passport) {
      return reply.status(404).send({ success: false, error: 'Passport not found' });
    }

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== passport.guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild passport' });
    }

    return { success: true, data: passport };
  });

  server.post('/passport/:verificationId/revoke', { preHandler: server.requireAuth }, async (request, reply) => {
    const { verificationId } = request.params;
    const { reason } = request.body || {};

    const passport = await passportService.getById(verificationId);
    if (!passport) {
      return reply.status(404).send({ success: false, error: 'Passport not found' });
    }

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== passport.guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild passport' });
    }

    const updated = await passportService.revoke(verificationId, reason || 'Revoked via API');
    logger.database(`Passport revoked via API: ${verificationId}`);

    return { success: true, data: updated };
  });

  server.get('/passport/user/:userId', { preHandler: server.requireAuth }, async (request, reply) => {
    const { userId } = request.params;
    const passports = await passportService.getForUser(userId);
    return { success: true, data: passports };
  });
}

module.exports = passportRoutes;
