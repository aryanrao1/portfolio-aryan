/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['ui-sans-serif','system-ui','Segoe UI','Roboto','Inter','Helvetica','Arial','sans-serif'],
      },
      backgroundImage: {
        'grid': "radial-gradient(circle at 1px 1px, rgba(148,163,184,.15) 1px, transparent 0)",
      }
    },
  },
  plugins: [],
}
