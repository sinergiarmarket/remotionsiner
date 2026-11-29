import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption, type TikTokPage } from "@remotion/captions";
import { useFormato } from "./componentes";
import { color, fuente } from "./marca";

// Cuántos milisegundos de palabras se agrupan en una misma "página" de subtítulo.
// Más alto = más palabras en pantalla a la vez.
const AGRUPAR_MS = 1200;

/** Subtítulos palabra por palabra, a partir del JSON que genera `npm run subtitular` */
export const Subtitulos: React.FC<{ archivo: string }> = ({ archivo }) => {
  const [captions, setCaptions] = useState<Caption[] | null>(null);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender(`Cargando subtítulos ${archivo}`));
  const { fps } = useVideoConfig();

  useEffect(() => {
    fetch(staticFile(archivo))
      .then((r) => r.json())
      .then((c: Caption[]) => {
        setCaptions(c);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [archivo, handle, continueRender, cancelRender]);

  const paginas = useMemo(
    () => (captions ? createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: AGRUPAR_MS }).pages : []),
    [captions],
  );

  return (
    <AbsoluteFill>
      {paginas.map((p, i) => {
        const siguiente = paginas[i + 1];
        const desde = Math.round((p.startMs / 1000) * fps);
        const hasta = Math.round(((siguiente ? siguiente.startMs : p.startMs + p.durationMs) / 1000) * fps);
        if (hasta <= desde) return null;
        return (
          <Sequence key={i} from={desde} durationInFrames={hasta - desde} layout="none">
            <Pagina pagina={p} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const Pagina: React.FC<{ pagina: TikTokPage }> = ({ pagina }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical, horizontal } = useFormato();
  const ahoraMs = pagina.startMs + (frame / fps) * 1000;

  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: vertical ? 360 : horizontal ? 70 : 60 }}
    >
      <div
        style={{
          maxWidth: horizontal ? 1400 : 900,
          padding: "18px 34px",
          borderRadius: 22,
          background: `${color.negro}d9`,
          fontFamily: fuente.geist,
          fontWeight: 600,
          fontSize: vertical ? 64 : 52,
          lineHeight: 1.2,
          letterSpacing: -1,
          textAlign: "center",
          whiteSpace: "pre-wrap",
        }}
      >
        {pagina.tokens.map((t, i) => {
          const activa = ahoraMs >= t.fromMs && ahoraMs < t.toMs;
          const dicha = ahoraMs >= t.fromMs;
          return (
            <span key={i} style={{ color: activa ? color.blanco : dicha ? color.plata : `${color.plata}80` }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
