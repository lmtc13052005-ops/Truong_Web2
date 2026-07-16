/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
          sans: ['Inter', 'sans-serif'],
      },
      colors: {
          tech: {
              dark: '#0f172a', // Slate 900
              primary: '#f87171', // Red 400
              accent: '#8b5cf6', // Violet 500
              success: '#10b981', // Emerald 500
              warning: '#f59e0b', // Amber 500
              danger: '#ef4444', // Red 500
              bg: '#f8fafc' // Slate 50
          }
      }
    },
  },
  plugins: [],
}
