/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // All React files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // Blue
        secondary: "#16a34a", // Green
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};