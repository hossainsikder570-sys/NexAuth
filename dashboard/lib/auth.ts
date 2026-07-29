const DISCORD_CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
const REDIRECT_URI = process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3000/api/auth/callback';

export function getDiscordLoginUrl(guildId?: string) {
  const stateVal = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('oauth_state', stateVal);
    if (guildId) sessionStorage.setItem('oauth_guild_id', guildId);
  }

  const params = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'identify guilds',
    state: guildId ? `${stateVal}:${guildId}` : stateVal
  });

  return `https://discord.com/api/v10/oauth2/authorize?${params}`;
}

export function getBotInviteUrl(guildId?: string) {
  const params = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    scope: 'bot applications.commands',
    permissions: '268561478'
  });

  if (guildId) params.set('guild_id', guildId);

  return `https://discord.com/api/v10/oauth2/authorize?${params}`;
}

export function getDiscordAvatarUrl(userId: string, avatar: string | null) {
  if (!avatar) return '/default-avatar.png';
  if (avatar.startsWith('a_')) {
    return `https://cdn.discordapp.com/avatars/${userId}/${avatar}.gif`;
  }
  return `https://cdn.discordapp.com/avatars/${userId}/${avatar}.png`;
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('nexauth_token');
}
