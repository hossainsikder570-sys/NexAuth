const { container, section, textDisplay, replyPayload } = require('../components/v2');
const config = require('../config');
const logger = require('../utils/logger');

class CommandContext {
  constructor(options) {
    this.author = options.author;
    this.member = options.member;
    this.guild = options.guild;
    this.channel = options.channel;
    this.client = options.client;
    this.args = options.args || [];
    this.isSlash = options.isSlash || false;
    this.interaction = options.interaction || null;
    this.message = options.message || null;
    this.commandName = options.commandName;

    this._replied = false;
    this._ephemeral = false;
  }

  async reply(content) {
    if (this.isSlash) {
      if (this.interaction.replied || this.interaction.deferred || this._replied) {
        this._replied = true;
        return this.interaction.editReply(content);
      }
      this._replied = true;
      return this.interaction.reply(content);
    }

    if (this._replied) {
      const msg = await this.channel.send(content);
      return msg;
    }

    this._replied = true;

    if (this.message) {
      try {
        return await this.message.reply(content);
      } catch {
        return await this.channel.send(content);
      }
    }

    return await this.channel.send(content);
  }

  async editReply(content) {
    if (this.isSlash) {
      return this.interaction.editReply(content);
    }

    return this.channel.send(content);
  }

  async defer(ephemeral = false) {
    if (this.isSlash) {
      this._ephemeral = ephemeral;
      if (!this.interaction.replied && !this.interaction.deferred) {
        return await this.interaction.deferReply({ ephemeral });
      }
    }
  }

  async followUp(content) {
    if (this.isSlash) {
      return this.interaction.followUp(content);
    }

    return this.channel.send(content);
  }
}

function buildEmbedError(message) {
  return replyPayload([
    container([section([textDisplay(message || 'An unexpected error occurred.')])], config.colors.danger)
  ]);
}

async function commandExecutor(client, command, ctxOptions) {
  const ctx = new CommandContext(ctxOptions);

  try {
    await command.execute(ctx);
  } catch (error) {
    logger.error('CMD_EXEC', `Error in ${command.name}`, error, {
      guildId: ctx.guild?.id,
      userId: ctx.author?.id
    });

    const errorContent = buildEmbedError(command.ownerOnly || command.devOnly
      ? 'An error occurred. Please contact the bot owner.'
      : 'An error occurred while executing this command. Please try again.');

    try {
      await ctx.reply(errorContent);
    } catch (err) {
      try {
        await ctx.followUp(errorContent);
      } catch (err2) {
        logger.error('CMD_EXEC', 'Failed to send error reply', err2);
      }
    }
  }
}

module.exports = { commandExecutor, CommandContext, buildEmbedError };
