/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amber: {
          500: '#FF5722',
          600: '#E64A19',
        },
        saffron: {
          400: '#FFC107',
          500: '#FFB300',
        },
        dark: {
          base: '#0F0F12',
          card: '#18181F',
          border: '#282832',
        }
      }
    },
  },
  plugins: [],
}
