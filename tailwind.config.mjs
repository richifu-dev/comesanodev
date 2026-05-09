/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // Paleta orgánica/editorial
        cream: {
          50: '#fdfbf6',
          100: '#faf5e9',
          200: '#f3ead2',
          300: '#e8d9b0',
        },
        forest: {
          50: '#eef5ee',
          100: '#d6e6d8',
          200: '#aecdb1',
          300: '#7eaf83',
          400: '#558d5d',
          500: '#3d7146',
          600: '#2f5a37',
          700: '#264830',
          800: '#1f3a28',
          900: '#162b1d',
        },
        sage: {
          50: '#f4f6f1',
          100: '#e3e8da',
          200: '#c8d3b8',
          300: '#a5b88e',
          400: '#869c6a',
          500: '#6a8051',
          600: '#52663e',
        },
        terracotta: {
          50: '#fbf0e9',
          100: '#f3d6c2',
          200: '#e7ad8b',
          300: '#d98558',
          400: '#c46939',
          500: '#a8542b',
          600: '#874223',
        },
        ink: {
          50: '#f6f5f1',
          100: '#e6e4dc',
          500: '#3a3a35',
          700: '#22221f',
          900: '#0f0f0d',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        'slow-pulse': 'slowPulse 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowPulse: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
};
