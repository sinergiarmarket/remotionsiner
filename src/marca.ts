import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Sistema de identidad Retailers V2.0 — monocromo
export const color = {
  negro: "#0A0A0B", // Negro Núcleo · 70% del uso
  grafito: "#1C1C1E", // Superficies
  plata: "#B9B9B6", // Metal / luz
  blanco: "#F4F4F2", // Logo / texto
} as const;

// Los acentos entran solo como luz (gradientes tenues), nunca en el logo
export const acento = {
  amarillo: "#F2C230", // Señal
  azul: "#3D7BF2", // Datos
  verde: "#2FD49A", // Crecimiento
  magenta: "#E63E8C", // Marca
} as const;

// Fuentes locales (public/fuentes) — Geist y Geist Mono, licencia SIL OFL
const archivos: [string, string, string][] = [
  ["Geist", "400", "Geist-Regular.woff2"],
  ["Geist", "500", "Geist-Medium.woff2"],
  ["Geist", "600", "Geist-SemiBold.woff2"],
  ["Geist Mono", "400", "GeistMono-Regular.woff2"],
  ["Geist Mono", "500", "GeistMono-Medium.woff2"],
];
for (const [family, weight, archivo] of archivos) {
  loadFont({ family, weight, url: staticFile(`fuentes/${archivo}`), format: "woff2" });
}

export const fuente = {
  geist: "Geist, sans-serif",
  mono: "'Geist Mono', monospace",
};

export const FPS = 30;
