/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
      didot: ["var(--font-didot)"],
      italiana: ["var(--font-italiana)"],
      italianno: ["var(--font-italianno)"],
      inria: ["var(--font-inria)"],
      },
    },
  },
  plugins: [],
}

