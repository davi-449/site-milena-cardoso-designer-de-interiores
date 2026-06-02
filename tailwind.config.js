/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: "#C5A880",
          goldMuted: "#D6C0A3",
          goldDark: "#A4865B",
          ebony: "#151617",
          charcoal: "#232527",
          alabaster: "#FAF9F6",
          sand: "#F4F2EE",
          whiteGlass: "rgba(250, 249, 246, 0.45)"
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        heading: ["'Syne'", "sans-serif"],
        accent: ["'Outfit'", "sans-serif"],
      },
      boxShadow: {
        premium: "0 10px 40px -15px rgba(21, 22, 23, 0.07)",
        glass: "0 8px 32px 0 rgba(21, 22, 23, 0.08)",
        floating: "0 20px 50px -12px rgba(21, 22, 23, 0.12)"
      },
      backdropBlur: {
        xs: "2px"
      }
    },
  },
  plugins: [],
}
