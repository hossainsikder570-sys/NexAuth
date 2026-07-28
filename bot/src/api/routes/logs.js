async function logsRoutes(server) {
  server.get('/logs', async (request, reply) => {
    const { guildId, type, userId, limit, offset } = request.query;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      const filter = {};
      if (guildId) filter.guildId = guildId;
      if (type) filter.type = type;
      if (userId) filter.userId = userId;

      const [logs, total] = await Promise.all([
        prisma.verificationLog.findMany({
          where: filter,
          orderBy: { createdAt: 'desc' },
          take: limit || 50,
          skip: offset || 0
        }),
        prisma.verificationLog.count({ where: filter })
      ]);

      return {
        success: true,
        data: { logs, total, limit: limit || 50, offset: offset || 0 }
      };
    } finally {
      await prisma.$disconnect();
    }
  });
}

module.exports = logsRoutes;
