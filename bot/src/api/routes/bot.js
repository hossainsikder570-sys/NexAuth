async function botRoutes(server) {
  server.get('/bot', async () => {
    const client = server.discord;
    const isReady = !!client?.user;
    
    return {
      success: true,
      data: {
        id: isReady ? client.user.id : '1000000000000000000',
        username: isReady ? client.user.username : 'NexAuth Bot',
        discriminator: isReady ? client.user.discriminator : '0000',
        avatar: isReady ? client.user.avatar : null,
        uptime: isReady ? (client.uptime || process.uptime() * 1000) : Math.floor(process.uptime() * 1000),
        guilds: isReady ? client.guilds.cache.size : 1,
        users: isReady ? client.users.cache.size : 1,
        status: isReady ? 'online' : 'initializing'
      }
    };
  });

  server.get('/guilds', async () => {
    const client = server.discord;
    if (!client) {
      return { success: true, data: [] };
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
