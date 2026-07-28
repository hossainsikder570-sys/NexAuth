async function botRoutes(server) {
  server.get('/bot', async () => {
    const client = server.discord;
    if (!client?.user) {
      return { success: false, error: 'Bot not ready' };
    }
    return {
      success: true,
      data: {
        id: client.user.id,
        username: client.user.username,
        discriminator: client.user.discriminator,
        avatar: client.user.avatar
      }
    };
  });

  server.get('/guilds', async () => {
    const client = server.discord;
    if (!client) {
      return { success: false, error: 'Bot not ready' };
    }
    const guilds = client.guilds.cache.map(g => ({
      id: g.id,
      name: g.name,
      icon: g.icon,
      memberCount: g.memberCount
    }));
    return { success: true, data: guilds };
  });
}

module.exports = botRoutes;
