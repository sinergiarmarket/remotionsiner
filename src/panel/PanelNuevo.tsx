import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Etiqueta, Fondo, prog, Revelar, suave } from "../componentes";
import { acento, color, fuente } from "../marca";

/*
 * Video: "El panel nuevo de Retailers" (9:16, 30 fps).
 * Los tiempos salen de la locución (public/audio/panel-locucion.wav):
 * cada constante es el frame donde empieza la frase o palabra clave.
 * Todas las capturas de public/panel/ ya tienen ocultos marcas, productos,
 * tiendas y personas (scripts/ocultar.py); los originales no están en el repo.
 */
const T = {
  antes: 118, // "Antes eran…"
  filtros: 155, // "nueve filtros"
  tablas: 174, // "tablas interminables"
  graficos: 211, // "gráficos donde casi todo decía otros"
  rediseno: 303, // "Así que lo rediseñamos desde cero"
  ahora: 362, // "Ahora, en tu computadora…"
  celular: 411, // "…o en tu celular"
  share: 455, // "share de anaquel"
  precios: 496, // "precios frente a la competencia"
  riesgo: 573, // "qué productos están en riesgo"
  equipo: 621, // "cómo cumple tu equipo en la calle"
  cierre: 697, // "Retailers. Del dato a la estrategia."
  demo: 771, // "Pide tu demo en…"
};
export const DURACION_PANEL = 945;

const VENTANA_W = 1000; // ancho del navegador en pantalla

/* ───────────── Piezas visuales ───────────── */

/** Ventana de navegador que muestra una captura de escritorio. */
const Navegador: React.FC<{
  children: React.ReactNode;
  alto: number;
  style?: React.CSSProperties;
}> = ({ children, alto, style }) => (
  <div
    style={{
      width: VENTANA_W,
      borderRadius: 22,
      overflow: "hidden",
      background: color.grafito,
      boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 13, height: 13, borderRadius: 7, background: "#3A3A3D" }} />
      ))}
      <div
        style={{
          marginLeft: 20,
          flex: 1,
          height: 24,
          borderRadius: 12,
          background: "#2A2A2D",
          fontFamily: fuente.mono,
          fontSize: 15,
          color: color.plata,
          display: "flex",
          alignItems: "center",
          paddingLeft: 14,
        }}
      >
        panel.retailersvenezuela.com
      </div>
    </div>
    <div style={{ position: "relative", height: alto, overflow: "hidden", background: "#fff" }}>{children}</div>
  </div>
);

/**
 * Captura con zoom a un punto: (cx, cy) en píxeles de la imagen original,
 * escala relativa al ancho de la ventana.
 */
const Captura: React.FC<{
  src: string;
  anchoOriginal: number;
  altoOriginal: number;
  cx: number;
  cy: number;
  zoom: number;
  ventanaAlto: number;
  filtro?: string;
}> = ({ src, anchoOriginal, altoOriginal, cx, cy, zoom, ventanaAlto, filtro }) => {
  const base = VENTANA_W / anchoOriginal;
  const s = base * zoom;
  const w = anchoOriginal * s;
  const h = altoOriginal * s;
  // Mantener el punto (cx, cy) en el centro sin mostrar bordes vacíos
  const x = Math.min(0, Math.max(VENTANA_W - w, VENTANA_W / 2 - cx * s));
  const y = Math.min(0, Math.max(ventanaAlto - h, ventanaAlto / 2 - cy * s));
  return (
    <Img
      src={staticFile(src)}
      style={{ position: "absolute", left: x, top: y, width: w, height: h, filter: filtro }}
    />
  );
};

/** Teléfono con una captura móvil (780 px de ancho) que puede desplazarse. */
const TELEFONO_W = 600;
const PANTALLA_W = TELEFONO_W - 28;
const Telefono: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      width: TELEFONO_W,
      height: 1240,
      borderRadius: 78,
      background: "#151517",
      padding: 14,
      boxShadow: `0 50px 140px rgba(0,0,0,0.65), inset 0 0 0 2px #2C2C2F`,
      ...style,
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 64, overflow: "hidden", background: "#F4F4F2" }}>
      {children}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: "50%",
          width: 150,
          height: 40,
          marginLeft: -75,
          borderRadius: 20,
          background: "#000",
        }}
      />
    </div>
  </div>
);

const PantallaMovil: React.FC<{ src: string; scroll: number; opacidad: number }> = ({ src, scroll, opacidad }) => (
  <Img
    src={staticFile(src)}
    style={{
      position: "absolute",
      left: 0,
      top: 40 - scroll * (PANTALLA_W / 780),
      width: PANTALLA_W,
      opacity: opacidad,
    }}
  />
);

