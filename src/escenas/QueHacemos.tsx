import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog, Revelar, useFormato } from "../componentes";
import { color, fuente } from "../marca";

const piezas = [
  { n: "01", t: "Tecnología avanzada" },
  { n: "02", t: "Red de promotores en anaquel" },
  { n: "03", t: "Visión precisa y actualizada del mercado" },
];

export const QueHacemos: React.FC = () => {
  const frame = useCurrentFrame();
  const { margen, vertical } = useFormato();
  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{ padding: `0 ${margen}px`, justifyContent: "center" }}>
        <Etiqueta style={{ opacity: prog(frame, 0, 16), marginBottom: 36 }}>01 — Concepto</Etiqueta>
        <div style={{ fontFamily: fuente.geist, fontWeight: 600, fontSize: 84, lineHeight: 1.08, letterSpacing: -2 }}>
          <Revelar texto="Plataforma de datos de consumo masivo para Venezuela." inicio={4} paso={3} style={{ color: color.blanco }} />
        </div>
        <div style={{ marginTop: vertical ? 90 : 50, display: "flex", flexDirection: "column", gap: 0 }}>
          {piezas.map((p, i) => {
            const t = prog(frame, 40 + i * 14, 24);
            return (
              <div
                key={p.n}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 36,
                  padding: "30px 0",
                  borderTop: `2px solid ${color.grafito}`,
                  opacity: t,
                  transform: `translateX(${(1 - t) * 60}px)`,
                }}
              >
                <span style={{ fontFamily: fuente.mono, fontSize: 30, color: color.plata }}>{p.n}</span>
                <span style={{ fontFamily: fuente.geist, fontSize: 50, color: color.blanco }}>{p.t}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
