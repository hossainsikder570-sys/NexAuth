function createButton(label, customId, style, options = {}) {
  const b = { type: 2, style, custom_id: customId, label };
  if (options.disabled) b.disabled = true;
  return b;
}

const presets = {
  primary(label, customId, options = {}) {
    return createButton(label, customId, 1, options);
  },

  success(label, customId, options = {}) {
    return createButton(label, customId, 3, options);
  },

  danger(label, customId, options = {}) {
    return createButton(label, customId, 4, options);
  },

  secondary(label, customId, options = {}) {
    return createButton(label, customId, 2, options);
  },

  link(label, url, options = {}) {
    const b = { type: 2, style: 5, label, url };
    if (options.disabled) b.disabled = true;
    return b;
  },

  verify(sessionId, options = {}) {
    return createButton(options.label || 'Verify', `verify:click:${sessionId}`, 3, options);
  },

  cancel(sessionId, options = {}) {
    return createButton(options.label || 'Cancel', `verify:cancel:${sessionId}`, 4, options);
  },

  row(...components) {
    return { type: 1, components: components.filter(Boolean) };
  },

  rows(rows) {
    return rows.map(r => ({ type: 1, components: r.filter(Boolean) }));
  }
};

module.exports = presets;
