const crypto = require('crypto');
const config = require('../config');
const logger = require('../utils/logger');
const prisma = require('../database/client');

function generateVerificationId() {
  const hex = crypto.randomBytes(8).toString('hex');
  return `${config.passport.idPrefix}${hex}`;
}

async function issue({ userId, guildId, method, riskLevel, metadata }) {
  const verificationId = generateVerificationId();
  await prisma.guild.upsert({
    where: { id: guildId },
    update: {},
    create: { id: guildId }
  });

  const passport = await prisma.passport.create({
    data: {
      verificationId,
      userId,
      guildId,
      status: 'active',
      method,
      accountAgeAtVerification: metadata?.accountAge || null,
      riskLevel,
      expiresAt: config.passport.expiryDays
        ? new Date(Date.now() + config.passport.expiryDays * 24 * 60 * 60 * 1000)
        : null,
      metadata: metadata || {}
    }
  });

  logger.database(`Passport issued: ${verificationId} for user ${userId} in guild ${guildId}`);
  return passport;
}

async function getForUser(userId) {
  return await prisma.passport.findMany({
    where: {
      userId,
      OR: [
        { consentToShare: true },
        { status: 'active' }
      ]
    },
    orderBy: { verifiedAt: 'desc' }
  });
}

async function getForUserInGuild(userId, guildId) {
  return await prisma.passport.findFirst({
    where: { userId, guildId, status: 'active' },
    orderBy: { verifiedAt: 'desc' }
  });
}

async function getById(verificationId) {
  return await prisma.passport.findUnique({ where: { verificationId } });
}

async function revoke(verificationId, reason) {
  const passport = await prisma.passport.update({
    where: { verificationId },
    data: {
      status: 'revoked',
      revokedAt: new Date(),
      revokeReason: reason
    }
  });

  logger.database(`Passport revoked: ${verificationId} — ${reason}`);
  return passport;
}

async function isValid(verificationId, { maxAgeDays }) {
  const passport = await prisma.passport.findUnique({ where: { verificationId } });
  if (!passport) return false;
  if (passport.status !== 'active') return false;

  if (maxAgeDays) {
    const age = Date.now() - passport.verifiedAt.getTime();
    const maxAge = maxAgeDays * 24 * 60 * 60 * 1000;
    if (age > maxAge) return false;
  }

  if (passport.expiresAt && passport.expiresAt < new Date()) return false;

  return true;
}

async function updateConsent(verificationId, consent) {
  return await prisma.passport.update({
    where: { verificationId },
    data: { consentToShare: consent }
  });
}

module.exports = {
  issue, getForUser, getForUserInGuild, getById,
  revoke, isValid, updateConsent, generateVerificationId
};
