import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        paper: "#FFFFFF",
        electric: "#3B82F6",
        pulse: "#22C55E",
        mist: "#F4F7FB",
        graphite: "#171717",
        line: "rgba(10, 10, 10, 0.12)"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(10, 10, 10, 0.12)",
        glow: "0 20px 70px rgba(59, 130, 246, 0.24)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
