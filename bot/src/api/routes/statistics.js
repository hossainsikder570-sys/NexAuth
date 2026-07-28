async function statisticsRoutes(server) {
  server.get('/statistics', async (request, reply) => {
    const { guildId, from, to } = request.query;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      const dateFilter = {};
      if (from) dateFilter.gte = new Date(from);
      if (to) dateFilter.lte = new Date(to);

      const logFilter = { ...(guildId ? { guildId } : {}) };
      if (Object.keys(dateFilter).length) {
        logFilter.createdAt = dateFilter;
      }

      const totalVerifications = await prisma.verificationLog.count({
        where: { ...logFilter, type: 'verification.completed', status: 'success' }
      });

      const failedVerifications = await prisma.verificationLog.count({
        where: { ...logFilter, type: 'verification.failed', status: 'failed' }
      });

      const successRate = totalVerifications + failedVerifications > 0
        ? (totalVerifications / (totalVerifications + failedVerifications)) * 100
        : 0;

      const recentLogs = await prisma.verificationLog.findMany({
        where: logFilter,
        orderBy: { createdAt: 'desc' },
        take: 100
      });

      const dailyMap = {};
      for (const log of recentLogs) {
        const day = log.createdAt.toISOString().slice(0, 10);
        if (!dailyMap[day]) dailyMap[day] = { total: 0, success: 0, failed: 0 };
        dailyMap[day].total++;
        if (log.status === 'success') dailyMap[day].success++;
        else dailyMap[day].failed++;
      }

      const daily = Object.entries(dailyMap).map(([date, counts]) => ({
        date,
        ...counts
      })).sort((a, b) => a.date.localeCompare(b.date));

      return {
        success: true,
        data: {
          totalVerifications,
          failedVerifications,
          successRate: Math.round(successRate * 100) / 100,
          totalLogs: recentLogs.length,
          daily
        }
      };
    } finally {
      await prisma.$disconnect();
    }
  });
}

module.exports = statisticsRoutes;
