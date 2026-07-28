require('dotenv').config();
const { REST, Routes } = require('discord.js');
const { readdirSync } = require('fs');
const { join } = require('path');
const config = require('./config');
const logger = require('./utils/logger');

const commands = [];
const categories = ['general', 'verification', 'admin', 'dev'];

for (const category of categories) {
  const dir = join(__dirname, 'commands', category);
  const files = readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'index.js');

  for (const file of files) {
    const cmd = require(join(dir, file));
    if (!cmd.name || !cmd.slash) continue;

    commands.push({
      name: cmd.name,
      description: cmd.description,
      options: cmd.slash.options || [],
      dm_permission: false
    });
  }
}

const rest = new REST({ version: '10' }).setToken(config.bot.token);

async function deploy() {
  try {
    logger.info('DEPLOY', `Registering ${commands.length} slash commands...`);

    const data = await rest.put(
      Routes.applicationCommands(config.bot.id),
      { body: commands }
    );

    logger.info('DEPLOY', `Successfully registered ${data.length} slash commands`);
  } catch (error) {
    logger.error('DEPLOY', 'Failed to register slash commands', error);
    process.exit(1);
  }
}

deploy();
