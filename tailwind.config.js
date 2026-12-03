/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta exclusiva MH Clinic — extraída diretamente do logotipo oficial (#461E2A + #E7D0BC)
        plum: {
          50: '#F7EFF2',
          100: '#EADBE0',
          600: '#6F3647',
          700: '#5A2837',
          800: '#461E2A',
          900: '#31121C',
          950: '#220B12',
        },
        champagne: {
          50: '#FCF9F4',
          100: '#F5ECDF',
          200: '#E7D0BC',
          300: '#D7B99D',
          400: '#C6A98B',
          500: '#AE8E6E',
          600: '#8F7154',
          700: '#72583F',
        },
        alabaster: '#FAF8F5',
        silk: '#F3ECE4',
        sand: '#E8DDD1',
        ink: '#2E1820',
      },
      fontFamily: {
        display: ['"Gilda Display"', 'Georgia', 'serif'],
        brand: ['"Josefin Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        atelier: '0 24px 60px -22px rgba(49, 18, 28, 0.22)',
        'soft-gold': '0 14px 36px -14px rgba(174, 142, 110, 0.26)',
        'card-mh': '0 12px 32px -14px rgba(49, 18, 28, 0.10)',
        'card-mh-hover': '0 22px 46px -14px rgba(49, 18, 28, 0.18)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
