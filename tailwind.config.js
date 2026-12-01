/** @type {import('tailwindcss').Config} */

const createScale = (scaleName) => ({
  50: `rgb(var(--scale-${scaleName}-50) / <alpha-value>)`,
  100: `rgb(var(--scale-${scaleName}-100) / <alpha-value>)`,
  200: `rgb(var(--scale-${scaleName}-200) / <alpha-value>)`,
  300: `rgb(var(--scale-${scaleName}-300) / <alpha-value>)`,
  400: `rgb(var(--scale-${scaleName}-400) / <alpha-value>)`,
  500: `rgb(var(--scale-${scaleName}-500) / <alpha-value>)`,
  600: `rgb(var(--scale-${scaleName}-600) / <alpha-value>)`,
  700: `rgb(var(--scale-${scaleName}-700) / <alpha-value>)`,
  800: `rgb(var(--scale-${scaleName}-800) / <alpha-value>)`,
  850: `rgb(var(--scale-${scaleName}-850, var(--scale-${scaleName}-800)) / <alpha-value>)`,
  900: `rgb(var(--scale-${scaleName}-900) / <alpha-value>)`,
  950: `rgb(var(--scale-${scaleName}-950) / <alpha-value>)`,
});

module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Semantic Adaptive Tokens (light-dark() aware) ── */
        "theme-bg": "var(--color-bg)",
        "theme-surface": "var(--color-surface)",
        "theme-elevated": "var(--color-surface-elevated)",
        "theme-text": "var(--color-text)",
        "theme-muted": "var(--color-text-muted)",
        "theme-primary": "var(--color-primary)",
        "theme-accent": "var(--color-accent)",
        "theme-border": "var(--color-border-subtle)",

        /* ── Scale Bridge (Single-File Theme Control via tokens.css) ── */
        neutral: createScale("neutral"),
        primary: createScale("primary"),
        accent: createScale("accent"),
        slate: createScale("neutral"),
        sky: createScale("primary"),
        indigo: createScale("accent"),
        emerald: createScale("success"),
        amber: createScale("warning"),
        rose: createScale("danger"),
      },
      fontFamily: {
        body: ["var(--font-body)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        "glow-cyan": "var(--shadow-glow-cyan)",
        "glow-cyan-strong": "var(--shadow-glow-cyan-strong)",
      },
    },
  },
  plugins: [],
};
