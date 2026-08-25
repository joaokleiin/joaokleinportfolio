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
          primary: "#060609",
          secondary: "#0A0A12",
          card: "#0E0E18",
          "card-hover": "#12121F"
        },
        brand: {
          blue: "#3B82F6",
          "blue-bright": "#60A5FA",
          "blue-dim": "#1D4ED8",
          purple: "#7C3AED",
          glow: "rgba(59, 130, 246, 0.18)",
          "glow-strong": "rgba(59, 130, 246, 0.35)"
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#94A3B8",
          muted: "#475569"
        },
        neon: {
          border: "rgba(59, 130, 246, 0.25)",
          "border-hover": "rgba(96, 165, 250, 0.6)",
          "border-glow": "rgba(59, 130, 246, 0.4)"
        }
      },
      boxShadow: {
        "neon-sm": "0 0 12px rgba(59, 130, 246, 0.25)",
        "neon-md": "0 0 24px rgba(59, 130, 246, 0.35), 0 0 48px rgba(59, 130, 246, 0.15)",
        "neon-lg": "0 0 40px rgba(59, 130, 246, 0.4), 0 0 80px rgba(59, 130, 246, 0.2)",
        "neon-xl": "0 0 60px rgba(59, 130, 246, 0.5), 0 0 120px rgba(59, 130, 246, 0.25)",
        card: "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset",
        "card-hover": "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.3)"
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
