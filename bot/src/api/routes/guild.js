async function guildRoutes(server) {
  server.get('/guild/:id', async (request, reply) => {
    const { id } = request.params;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      const guild = await prisma.guild.findUnique({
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
        return reply.status(404).send({ success: false, error: 'Guild not found' });
      }

      return { success: true, data: guild };
    } finally {
      await prisma.$disconnect();
    }
  });
}

module.exports = guildRoutes;
