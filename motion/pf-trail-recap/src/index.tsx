import {Composition, registerRoot} from "remotion";
import {TrailRecap} from "./TrailRecap";
import {COMP} from "./timing.mjs";

const Root = () => (
  <Composition
    id={COMP.id}
    component={TrailRecap}
    width={COMP.width}
    height={COMP.height}
    fps={COMP.fps}
    durationInFrames={COMP.frames}
  />
);

registerRoot(Root);
