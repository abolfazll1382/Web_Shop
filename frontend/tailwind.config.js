/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- Core surface tokens ---------------------------------------
        // A cool, near-black base (never pure #000) with three surface
        // steps for background / card / raised-hover states.
        void: "#0B0D12",
        panel: "#13161D",
        "panel-2": "#191D26",
        line: "#242A35",
        paper: "#EDEFF2",
        mute: "#8891A1",
        // Single neutral brand accent, used ONLY for primary CTAs, focus
        // rings, links and the cart indicator — never for category identity.
        signal: {
          DEFAULT: "#4C6EF5",
          dim: "#3B57D6",
          bright: "#7C93FF",
        },
        // --- Taxonomy accent system --------------------------------------
        // Each top-level category owns one accent, used structurally
        // (nav underline, card top-rule, eyebrow text, icon) to help users
        // orient across four otherwise unrelated product categories.
        cat: {
          games: "#B76CFF",
          hardware: "#37D6C4",
          sports: "#5FD48A",
          appliances: "#FFB454",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(76,110,245,0.4), 0 0 24px rgba(76,110,245,0.25)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 1px 1px, rgba(237,239,242,0.06) 1px, transparent 0)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "corner-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "corner-in": "corner-in 0.2s ease-out both",
      },
    },
  },
  plugins: [],
};
