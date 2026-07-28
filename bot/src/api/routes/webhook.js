const crypto = require('crypto');
const axios = require('axios');
const logger = require('../../utils/logger');

async function webhookRoutes(server) {
  server.post('/webhook', async (request, reply) => {
    const { guildId, url, events, secret } = request.body;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      const webhook = await prisma.webhookConfig.create({
        data: {
          guildId,
          url,
          events: JSON.stringify(events),
          secret: secret || crypto.randomBytes(16).toString('hex'),
          createdBy: request.auth?.guildId || 'unknown'
        }
      });

      logger.webhook(`Webhook created for guild ${guildId}`);
      return { success: true, data: webhook };
    } finally {
      await prisma.$disconnect();
    }
  });

  server.get('/webhook/:guildId', async (request, reply) => {
    const { guildId } = request.params;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      const webhooks = await prisma.webhookConfig.findMany({ where: { guildId } });
      return { success: true, data: webhooks };
    } finally {
      await prisma.$disconnect();
    }
  });

  server.delete('/webhook/:id', async (request, reply) => {
    const { id } = request.params;

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    try {
      await prisma.webhookConfig.delete({ where: { id } });
      logger.webhook(`Webhook deleted: ${id}`);
      return { success: true, data: { deleted: true } };
    } finally {
      await prisma.$disconnect();
    }
  });

  server.post('/webhook/test', async (request, reply) => {
    const { url, event, secret } = request.body;

    const payload = {
      event,
      timestamp: new Date().toISOString(),
      data: { test: true, message: 'Test webhook from NexAuth' }
    };

    const body = JSON.stringify(payload);
    const signature = crypto
      .createHmac('sha256', secret || 'nexauth-test')
      .update(body)
      .digest('hex');

    try {
      const response = await axios.post(url, body, {
        headers: {
          'Content-Type': 'application/json',
          'X-NexAuth-Signature': signature,
          'X-NexAuth-Event': event
        },
        timeout: 10000
      });

      return { success: true, data: { status: response.status, delivered: true } };
    } catch (error) {
      return {
        success: false,
        error: `Delivery failed: ${error.message}`,
        data: { status: error.response?.status, delivered: false }
      };
    }
  });
}

module.exports = webhookRoutes;
