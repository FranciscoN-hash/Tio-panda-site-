import type { Config } from 'tailwindcss';

// Tokens espelham src/styles/tokens.css. Formato rgb(var(--x-rgb) / <alpha-value>) habilita modificadores de opacidade (bone/60, night/90).
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: 'rgb(var(--c-forest-rgb) / <alpha-value>)',
        night: 'rgb(var(--c-night-rgb) / <alpha-value>)',
        leaf: 'rgb(var(--c-leaf-rgb) / <alpha-value>)',
        amber: 'rgb(var(--c-amber-rgb) / <alpha-value>)',
        bone: 'rgb(var(--c-bone-rgb) / <alpha-value>)',
        protect: 'rgb(var(--c-protect-rgb) / <alpha-value>)',
        prevent: 'rgb(var(--c-prevent-rgb) / <alpha-value>)',
        save: 'rgb(var(--c-save-rgb) / <alpha-value>)',
      },
      fontFamily: { display: ['var(--font-display)'], sans: ['var(--font-body)'] },
    },
  },
  plugins: [],
};
export default config;
