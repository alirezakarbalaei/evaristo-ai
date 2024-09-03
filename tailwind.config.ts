import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        brand: {
          primary: "#fcf9ee",
          secondary: "#999265",
          tertiary: "#dbcf5f",
        },
        typography: {
          primary: "#1C1B1E",
          secondary: "#8E8E95",
          tertiary: "#D0D3D4",
        },
        disable: {
          primary: "#9697A3",
          secondary: "#BDBFCA",
          tertiary: "#D7D8E0",
        },
        success: {
          primary: "#26DD6F",
          secondary: "#7DEBA9",
          tertiary: "#D4F8E2",
        },
        warning: {
          primary: "#FCF204",
          secondary: "#FDF768",
          tertiary: "#FEFCCD",
        },
        error: {
          primary: "#F95555",
          secondary: "#FB9999",
          tertiary: "#FEDDDD",
        },
        blue: {
          primary: "#1B1464",
          secondary: "#8D89B1",
          tertiary: "#E8E7EF",
        },
        gray: {
          primary: "#B3B3B3",
          secondary: "#D9D9D9",
          tertiary: "#F6F6F6",
        },
        red: {
          primary: "#FF6130",
          secondary: "#FFA489",
          tertiary: "#FFE1D8",
        },
        green: {
          primary: "#00F9E2",
          secondary: "#ACFFF8",
          tertiary: "#CCFEF9",
        },
        orange: {
          primary: "#FF6130",
          secondary: "#FFA489",
          tertiary: "#FFE1D8",
        },
        yellow: {
          primary: "#FFCC00",
          secondary: "#FFE580",
          tertiary: "#FFF5CC",
        },
        black: "#060607",
        white: "#FDFEFF",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
