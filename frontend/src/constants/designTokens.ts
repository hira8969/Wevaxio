/**
 * Centralized WEVAXIO Design Token Configuration.
 *
 * Single source of truth for original palette values, typography, spacing,
 * radii, shadows, and motion presets. CSS custom properties in
 * `src/styles/tokens.css` mirror these values for Tailwind & utility classes.
 */

export const WEVAXIO_DESIGN_TOKENS = {
  colors: {
    obsidian: {
      950: '#050508',
      900: '#090A10',
      850: '#0E1019',
      800: '#141624',
    },
    space: {
      950: '#130B2E',
      900: '#1B1142',
      800: '#2A1B66',
    },
    electric: {
      400: '#60A5FA',
      500: '#2563EB',
      600: '#1D4ED8',
      cyan: '#38BDF8',
    },
    lavender: {
      300: '#D8B4FE',
      400: '#C084FC',
      500: '#A855F7',
      600: '#7C3AED',
    },
    softwhite: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
    },
    light: {
      canvas: '#F8FAFC',
      canvasAlt: '#F1F5F9',
      surface: '#FFFFFF',
      elevated: '#EEF2FF',
      text: '#0B0D17',
      textSecondary: '#334155',
      textMuted: '#475569',
      textSubtle: '#64748B',
      accent: '#2563EB',
      lavender: '#7C3AED',
    },
    dark: {
      canvas: '#050508',
      canvasAlt: '#07080E',
      surface: '#0A0B12',
      elevated: '#111320',
      text: '#F8FAFC',
      textSecondary: '#CBD5E1',
      textMuted: '#94A3B8',
      textSubtle: '#64748B',
      accent: '#38BDF8',
      lavender: '#C084FC',
    },
  },
  typography: {
    displayFont: '"Space Grotesk", system-ui, sans-serif',
    bodyFont: '"Plus Jakarta Sans", system-ui, sans-serif',
    monoFont: '"JetBrains Mono", ui-monospace, monospace',
  },
  spacing: {
    containerMaxWidth: '84rem',
    sectionPaddingY: '5rem',
  },
  radius: {
    control: '0.75rem',
    xl: '14px',
    card: '18px',
    hero: '24px',
  },
  shadows: {
    lightPanel: '0 10px 30px -15px rgba(15, 23, 42, 0.12)',
    darkPanel: '0 20px 45px -20px rgba(0, 0, 0, 0.65)',
  },
  motion: {
    fastMs: 160,
    standardMs: 240,
    easeOut: [0.22, 1, 0.36, 1] as const,
  },
} as const;

export type WevaxioDesignTokens = typeof WEVAXIO_DESIGN_TOKENS;

