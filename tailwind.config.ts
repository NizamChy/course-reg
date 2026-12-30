import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#10243e", soft: "#51637a" },
        rule: "#cfd9e6",
        blue: { DEFAULT: "#1f66cc", tint: "#e6f0fd" },
      },
      fontFamily: { sans: ["Public Sans Variable", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
