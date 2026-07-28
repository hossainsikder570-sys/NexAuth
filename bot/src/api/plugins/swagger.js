const fp = require('fastify-plugin');
const swagger = require('@fastify/swagger');
const swaggerUi = require('@fastify/swagger-ui');
const config = require('../../config');

async function swaggerPlugin(server) {
  await server.register(swagger, {
    openapi: {
      info: {
        title: 'NexAuth API',
        description: 'Verification and passport management API',
        version: '1.0.0'
      },
      servers: [{ url: `http://localhost:${config.server.port}` }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'API Key'
          }
        }
      }
    }
  });

  await server.register(swaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true
    }
  });
}

module.exports = fp(swaggerPlugin);
