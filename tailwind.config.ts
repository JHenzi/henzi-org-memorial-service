import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-soft": "var(--surface-soft)",
        line: "var(--line)",
        accent: "var(--accent)",
        brandBlue: "var(--brand-blue)",
        brandGreen: "var(--brand-green)",
        brandTeal: "var(--brand-teal)",
        warmGray: "var(--warm-gray)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"]
      },
      boxShadow: {
        card: "0 20px 56px rgba(30, 58, 95, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
