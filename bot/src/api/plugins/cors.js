const fp = require('fastify-plugin');
const cors = require('@fastify/cors');
const config = require('../../config');

async function corsPlugin(server) {
  await server.register(cors, {
    origin: [config.dashboard.url, 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  });
}

module.exports = fp(corsPlugin);
