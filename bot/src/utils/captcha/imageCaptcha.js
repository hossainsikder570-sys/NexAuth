const crypto = require('crypto');

async function generate() {
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();

  return {
    question: 'Please type the characters shown in the captcha image.',
    answer: code,
    imageUrl: `https://api.nexauth.dev/captcha/generate?code=${code}`
  };
}

module.exports = { generate };
