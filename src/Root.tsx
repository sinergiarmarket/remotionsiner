import { Composition, Folder } from "remotion";
import { Presentacion, DURACION, type PropsPresentacion } from "./Presentacion";
import { FPS } from "./marca";

// Un mismo guion en tres formatos. Las escenas se adaptan solas (ver useFormato en componentes.tsx).
const formatos = [
  { id: "RetailersPresentacion", width: 1080, height: 1920 }, // 9:16 Reels / TikTok / Stories
  { id: "RetailersPresentacion-Cuadrado", width: 1080, height: 1080 }, // 1:1 feed de Instagram / LinkedIn
  { id: "RetailersPresentacion-Horizontal", width: 1920, height: 1080 }, // 16:9 YouTube / web / presentaciones
];

const sinVoz: PropsPresentacion = { audio: null, subtitulos: null };

// Ejemplo con una locución de prueba (voz sintética) y sus subtítulos generados con Whisper.
// Para tu locución real: pon el audio en public/audio/, corre `npm run subtitular -- public/audio/<archivo>`
// y cambia estas dos rutas.
const conVoz: PropsPresentacion = { audio: "audio/prueba.mp3", subtitulos: "subtitulos/prueba.json" };

export const RemotionRoot: React.FC = () => (
  <>
    {formatos.map((f) => (
      <Composition
        key={f.id}
        id={f.id}
        component={Presentacion}
        durationInFrames={DURACION}
        fps={FPS}
        width={f.width}
        height={f.height}
        defaultProps={sinVoz}
      />
    ))}
    <Folder name="Ejemplos">
      <Composition
        id="Ejemplo-ConVozYSubtitulos"
        component={Presentacion}
        durationInFrames={DURACION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={conVoz}
      />
    </Folder>
  </>
);
