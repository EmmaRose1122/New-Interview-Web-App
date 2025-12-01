/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#00204a', // Deep Blue
        'brand-gold': '#d4af37', // Gold
      }
    },
  },
  plugins: [],
}
