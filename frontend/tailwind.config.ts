import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-fira-code)", "Fira Code", "Cascadia Code", "Courier New", "monospace"],
      },
      colors: {
        multiverse: {
          cyan: "#22d3ee",
          purple: "#a78bfa",
          emerald: "#34d399",
          pink: "#f472b6",
        },
      },
      backgroundImage: {
        "multiverse-gradient": "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
        "multiverse-hero": "radial-gradient(ellipse at top, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(34, 211, 238, 0.1) 0%, transparent 50%)",
      },
      boxShadow: {
        "neon-cyan": "0 0 15px rgba(34, 211, 238, 0.3), 0 0 30px rgba(34, 211, 238, 0.1)",
        "neon-purple": "0 0 15px rgba(167, 139, 250, 0.3), 0 0 30px rgba(167, 139, 250, 0.1)",
        "neon-emerald": "0 0 15px rgba(52, 211, 153, 0.3), 0 0 30px rgba(52, 211, 153, 0.1)",
        "glow-cyan": "0 0 20px rgba(34, 211, 238, 0.5)",
      },
      animation: {
        "gradient-shift": "gradient-shift 3s ease infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;