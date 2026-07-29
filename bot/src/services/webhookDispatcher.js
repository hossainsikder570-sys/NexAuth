const crypto = require('crypto');
const axios = require('axios');
const logger = require('../utils/logger');
const config = require('../config');
const prisma = require('../database/client');

async function dispatch(guildId, event, payload) {
  try {
    const webhooks = await prisma.webhookConfig.findMany({
      where: { guildId, enabled: true, events: { contains: event } }
    });

    for (const webhook of webhooks) {
      await sendWithRetry(webhook, event, payload);
    }
  } catch (error) {
    logger.error('WEBHOOK', `Failed to dispatch webhooks for ${event} in guild ${guildId}`, error);
  }
}

async function sendWithRetry(webhook, event, payload, attempt = 0) {
  const body = JSON.stringify({
    event,
    timestamp: new Date().toISOString(),
    data: payload
  });

  const secretKey = webhook.secret || crypto.randomBytes(32).toString('hex');

  const signature = crypto
    .createHmac('sha256', secretKey)
    .update(body)
    .digest('hex');

  try {
    const response = await axios.post(webhook.url, body, {
      headers: {
        'Content-Type': 'application/json',
        'X-NexAuth-Signature': signature,
        'X-NexAuth-Event': event
      },
      timeout: 10000
    });

    logger.webhook(`Delivered ${event} to ${webhook.url} (attempt ${attempt + 1})`, {
      status: response.status,
      guildId: webhook.guildId
    });
  } catch (error) {
    logger.warn('WEBHOOK', `Delivery failed for ${event} to ${webhook.url} (attempt ${attempt + 1})`, error);

    if (attempt < (webhook.retryCount || 3) - 1) {
      const delay = Math.pow(2, attempt) * 1000;
      await new Promise(r => setTimeout(r, delay));
      return sendWithRetry(webhook, event, payload, attempt + 1);
    }

    logger.error('WEBHOOK', `All delivery attempts exhausted for ${event} to ${webhook.url}`);
  }
}

module.exports = { dispatch };
