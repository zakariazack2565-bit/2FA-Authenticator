/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080B12",
        navy: {
          950: "#0A0E17",
          900: "#0D1320",
          850: "#11192A",
          800: "#162033",
          700: "#1E2B44",
          600: "#2A3A57"
        },
        crimson: {
          DEFAULT: "#F43F5E",
          400: "#FB5C74",
          500: "#F43F5E",
          600: "#E12D4A",
          700: "#BE1E3A"
        },
        emerald: {
          400: "#34D399",
          500: "#10B981",
          600: "#059669"
        },
        gold: {
          300: "#FDE68A",
          400: "#FBBF24",
          500: "#F59E0B"
        }
      },
      fontFamily: {
        sans: [
          '"Segoe UI"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif"
        ],
        mono: [
          '"Cascadia Code"',
          '"JetBrains Mono"',
          '"SFMono-Regular"',
          "Consolas",
          '"Liberation Mono"',
          '"Courier New"',
          "monospace"
        ]
      },
      boxShadow: {
        "cyber-card": "0 20px 60px -24px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
        "crimson-glow": "0 0 28px -4px rgba(244, 63, 94, 0.45)",
        "emerald-glow": "0 0 24px -4px rgba(16, 185, 129, 0.4)",
        "gold-glow": "0 0 36px -4px rgba(251, 191, 36, 0.45)"
      }
    }
  },
  plugins: []
};
