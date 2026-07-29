const logger = require('../../utils/logger');

async function roleRoutes(server) {
  server.post('/role', { preHandler: server.requireAuth }, async (request, reply) => {
    const { guildId, userId, roleId } = request.body || {};

    if (!guildId || !userId || !roleId) {
      return reply.status(400).send({ success: false, error: 'Missing required parameters: guildId, userId, roleId' });
    }

    if (request.auth.type === 'key' && request.auth.guildId !== guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    const guild = server.discord.guilds.cache.get(guildId);
    if (!guild) {
      return reply.status(404).send({ success: false, error: 'Guild not found or bot is not a member' });
    }

    try {
      const member = await guild.members.fetch(userId);
      await member.roles.add(roleId, 'API role assignment');
      logger.api(`Role ${roleId} assigned to user ${userId} in guild ${guildId}`);
      return { success: true, data: { guildId, userId, roleId, assigned: true } };
    } catch (error) {
      return reply.status(500).send({
        success: false,
        error: `Failed to assign role: ${error.message}`
      });
    }
  });

  server.delete('/role', { preHandler: server.requireAuth }, async (request, reply) => {
    const { guildId, userId, roleId } = request.body || {};

    if (!guildId || !userId || !roleId) {
      return reply.status(400).send({ success: false, error: 'Missing required parameters: guildId, userId, roleId' });
    }

    if (request.auth.type === 'key' && request.auth.guildId !== guildId) {
      return reply.status(403).send({ success: false, error: 'API key is not authorized for this guild' });
    }

    const guild = server.discord.guilds.cache.get(guildId);
    if (!guild) {
      return reply.status(404).send({ success: false, error: 'Guild not found or bot is not a member' });
    }

    try {
      const member = await guild.members.fetch(userId);
      await member.roles.remove(roleId, 'API role removal');
      logger.api(`Role ${roleId} removed from user ${userId} in guild ${guildId}`);
      return { success: true, data: { guildId, userId, roleId, removed: true } };
    } catch (error) {
      return reply.status(500).send({
        success: false,
        error: `Failed to remove role: ${error.message}`
      });
    }
  });
}

module.exports = roleRoutes;
