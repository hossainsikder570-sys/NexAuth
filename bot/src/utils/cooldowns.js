const config = require('../config');

class CooldownManager {
  constructor() {
    this.cooldowns = new Map();
  }

  check(userId, commandName) {
    const key = `${userId}:${commandName}`;
    const now = Date.now();
    const entry = this.cooldowns.get(key);

    if (entry && now < entry) {
      return Math.ceil((entry - now) / 1000);
    }

    return 0;
  }

  set(userId, commandName, seconds) {
    const key = `${userId}:${commandName}`;
    const cooldown = (seconds || config.limits.cooldownSeconds) * 1000;
    this.cooldowns.set(key, Date.now() + cooldown);

    setTimeout(() => this.cooldowns.delete(key), cooldown);
  }
}

module.exports = new CooldownManager();
