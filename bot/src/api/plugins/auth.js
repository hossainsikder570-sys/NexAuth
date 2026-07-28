const fp = require('fastify-plugin');
const crypto = require('crypto');
const logger = require('../../utils/logger');

async function authPlugin(server) {
  server.decorateRequest('auth', null);

  server.decorate('authenticate', async function (request, reply) {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return reply.status(401).send({ success: false, error: 'Missing authorization header' });
    }

    if (authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);

      const hash = crypto.createHash('sha256').update(token).digest('hex');
      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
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
      } finally {
        await prisma.$disconnect();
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
