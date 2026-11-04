import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog } from "../componentes";
import { acento, color, fuente } from "../marca";

const medimos = ["Share de anaquel", "Precios", "Quiebres de stock", "Exhibición"];
// Barras ilustrativas (sin cifras): solo transmiten "lectura del mercado"
const barras = [0.42, 0.55, 0.48, 0.63, 0.58, 0.7, 0.66, 0.78, 0.74, 0.86, 0.82, 0.95];

export const Datos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Fondo luz={acento.azul} y={95} intensidad={0.4} />
      <AbsoluteFill style={{ padding: "0 90px", justifyContent: "center" }}>
        <Etiqueta style={{ opacity: prog(frame, 0, 16), marginBottom: 36 }}>Lo que medimos</Etiqueta>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {medimos.map((m, i) => {
            const t = prog(frame, 6 + i * 12, 24);
            return (
              <div
                key={m}
                style={{
                  fontFamily: fuente.geist,
                  fontWeight: 600,
                  fontSize: 100,
                  letterSpacing: -3,
                  lineHeight: 1.12,
                  color: i === 0 ? color.blanco : color.plata,
                  opacity: t,
                  transform: `translateY(${(1 - t) * 40}px)`,
                }}
              >
                {m}
              </div>
            );
          })}
        </div>
        <Etiqueta style={{ marginTop: 50, opacity: prog(frame, 60, 20), color: color.blanco }}>
          Actualizado · semana a semana
        </Etiqueta>
        <div style={{ marginTop: 90, height: 360, display: "flex", alignItems: "flex-end", gap: 18 }}>
          {barras.map((b, i) => {
            const t = prog(frame, 40 + i * 4, 30);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${b * t * 100}%`,
                  borderRadius: 8,
                  background:
                    i === barras.length - 1
                      ? `linear-gradient(to top, ${acento.azul}, ${color.blanco})`
                      : color.grafito,
                }}
              />
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
