/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fortune-pink': '#FF6B9D',
        'fortune-orange': '#FFA07A',
        'fortune-purple': '#C084FC',
        'fortune-blue': '#60A5FA',
        'fortune-gold': '#FCD34D',
        'fortune-amber': '#F59E0B',
      },
    },
  },
  plugins: [],
}
