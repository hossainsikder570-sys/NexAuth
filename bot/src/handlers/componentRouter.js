const { container, section, textDisplay, replyPayload } = require('../components/v2');
const config = require('../config');
const logger = require('../utils/logger');

async function componentRouter(client, interaction) {
  const customId = interaction.customId;
  const parts = customId.split(':');
  const namespace = parts[0];
  const action = parts[1];
  const payload = parts.slice(2).join(':');

  let type;

  if (interaction.isButton()) type = 'buttons';
  else if (interaction.isStringSelectMenu()) type = 'selects';
  else if (interaction.isModalSubmit()) type = 'modals';

  if (!type) return;

  const component = client.components.get(`${type}:${namespace}`);
  if (!component) {
    logger.warn('ROUTER', `Unknown component: ${type}:${namespace}`);
    return;
  }

  try {
    await component.execute(interaction, { action, payload, client });
  } catch (error) {
    logger.error('ROUTER', `Error in ${type}:${namespace}:${action}`, error);

    try {
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(replyPayload([
          container([section([textDisplay('An error occurred processing this interaction.')])], config.colors.danger)
        ], { ephemeral: true }));
      } else {
        await interaction.reply(replyPayload([
          container([section([textDisplay('An error occurred processing this interaction.')])], config.colors.danger)
        ], { ephemeral: true }));
      }
    } catch {
      logger.error('ROUTER', 'Failed to send error response');
    }
  }
}

module.exports = componentRouter;
