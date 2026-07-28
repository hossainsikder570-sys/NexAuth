require('dotenv').config();
const NexAuthClient = require('./client/NexAuthClient');
const loadCommands = require('./client/loaders/commandLoader');
const loadEvents = require('./client/loaders/eventLoader');
const loadComponents = require('./client/loaders/componentLoader');
const { startApi } = require('./api/server');
const logger = require('./utils/logger');
const config = require('./config');

const client = new NexAuthClient();

async function init() {
  logger.info('BOT', `Initializing ${config.bot.name}...`);

  await loadCommands(client);
  loadEvents(client);
  loadComponents(client);

  if (config.dev.evalEnabled) {
    logger.warn('BOT', 'EVAL is enabled. This is a security risk in production.');
  }

  client.once('ready', async () => {
    logger.info('BOT', `${client.user.tag} is ready — serving ${client.guilds.cache.size} guilds`);

    await client.initEmojis();

    client.user.setPresence({
      activities: [{ name: `${config.bot.defaultPrefix}help | ${config.bot.name}` }],
      status: 'online'
    });

    await startApi(client);
  });

  try {
    await client.login(config.bot.token);
  } catch (error) {
    logger.error('BOT', 'Failed to login', error);
    process.exit(1);
  }
}

process.on('unhandledRejection', (error) => {
  logger.error('BOT', 'Unhandled rejection', error);
});

process.on('uncaughtException', (error) => {
  logger.error('BOT', 'Uncaught exception', error);
});

init();
