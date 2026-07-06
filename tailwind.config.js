/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050506",
        carbon: "#0b0b0d",
        graphite: "#121216",
        champagne: "#f6d88b",
        aureate: "#c79d43",
        ember: "#7c5a25",
        porcelain: "#f7f2e8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        aureate: "0 24px 90px rgba(199, 157, 67, 0.2)",
        glass: "inset 0 1px 0 rgba(255,255,255,.12), 0 20px 80px rgba(0,0,0,.35)",
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgba(246,216,139,.85), transparent)",
      },
    },
  },
  plugins: [],
};
