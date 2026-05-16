import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#021033",
        deep: "#031A56",
        royal: "#012B96",
        electric: "#0254F5",
        sky: "#619CF3",
        border: "rgba(97,156,243,0.22)",
        background: "#021033",
        foreground: "#F7FBFF",
        muted: "rgba(247,251,255,0.72)",
      },
      boxShadow: {
        glow: "0 0 32px rgba(2,84,245,0.44)",
        "soft-blue": "0 20px 70px rgba(2,84,245,0.2)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at top left, rgba(97,156,243,0.32), transparent 34%), radial-gradient(circle at 80% 10%, rgba(2,84,245,0.24), transparent 28%), linear-gradient(135deg, #021033 0%, #031A56 54%, #012B96 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
