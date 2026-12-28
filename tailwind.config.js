/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f3f6fa',
          100: '#e4ebf4',
          200: '#c5d5e8',
          300: '#9ab5d3',
          400: '#6a8db8',
          500: '#48709e',
          600: '#385881',
          700: '#2d4768',
          800: '#263d58',
          900: '#1b2d44',
          950: '#0d1a2b',
        },
        obsidian: {
          700: '#111b2b',
          800: '#0b1422',
          900: '#070e19',
          950: '#04070e',
        },
        cyan: {
          neon: '#22e4ff',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'grid-pan': 'grid-pan 24s linear infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'float-slower': 'float-slower 13s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
      },
      keyframes: {
        'grid-pan': {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '64px 64px, 64px 64px' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(22px) rotate(-4deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(34, 228, 255, 0.35), 0 0 64px rgba(34, 228, 255, 0.15)',
        'glow-amber': '0 0 24px rgba(245, 158, 11, 0.4), 0 0 64px rgba(245, 158, 11, 0.18)',
        'elevated': '0 24px 48px -12px rgba(0, 0, 0, 0.65), 0 8px 16px -8px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