/** Marco amarillo que resalta una zona + etiqueta. Coordenadas en la ventana. */
const Resalte: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  texto: string;
  inicio: number;
  arriba?: boolean;
}> = ({ x, y, w, h, texto, inicio, arriba }) => {
  const frame = useCurrentFrame();
  const t = prog(frame, inicio, 14);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: h,
          border: `5px solid ${acento.amarillo}`,
          borderRadius: 16,
          opacity: t,
          transform: `scale(${1.08 - 0.08 * t})`,
          boxShadow: `0 0 40px ${acento.amarillo}66`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x + w / 2,
          top: arriba ? y - 78 : y + h + 18,
          transform: `translateX(-50%) scale(${0.8 + 0.2 * t})`,
          opacity: t,
          background: acento.amarillo,
          color: color.negro,
          fontFamily: fuente.geist,
          fontWeight: 600,
          fontSize: 38,
          padding: "10px 26px",
          borderRadius: 40,
          whiteSpace: "nowrap",
        }}
      >
        {texto}
      </div>
    </>
  );
};

/* ───────────── Escenas ───────────── */

const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Fondo luz={color.plata} y={40} intensidad={0.1} />
      <AbsoluteFill style={{ opacity: 0.16, filter: "blur(14px) grayscale(1)", transform: `scale(${1.25 - frame * 0.001}) rotate(-6deg)` }}>
        <Img src={staticFile("panel/antes-precios.jpg")} style={{ position: "absolute", top: 120, left: -300, width: 1400 }} />
        <Img src={staticFile("panel/antes-posicionamiento.jpg")} style={{ position: "absolute", top: 980, left: 0, width: 1400 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ padding: "0 90px", justifyContent: "center" }}>
        <Etiqueta style={{ opacity: prog(frame, 0, 12), marginBottom: 40 }}>Retailers · Panel de datos</Etiqueta>
        <div style={{ fontFamily: fuente.geist, fontWeight: 600, fontSize: 112, lineHeight: 1.04, letterSpacing: -3.5 }}>
          <Revelar texto="¿Tu panel de datos te da respuestas…" inicio={2} paso={4} style={{ color: color.blanco }} />
          <Revelar texto="o más preguntas?" inicio={62} paso={5} style={{ color: acento.amarillo, marginTop: 18 }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ALTO_ANTES = 562; // 1917×1078 a 1000 px de ancho
const Antes: React.FC = () => {
  const frame = useCurrentFrame(); // 0 = T.antes
  const f = (abs: number) => abs - T.antes;
  // Zoom a cada problema
  const z1 = prog(frame, f(T.filtros) - 6, 20);
  const z2 = prog(frame, f(T.tablas), 22);
  const z3 = prog(frame, f(T.graficos), 24);
  const enTablas = frame >= f(T.tablas) && frame < f(T.graficos);
  const entrada = prog(frame, 0, 20);
  const frase = frame < f(T.filtros) ? "" : frame < f(T.tablas) ? "9 filtros en cada pantalla" : frame < f(T.graficos) ? "Tablas de miles de filas" : "Gráficos donde casi todo es «otros»";
  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 330 }}>
        <Etiqueta style={{ opacity: entrada, marginBottom: 34, fontSize: 34, color: color.plata }}>Antes</Etiqueta>
        <div style={{ opacity: entrada, transform: `translateY(${(1 - entrada) * 60}px)`, position: "relative" }}>
          <Navegador alto={ALTO_ANTES}>
            {enTablas ? (
              <Captura src="panel/antes-precios.jpg" anchoOriginal={1917} altoOriginal={1078} cx={1450} cy={820} zoom={1 + z2 * 0.7} ventanaAlto={ALTO_ANTES} filtro="grayscale(0.7)" />
            ) : frame >= f(T.graficos) ? (
              <Captura src="panel/antes-posicionamiento.jpg" anchoOriginal={1917} altoOriginal={1078} cx={1300} cy={850} zoom={1 + z3 * 1.1} ventanaAlto={ALTO_ANTES} filtro="grayscale(0.4)" />
            ) : (
              <Captura src="panel/antes-posicionamiento.jpg" anchoOriginal={1917} altoOriginal={1078} cx={960} cy={210} zoom={1 + z1 * 0.15} ventanaAlto={ALTO_ANTES} filtro="grayscale(0.7)" />
            )}
          </Navegador>
          {/* Resaltes: coordenadas dentro del navegador (barra de 44 px arriba) */}
          {frame >= f(T.filtros) && frame < f(T.tablas) ? (
            <Resalte x={8} y={44 + 78} w={984} h={64} texto="9 filtros" inicio={f(T.filtros)} arriba />
          ) : null}
          {enTablas ? <Resalte x={640} y={44 + 466} w={350} h={62} texto="1 – 100 de 4.389" inicio={f(T.tablas) + 16} /> : null}
          {frame >= f(T.graficos) ? <Resalte x={330} y={44 + 120} w={420} h={420} texto="69,6 % = «otros»" inicio={f(T.graficos) + 18} arriba /> : null}
        </div>
        <div
          key={frase}
          style={{
            marginTop: 170,
            padding: "0 90px",
            textAlign: "center",
            fontFamily: fuente.geist,
            fontWeight: 600,
            fontSize: 70,
            lineHeight: 1.1,
            letterSpacing: -2,
            color: color.blanco,
          }}
        >
          {frase}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ALTO_NUEVO = 898; // 1440×1293 a 1000 px de ancho
