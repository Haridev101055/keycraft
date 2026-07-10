/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#121214",
        surface: "#1B1B1F",
        surface2: "#232328",
        line: "#2E2E34",
        paper: "#F2F1ED",
        muted: "#8B8B93",
        accent: {
          DEFAULT: "#7C9EFF",
          dim: "#5A78D6",
        },
        amber: {
          DEFAULT: "#FFB84D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        keycap: "0 1px 0 rgba(0,0,0,0.4), 0 6px 14px -6px rgba(0,0,0,0.6)",
        "keycap-hover": "0 1px 0 rgba(0,0,0,0.4), 0 10px 22px -8px rgba(124,158,255,0.35)",
      },
      borderRadius: {
        key: "10px",
      },
    },
  },
  plugins: [],
};
