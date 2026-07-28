const config = require('./config');

const fallback = {
  success: '✅',
  failure: '❌',
  pending: '🔄',
  loading: '🔄',
  verified: '✔️',
  unverified: '✖️',
  shield: '🛡️',
  warning: '⚠️',
  arrowRight: '➡️',
  dot: '•',
  passport: '🪪',
  risk_low: '🟢',
  risk_medium: '🟡',
  risk_high: '🔴'
};

let manager = null;

function setManager(mgr) {
  manager = mgr;
}

const handler = {
  get(target, prop) {
    if (prop === 'setManager') return setManager;
    if (manager && manager.initialized && manager.emojiMap.has(prop)) {
      return manager.emojiMap.get(prop);
    }
    return target[prop] || '•';
  }
};

const emoji = new Proxy(fallback, handler);

module.exports = emoji;
