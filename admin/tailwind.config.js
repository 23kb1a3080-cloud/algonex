/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#6C63FF",
          secondary: "#00D4FF",
          dark: "#0A0A0F",
          surface: "#12121A",
          border: "#1E1E2E",
        },
      },
    },
  },
  plugins: [],
};
