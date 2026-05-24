/**
 * Theme definitions for CountdownTimer.
 *
 * Each theme returns a flat object of CSS custom properties that are applied
 * as inline `style` on the root element, letting CSS cascade from them.
 */

const THEMES = {
  dark: {
    '--cdt-bg':          '#0a0a0f',
    '--cdt-surface':     '#13131a',
    '--cdt-border':      'rgba(255,255,255,0.07)',
    '--cdt-accent':      '#e8ff3c',
    '--cdt-accent2':     '#ff6b35',
    '--cdt-text':        '#f0f0f0',
    '--cdt-muted':       'rgba(255,255,255,0.38)',
    '--cdt-stripe':      'rgba(232,255,60,0.7)',
  },
  light: {
    '--cdt-bg':          '#f5f4f0',
    '--cdt-surface':     '#ffffff',
    '--cdt-border':      'rgba(0,0,0,0.08)',
    '--cdt-accent':      '#1a1a2e',
    '--cdt-accent2':     '#e8502a',
    '--cdt-text':        '#1a1a1a',
    '--cdt-muted':       'rgba(0,0,0,0.42)',
    '--cdt-stripe':      'rgba(26,26,46,0.7)',
  },
  neon: {
    '--cdt-bg':          '#050510',
    '--cdt-surface':     '#0e0e1f',
    '--cdt-border':      'rgba(100,200,255,0.15)',
    '--cdt-accent':      '#00f5ff',
    '--cdt-accent2':     '#ff00aa',
    '--cdt-text':        '#e0f0ff',
    '--cdt-muted':       'rgba(100,160,200,0.55)',
    '--cdt-stripe':      'rgba(0,245,255,0.7)',
    '--cdt-digit-glow':  '0 0 20px rgba(0,245,255,0.5), 0 0 40px rgba(0,245,255,0.2)',
  },
  ember: {
    '--cdt-bg':          '#120800',
    '--cdt-surface':     '#1e0e04',
    '--cdt-border':      'rgba(255,120,30,0.15)',
    '--cdt-accent':      '#ff9500',
    '--cdt-accent2':     '#ff3b3b',
    '--cdt-text':        '#fff4e6',
    '--cdt-muted':       'rgba(255,160,80,0.45)',
    '--cdt-stripe':      'rgba(255,149,0,0.7)',
  },
};

/**
 * Returns a style object (CSS custom properties) for the given theme name.
 * If `accentColor` is provided it overrides `--cdt-accent`.
 *
 * @param {string} theme       — one of 'dark' | 'light' | 'neon' | 'ember'
 * @param {string} accentColor — optional CSS colour string
 * @returns {object}
 */
export function getTheme(theme, accentColor) {
  const base = THEMES[theme] || THEMES.dark;
  const merged = { ...base };
  if (accentColor) merged['--cdt-accent'] = accentColor;
  return merged;
}

export const THEME_NAMES = Object.keys(THEMES);
