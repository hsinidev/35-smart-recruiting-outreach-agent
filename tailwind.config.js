/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#04070d',
        'surface-scout': '#0a101d',
        'surface-card': '#111c30',
        'accent-frost': '#38bdf8',
        'accent-cobalt': '#2563eb',
        'accent-github': '#8b949e',
        'accent-emerald': '#10b981',
        'border-frost': '#1a2d4c',
      },
    },
  },
  plugins: [],
}
