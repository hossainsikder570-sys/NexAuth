const Fastify = require('fastify');
const config = require('../config');
const logger = require('../utils/logger');

async function startApi(client) {
  const server = Fastify({ logger: false });

  await server.register(require('./plugins/cors'));
  await server.register(require('./plugins/auth'));
  await server.register(require('./plugins/swagger'));

  server.decorate('discord', client);

  await server.register(require('./routes/verify'));
  await server.register(require('./routes/passport'));
  await server.register(require('./routes/user'));
  await server.register(require('./routes/guild'));
  await server.register(require('./routes/statistics'));
  await server.register(require('./routes/logs'));
  await server.register(require('./routes/role'));
  await server.register(require('./routes/webhook'));
  await server.register(require('./routes/bot'));

  server.get('/health', async () => {
    return {
      success: true,
      data: {
        status: 'ok',
        uptime: client.uptime,
        guilds: client.guilds.cache.size,
        users: client.users.cache.size,
        timestamp: new Date().toISOString()
      }
    };
  });

  try {
    await server.listen({
      port: config.server.port,
      host: config.server.host
    });
    logger.api(`API server running on port ${config.server.port}`);
    logger.api(`API docs at http://localhost:${config.server.port}/docs`);
  } catch (error) {
    logger.error('API', 'Failed to start API server', error);
  }

  return server;
}

module.exports = { startApi };
