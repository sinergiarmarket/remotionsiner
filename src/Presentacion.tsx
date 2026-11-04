import { AbsoluteFill, Sequence } from "remotion";
import { Salida } from "./componentes";
import { Intro } from "./escenas/Intro";
import { Titular } from "./escenas/Titular";
import { QueHacemos } from "./escenas/QueHacemos";
import { Pilares } from "./escenas/Pilares";
import { Datos } from "./escenas/Datos";
import { Cierre } from "./escenas/Cierre";
import { color } from "./marca";

// Duración de cada escena en frames (30 fps)
const escenas = [
  { C: Intro, dur: 105 },
  { C: Titular, dur: 105 },
  { C: QueHacemos, dur: 150 },
  { C: Pilares, dur: 180 },
  { C: Datos, dur: 150 },
  { C: Cierre, dur: 135 },
];

export const DURACION = escenas.reduce((a, e) => a + e.dur, 0);

export const Presentacion: React.FC = () => {
  let desde = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: color.negro }}>
      {escenas.map(({ C, dur }, i) => {
        const inicio = desde;
        desde += dur;
        const ultima = i === escenas.length - 1;
        return (
          <Sequence key={i} from={inicio} durationInFrames={dur}>
            {ultima ? <C /> : <Salida dur={dur}><C /></Salida>}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
