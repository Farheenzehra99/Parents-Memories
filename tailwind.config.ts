import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        memorial: {
          bg: "var(--bg-main)",
          bgAlt: "var(--bg-alt)",
          card: "var(--bg-card)",
          cardMuted: "var(--bg-card-muted)",
          border: "var(--border-color)",
          borderGlow: "var(--border-glow)",
          primary: "var(--primary-color)",
          primaryLight: "var(--primary-light)",
          accent: "var(--accent-color)",
          accentLight: "var(--accent-light)",
          textMain: "var(--text-main)",
          textMuted: "var(--text-muted)",
        }
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "Cambria", "serif"],
        arabic: ["'Amiri'", "'Noto Nastaliq Urdu'", "serif"],
        urdu: ["'Noto Nastaliq Urdu'", "'Amiri'", "serif"],
      },
      boxShadow: {
        'soft': '0 4px 25px -3px var(--shadow-color, rgba(0, 0, 0, 0.06))',
        'elevated': '0 20px 45px -10px var(--shadow-color, rgba(0, 0, 0, 0.12))',
        'gold-glow': '0 0 25px rgba(229, 195, 101, 0.28)',
        'diya-glow': '0 0 50px rgba(245, 158, 11, 0.45)',
        'album-depth': '0 30px 60px -12px rgba(0, 0, 0, 0.45)',
      }
    },
  },
  plugins: [],
};
export default config;
