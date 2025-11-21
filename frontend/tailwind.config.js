/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9edff',
          200: '#b7dcff',
          300: '#84c2ff',
          400: '#4ea0ff',
          500: '#1b7fff',
          600: '#0c63db',
          700: '#0b4fb1',
          800: '#0e448f',
          900: '#112f62',
        },
      },
      boxShadow: {
        card: '0 10px 25px -15px rgba(15, 23, 42, 0.4)',
      },
    },
  },
  plugins: [],
};

