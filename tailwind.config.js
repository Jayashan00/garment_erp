/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F3EE',
        stone: { 400: '#8f8a84', 500: '#6b655f', 600: '#55504b' },
        ink: { 700: '#2A4F48', 800: '#1E3D37', 900: '#16302B' },
        brand: { 50: '#FDF3EA', 100: '#FAE3CF', 500: '#D9641E', 600: '#BF5315', 700: '#9C4311' },
      },
      fontSize: {
        xs: ['0.82rem', { lineHeight: '1.25rem' }],
        sm: ['0.92rem', { lineHeight: '1.4rem' }],
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Sinhala"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
