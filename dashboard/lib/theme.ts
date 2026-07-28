export const theme = {
  colors: {
    background: '#05070a',
    surface: 'rgba(255, 255, 255, 0.05)',
    surfaceHover: 'rgba(255, 255, 255, 0.08)',
    border: 'rgba(255, 255, 255, 0.1)',
    borderActive: 'rgba(0, 200, 83, 0.5)',
    primary: '#00c853',
    primaryHover: '#00e676',
    primaryActive: '#00a844',
    primaryDim: 'rgba(0, 200, 83, 0.15)',
    success: '#00e676',
    danger: '#ff1744',
    warning: '#ffab00',
    neutral: '#546e7a',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textMuted: 'rgba(255, 255, 255, 0.4)',
    glassBg: 'rgba(255, 255, 255, 0.03)',
    glassBorder: 'rgba(255, 255, 255, 0.08)',
    glassGlow: 'rgba(0, 200, 83, 0.08)'
  },
  blur: {
    panel: '24px',
    subtle: '12px',
    strong: '48px'
  },
  radii: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px'
  },
  shadows: {
    panel: '0 8px 32px rgba(0, 0, 0, 0.4)',
    glow: '0 0 20px rgba(0, 200, 83, 0.15)',
    glowStrong: '0 0 40px rgba(0, 200, 83, 0.3)'
  }
} as const;

export type Theme = typeof theme;
