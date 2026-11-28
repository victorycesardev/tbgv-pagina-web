import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,md,ts}"],
  theme: {
    extend: {
         colors: {
        acento: {
          DEFAULT: "#0B5497",
          oscuro: "#08437A",
          claro: "#E6EFF8",
        },
        fondo: "#FFFEF9",
        superficie: "#FFFFFF",
        texto: {
          DEFAULT: "#1C1B19",
          secundario: "#57534E",
          suave: "#78716C",
        },
        borde: "#E7E3D8",
        pie: {
          DEFAULT: "#0E2237",
          texto: "#C9D3DD",
        },
      },
      fontFamily: {
        sans: ["Inter Variable", ...defaultTheme.fontFamily.sans],
        titulo: ["Plus Jakarta Sans Variable", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
