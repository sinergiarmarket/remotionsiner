import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog, Revelar } from "../componentes";
import { color, fuente } from "../marca";

export const Titular: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Fondo luz={color.plata} y={100} intensidad={0.14} />
      <AbsoluteFill style={{ padding: "0 90px", justifyContent: "center" }}>
        <Etiqueta style={{ opacity: prog(frame, 0, 16), marginBottom: 40 }}>Retailers® — Brand</Etiqueta>
        <div style={{ fontFamily: fuente.geist, fontWeight: 600, fontSize: 128, lineHeight: 1.02, letterSpacing: -4 }}>
          <Revelar texto="El dato del retail," inicio={6} style={{ color: color.plata }} />
          <Revelar texto="hecho estrategia." inicio={22} style={{ color: color.blanco }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
