import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1A1A1A",
        espresso: "#2C1810",
        espresso2: "#241209",
        gold: "#C89B3C",
        gold2: "#E3C077",
        cream: "#F5EFE6",
        paper: "#FBF8F3",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(200,155,60,0.08) 1px, transparent 0)",
      },
      boxShadow: {
        gold: "0 8px 30px -8px rgba(200,155,60,0.45)",
        card: "0 10px 40px -12px rgba(0,0,0,0.55)",
      },
      borderRadius: {
        "xl2": "1.5rem",
        "xl3": "2rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
