/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Crimson minimal theme — warm charcoal surfaces, crimson red accent, warm amber signal
        night: {
          950: '#0c0b0d',
          900: '#121114',
          800: '#19171c',
          700: '#232027',
          600: '#2e2a33',
          500: '#3d3844',
          400: '#524b5b',
        },
        line: {
          DEFAULT: '#28242e',
          strong: '#3b3543',
        },
        // crimson accent (kept under the legacy `volt` name so existing pages re-theme)
        volt: {
          DEFAULT: '#e11d48',
          dim: '#be123c',
          deep: '#9f1239',
          ink: '#ffffff',
        },
        ocean: {
          DEFAULT: '#fb7185',
          dim: '#f43f5e',
          deep: '#be123c',
        },
        signal: {
          DEFAULT: '#f59e0b',
          dim: '#d97706',
        },
        bone: {
          DEFAULT: '#f5f3f5',
          muted: '#a8a2ae',
          faint: '#716b78',
        },
        primary: {
          DEFAULT: '#e11d48',
          dark: '#be123c',
          light: '#fda4af',
        },
        accent: {
          DEFAULT: '#f43f5e',
          dark: '#be123c',
          light: '#fb7185',
        },
        secondary: {
          DEFAULT: '#232027',
          dark: '#121114',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #be123c 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(225,29,72,0.14) 0%, rgba(190,18,60,0.08) 100%)',
        'grid-faint': 'linear-gradient(rgba(245,243,245,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,245,0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(225,29,72,0.35), 0 12px 36px -12px rgba(225,29,72,0.45)',
        'glow-sm': '0 0 0 1px rgba(225,29,72,0.28), 0 6px 18px -8px rgba(225,29,72,0.35)',
        'glow-blue': '0 12px 36px -12px rgba(244,63,94,0.45)',
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 16px 40px -28px rgba(0,0,0,0.75)',
        navy: '0 24px 60px -24px rgba(0, 0, 0, 0.85)',
        // legacy aliases
        volt: '0 0 0 1px rgba(225,29,72,0.35), 0 12px 36px -12px rgba(225,29,72,0.45)',
        hard: '0 12px 36px -12px rgba(225,29,72,0.45)',
        'hard-sm': '0 6px 18px -8px rgba(225,29,72,0.35)',
        'hard-white': '0 12px 36px -12px rgba(245,243,245,0.25)',
      },
      animation: {
        ticker: 'ticker 40s linear infinite',
        orbit: 'orbit 18s linear infinite',
        'orbit-rev': 'orbit 26s linear infinite reverse',
        float: 'float 7s ease-in-out infinite',
        pulse2: 'pulse2 2.4s ease-in-out infinite',
        rise: 'rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        blink: 'blink 1.2s steps(2, start) infinite',
        scan: 'scan 6s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.85)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        blink: { to: { visibility: 'hidden' } },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
