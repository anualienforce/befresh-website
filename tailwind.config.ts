import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ============================================
      // COLORS
      // ============================================
      colors: {
        primary: {
          blue: '#1E4DB7',
          green: '#2FA84F',
        },
        secondary: {
          lightBlue: '#8FB9F5',
        },
        neutral: {
          bg: '#F8FAFC',
          white: '#FFFFFF',
          border: '#E2E8F0',
        },
        text: {
          heading: '#0F172A',
          body: '#475569',
          light: '#94A3B8',
        },
      },

      // ============================================
      // TYPOGRAPHY
      // ============================================
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        hero: ['48px', { lineHeight: '1.4', fontWeight: '700' }],
        h1: ['32px', { lineHeight: '1.4', fontWeight: '600' }],
        h2: ['20px', { lineHeight: '1.5', fontWeight: '500' }],
        base: ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        sm: ['14px', { lineHeight: '1.5', fontWeight: '400' }],
      },

      // ============================================
      // SPACING (8px base unit)
      // ============================================
      spacing: {
        xs: '8px',
        sm: '16px',
        md: '24px',
        lg: '32px',
        xl: '48px',
        xxl: '64px',
      },

      // ============================================
      // BORDER RADIUS
      // ============================================
      borderRadius: {
        button: '10px',
        card: '16px',
        input: '8px',
      },

      // ============================================
      // SHADOWS
      // ============================================
      boxShadow: {
        card: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        cardHover: '0px 8px 16px rgba(0, 0, 0, 0.08)',
      },

      // ============================================
      // MAX WIDTH / CONTAINER
      // ============================================
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};

export default config;
