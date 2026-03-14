import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kumi: {
          yellow: "#FFD93D",
          "yellow-dark": "#E5C235",
          blue: "#4FC3F7",
          "blue-dark": "#0288D1",
          green: "#69F0AE",
          "green-dark": "#00C853",
          coral: "#FF6B6B",
          "coral-dark": "#E53935",
          purple: "#CE93D8",
          "purple-dark": "#8E24AA",
          bg: "#FFFBF0",
          card: "#FFFFFF",
          text: "#1A1A2E",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Nunito", "Comic Sans MS", "cursive"],
        body: ["var(--font-body)", "Nunito", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "kumi-sm": "0 4px 0 0 rgba(0,0,0,0.15)",
        kumi: "0 6px 0 0 rgba(0,0,0,0.15)",
        "kumi-lg": "0 8px 0 0 rgba(0,0,0,0.2)",
        "kumi-card": "0 4px 20px rgba(0,0,0,0.08)",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        pop: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
          "100%": { transform: "scale(1)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        wiggle: "wiggle 0.5s ease-in-out",
        pop: "pop 0.3s ease-in-out",
        "slide-up": "slide-up 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "bounce-in": "bounce-in 0.5s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
