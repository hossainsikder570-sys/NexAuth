const crypto = require('crypto');
const config = require('../config');
const logger = require('../utils/logger');

function generateVerificationId() {
  const hex = crypto.randomBytes(3).toString('hex');
  return `${config.passport.idPrefix}${hex}`;
}

async function issue({ userId, guildId, method, riskLevel, metadata }) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    const verificationId = generateVerificationId();
    const existingGuild = await prisma.guild.upsert({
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
  } finally {
    await prisma.$disconnect();
  }
}

async function getForUser(userId) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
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
  } finally {
    await prisma.$disconnect();
  }
}

async function getForUserInGuild(userId, guildId) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.passport.findFirst({
      where: { userId, guildId, status: 'active' },
      orderBy: { verifiedAt: 'desc' }
    });
  } finally {
    await prisma.$disconnect();
  }
}

async function getById(verificationId) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.passport.findUnique({ where: { verificationId } });
  } finally {
    await prisma.$disconnect();
  }
}

async function revoke(verificationId, reason) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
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
  } finally {
    await prisma.$disconnect();
  }
}

async function isValid(verificationId, { maxAgeDays }) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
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
  } finally {
    await prisma.$disconnect();
  }
}

async function updateConsent(verificationId, consent) {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    return await prisma.passport.update({
      where: { verificationId },
      data: { consentToShare: consent }
    });
  } finally {
    await prisma.$disconnect();
  }
}

module.exports = {
  issue, getForUser, getForUserInGuild, getById,
  revoke, isValid, updateConsent, generateVerificationId
};
