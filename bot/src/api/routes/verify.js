const config = require('../../config');
const logger = require('../../utils/logger');
const passportService = require('../../services/passportService');
const riskService = require('../../services/riskService');
const prisma = require('../../database/client');

async function verifyRoutes(server) {
  server.post('/verify', {
    schema: {
      body: {
        type: 'object',
        required: ['code', 'captchaToken', 'guildId'],
        properties: {
          code: { type: 'string' },
          captchaToken: { type: 'string' },
          guildId: { type: 'string' },
          consentToShare: { type: 'boolean' }
        }
      }
    }
  }, async (request, reply) => {
    const { code, captchaToken, guildId, consentToShare } = request.body;

    const captchaValid = await verifyCaptcha(captchaToken);
    if (!captchaValid) {
      return reply.status(400).send({ success: false, error: 'Captcha verification failed' });
    }

    const tokenResponse = await exchangeOAuthCode(code);
    if (!tokenResponse) {
      return reply.status(401).send({ success: false, error: 'Invalid OAuth authorization code' });
    }

    const discordUser = await getDiscordUser(tokenResponse.access_token);
    if (!discordUser) {
      return reply.status(401).send({ success: false, error: 'Failed to fetch Discord user profile' });
    }

    const guild = server.discord.guilds.cache.get(guildId);
    if (!guild) {
      return reply.status(404).send({ success: false, error: 'Guild not found or bot is unlinked' });
    }

    let member;
    try {
      member = await guild.members.fetch(discordUser.id);
    } catch {
      return reply.status(400).send({ success: false, error: 'User is not a member of this target guild' });
    }

    const risk = await riskService.evaluate(member);

    const passport = await passportService.issue({
      userId: discordUser.id,
      guildId,
      method: 'web',
      riskLevel: risk.level,
      metadata: {
        username: discordUser.username,
        consentToShare: consentToShare || false
      }
    });

    if (consentToShare) {
      await passportService.updateConsent(passport.verificationId, true);
    }

    try {
      await prisma.verificationLog.create({
        data: {
          guildId,
          userId: discordUser.id,
          type: 'verification.completed',
          method: 'web',
          status: 'success',
          riskLevel: risk.level,
          verificationId: passport.verificationId
        }
      });
    } catch (err) {
      logger.error('VERIFY', 'Failed to log verification entry', err);
    }

    const settings = await prisma.guildSettings.findUnique({ where: { guildId } });
    if (settings?.verifiedRoleId) {
      const role = guild.roles.cache.get(settings.verifiedRoleId);
      if (role) {
        try {
          await member.roles.add(role, 'Web verification completed');
        } catch (error) {
          logger.warn('API', `Failed to assign role to ${discordUser.id}`, error);
        }
      }
    }

    logger.api(`Web verification completed for ${discordUser.id} in ${guildId}`);

    return {
      success: true,
      data: {
        passport: {
          verificationId: passport.verificationId,
          status: passport.status,
          riskLevel: passport.riskLevel
        },
        user: { id: discordUser.id, username: discordUser.username }
      }
    };
  });

  server.post('/reverify', {
    preHandler: server.requireAuth,
    schema: {
      body: {
        type: 'object',
        required: ['guildId', 'userId'],
        properties: {
          guildId: { type: 'string' },
          userId: { type: 'string' },
          captchaToken: { type: 'string' }
        }
      }
    }
  }, async (request, reply) => {
    const { guildId, userId, captchaToken } = request.body;

    if (captchaToken) {
      const captchaValid = await verifyCaptcha(captchaToken);
      if (!captchaValid) {
        return reply.status(400).send({ success: false, error: 'Captcha verification failed' });
      }
    }

    try {
      const existing = await prisma.passport.findFirst({
        where: { userId, guildId, status: 'active' },
        orderBy: { verifiedAt: 'desc' }
      });

      if (existing) {
        await prisma.passport.update({
          where: { verificationId: existing.verificationId },
          data: { status: 'revoked', revokedAt: new Date(), revokeReason: 'Re-verification requested' }
        });
      }

      const passport = await passportService.issue({
        userId, guildId, method: 'reverify', riskLevel: 'low'
      });

      return { success: true, data: { passport } };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Re-verification failed: ${error.message}` });
    }
  });
}

async function verifyCaptcha(token) {
  if (!token) return false;
  const secretKey = process.env.CAPTCHA_SECRET_KEY;
  if (!secretKey || secretKey === 'your_captcha_secret_key') {
    // If no production captcha secret configured, allow valid non-empty tokens in dev mode
    return token.length > 5;
  }

  try {
    const axios = require('axios');
    const response = await axios.post(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      new URLSearchParams({ secret: secretKey, response: token }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    return response.data.success === true;
  } catch (err) {
    logger.warn('CAPTCHA', 'Captcha validation request failed', err);
    return false;
  }
}

async function exchangeOAuthCode(code) {
  try {
    const axios = require('axios');
    const response = await axios.post('https://discord.com/api/v10/oauth2/token',
      new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID || config.bot.id,
        client_secret: process.env.DISCORD_CLIENT_SECRET,
        code,
        grant_type: 'authorization_code',
        redirect_uri: process.env.DISCORD_REDIRECT_URI || 'http://localhost:3000/api/auth/callback'
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    return response.data;
  } catch (err) {
    logger.error('OAUTH', 'Failed to exchange OAuth code', err);
    return null;
  }
}

async function getDiscordUser(accessToken) {
  try {
    const axios = require('axios');
    const response = await axios.get('https://discord.com/api/v10/users/@me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return response.data;
  } catch (err) {
    logger.error('OAUTH', 'Failed to fetch Discord user profile', err);
    return null;
  }
}

module.exports = verifyRoutes;
