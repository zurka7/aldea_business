import type { Config } from "tailwindcss";

// Tailwind v4: tokens live in globals.css under @theme. This file declares
// content roots and any future plugin wiring. Keep palette names in sync
// with @theme so editor IntelliSense matches runtime classes.
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        stone: "#1E1C18",
        moss: {
          DEFAULT: "#3D5A3E",
          light: "#4A7A4C",
          glow: "#5B8F5D",
        },
        heather: "#8B6F8E",
        ocean: "#3A6B7E",
        ember: {
          DEFAULT: "#C4734F",
          light: "#D4845F",
        },
        gold: "#B8943E",
        cream: "#F5F2EB",
        white: "#FDFCF9",
        fog: "#D4CFC5",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "DM Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
