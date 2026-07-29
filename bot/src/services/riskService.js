const logger = require('../utils/logger');

async function evaluate(member) {
  const riskFactors = [];
  let score = 0;

  const accountAge = Date.now() - member.user.createdAt.getTime();
  const accountAgeDays = Math.floor(accountAge / (1000 * 60 * 60 * 24));

  if (accountAgeDays < 1) {
    score += 40;
    riskFactors.push('account_less_than_1_day');
  } else if (accountAgeDays < 7) {
    score += 25;
    riskFactors.push('account_less_than_1_week');
  } else if (accountAgeDays < 30) {
    score += 10;
    riskFactors.push('account_less_than_1_month');
  }

  if (!member.user.avatar) {
    score += 15;
    riskFactors.push('no_avatar');
  }

  const username = member.user.username.toLowerCase();
  if (/[a-z]{6,}\d{2,}$/i.test(username) || /^user[._-]?\d+$/i.test(username) || /\d{4,}$/.test(username)) {
    score += 10;
    riskFactors.push('suspicious_username_pattern');
  }

  if (/^[a-zA-Z0-9]+$/.test(username) && username.length > 12) {
    score += 5;
    riskFactors.push('alphanumeric_long_username');
  }

  let level;
  if (score >= 40) level = 'high';
  else if (score >= 15) level = 'medium';
  else level = 'low';

  const result = { level, score, accountAgeDays, riskFactors };

  logger.debug('RISK', `Risk evaluation for ${member.id}: ${level} (score: ${score})`);

  return result;
}

module.exports = { evaluate };
