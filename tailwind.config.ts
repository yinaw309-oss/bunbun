import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f8f1e7",
        oat: "#ead9c4",
        cocoa: "#6f5542",
        ink: "#2f2924",
        blush: "#f2c7c2",
        sage: "#b9c9ae",
        butter: "#f4da91"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "ui-serif", "serif"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(95, 73, 52, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
