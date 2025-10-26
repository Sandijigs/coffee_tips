/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fdf8f3',
          100: '#f7ede3',
          200: '#eed9c4',
          300: '#e4c19d',
          400: '#d7a374',
          500: '#c88556',
          600: '#ba6f4a',
          700: '#9b5840',
          800: '#7d4837',
          900: '#663c2e',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf5',
          200: '#fbf5eb',
          300: '#f9efe0',
          400: '#f5e6ce',
          500: '#f0dab8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'coffee': '0 4px 6px -1px rgba(154, 68, 48, 0.1), 0 2px 4px -1px rgba(154, 68, 48, 0.06)',
        'coffee-lg': '0 10px 15px -3px rgba(154, 68, 48, 0.1), 0 4px 6px -2px rgba(154, 68, 48, 0.05)',
      },
    },
  },
  plugins: [],
}
