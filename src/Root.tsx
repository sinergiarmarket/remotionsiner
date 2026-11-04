import { Composition } from "remotion";
import { Presentacion, DURACION } from "./Presentacion";
import { FPS } from "./marca";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="RetailersPresentacion"
    component={Presentacion}
    durationInFrames={DURACION}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
