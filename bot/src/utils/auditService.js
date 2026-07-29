const logger = require('./logger');
const prisma = require('../database/client');

async function log(action, details) {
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
  }
}

module.exports = { log };
