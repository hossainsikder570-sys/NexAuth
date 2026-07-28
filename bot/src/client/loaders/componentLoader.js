const { readdirSync } = require('fs');
const { join } = require('path');
const logger = require('../../utils/logger');

function loadComponents(client) {
  const types = ['embeds', 'buttons', 'modals', 'selects'];
  let count = 0;

  for (const type of types) {
    const dir = join(__dirname, `../../components/${type}`);
    const files = readdirSync(dir).filter(f => f.endsWith('.js'));

    for (const file of files) {
      const component = require(join(dir, file));
      if (!component.namespace) continue;

      client.components.set(`${type}:${component.namespace}`, component);
      count++;
    }
  }

  logger.info('LOADER', `Loaded ${count} components`);
  return count;
}

module.exports = loadComponents;
