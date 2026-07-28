const { readdirSync } = require('fs');
const { join } = require('path');
const logger = require('../../utils/logger');

function loadEvents(client) {
  const handlersDir = join(__dirname, '../../handlers');
  const files = readdirSync(handlersDir).filter(f => f.endsWith('.js'));
  let count = 0;

  for (const file of files) {
    const handler = require(join(handlersDir, file));
    if (!handler.event || !handler.execute) continue;

    client.on(handler.event, (...args) => handler.execute(client, ...args));
    count++;
  }

  logger.info('LOADER', `Loaded ${count} events`);
  return count;
}

module.exports = loadEvents;
