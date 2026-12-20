/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app.vue', './components/**/*.{vue,js,ts}', './pages/**/*.vue'],
  theme: {
    extend: {
      colors: { ink: '#090b10', panel: '#121722', line: '#252d3b', accent: '#ff8b45' },
      fontFamily: { sans: ['Vazirmatn', 'Inter', 'Tahoma', 'sans-serif'] },
      boxShadow: { glow: '0 0 45px rgba(255,139,69,.15)' },
    },
  },
  plugins: [],
}