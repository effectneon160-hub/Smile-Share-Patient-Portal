export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#F5F8FA',
          100: '#E7EEF4',
          200: '#CBD9E5',
          300: '#9AB0C4',
          400: '#5E7E99',
          500: '#436580',
          600: '#2C4E68',
          700: '#1C3C55',
          800: '#132E42',
          900: '#0C2132',
        },
        teal: {
          50: '#EAF8FA',
          100: '#D0F0F3',
          200: '#9FE1E8',
          300: '#63CBD6',
          400: '#2FB4C2',
          500: '#17A0AE',
          600: '#0F8290',
          700: '#0C6875',
        },
        mint: {
          50: '#EAFAF1',
          100: '#D2F4E2',
          200: '#A6E9C6',
          300: '#6FD9A4',
          400: '#3CC886',
          500: '#22B473',
          600: '#189460',
          700: '#13754D',
        },
        amber: {
          50: '#FDF6EA',
          100: '#F9E8C7',
          500: '#C9922A',
          600: '#A8761A',
        },
        rose: {
          50: '#FDF0F0',
          100: '#F9D9D9',
          500: '#C0484A',
          600: '#A03638',
        },
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(12,33,50,0.04), 0 10px 30px -18px rgba(12,33,50,0.18)',
        lift: '0 2px 4px rgba(12,33,50,0.05), 0 18px 40px -20px rgba(12,33,50,0.28)',
        inset: 'inset 0 0 0 1px rgba(12,33,50,0.06)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
}
