const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const Fastify = require('fastify');

const prismaPath = require.resolve('../src/database/client');
const configPath = require.resolve('../src/config');
const apiKey = 'test-scoped-api-key';
const apiKeyHash = crypto.createHash('sha256').update(apiKey).digest('hex');

require.cache[prismaPath] = {
  id: prismaPath,
  filename: prismaPath,
  loaded: true,
  exports: {
    apiKey: {
      findFirst: async ({ where }) => where.keyHash === apiKeyHash
        ? { id: 'key-id', guildId: 'guild-id', scopes: '["read"]' }
        : null,
      update: async () => ({}),
    },
  },
};
require.cache[configPath] = {
  id: configPath,
  filename: configPath,
  loaded: true,
  exports: { bot: { token: 'test-bot-token' } },
};

const authPlugin = require('../src/api/plugins/auth');

test('authentication rejects the removed token and accepts configured credentials', async (t) => {
  const previousSecret = process.env.API_SECRET_KEY;
  process.env.API_SECRET_KEY = 'test-api-secret';
  const server = Fastify();
  server.register(authPlugin);
  server.get('/protected', {
    preHandler: async (request, reply) => server.requireAuth(request, reply),
  }, async (request) => request.auth);
  t.after(async () => {
    await server.close();
    if (previousSecret === undefined) delete process.env.API_SECRET_KEY;
    else process.env.API_SECRET_KEY = previousSecret;
  });

  const request = (token) => server.inject({
    method: 'GET',
    url: '/protected',
    headers: token === undefined ? {} : { authorization: `Bearer ${token}` },
  });

  assert.equal((await request('internal_dashboard_secret')).statusCode, 401);
  assert.equal((await request('')).statusCode, 401);
  assert.equal((await request()).statusCode, 401);
  for (const token of ['test-api-secret', 'test-bot-token']) {
    const response = await request(token);
    assert.equal(response.statusCode, 200);
    assert.equal(response.json().type, 'admin');
  }
  const scopedResponse = await request(apiKey);
  assert.equal(scopedResponse.statusCode, 200);
  assert.deepEqual(scopedResponse.json(), {
    type: 'key', guildId: 'guild-id', scopes: ['read'],
  });
});