const Rediseno: React.FC = () => {
  const frame = useCurrentFrame(); // 0 = T.rediseno
  const scan = interpolate(frame, [6, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  const lineaY = 44 + scan * ALTO_NUEVO;
  return (
    <AbsoluteFill>
      <Fondo luz={acento.amarillo} y={60} intensidad={interpolate(scan, [0, 1], [0, 0.22])} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}>
        <div style={{ position: "relative" }}>
          <Navegador alto={ALTO_NUEVO}>
            <AbsoluteFill style={{ background: color.grafito }}>
              <Captura src="panel/antes-posicionamiento.jpg" anchoOriginal={1917} altoOriginal={1078} cx={960} cy={540} zoom={1.6} ventanaAlto={ALTO_NUEVO} filtro="grayscale(0.7)" />
            </AbsoluteFill>
            <AbsoluteFill style={{ clipPath: `inset(0 0 ${100 - scan * 100}% 0)` }}>
              <Img src={staticFile("panel/ahora-escritorio.jpg")} style={{ width: VENTANA_W }} />
            </AbsoluteFill>
          </Navegador>
          {scan > 0 && scan < 1 ? (
            <div
              style={{
                position: "absolute",
                left: -40,
                right: -40,
                top: lineaY,
                height: 5,
                background: acento.amarillo,
                boxShadow: `0 0 40px 12px ${acento.amarillo}aa`,
              }}
            />
          ) : null}
        </div>
        <div style={{ marginTop: 110, fontFamily: fuente.geist, fontWeight: 600, fontSize: 84, letterSpacing: -2.5, color: color.blanco }}>
          <Revelar texto="Rediseñado desde cero." inicio={4} paso={5} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const pantallas = [
  { desde: T.celular, src: "panel/ahora-share.jpg", scroll: [0, 560], tag: "Share de anaquel" },
  { desde: T.precios, src: "panel/ahora-precios.jpg", scroll: [420, 760], tag: "Precios vs. competencia" },
  { desde: T.riesgo, src: "panel/ahora-riesgo.jpg", scroll: [100, 1000], tag: "Productos en riesgo" },
  { desde: T.equipo, src: "panel/ahora-equipo.jpg", scroll: [200, 820], tag: "Equipo en campo" },
];

const Ahora: React.FC = () => {
  const frame = useCurrentFrame(); // 0 = T.ahora
  const abs = frame + T.ahora;
  // Escritorio a celular
  const cambio = prog(abs, T.celular - 4, 26);
  const escEntrada = prog(frame, 0, 18);
  // Etiqueta activa
  const activa = [...pantallas].reverse().find((p) => abs >= p.desde) ?? null;
  const tagTexto = abs < T.celular ? "En tu computadora" : abs < T.share ? "…o en tu celular" : activa?.tag ?? "";
  const tagInicio = abs < T.celular ? T.ahora : abs < T.share ? T.celular : activa ? (activa.desde === T.celular ? T.share : activa.desde) : 0;
  const tagT = prog(abs, tagInicio, 14);
  return (
    <AbsoluteFill>
      <Fondo luz={acento.amarillo} y={95} intensidad={0.28} />
      {/* Escritorio */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 380 }}>
        <div
          style={{
            opacity: escEntrada * (1 - cambio),
            transform: `translateY(${cambio * -200}px) scale(${1 - cambio * 0.35})`,
          }}
        >
          <Navegador alto={ALTO_NUEVO}>
            <Img
              src={staticFile("panel/ahora-escritorio.jpg")}
              style={{ width: VENTANA_W, transform: `translateY(${-interpolate(frame, [0, 46], [0, 60], { extrapolateRight: "clamp" })}px)` }}
            />
          </Navegador>
        </div>
      </AbsoluteFill>
      {/* Celular */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 470 }}>
        <div style={{ opacity: cambio, transform: `translateY(${(1 - cambio) * 500}px)` }}>
          <Telefono>
            {pantallas.map((p, i) => {
              const fin = pantallas[i + 1]?.desde ?? T.cierre;
              if (abs < p.desde - 1 || abs > fin + 10) return null;
              const op = i === 0 ? 1 : prog(abs, p.desde, 10);
              const sc = interpolate(abs, [p.desde, fin], p.scroll, {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: suave,
              });
              return <PantallaMovil key={p.src} src={p.src} scroll={sc} opacidad={op} />;
            })}
          </Telefono>
        </div>
      </AbsoluteFill>
      {/* Etiqueta del módulo */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 230 }}>
        <div
          key={tagTexto}
          style={{
            opacity: tagT,
            transform: `translateY(${(1 - tagT) * 24}px)`,
            fontFamily: fuente.geist,
            fontWeight: 600,
            fontSize: 74,
            letterSpacing: -2,
            color: color.blanco,
          }}
        >
          {tagTexto}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const frame = useCurrentFrame(); // 0 = T.cierre
  const logo = prog(frame, 0, 26);
  const demo = prog(frame, T.demo - T.cierre, 20);
  return (
    <AbsoluteFill>
      <Fondo luz={acento.amarillo} x={50} y={100} intensidad={0.35} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 200 }}>
        <Img src={staticFile("imagotipo.svg")} style={{ width: 640, opacity: logo, transform: `scale(${0.92 + logo * 0.08})` }} />
        <div style={{ marginTop: 90, fontFamily: fuente.geist, fontWeight: 500, fontSize: 64, letterSpacing: -1.5, color: color.blanco }}>
          <Revelar texto="Del dato a la estrategia." inicio={18} paso={4} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 260, gap: 26 }}>
        <div style={{ opacity: demo, fontFamily: fuente.geist, fontSize: 46, color: color.plata }}>Pide tu demo en</div>
        <div
          style={{
            opacity: demo,
            transform: `scale(${0.9 + demo * 0.1})`,
            background: acento.amarillo,
            color: color.negro,
            fontFamily: fuente.mono,
            fontWeight: 500,
            fontSize: 44,
            padding: "22px 40px",
            borderRadius: 60,
          }}
        >
          panel.retailersvenezuela.com
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────────── Montaje ───────────── */

