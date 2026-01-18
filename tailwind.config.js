/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nature-white': '#fefefe',
        'nature-light-green': '#e8f5e9',
        'nature-sky-blue': '#e3f2fd',
        'nature-forest': '#2e7d32',
        'nature-accent': '#4caf50',
      },
    },
  },
  plugins: [],
}