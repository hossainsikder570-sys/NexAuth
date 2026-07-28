const logger = require('./logger');

async function log(action, details) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    await prisma.auditLog.create({
      data: {
        guildId: details.guildId,
        userId: details.userId || null,
        action,
        target: details.target || null,
        details: details.metadata || details || {},
        ipAddress: details.ipAddress || null
      }
    });

    logger.database(`Audit: ${action}`, { guildId: details.guildId, userId: details.userId });
  } catch (error) {
    logger.error('AUDIT', `Failed to log audit entry: ${action}`, error);
  } finally {
    await prisma.$disconnect();
  }
}

module.exports = { log };
