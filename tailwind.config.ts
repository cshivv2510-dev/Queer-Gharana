import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#DB5E81",
          "pink-light": "#E8829F",
          "pink-dark": "#C24A6B",
          offwhite: "#FDF8F9",
          "soft-gray": "#F5F0F2",
        },
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        brand: "12px",
        "brand-lg": "20px",
        "brand-xl": "28px",
      },
      boxShadow: {
        brand: "0 4px 24px 0 rgba(219, 94, 129, 0.12)",
        "brand-md": "0 8px 40px 0 rgba(219, 94, 129, 0.18)",
        soft: "0 2px 16px 0 rgba(0,0,0,0.06)",
        "soft-md": "0 8px 32px 0 rgba(0,0,0,0.10)",
      },
      backgroundImage: {
        "pink-gradient":
          "linear-gradient(135deg, #DB5E81 0%, #C24A6B 100%)",
        "hero-gradient":
          "linear-gradient(160deg, #FDF8F9 0%, #FFFFFF 60%, #FDF8F9 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-in": "slideIn 0.4s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
