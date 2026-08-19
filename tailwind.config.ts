import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        // TEAM brand palette ONLY: deep navy + white + TEAM red.
        navy: {
          DEFAULT: "#0B1230",
          950: "#060B20",
          900: "#0B1230",
          800: "#131B3F",
          700: "#1A2450",
          600: "#243266",
        },
        red: {
          DEFAULT: "#E5322D",
          dark: "#C42722",
          light: "#FF6B61",
        },
        paper: {
          DEFAULT: "#F5F6FA",
          dark: "#E9ECF5",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui"  , "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.28em",
      },
    },
  },
  plugins: [],
};

export default config;
