/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          100: '#FFF3E0',
          500: '#FF9800',
          600: '#F57C00',
          800: '#E65100',
        },
        maroon: {
          500: '#A52A2A',
          800: '#800000',
          900: '#5D0000',
        },
        gold: {
          100: '#FFF9C4',
          400: '#FFEE58',
          500: '#FFD700',
          600: '#FBC02D',
        },
        sand: {
          50: '#FFFDE7',
          100: '#FFF8E1',
          200: '#FFECB3',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'mandala-pattern': "url('https://www.transparenttextures.com/patterns/arabesque.png')", // Subtle texture
      }
    },
  },
  plugins: [],
};
