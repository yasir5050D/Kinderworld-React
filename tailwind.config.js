/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFD93D",    // Sun Yellow
        secondary: "#4D96FF",  // Sky Blue
        accent1: "#FF6B6B",    // Coral Red
        accent2: "#6BCB77",    // Leaf Green
        dark: "#2B2B2B",       // Dark Gray
      },
      fontFamily: {
        fredoka: ["Fredoka", "cursive"],
        inter: ["Inter", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
        "maven-pro": ["Maven Pro", "sans-serif"],
      },
    },
  },
  plugins: [],
}
