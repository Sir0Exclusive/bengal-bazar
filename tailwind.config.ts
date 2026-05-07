import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./services/**/*.{js,ts}", "./lib/**/*.{js,ts}"],
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#0f172a",
          900: "#111827",
          800: "#1f2937",
          700: "#374151",
          500: "#6366f1"
        }
      }
    }
  },
  plugins: []
};

export default config;
