# remotionsiner

Videos de marca de **Retailers** hechos con [Remotion](https://www.remotion.dev/) (React → video).

## Videos

| Composición | Formato | Duración | Archivo |
|---|---|---|---|
| `RetailersPresentacion` | 1080×1920 (9:16, Reels/TikTok/Stories) | 27,5 s | `videos/retailers-presentacion.mp4` |
| `PanelNuevo` | 1080×1920 (9:16) | 31,5 s | `videos/panel-nuevo.mp4` |

## Uso

```bash
npm install
npm run dev      # abre Remotion Studio para previsualizar y editar
npm run render   # genera out/retailers-presentacion.mp4
npm run render:panel   # música + render + volumen final (-14 LUFS)
```

## Estructura

- `src/marca.ts` — colores, acentos y tipografías del sistema de identidad V2.0
- `src/componentes.tsx` — fondo con halo, etiquetas mono, animaciones de texto
- `src/escenas/` — una escena por archivo (Intro, Titular, QueHacemos, Pilares, Datos, Cierre)
- `src/Presentacion.tsx` — orden y duración de las escenas
- `public/` — logos en SVG y fuentes Geist / Geist Mono (SIL OFL)
- `src/panel/` — video del panel nuevo; los tiempos salen de la locución
- `public/panel/` — capturas con marcas, productos, tiendas y personas ya ocultos (`scripts/ocultar.py`). Los originales no se suben.
- `public/audio/` — locución, música original (`scripts/musica.py`) y efectos de sonido originales (`scripts/sfx.py`)
