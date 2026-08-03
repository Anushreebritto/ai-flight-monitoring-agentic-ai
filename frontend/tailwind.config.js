/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        "mc-bg": "#0B0F1A",
        "mc-bg-deep": "#060911",
        "mc-panel": "#0F1626",
        "mc-panel-light": "#141D33",
        "mc-border": "#1E2A45",
        "nasa-blue": "#0B3D91",
        "nasa-blue-light": "#1E58C7",
        "mc-cyan": "#2DE2E6",
        "mc-cyan-dim": "#13888C",
        "mc-amber": "#FFB454",
        "mc-red": "#FF4757",
        "mc-green": "#3DDC84",
        "mc-text": "#E6EDF7",
        "mc-text-dim": "#7C8AA8",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Roboto Mono", "ui-monospace", "monospace"],
        display: ["Orbitron", "Eurostile", "Arial Narrow", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-cyan": "0 0 12px rgba(45,226,230,0.45), 0 0 2px rgba(45,226,230,0.6)",
        "glow-blue": "0 0 16px rgba(11,61,145,0.55)",
        "glow-red": "0 0 14px rgba(255,71,87,0.55)",
        "glow-green": "0 0 14px rgba(61,220,132,0.5)",
        "glow-amber": "0 0 14px rgba(255,180,84,0.5)",
        panel: "0 4px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(45,226,230,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(45,226,230,0.045) 1px, transparent 1px)",
        "panel-gradient":
          "linear-gradient(160deg, rgba(20,29,51,0.85) 0%, rgba(11,15,26,0.85) 100%)",
        "scan-gradient": "linear-gradient(180deg, transparent, rgba(45,226,230,0.06), transparent)",
      },
      animation: {
        scan: "scan 6s linear infinite",
        pulseGlow: "pulseGlow 2.2s ease-in-out infinite",
        blink: "blink 1.2s step-start infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.45 },
        },
        blink: {
          "50%": { opacity: 0 },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
