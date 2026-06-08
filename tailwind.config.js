/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dailan: "#163f4c",
        cangqing: "#4e8a87",
        tianqing: "#b8dfe2",
        yuebai: "#f4f1e8",
        ailv: "#dbe8d1",
        douqing: "#8eb7a5",
        piaose: "#97cfd2",
        biluo: "#7ab7c8",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(22, 63, 76, 0.12)",
        glow: "0 18px 80px rgba(151, 207, 210, 0.18)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
