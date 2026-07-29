const util = require('util');

const levels = {
  INFO: { label: '[INFO]', color: '\x1b[36m' },
  WARN: { label: '[WARN]', color: '\x1b[33m' },
  ERROR: { label: '[ERROR]', color: '\x1b[31m' },
  DEBUG: { label: '[DEBUG]', color: '\x1b[35m' },
  DATABASE: { label: '[DATABASE]', color: '\x1b[34m' },
  API: { label: '[API]', color: '\x1b[32m' },
  WEBHOOK: { label: '[WEBHOOK]', color: '\x1b[37m' },
  SHARD: { label: '[SHARD]', color: '\x1b[38;5;208m' }
};

const reset = '\x1b[0m';

const isDev = process.env.NODE_ENV === 'development';

function timestamp() {
  return new Date().toISOString();
}

function write(level, message, meta) {
  const tag = `${level.color}${level.label}${reset}`;
  const ts = `\x1b[90m${timestamp()}${reset}`;
  const metaStr = meta ? ` ${util.inspect(meta, { colors: true, depth: 3 })}` : '';
  console.log(`${ts} ${tag} ${message}${metaStr}`);
}

const logger = {
  info(scope, message, meta) {
    write(levels.INFO, `[${scope}] ${message}`, meta);
  },
  warn(scope, message, meta) {
    write(levels.WARN, `[${scope}] ${message}`, meta);
  },
  error(scope, message, error, meta) {
    const errStr = error ? `\n${isDev ? error.stack : error.message || error}` : '';
    write(levels.ERROR, `[${scope}] ${message}${errStr}`, meta);
  },
  debug(scope, message, meta) {
    if (!isDev) return;
    write(levels.DEBUG, `[${scope}] ${message}`, meta);
  },
  database(message, meta) {
    write(levels.DATABASE, message, meta);
  },
  api(message, meta) {
    write(levels.API, message, meta);
  },
  webhook(message, meta) {
    write(levels.WEBHOOK, message, meta);
  },
  shard(shardId, message, meta) {
    write(levels.SHARD, `[Shard ${shardId}] ${message}`, meta);
  }
};

module.exports = logger;
