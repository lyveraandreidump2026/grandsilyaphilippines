/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "'Inter Variable'",
          "Inter",
          "system-ui",
          "-apple-system",
          "'Segoe UI'",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        background: "hsl(var(--background))",
        border: "hsl(var(--border))",
        foreground: "hsl(var(--foreground))",
        input: "hsl(var(--input))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        ring: "hsl(var(--ring))",
        brand: {
          b: "#004a75",
          line: "#e5e1da",
          mute: "#77746d",
          soft: "#f4f2ee",
          strong: "#252421",
          text: "#393833",
          y: "#f2c968",
        },
      },
    },
  },
  plugins: [],
};
