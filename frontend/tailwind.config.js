/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo Black"', "system-ui", "sans-serif"],
        sans: ['"Space Grotesk"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        nb: {
          bg: "var(--bg-canvas)",
          ink: "#0F172A",
          primary: "#6C9CE6",
          coral: "#FDA4AF",
          crayonYellow: "#FDE047",
          sky: "#7DD3FC",
          mint: "#86EFAC",
          pink: "#6C9CE6",
          yellow: "#6C9CE6",
          cyan: "#7DD3FC",
          green: "#86EFAC",
          red: "#FDA4AF",
          white: "#FFFFFF",
        },
      },
      boxShadow: {
        nb: "4px 4px 0px var(--shadow-color)",
        "nb-lg": "5px 5px 0px var(--shadow-color)",
        "nb-sm": "2px 2px 0px var(--shadow-color)",
      },
    },
  },
  plugins: [],
};
