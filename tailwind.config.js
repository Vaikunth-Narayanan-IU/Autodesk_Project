/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slateNavy: "#0f172a",
        ink: "#1f2937",
        mist: "#e5e7eb",
        steel: "#64748b",
        accent: "#0f766e",
        accentSoft: "#99f6e4",
      },
      boxShadow: {
        executive: "0 14px 40px -22px rgba(15, 23, 42, 0.35)",
      },
      backgroundImage: {
        "grid-pattern":
          "radial-gradient(circle at 1px 1px, rgba(15,23,42,0.08) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
