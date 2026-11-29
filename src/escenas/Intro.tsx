import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Etiqueta, Fondo, prog, useFormato } from "../componentes";
import { color } from "../marca";

// El isotipo aparece "escaneado": una línea de luz recorre la R y la va revelando
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const scan = prog(frame, 6, 40); // 0→1 revelado vertical
  const lineaY = scan * 100;
  const texto = prog(frame, 44, 26);
  const { vertical } = useFormato();
  const iso = vertical ? 360 : 300;
  const escala = interpolate(frame, [0, 105], [1.06, 1]);

  return (
    <AbsoluteFill>
      <Fondo luz={color.plata} y={50} intensidad={0.12} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `scale(${escala})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div style={{ position: "relative", width: iso * (1584 / 1704), height: iso }}>
            <Img
              src={staticFile("isotipo.svg")}
              style={{ width: "100%", height: "100%", clipPath: `inset(0 0 ${100 - lineaY}% 0)` }}
            />
            {scan > 0 && scan < 1 ? (
              <div
                style={{
                  position: "absolute",
                  left: -40,
                  right: -40,
                  top: `${lineaY}%`,
                  height: 3,
                  background: color.blanco,
                  boxShadow: `0 0 30px 8px ${color.plata}`,
                }}
              />
            ) : null}
          </div>
          <div
            style={{
              width: (iso * 2016) / 1704,
              height: iso,
              overflow: "hidden",
              clipPath: `inset(0 ${(1 - texto) * 100}% 0 0)`,
            }}
          >
            <Img src={staticFile("logotipo.svg")} style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: vertical ? 220 : 90 }}>
        <Etiqueta style={{ opacity: prog(frame, 60, 20) }}>Datos de consumo masivo · Venezuela</Etiqueta>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
