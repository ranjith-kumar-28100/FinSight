/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        // Deep navy / charcoal backgrounds
        ink: {
          950: "#06090f",
          900: "#0b1020",
          800: "#0f172a",
          700: "#13203a",
          600: "#1c2a4a",
        },
        // Sidebar / cards
        surface: {
          DEFAULT: "rgba(255, 255, 255, 0.04)",
          strong: "rgba(255, 255, 255, 0.07)",
          hover: "rgba(255, 255, 255, 0.10)",
        },
        // Finance accents
        gain: {
          50: "#ecfdf5",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
        },
        loss: {
          50: "#fef2f2",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
        },
        gold: {
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        brand: {
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
        },
        line: "rgba(148, 163, 184, 0.12)",
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.6)",
        "glass-hover": "0 1px 0 0 rgba(255, 255, 255, 0.06) inset, 0 28px 70px -25px rgba(0,0,0,0.7)",
        glow: "0 0 20px -5px rgba(99, 102, 241, 0.3)",
        "glow-gain": "0 0 20px -5px rgba(16, 185, 129, 0.3)",
        "glow-loss": "0 0 20px -5px rgba(239, 68, 68, 0.3)",
        "glow-gold": "0 0 20px -5px rgba(245, 158, 11, 0.3)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 30% 0%, rgba(99,102,241,0.18), transparent 45%), radial-gradient(circle at 80% 100%, rgba(16,185,129,0.12), transparent 50%)",
        "shimmer": "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "bounce-dot": {
          "0%, 80%, 100%": { transform: "scale(0.6)", opacity: "0.4" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out",
        "slide-up": "slide-up 0.5s ease-out",
        "slide-up-delayed": "slide-up 0.5s ease-out 0.1s both",
        "slide-in-left": "slide-in-left 0.4s ease-out",
        "slide-in-right": "slide-in-right 0.4s ease-out",
        shimmer: "shimmer 2s infinite linear",
        "pulse-glow": "pulse-glow 3s infinite ease-in-out",
        float: "float 4s infinite ease-in-out",
        "bounce-dot-1": "bounce-dot 1.4s infinite ease-in-out 0s",
        "bounce-dot-2": "bounce-dot 1.4s infinite ease-in-out 0.16s",
        "bounce-dot-3": "bounce-dot 1.4s infinite ease-in-out 0.32s",
        "scale-in": "scale-in 0.3s ease-out",
        "gradient-x": "gradient-x 6s ease infinite",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};
