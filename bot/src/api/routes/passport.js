const logger = require('../../utils/logger');
const passportService = require('../../services/passportService');

async function passportRoutes(server) {
  server.get('/passport/:verificationId', async (request, reply) => {
    const { verificationId } = request.params;

    const passport = await passportService.getById(verificationId);
    if (!passport) {
      return reply.status(404).send({ success: false, error: 'Passport not found' });
    }

    return { success: true, data: passport };
  });

  server.post('/passport/:verificationId/revoke', async (request, reply) => {
    const { verificationId } = request.params;
    const { reason } = request.body;

    const passport = await passportService.getById(verificationId);
    if (!passport) {
      return reply.status(404).send({ success: false, error: 'Passport not found' });
    }

    const updated = await passportService.revoke(verificationId, reason || 'Revoked via API');
    logger.database(`Passport revoked via API: ${verificationId}`);

    return { success: true, data: updated };
  });

  server.get('/passport/user/:userId', async (request, reply) => {
    const { userId } = request.params;
    const passports = await passportService.getForUser(userId);
    return { success: true, data: passports };
  });
}

module.exports = passportRoutes;
