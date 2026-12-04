/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#174c3d",
        leaf: "#2f7156",
        sand: "#f7f2e8",
        clay: "#bd593b",
        ink: "#23352d",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 16px 48px rgba(27, 55, 42, .09)",
      },
    },
  },
  plugins: [],
};
