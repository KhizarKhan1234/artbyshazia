/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  // Yahan humne .js aur .jsx extensions shamil kar di hain
  content: [
    "./index.html",
    "./pages/**/*.{js,jsx}", 
    "./components/**/*.{js,jsx}", 
    "./app/**/*.{js,jsx}", 
    "./src/**/*.{js,jsx}"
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        blush: "hsl(var(--blush))",
        golden: "hsl(var(--golden))",
        rose: "hsl(var(--rose))",
        "rose-deep": "hsl(var(--rose-deep))",
        cream: "hsl(var(--cream))",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        garamond: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Lato", "system-ui", "sans-serif"],
        script: ["Dancing Script", "cursive"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both",
        "fade-in": "fadeIn 1s ease-out both",
        float: "float 6s ease-in-out infinite",
        "scale-in": "scaleIn 0.3s ease-out both",
      },
      backgroundImage: {
        "gradient-hero": "var(--gradient-hero)",
        "gradient-section": "var(--gradient-section)",
        "gradient-card": "var(--gradient-card)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        hover: "var(--shadow-hover)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
