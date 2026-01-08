/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        nikeBlack: "#111111",
        nikeGray: "#757575",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],     // body text
        heading: ["Oswald", "sans-serif"],              // Hero, Categories titles
        accent: ["Montserrat", "sans-serif"],           // Buttons / badges
      },
    },
  },
  plugins: [],
}
