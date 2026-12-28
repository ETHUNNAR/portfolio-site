import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: {
          DEFAULT: "#c77d4e",
          light: "#e8a673",
          dark: "#8b5a3c",
        },
        surface: {
          DEFAULT: "#131314",
          light: "#1b1b1d",
          lighter: "#262629",
        },
        ink: {
          DEFAULT: "#ededec",
          secondary: "#a9a9ac",
          muted: "#8b8b90",
        },
        line: "rgba(237, 237, 236, 0.09)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
