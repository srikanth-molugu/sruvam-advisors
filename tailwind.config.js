/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#ec4899",
          purple: "#8b5cf6",
          indigo: "#6366f1",
        },
        surface: "#FFF7F5",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(to right, #ec4899, #8b5cf6, #6366f1)",
        "soft-gradient":
          "linear-gradient(to bottom right, #fff1f2, #fff7ed, #f5f3ff)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.05)",
        glow: "0 10px 30px rgba(236, 72, 153, 0.2)",
      },
    },
  },
  plugins: [],
};