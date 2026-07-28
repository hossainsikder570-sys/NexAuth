const { existsSync, readFileSync } = require('fs');
const { join } = require('path');
const logger = require('../utils/logger');

const EMOJI_ASSETS_DIR = join(__dirname, '../../assets/emojis');

const emojiSources = [
  '<:green_tick:1438830396220510318>',
  '<:cross:1425829792392937504>',
  '<a:Loading:1465064843450253333>',
  '<a:Loading_Green:1467921953275908256>',
  '<:verified:1450874709183823982>',
  '<:Unverified:1262689611524870145>',
  '<a:Shield:1426625065344176190>',
  '<a:white_warning:1529706323459964928>',
  '<a:cosmic_arrow:1450881185248051301>',
  '<:dott:1465278177105678429>'
];

const emojiKeyMap = {
  green_tick: 'success',
  cross: 'failure',
  Loading: 'pending',
  Loading_Green: 'loading',
  verified: 'verified',
  Unverified: 'unverified',
  Shield: 'shield',
  white_warning: 'warning',
  cosmic_arrow: 'arrowRight',
  dott: 'dot'
};

function parseEmojiCode(code) {
  const match = code.match(/^<(a)?:(\w+):(\d+)>$/);
  if (!match) return null;
  return {
    animated: match[1] === 'a',
    name: match[2],
    id: match[3]
  };
}

class EmojiManager {
  constructor(client) {
    this.client = client;
    this.emojiMap = new Map();
    this.initialized = false;
  }

  async initialize() {
    try {
      const application = this.client.application;
      if (!application) {
        logger.warn('EMOJI', 'Application not available, skipping emoji setup');
        this.useFallbacks();
        return;
      }

      await application.emojis.fetch();
      logger.info('EMOJI', `Fetched ${application.emojis.cache.size} existing application emojis`);

      for (const code of emojiSources) {
        const parsed = parseEmojiCode(code);
        if (!parsed) continue;

        const key = emojiKeyMap[parsed.name];
        if (!key) continue;

        const existing = application.emojis.cache.find(e => e.name === parsed.name);
        if (existing) {
          this.emojiMap.set(key, `<${parsed.animated ? 'a' : ''}:${existing.name}:${existing.id}>`);
          continue;
        }

        const imageBuffer = await this.fetchFromCdn(parsed);
        if (!imageBuffer) {
          this.emojiMap.set(key, code);
          continue;
        }

        try {
          const created = await application.emojis.create({
            name: parsed.name,
            attachment: imageBuffer
          });
          this.emojiMap.set(key, `<${parsed.animated ? 'a' : ''}:${created.name}:${created.id}>`);
          logger.info('EMOJI', `Created ${parsed.name}`);
        } catch (err) {
          logger.warn('EMOJI', `Failed to create ${parsed.name}: ${err.message}`);
          this.emojiMap.set(key, code);
        }
      }

      this.initialized = true;
      logger.info('EMOJI', `Initialized ${this.emojiMap.size} emojis`);
    } catch (error) {
      logger.error('EMOJI', 'Failed to initialize emojis', error);
      this.useFallbacks();
    }
  }

  async fetchFromCdn(parsed) {
    const filePath = join(EMOJI_ASSETS_DIR, `${emojiKeyMap[parsed.name]}.png`);
    if (existsSync(filePath)) {
      try { return readFileSync(filePath); } catch { return null; }
    }

    const ext = parsed.animated ? 'gif' : 'png';
    const url = `https://cdn.discordapp.com/emojis/${parsed.id}.${ext}`;

    try {
      const { default: fetch } = await import('undici');
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const buffer = Buffer.from(await resp.arrayBuffer());
      return buffer;
    } catch {
      try {
        const https = require('https');
        return await new Promise((resolve) => {
          https.get(url, (res) => {
            if (res.statusCode !== 200) { resolve(null); return; }
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', () => resolve(null));
          }).on('error', () => resolve(null));
        });
      } catch {
        return null;
      }
    }
  }

  useFallbacks() {
    for (const code of emojiSources) {
      const parsed = parseEmojiCode(code);
      if (!parsed) continue;
      const key = emojiKeyMap[parsed.name];
      if (key) this.emojiMap.set(key, code);
    }
    this.initialized = true;
  }

  get(key) {
    return this.emojiMap.get(key) || '•';
  }

  get all() {
    const obj = {};
    for (const [key, value] of this.emojiMap) {
      obj[key] = value;
    }
    return obj;
  }
}

module.exports = EmojiManager;
