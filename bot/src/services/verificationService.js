const config = require('../config');
const emoji = require('../emoji');
const logger = require('../utils/logger');
const passportService = require('./passportService');
const riskService = require('./riskService');
const webhookDispatcher = require('./webhookDispatcher');
const auditService = require('../utils/auditService');

async function startVerification(guild, member, method, metadata) {
  const settings = await getGuildSettings(guild.id);
  if (!settings || !settings.verificationEnabled) {
    return { error: 'Verification is not enabled in this server.' };
  }

  if (settings.requireValidPassport) {
    const existing = await passportService.getForUserInGuild(member.id, guild.id);
    if (existing && existing.status === 'active') {
      const valid = await passportService.isValid(existing.verificationId, {
        maxAgeDays: settings.maxPassportAgeDays
      });
      if (valid) {
        return { error: 'You already have a valid passport.', passport: existing };
      }
    }
  }

  const session = await createSession({
    userId: member.id,
    guildId: guild.id,
    method: method.key
  });

  await auditService.log('verification.started', {
    guildId: guild.id,
    userId: member.id,
    method: method.key
  });

  logger.info('VERIFY', `Verification started for ${member.id} in ${guild.id} via ${method.key}`);

  return { session };
}

async function completeVerification(session, member, method) {
  const risk = await riskService.evaluate(member);
  const passport = await passportService.issue({
    userId: member.id,
    guildId: session.guildId,
    method: method.key,
    riskLevel: risk.level,
    metadata: { accountAge: risk.accountAgeDays }
  });

  const settings = await getGuildSettings(session.guildId);

  if (settings?.verifiedRoleId) {
    const role = member.guild.roles.cache.get(settings.verifiedRoleId);
    if (role) {
      try {
        await member.roles.add(role, 'Verification completed');
      } catch (error) {
        logger.warn('VERIFY', `Failed to assign verified role to ${member.id}`, error);
      }
    }
  }

  if (settings?.unverifiedRoleId) {
    const unverifiedRole = member.guild.roles.cache.get(settings.unverifiedRoleId);
    if (unverifiedRole) {
      try {
        await member.roles.remove(unverifiedRole, 'Verification completed');
      } catch {
        // role may not exist or be removable
      }
    }
  }

  await updateSessionStatus(session.id, 'completed');
  await logVerification({
    guildId: session.guildId,
    userId: member.id,
    type: 'verification.completed',
    method: method.key,
    status: 'success',
    riskLevel: risk.level,
    verificationId: passport.verificationId
  });

  await webhookDispatcher.dispatch(session.guildId, 'verification.success', {
    userId: member.id,
    guildId: session.guildId,
    verificationId: passport.verificationId,
    method: method.key,
    riskLevel: risk.level
  });

  await auditService.log('verification.completed', {
    guildId: session.guildId,
    userId: member.id,
    method: method.key,
    verificationId: passport.verificationId,
    riskLevel: risk.level
  });

  logger.info('VERIFY', `Verification completed for ${member.id} in ${session.guildId}`);

  return { passport };
}

async function failVerification(session, member, reason) {
  await updateSessionStatus(session.id, 'failed');

  await logVerification({
    guildId: session.guildId,
    userId: member.id,
    type: 'verification.failed',
    method: session.method,
    status: 'failed',
    details: { reason }
  });

  await webhookDispatcher.dispatch(session.guildId, 'verification.failed', {
    userId: member.id,
    guildId: session.guildId,
    reason
  });

  await auditService.log('verification.failed', {
    guildId: session.guildId,
    userId: member.id,
    method: session.method,
    reason
  });

  const settings = await getGuildSettings(session.guildId);
  if (settings?.autoKick) {
    try {
      await member.kick(`Verification failed: ${reason}`);
    } catch (error) {
      logger.warn('VERIFY', `Failed to kick ${member.id}`, error);
    }
  }

  logger.warn('VERIFY', `Verification failed for ${member.id} in ${session.guildId}: ${reason}`);
}

async function getGuildSettings(guildId) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.guildSettings.findUnique({ where: { guildId } });
  } finally {
    await prisma.$disconnect();
  }
}

async function createSession(data) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.verificationSession.create({
      data: {
        ...data,
        expiresAt: new Date(Date.now() + config.verification.defaultTimeoutMinutes * 60 * 1000)
      }
    });
  } finally {
    await prisma.$disconnect();
  }
}

async function updateSessionStatus(sessionId, status) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.verificationSession.update({
      where: { id: sessionId },
      data: { status }
    });
  } finally {
    await prisma.$disconnect();
  }
}

async function logVerification(data) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.verificationLog.create({ data });
  } finally {
    await prisma.$disconnect();
  }
}

module.exports = { startVerification, completeVerification, failVerification };
