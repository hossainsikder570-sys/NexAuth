const { readdirSync } = require('fs');
const { join } = require('path');
const logger = require('../../utils/logger');

async function loadCommands(client) {
  const categories = ['general', 'verification', 'admin', 'dev'];
  let count = 0;

  for (const category of categories) {
    const dir = join(__dirname, '../../commands', category);
    const files = readdirSync(dir).filter(f => f.endsWith('.js'));

    for (const file of files) {
      const cmd = require(join(dir, file));
      if (!cmd.name || !cmd.execute) {
        logger.warn('LOADER', `Skipping invalid command file: ${file}`);
        continue;
      }
      cmd.category = category;
      cmd.filePath = join(dir, file);
      client.commands.set(cmd.name, cmd);
      count++;
    }
  }

  logger.info('LOADER', `Loaded ${count} commands`);
  return count;
}

module.exports = loadCommands;
