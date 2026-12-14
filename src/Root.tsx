import { Composition } from "remotion";
import { Presentacion, DURACION } from "./Presentacion";
import { FPS } from "./marca";
import { PanelNuevo, DURACION_PANEL } from "./panel/PanelNuevo";

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="RetailersPresentacion"
    component={Presentacion}
    durationInFrames={DURACION}
    fps={FPS}
    width={1080}
    height={1920}
  />
  <Composition
    id="PanelNuevo"
    component={PanelNuevo}
    durationInFrames={DURACION_PANEL}
    fps={FPS}
    width={1080}
    height={1920}
  />
  </>
);
