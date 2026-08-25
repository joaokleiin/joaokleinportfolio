import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#08080C",
          secondary: "#0E0E14",
          card: "#111118"
        },
        brand: {
          blue: "#4F8EF7",
          purple: "#7C3AED",
          glow: "rgba(79, 142, 247, 0.15)"
        },
        text: {
          primary: "#FAFAFA",
          secondary: "#71717A",
          muted: "#3F3F46"
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          hover: "rgba(79, 142, 247, 0.3)"
        }
      },
      boxShadow: {
        glow: "0 0 70px rgba(79, 142, 247, 0.18)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"]
      }
    }
  },
  plugins: []
};

export default config;
