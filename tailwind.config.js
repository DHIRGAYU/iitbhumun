/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep forest greens taken from the 15th edition poster
        forest: {
          950: '#06130d',
          900: '#0a1c15',
          800: '#0f271d',
          700: '#163628',
          600: '#1f4a37',
          500: '#2b6049',
        },
        // Aged paper / newsprint creams
        paper: {
          50: '#f7f2e6',
          100: '#efe6d1',
          200: '#e3d5b4',
          300: '#cfbb8e',
          400: '#b49f6f',
          500: '#8f7c52',
        },
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      maxWidth: {
        page: '78rem',
      },
    },
  },
  plugins: [],
};
