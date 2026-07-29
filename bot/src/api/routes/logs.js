const prisma = require('../../database/client');

async function logsRoutes(server) {
  server.get('/logs', { preHandler: server.requireAuth }, async (request, reply) => {
    const { guildId, type, userId, limit, offset } = request.query || {};

    if (request.auth.type === 'key' && request.auth.guildId && guildId && request.auth.guildId !== guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    try {
      const filter = {};
      if (guildId) filter.guildId = guildId;
      if (type) filter.type = type;
      if (userId) filter.userId = userId;

      const parsedLimit = Math.min(Math.max(parseInt(limit) || 50, 1), 100);
      const parsedOffset = Math.max(parseInt(offset) || 0, 0);

      const [logs, total] = await Promise.all([
        prisma.verificationLog.findMany({
          where: filter,
          orderBy: { createdAt: 'desc' },
          take: parsedLimit,
          skip: parsedOffset
        }),
        prisma.verificationLog.count({ where: filter })
      ]);

      return {
        success: true,
        data: { logs, total, limit: parsedLimit, offset: parsedOffset }
      };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to query logs: ${error.message}` });
    }
  });
}

module.exports = logsRoutes;
