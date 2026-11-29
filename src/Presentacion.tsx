import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries, type TransitionPresentation } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Intro } from "./escenas/Intro";
import { Titular } from "./escenas/Titular";
import { QueHacemos } from "./escenas/QueHacemos";
import { Pilares } from "./escenas/Pilares";
import { Datos } from "./escenas/Datos";
import { Cierre } from "./escenas/Cierre";
import { Subtitulos } from "./Subtitulos";
import { color, FPS } from "./marca";

// Duración de cada escena en frames (30 fps)
const escenas = [
  { C: Intro, dur: 105 },
  { C: Titular, dur: 105 },
  { C: QueHacemos, dur: 150 },
  { C: Pilares, dur: 180 },
  { C: Datos, dur: 150 },
  { C: Cierre, dur: 135 },
];

// Transición entre cada escena y la siguiente (hay una menos que escenas).
// Opciones: fade(), slide({ direction }), wipe({ direction }), y más en @remotion/transitions.
const TRANSICION = 18; // frames que dura cada transición
const transiciones: TransitionPresentation<Record<string, unknown>>[] = [
  fade(), // Intro → Titular
  slide({ direction: "from-bottom" }), // Titular → QueHacemos
  fade(), // QueHacemos → Pilares
  wipe({ direction: "from-left" }), // Pilares → Datos
  fade(), // Datos → Cierre
];

// Las transiciones solapan escenas, así que el total es la suma menos esos solapes
export const DURACION = escenas.reduce((a, e) => a + e.dur, 0) - transiciones.length * TRANSICION;

export type PropsPresentacion = {
  /** Audio en public/ (p. ej. "audio/locucion.mp3"), o null para un video sin sonido */
  audio: string | null;
  /** JSON de subtítulos en public/ generado con `npm run subtitular`, o null para no mostrar */
  subtitulos: string | null;
};

export const Presentacion: React.FC<PropsPresentacion> = ({ audio, subtitulos }) => (
  <AbsoluteFill style={{ backgroundColor: color.negro }}>
    <TransitionSeries>
      {escenas.map(({ C, dur }, i) => (
        <React.Fragment key={i}>
          <TransitionSeries.Sequence durationInFrames={dur}>
            <C />
          </TransitionSeries.Sequence>
          {transiciones[i] ? (
            <TransitionSeries.Transition
              presentation={transiciones[i]}
              timing={linearTiming({ durationInFrames: TRANSICION })}
            />
          ) : null}
        </React.Fragment>
      ))}
    </TransitionSeries>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {subtitulos ? <Subtitulos archivo={subtitulos} /> : null}
  </AbsoluteFill>
);

export { FPS };
