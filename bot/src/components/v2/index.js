const IS_COMPONENTS_V2 = 1 << 15;

const SPACING_MAP = {
  small: 1,
  medium: 2,
  large: 3,
  1: 1,
  2: 2,
  3: 3
};

function container(components, accentColor) {
  return {
    type: 17,
    components,
    ...(accentColor ? { accent_color: accentColor } : {})
  };
}

function section(components, accessory) {
  const s = { type: 9, components };
  if (accessory) s.accessory = accessory;
  return s;
}

function textDisplay(content) {
  return { type: 10, content };
}

function separator(spacing, divider) {
  const spacingInt = typeof spacing === 'number' ? spacing : (SPACING_MAP[spacing] || 1);
  return { type: 14, spacing: spacingInt, divider: divider !== false };
}

function actionRow(components) {
  return { type: 1, components: components.filter(Boolean) };
}

function replyPayload(containers, options = {}) {
  const payload = {
    components: containers,
    flags: IS_COMPONENTS_V2
  };
  if (options.ephemeral) payload.flags |= 64;
  if (options.content) payload.content = options.content;
  return payload;
}

module.exports = {
  IS_COMPONENTS_V2,
  container,
  section,
  textDisplay,
  separator,
  actionRow,
  replyPayload,
  button: require('./buttonPresets'),
  embed: require('./embedPresets')
};
