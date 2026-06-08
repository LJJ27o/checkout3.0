/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F4EC",
        linen: "#EFE6D8",
        ink: "#2F302C",
        muted: "#6F6B61",
        sage: "#A9B5A0",
        clay: "#B58E7E",
        mist: "#D6D9CF",
        wheat: "#E3CFAE"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Noto Sans SC",
          "Microsoft YaHei",
          "sans-serif"
        ],
        serif: ["Noto Serif SC", "Songti SC", "serif"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(67, 56, 43, 0.10)"
      }
    }
  },
  plugins: []
};
