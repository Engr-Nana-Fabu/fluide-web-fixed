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
        surface:         "#fbf8ff",
        "surface-low":   "#f4f2ff",
        "surface-lowest":"#ffffff",
        primary:         "#0f1546",
        "primary-light": "#1a2463",
        accent:          "#9cf0da",
        "accent-dark":   "#4dd9b8",
        success:         "#16A34A",
        warning:         "#D97706",
        error:           "#DC2626",
        fluide: {
          blue:  "#282B59",
          green: "#56F2DF",
        }
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "headline-lg": ["2rem",    { lineHeight: "1.2", fontWeight: "700" }],
        "headline-xl": ["2.5rem",  { lineHeight: "1.15", fontWeight: "800" }],
        "headline-2xl":["3.25rem", { lineHeight: "1.1",  fontWeight: "800" }],
        "title-md":    ["1.125rem",{ lineHeight: "1.4",  fontWeight: "600" }],
        "body-lg":     ["1rem",    { lineHeight: "1.6",  fontWeight: "400" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      boxShadow: {
        ambient:    "0 20px 50px -10px rgba(15, 21, 70, 0.08)",
        "ambient-md":"0 10px 30px -5px rgba(15, 21, 70, 0.12)",
        "ambient-lg":"0 30px 70px -15px rgba(15, 21, 70, 0.15)",
        glow:       "0 0 30px rgba(156, 240, 218, 0.25)",
      },
      backdropBlur: {
        "3xl": "40px",
      },
      animation: {
        "fade-up":   "fadeUp 0.6s ease forwards",
        "fade-in":   "fadeIn 0.4s ease forwards",
        "slide-in":  "slideIn 0.5s ease forwards",
        float:       "float 6s ease-in-out infinite",
        pulse2:      "pulse2 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%":   { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":       { transform: "translateY(-12px)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%":       { opacity: "1",   transform: "scale(1.05)" },
        },
      },
      backgroundImage: {
        "gradient-radial":   "radial-gradient(var(--tw-gradient-stops))",
        "mesh-primary":      "radial-gradient(at 40% 20%, hsla(231,76%,17%,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(171,80%,75%,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(231,76%,22%,0.06) 0px, transparent 50%)",
        "hero-gradient":     "linear-gradient(135deg, #0f1546 0%, #1a2463 40%, #0f2d3d 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
