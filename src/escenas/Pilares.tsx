import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog, useFormato } from "../componentes";
import { color, fuente } from "../marca";

const pilares = [
  { tag: "A / Eco", t: "Escaneo", d: "Cada línea, una nueva captura del anaquel." },
  { tag: "B / Líneas", t: "Código", d: "El SKU como unidad mínima del conocimiento." },
  { tag: "C / Capas", t: "Red", d: "Promotores que multiplican el alcance en tienda." },
  { tag: "D / Monocromo", t: "Precisión", d: "Sin color en el logo: la forma manda." },
];

export const Pilares: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, margen } = useFormato();
  return (
    <AbsoluteFill>
      <Fondo luz={color.plata} x={100} y={0} intensidad={0.1} />
      <AbsoluteFill style={{ padding: `0 ${margen}px`, justifyContent: "center" }}>
        <Etiqueta style={{ opacity: prog(frame, 0, 16), marginBottom: vertical ? 50 : 36 }}>Del dato a la estrategia</Etiqueta>
        <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1fr 1fr", gap: vertical ? 28 : 24 }}>
          {pilares.map((p, i) => {
            const t = prog(frame, 10 + i * 22, 26);
            return (
              <div
                key={p.t}
                style={{
                  background: color.grafito,
                  borderRadius: 28,
                  padding: vertical ? "44px 52px" : "34px 40px",
                  opacity: t,
                  transform: `translateY(${(1 - t) * 50}px)`,
                }}
              >
                <div style={{ fontFamily: fuente.mono, fontSize: 26, letterSpacing: 4, color: color.plata, textTransform: "uppercase" }}>
                  {p.tag}
                </div>
                <div style={{ fontFamily: fuente.geist, fontWeight: 600, fontSize: vertical ? 76 : 60, color: color.blanco, marginTop: 10, letterSpacing: -1.5 }}>
                  {p.t}
                </div>
                <div style={{ fontFamily: fuente.geist, fontSize: vertical ? 36 : 30, lineHeight: 1.4, color: color.plata, marginTop: 8 }}>{p.d}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
