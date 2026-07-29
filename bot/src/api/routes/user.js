const prisma = require('../../database/client');

async function userRoutes(server) {
  server.get('/user/:id', { preHandler: server.requireAuth }, async (request, reply) => {
    const { id } = request.params;

    try {
      const passports = await prisma.passport.findMany({
        where: { userId: id },
        orderBy: { verifiedAt: 'desc' }
      });

      const logs = await prisma.verificationLog.findMany({
        where: { userId: id },
        orderBy: { createdAt: 'desc' },
        take: 50
      });

      return {
        success: true,
        data: {
          userId: id,
          passportCount: passports.length,
          activePassports: passports.filter(p => p.status === 'active').length,
          passports,
          recentLogs: logs
        }
      };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to fetch user data: ${error.message}` });
    }
  });
}

module.exports = userRoutes;
