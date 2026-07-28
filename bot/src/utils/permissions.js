const config = require('../config');

function isOwner(memberOrUserId) {
  const id = typeof memberOrUserId === 'string' ? memberOrUserId : memberOrUserId.id;
  return config.bot.ownerIds.includes(id);
}

function isDev(member) {
  return isOwner(member);
}

function canUseCommand(member, command) {
  if (command.ownerOnly && !isOwner(member)) return false;
  if (command.devOnly && !isDev(member)) return false;
  return true;
}

module.exports = { isOwner, isDev, canUseCommand };
