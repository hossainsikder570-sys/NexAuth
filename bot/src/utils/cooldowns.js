const config = require('../config');

class CooldownManager {
  constructor() {
    this.cooldowns = new Map();
    // Prune expired entries every 5 minutes to prevent memory leaks
    setInterval(() => this.prune(), 5 * 60 * 1000);
  }

  check(userId, commandName) {
    const key = `${userId}:${commandName}`;
    const now = Date.now();
    const entry = this.cooldowns.get(key);

    if (entry && now < entry) {
      return Math.ceil((entry - now) / 1000);
    }

    if (entry && now >= entry) {
      this.cooldowns.delete(key);
    }

    return 0;
  }

  set(userId, commandName, seconds) {
    const key = `${userId}:${commandName}`;
    const cooldown = (seconds || config.limits.cooldownSeconds) * 1000;
    this.cooldowns.set(key, Date.now() + cooldown);
  }

  prune() {
    const now = Date.now();
    for (const [key, expiresAt] of this.cooldowns.entries()) {
      if (now >= expiresAt) {
        this.cooldowns.delete(key);
      }
    }
  }
}

module.exports = new CooldownManager();
