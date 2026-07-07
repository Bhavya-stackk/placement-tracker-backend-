/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1E2A4A",
          light: "#2C3B63",
          dark: "#141D33",
        },
        amber: {
          DEFAULT: "#E8A33D",
          light: "#F4C374",
        },
        indigo: {
          DEFAULT: "#4C5FD5",
          light: "#6B7CE0",
        },
        success: "#2F9E44",
        danger: "#E03131",
        warning: "#F08C00",
        surface: "#F5F6FA",
        ink: {
          DEFAULT: "#2B2F3A",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
      },
    },
  },
  plugins: [],
};
