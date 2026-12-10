/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F3EE',
        ink: { 700: '#2A4F48', 800: '#1E3D37', 900: '#16302B' },
        brand: { 50: '#FDF3EA', 100: '#FAE3CF', 500: '#D9641E', 600: '#BF5315', 700: '#9C4311' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Sinhala"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
