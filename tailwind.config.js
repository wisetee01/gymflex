/** @type {import('tailwindcss').Config} */
module.exports = {
darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ff0000", // Example primary color
      },
    },
  },
  plugins: [],
};