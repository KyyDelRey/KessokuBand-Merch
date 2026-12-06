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
          bg: "#F4F3EE",
          ink: "#0F0F0F",
          pink: "#FF5D8F",
          yellow: "#FFE600",
          cyan: "#38BDF8",
          red: "#FF4D4D",
          white: "#FFFFFF",
        },
      },
      boxShadow: {
        nb: "4px 4px 0px #0F0F0F",
        "nb-lg": "5px 5px 0px #0F0F0F",
        "nb-sm": "2px 2px 0px #0F0F0F",
      },
    },
  },
  plugins: [],
};
