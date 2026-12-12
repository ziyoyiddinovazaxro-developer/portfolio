/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pureWhite: "#FFFFFF",
        purpleAccent: "#A855F7",
        purpleDark: "#6D28D9",
        purpleLight: "#EDE9FE",
        skyAccent: "#38BDF8",
        skyDark: "#0284C7",
        skyLight: "#E0F2FE",
        softGray: "#F8FAFC",
        inkDark: "#25213A",
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "zaxro-soft": "0 18px 45px -12px rgba(109, 40, 217, 0.14), 0 8px 20px -8px rgba(2, 132, 199, 0.10)",
        "zaxro-card": "0 24px 60px -15px rgba(37, 33, 58, 0.12), 0 0 0 1px rgba(168, 85, 247, 0.14)",
        "zaxro-glow": "0 0 35px rgba(168, 85, 247, 0.28), 0 0 60px rgba(56, 189, 248, 0.18)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        zaxrotheme: {
          "primary": "#A855F7",
          "secondary": "#38BDF8",
          "accent": "#6D28D9",
          "neutral": "#25213A",
          "base-100": "#FFFFFF",
          "base-200": "#F8FAFC",
          "base-300": "#EDE9FE",
          "info": "#38BDF8",
          "success": "#0284C7",
          "warning": "#A855F7",
          "error": "#6D28D9",
        },
      },
    ],
  },
};
