const crypto = require('crypto');
const axios = require('axios');
const logger = require('../../utils/logger');
const prisma = require('../../database/client');

async function webhookRoutes(server) {
  server.post('/webhook', { preHandler: server.requireAuth }, async (request, reply) => {
    const { guildId, url, events, secret } = request.body || {};

    if (!guildId || !url) {
      return reply.status(400).send({ success: false, error: 'Missing required fields: guildId, url' });
    }

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    try {
      const webhook = await prisma.webhookConfig.create({
        data: {
          guildId,
          url,
          events: Array.isArray(events) ? JSON.stringify(events) : (events || '[]'),
          secret: secret || crypto.randomBytes(16).toString('hex'),
          createdBy: request.auth?.type || 'api'
        }
      });

      logger.webhook(`Webhook created for guild ${guildId}`);
      return { success: true, data: webhook };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to create webhook: ${error.message}` });
    }
  });

  server.get('/webhook/:guildId', { preHandler: server.requireAuth }, async (request, reply) => {
    const { guildId } = request.params;

    if (request.auth.type === 'key' && request.auth.guildId && request.auth.guildId !== guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    try {
      const webhooks = await prisma.webhookConfig.findMany({ where: { guildId } });
      return { success: true, data: webhooks };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to fetch webhooks: ${error.message}` });
    }
  });

  server.delete('/webhook/:id', { preHandler: server.requireAuth }, async (request, reply) => {
    const { id } = request.params;

    try {
      await prisma.webhookConfig.delete({ where: { id } });
      logger.webhook(`Webhook deleted: ${id}`);
      return { success: true, data: { deleted: true } };
    } catch (error) {
      return reply.status(500).send({ success: false, error: `Failed to delete webhook: ${error.message}` });
    }
  });

  server.post('/webhook/test', { preHandler: server.requireAuth }, async (request, reply) => {
    const { url, event, secret } = request.body || {};

    if (!url) {
      return reply.status(400).send({ success: false, error: 'Missing target webhook URL' });
    }

    const payload = {
      event: event || 'test.event',
      timestamp: new Date().toISOString(),
      data: { test: true, message: 'Test webhook payload from NexAuth Security System' }
    };

    const body = JSON.stringify(payload);
    const signature = crypto
      .createHmac('sha256', secret || crypto.randomBytes(16).toString('hex'))
      .update(body)
      .digest('hex');

    try {
      const response = await axios.post(url, body, {
        headers: {
          'Content-Type': 'application/json',
          'X-NexAuth-Signature': signature,
          'X-NexAuth-Event': event || 'test.event'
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
