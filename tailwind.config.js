/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#08090c',
        charcoal: '#101218',
        gold: {
          100: '#f7ecd0',
          200: '#ecd79e',
          300: '#e0be70',
          400: '#d4af6a',
          500: '#b89046',
          600: '#9a7228',
          700: '#7a571c',
        },
        slateInk: '#0f172a',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'grid-drift': 'gridDrift 24s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        gridDrift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '64px 64px' },
        },
      },
    },
  },
  plugins: [],
};