const escenas: { C: React.FC; desde: number; hasta: number }[] = [
  { C: Gancho, desde: 0, hasta: T.antes },
  { C: Antes, desde: T.antes, hasta: T.rediseno },
  { C: Rediseno, desde: T.rediseno, hasta: T.ahora },
  { C: Ahora, desde: T.ahora, hasta: T.cierre },
  { C: Cierre, desde: T.cierre, hasta: DURACION_PANEL },
];

// Efectos de sonido: [frame, archivo, volumen]
const sfx: [number, string, number][] = [
  [T.antes - 6, "whoosh", 0.5],
  [T.filtros, "pop", 0.45],
  [T.tablas - 4, "whoosh", 0.35],
  [T.tablas + 16, "pop", 0.45],
  [T.graficos - 4, "whoosh", 0.35],
  [T.graficos + 18, "pop", 0.45],
  [T.rediseno + 4, "escaneo", 0.5],
  [T.ahora - 6, "whoosh", 0.4],
  [T.celular - 4, "whoosh", 0.5],
  [T.share, "pop", 0.4],
  [T.precios, "pop", 0.4],
  [T.riesgo, "pop", 0.4],
  [T.equipo, "pop", 0.4],
  [T.cierre, "golpe", 0.6],
  [T.demo, "pop", 0.45],
];

export const PanelNuevo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: color.negro }}>
    {escenas.map(({ C, desde, hasta }) => (
      <Sequence key={desde} from={desde} durationInFrames={hasta - desde}>
        <C />
      </Sequence>
    ))}
    <Audio src={staticFile("audio/panel-locucion.wav")} />
    {/* Música original (scripts/musica.py), ya con ducking bajo la voz */}
    <Audio src={staticFile("audio/panel-musica.wav")} volume={0.32} />
    {sfx.map(([f, nombre, vol], i) => (
      <Sequence key={i} from={f} durationInFrames={60}>
        <Audio src={staticFile(`audio/sfx/${nombre}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
