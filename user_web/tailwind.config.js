/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryAmber: '#FF5722',
        secondaryGold: '#FFB300',
        darkBase: '#0F0F12',
        darkCard: '#18181F',
        darkBorder: '#282832'
      }
    },
  },
  plugins: [],
}
