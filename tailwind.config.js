/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        dyslexia: ["Verdana", "Arial", "sans-serif"],
      },
      colors: {
        primary: "#5B5BD6",
        accent: "#14B8A6",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      boxShadow: {
        soft: "0 18px 60px -28px rgba(15, 23, 42, 0.35)",
        lift: "0 16px 36px -20px rgba(91, 91, 214, 0.55)",
      },
    },
  },
  plugins: [],
};
