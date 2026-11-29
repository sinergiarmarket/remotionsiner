# remotionsiner

Videos de marca de **Retailers** hechos con [Remotion](https://www.remotion.dev/) (React → video).

## Videos

Un mismo guion en tres formatos; las escenas se adaptan solas al tamaño.

| Composición | Formato | Uso | Archivo |
|---|---|---|---|
| `RetailersPresentacion` | 1080×1920 (9:16) | Reels, TikTok, Stories | `videos/retailers-presentacion.mp4` |
| `RetailersPresentacion-Cuadrado` | 1080×1080 (1:1) | Feed de Instagram / LinkedIn | `videos/retailers-presentacion-cuadrado.mp4` |
| `RetailersPresentacion-Horizontal` | 1920×1080 (16:9) | YouTube, web, presentaciones | `videos/retailers-presentacion-horizontal.mp4` |
| `Ejemplo-ConVozYSubtitulos` | 1080×1920 (9:16) | Ejemplo con locución de prueba y subtítulos | — |

Duración: 25 s (6 escenas con transiciones de 18 frames).

## Uso

```bash
npm install
npm run dev      # abre Remotion Studio para previsualizar y editar
npm run render   # genera out/retailers-presentacion.mp4
npx remotion render RetailersPresentacion-Cuadrado out/cuadrado.mp4
npx remotion render RetailersPresentacion-Horizontal out/horizontal.mp4
```

## Locución y subtítulos automáticos

1. Copia el audio de la locución en `public/audio/` (mp3, wav o incluso un video).
2. Genera los subtítulos con Whisper (local, en español, sin API key):

   ```bash
   npm run subtitular -- public/audio/locucion.mp3
   ```

   La primera vez compila whisper.cpp y descarga el modelo `small` (~490 MB) en `whisper.cpp/`
   (ignorado por git). Para más precisión: `npm run subtitular -- public/audio/locucion.mp3 medium`.
3. Revisa `public/subtitulos/locucion.json` y corrige palabras mal entendidas (nombres propios, marcas, tildes).
4. En `src/Root.tsx` pon `audio: "audio/locucion.mp3"` y `subtitulos: "subtitulos/locucion.json"` en la composición que quieras.

El estilo de los subtítulos (tamaño, posición, cuántas palabras por página) está en `src/Subtitulos.tsx`.

## Estructura

- `src/marca.ts` — colores, acentos y tipografías del sistema de identidad V2.0
- `src/componentes.tsx` — fondo con halo, etiquetas mono, animaciones de texto, `useFormato()`
- `src/escenas/` — una escena por archivo (Intro, Titular, QueHacemos, Pilares, Datos, Cierre)
- `src/Presentacion.tsx` — orden y duración de las escenas, transiciones entre ellas, audio y subtítulos
- `src/Subtitulos.tsx` — subtítulos palabra por palabra (`@remotion/captions`)
- `scripts/subtitular.mjs` — transcripción con Whisper (`@remotion/install-whisper-cpp`)
- `public/` — logos en SVG, fuentes Geist / Geist Mono (SIL OFL), audios y subtítulos
