import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { color, fuente } from "./marca";

export const suave = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Formato del video actual. Las escenas se diseñaron en 1080×1920 (vertical);
 * en cuadrado (1080×1080) y horizontal (1920×1080) hay menos alto, así que se compactan.
 */
export const useFormato = () => {
  const { width, height } = useVideoConfig();
  const vertical = height > width * 1.2;
  const horizontal = width > height * 1.2;
  return {
    vertical,
    horizontal,
    cuadrado: !vertical && !horizontal,
    /** Margen lateral del contenido */
    margen: horizontal ? 160 : 90,
  };
};

/** 0→1 entre dos frames, con easing suave */
export const prog = (frame: number, desde: number, dur: number) =>
  interpolate(frame, [desde, desde + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: suave,
  });

/** Fondo negro núcleo con un halo de luz de acento (nunca detrás de texto pequeño) */
export const Fondo: React.FC<{ luz?: string; x?: number; y?: number; intensidad?: number }> = ({
  luz,
  x = 50,
  y = 85,
  intensidad = 0.35,
}) => {
  const frame = useCurrentFrame();
  const respira = 1 + Math.sin(frame / 40) * 0.06;
  return (
    <AbsoluteFill style={{ backgroundColor: color.negro }}>
      {luz ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse ${70 * respira}% ${45 * respira}% at ${x}% ${y}%, ${luz}${Math.round(
              intensidad * 255,
            )
              .toString(16)
              .padStart(2, "0")} 0%, transparent 70%)`,
          }}
        />
      ) : null}
      <Lineas />
    </AbsoluteFill>
  );
};

/** Líneas de eco muy tenues que recorren el fondo: lectura continua del mercado */
const Lineas: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: 0.07 }}>
      {Array.from({ length: 4 }).map((_, i) => {
        const y = ((frame * 3 + i * (height / 4)) % (height + 200)) - 100;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: 0, right: 0, top: y, height: 2, backgroundColor: color.blanco }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Etiqueta de sistema en Geist Mono */
export const Etiqueta: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      fontFamily: fuente.mono,
      fontSize: 30,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: color.plata,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Texto que entra palabra por palabra subiendo desde una máscara */
export const Revelar: React.FC<{
  texto: string;
  inicio?: number;
  paso?: number;
  style?: React.CSSProperties;
}> = ({ texto, inicio = 0, paso = 4, style }) => {
  const frame = useCurrentFrame();
  const palabras = texto.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: "0.25em", ...style }}>
      {palabras.map((p, i) => {
        const t = prog(frame, inicio + i * paso, 22);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.08em" }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - t) * 110}%)` }}>{p}</span>
          </span>
        );
      })}
    </div>
  );
};
