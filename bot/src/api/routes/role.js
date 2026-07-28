const logger = require('../../utils/logger');

async function roleRoutes(server) {
  server.post('/role', async (request, reply) => {
    const { guildId, userId, roleId } = request.body;

    const guild = server.discord.guilds.cache.get(guildId);
    if (!guild) {
      return reply.status(404).send({ success: false, error: 'Guild not found' });
    }

    try {
      const member = await guild.members.fetch(userId);
      await member.roles.add(roleId, 'API role assignment');
      return { success: true, data: { guildId, userId, roleId, assigned: true } };
    } catch (error) {
      return reply.status(500).send({
        success: false,
        error: `Failed to assign role: ${error.message}`
      });
    }
  });

  server.delete('/role', async (request, reply) => {
    const { guildId, userId, roleId } = request.body;

    const guild = server.discord.guilds.cache.get(guildId);
    if (!guild) {
      return reply.status(404).send({ success: false, error: 'Guild not found' });
    }

    try {
      const member = await guild.members.fetch(userId);
      await member.roles.remove(roleId, 'API role removal');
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
