import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        wvx: {
          canvas: 'var(--wvx-canvas)',
          'canvas-alt': 'var(--wvx-canvas-alt)',
          surface: 'var(--wvx-surface)',
          elevated: 'var(--wvx-elevated)',
          input: 'var(--wvx-input)',
          text: 'var(--wvx-text)',
          secondary: 'var(--wvx-text-secondary)',
          muted: 'var(--wvx-text-muted)',
          subtle: 'var(--wvx-text-subtle)',
          border: 'var(--wvx-border)',
          'border-strong': 'var(--wvx-border-strong)',
          accent: 'var(--wvx-accent)',
          lavender: 'var(--wvx-lavender)',
        },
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
        },
        softwhite: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
        '3xl': '24px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
