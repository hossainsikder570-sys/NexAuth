async function userRoutes(server) {
  server.get('/user/:id', async (request, reply) => {
    const { id } = request.params;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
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
    } finally {
      await prisma.$disconnect();
    }
  });
}

module.exports = userRoutes;
