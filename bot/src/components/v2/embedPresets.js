const { EmbedBuilder, time, TimestampStyles } = require('discord.js');
const config = require('../../config');
const emoji = require('../../emoji');

function footer(text) {
  return { text: `${text || config.bot.name}`, iconURL: null };
}

const presets = {
  success(description, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.success)
      .setDescription(`${emoji.success} ${description}`);

    if (options.title) embed.setTitle(options.title);
    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  },

  error(description, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.danger)
      .setDescription(`${emoji.failure} ${description}`);

    if (options.title) embed.setTitle(options.title);
    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  },

  warning(description, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.warning)
      .setDescription(`${emoji.warning} ${description}`);

    if (options.title) embed.setTitle(options.title);
    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  },

  info(description, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setDescription(`ℹ️ ${description}`);

    if (options.title) embed.setTitle(options.title);
    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  },

  neutral(description, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.neutral)
      .setDescription(description);

    if (options.title) embed.setTitle(options.title);
    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  },

  verification(options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(`${emoji.shield} ${options.title || 'Verification Required'}`)
      .setDescription(options.description || 'Complete the steps below to verify.');

    if (options.fields) embed.addFields(options.fields);
    if (options.image) embed.setImage(options.image);
    if (options.thumbnail) embed.setThumbnail(options.thumbnail);
    embed.setFooter(footer('NexAuth • Verification'));

    return embed;
  },

  passport(userId, passportData, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(`${emoji.passport} Passport — ${passportData.verificationId || 'Unknown'}`)
      .setDescription(options.description || `Verified identity for <@${userId}>`)
      .addFields(
        { name: 'User ID', value: userId, inline: true },
        { name: 'Status', value: passportData.status || 'active', inline: true },
        { name: 'Verified', value: passportData.verifiedAt ? `<t:${Math.floor(new Date(passportData.verifiedAt).getTime() / 1000)}:R>` : 'Unknown', inline: true }
      );

    if (passportData.risk) {
      const riskEmoji = passportData.risk === 'low' ? emoji.risk_low : passportData.risk === 'medium' ? emoji.risk_medium : emoji.risk_high;
      embed.addFields({ name: 'Risk Level', value: `${riskEmoji} ${passportData.risk}`, inline: true });
    }

    if (options.guildName) embed.setFooter(footer(`NexAuth • ${options.guildName}`));
    else embed.setFooter(footer());

    return embed;
  },

  list(title, items, options = {}) {
    const embed = new EmbedBuilder()
      .setColor(options.color || config.colors.primary)
      .setTitle(title)
      .setDescription(items.map((item, i) => `${i + 1}. ${item}`).join('\n'));

    if (options.footer) embed.setFooter({ text: options.footer });
    else embed.setFooter(footer());
    if (options.timestamp) embed.setTimestamp();

    return embed;
  }
};

module.exports = presets;
