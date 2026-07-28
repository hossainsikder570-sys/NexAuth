const crypto = require('crypto');

const wordPool = [
  'shield', 'verify', 'nexus', 'guard', 'token', 'badge',
  'cipher', 'vault', 'sigil', 'crest', 'glyph', 'rune',
  'prism', 'blade', 'forge', 'watch', 'pulse', 'quantum'
];

function generate() {
  const word = wordPool[crypto.randomInt(0, wordPool.length)];
  const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');

  return {
    question: `Unscramble the word: **${scrambled}**`,
    answer: word.toLowerCase()
  };
}

module.exports = { generate };
