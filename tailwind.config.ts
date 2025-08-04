import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        accent: "#3B82F6",
        glass: "rgba(255, 255, 255, 0.1)",
      },
      backdropBlur: {
        glass: '12px',
      },
    },
  },
  plugins: [],
}
export default config
