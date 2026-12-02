import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        border: "hsl(var(--border))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        destructive: "hsl(var(--destructive))",
        "brand-ivory": "#E8E6E1",
      },
      borderRadius: {
        lg: "var(--radius-action)",
        md: "var(--radius)",
        sm: "2px",
      },
      boxShadow: {
        ember: "0 0 24px rgb(247 149 29 / 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
