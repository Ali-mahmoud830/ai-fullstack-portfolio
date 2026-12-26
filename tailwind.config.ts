import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#070B14",
        panel: "#0D1526",
      },
    },
  },
  plugins: [],
};
export default config;
