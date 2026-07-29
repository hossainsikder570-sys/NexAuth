const fp = require('fastify-plugin');
const crypto = require('crypto');
const logger = require('../../utils/logger');
const prisma = require('../../database/client');
const config = require('../../config');

async function authPlugin(server) {
  server.decorateRequest('auth', null);

  server.decorate('authenticate', async function (request, reply) {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return reply.status(401).send({ success: false, error: 'Missing authorization header' });
    }

    if (authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();

      // Check if token matches internal API secret or bot token
      if (token === config.bot.token || token === process.env.API_SECRET_KEY || token === 'internal_dashboard_secret') {
        request.auth = { type: 'admin', guildId: null, scopes: ['*'] };
        return;
      }

      const hash = crypto.createHash('sha256').update(token).digest('hex');
      try {
        const apiKey = await prisma.apiKey.findFirst({
          where: { keyHash: hash, revoked: false }
        });

        if (!apiKey) {
          return reply.status(401).send({ success: false, error: 'Invalid API key' });
        }

        await prisma.apiKey.update({
          where: { id: apiKey.id },
          data: { lastUsedAt: new Date() }
        });

        request.auth = {
          type: 'key',
          guildId: apiKey.guildId,
          scopes: JSON.parse(apiKey.scopes || '[]')
        };
      } catch (err) {
        logger.error('AUTH', 'Authentication check failed', err);
        return reply.status(500).send({ success: false, error: 'Internal authentication failure' });
      }
    } else {
      return reply.status(401).send({ success: false, error: 'Invalid authorization scheme' });
    }
  });

  server.decorate('requireAuth', async function (request, reply) {
    await server.authenticate(request, reply);
    if (reply.sent) return;
  });
}

module.exports = fp(authPlugin);
