import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17231f",
        muted: "#7c8984",
        canvas: "#f5f7f4",
        mint: "#dff5e9",
        forest: "#16794b",
        lilac: "#eeeaff",
      },
      boxShadow: {
        soft: "0 12px 36px rgba(24, 42, 32, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
