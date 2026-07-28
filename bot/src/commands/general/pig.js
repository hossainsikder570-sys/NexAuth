const config = require('../../config');

const pigs = [
  '🐷',
  '🐖',
  '🐽',
  '      ___\n    //   \\\\\n   ((     ))\n    \\\\___//\n   /     \\\\\n  | () () |\n   \\\\  ^  //\n    |||||\n    |||||'
];

module.exports = {
  name: 'pig',
  description: 'Get a cute pig',
  category: 'general',
  ownerOnly: false,
  devOnly: false,
  cooldown: 3,

  slash: {
    options: []
  },

  prefix: {
    aliases: ['piggy', 'oink']
  },

  async execute(ctx) {
    const pig = pigs[Math.floor(Math.random() * pigs.length)];

    await ctx.reply({
      embeds: [{
        color: config.colors.primary,
        description: pig
      }]
    });
  }
};
