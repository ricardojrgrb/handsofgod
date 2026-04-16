/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
        sans: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      colors: {
        terminal: {
          bg: '#000000',
          'bg-dark': '#0a0a0a',
          'bg-light': '#1a1a1a',
          text: '#22c55e',
          'text-dim': '#16a34a',
          'text-bright': '#4ade80',
          border: '#22c55e30',
          'border-active': '#22c55e',
          accent: '#fbbf24',
        },
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        }
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      animation: {
        'pulse-green': 'pulse-green 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink': 'blink 1s step-start infinite',
      },
      keyframes: {
        'pulse-green': {
          '0%, 100%': {
            opacity: 1,
            textShadow: '0 0 10px #22c55e',
          },
          '50%': {
            opacity: .7,
            textShadow: '0 0 20px #22c55e, 0 0 30px #22c55e',
          },
        },
        blink: {
          '0%, 50%': { opacity: 1 },
          '51%, 100%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}