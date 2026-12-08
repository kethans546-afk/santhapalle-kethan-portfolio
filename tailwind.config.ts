import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        canvas: {
          DEFAULT: "#F7F7F5",
          dark: "#0B0B0C",
        },
        tile: {
          DEFAULT: "#FFFFFF",
          dark: "#151517",
          tint: "#EEF2FF",
        },
        ink: {
          DEFAULT: "#111111",
          secondary: "#6B6B6B",
          dark: "#F4F4F5",
          darkSecondary: "#A1A1AA",
        },
        borderc: {
          DEFAULT: "#E8E8E4",
          dark: "#26262A",
        },
        accent: {
          DEFAULT: "#4F46E5",
          hover: "#4338CA",
          soft: "#EEF2FF",
        },
      },
      borderRadius: {
        bento: "24px",
      },
      boxShadow: {
        bento: "0 1px 2px rgba(0, 0, 0, 0.04)",
        "bento-hover": "0 8px 24px rgba(17, 17, 17, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
