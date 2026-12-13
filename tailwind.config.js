/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";

export default {
  // content: kol les fichiers li Tailwind khasso y7fed classes dyalhoum
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        kawtar: {
          // 👇 Nafs les couleurs dyal l'app Flutter Kawtar_TV
          "primary": "#9D4EDD",      // Violet (boutons, icônes)
          "secondary": "#FF3CAC",    // Rose (accents, favoris)
          "accent": "#FFD166",       // Doré
          "neutral": "#171326",
          "base-100": "#090713",     // L'background sombre l'kamel
          "base-200": "#100D1D",     // L'fond dyal les cartes
          "base-300": "#171326",
          "info": "#9D4EDD",
          "success": "#22C55E",
          "warning": "#FFD166",
          "error": "#FF3CAC",
        },
      },
    ],
  },
};