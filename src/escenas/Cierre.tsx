import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog, Revelar, useFormato } from "../componentes";
import { acento, color, fuente } from "../marca";

export const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const logo = prog(frame, 0, 30);
  const { vertical } = useFormato();
  return (
    <AbsoluteFill>
      <Fondo luz={acento.magenta} x={85} y={100} intensidad={0.45} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 0 }}>
        <Img
          src={staticFile("imagotipo.svg")}
          style={{ width: vertical ? 720 : 480, opacity: logo, transform: `scale(${0.92 + logo * 0.08})` }}
        />
        <div
          style={{
            marginTop: vertical ? 110 : 50,
            fontFamily: fuente.geist,
            fontWeight: 500,
            fontSize: 64,
            letterSpacing: -1.5,
            color: color.blanco,
          }}
        >
          <Revelar texto="Del dato a la estrategia." inicio={22} paso={4} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: vertical ? 200 : 60, gap: vertical ? 18 : 10 }}>
        <Etiqueta style={{ opacity: prog(frame, 45, 20), color: color.blanco, fontSize: 36 }}>retailers.com.ve</Etiqueta>
        <Etiqueta style={{ opacity: prog(frame, 52, 20), fontSize: 26 }}>Barquisimeto, Venezuela</Etiqueta>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
