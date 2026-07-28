const config = Object.freeze({
  bot: {
    name: 'NexAuth',
    id: process.env.BOT_ID || '000000000000000000',
    token: process.env.BOT_TOKEN,
    ownerIds: (process.env.OWNER_IDS || '').split(',').filter(Boolean),
    supportServerInvite: process.env.SUPPORT_SERVER_INVITE || 'https://discord.gg/nexauth',
    defaultPrefix: 'n!',
    allowMention: true
  },
  server: {
    port: parseInt(process.env.API_PORT || '3001', 10),
    host: process.env.API_HOST || '0.0.0.0'
  },
  dashboard: {
    url: process.env.DASHBOARD_URL || 'http://localhost:3000'
  },
  colors: {
    primary: 0x00c853,
    success: 0x00e676,
    danger: 0xff1744,
    warning: 0xffab00,
    neutral: 0x546e7a
  },
  database: {
    url: process.env.DATABASE_URL
  },
  verification: {
    defaultTimeoutMinutes: 10,
    defaultAutoKick: false
  },
  passport: {
    idPrefix: 'NX-',
    expiryDays: 30
  },
  limits: {
    maxCaptchaAttempts: 3,
    cooldownSeconds: 5
  },
  sharding: {
    shardCount: parseInt(process.env.SHARD_COUNT || '1', 10),
    shardListSource: process.env.SHARD_LIST_SOURCE || 'auto'
  },
  dev: {
    evalEnabled: process.env.EVAL_ENABLED === 'true'
  }
});

module.exports = config;
