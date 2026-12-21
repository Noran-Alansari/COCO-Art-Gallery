// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: {
      coco: { bg: "var(--c-bg)", fg: "var(--c-fg)", accent: "var(--c-accent)", card: "var(--c-card)" },
    },
    fontFamily: { serif: ["'Cormorant Garamond'", "serif"], sans: ["Inter", "sans-serif"] },
  }},
};
