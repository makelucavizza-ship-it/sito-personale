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
        primary: "#474747",
        "accent-1": "#3ad3ef",
        "accent-2": "#ffbd59",
        "accent-3": "#5bc783",
        "accent-4": "#544fb3",
        "accent-5": "#5ed5bf",
        coral: "#ee826d",
        "coral-ink": "#b4492c",
        bg: "#f5f0eb",
      },
      fontFamily: {
        phenomena: ["var(--font-phenomena)", "sans-serif"],
        sailors: ["var(--font-sailors)", "Georgia", "serif"],
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(8deg)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease forwards",
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
