import {mkdir} from "node:fs/promises";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";
import {bundle} from "@remotion/bundler";
import {renderMedia,renderStill,selectComposition} from "@remotion/renderer";
import {COMP} from "../src/timing.mjs";

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const args=process.argv.slice(2);
const frameOption=args.find(value=>value.startsWith("--frames="));
const frames=frameOption ? frameOption.slice(9).split(",").map(Number)
  : args.includes("--stills") ? [0,Math.floor(COMP.frames/3),Math.floor(COMP.frames*2/3),COMP.frames-1] : null;

if (frames?.some(frame=>!Number.isInteger(frame)||frame<0||frame>=COMP.frames)) {
  throw new Error(`Frames must be integers from 0 to ${COMP.frames-1}.`);
}

const path=join(root,"out");
await mkdir(path,{recursive:true});
const serveUrl=await bundle({entryPoint:join(root,"src","index.tsx"),publicDir:join(root,"public")});
const composition=await selectComposition({serveUrl,id:COMP.id});

if (frames) {
  for (const frame of frames) {
    await renderStill({serveUrl,composition,frame,output:join(path,`frame-${String(frame).padStart(3,"0")}.png`)});
  }
} else {
  await renderMedia({serveUrl,composition,codec:"h264",outputLocation:join(path,COMP.id+".mp4")});
}
