const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const config = require('../config');
const logger = require('../utils/logger');
const EmojiManager = require('../services/emojiManager');
const emoji = require('../emoji');

class NexAuthClient extends Client {
  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
      ],
      partials: [Partials.Channel],
      allowedMentions: { parse: ['users', 'roles'], repliedUser: true }
    });

    this.commands = new Collection();
    this.components = new Collection();
    this.cooldowns = new Collection();
    this.config = config;
    this.logger = logger;
    this.emojiManager = new EmojiManager(this);
  }

  async initEmojis() {
    await this.emojiManager.initialize();
    emoji.setManager(this.emojiManager);
  }
}

module.exports = NexAuthClient;
