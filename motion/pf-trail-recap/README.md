# Trail Recap Data Reveal

`pf-trail-recap` is a 1080 × 1350 Remotion composition at 60 fps for 324 frames. The four metrics are fictional sample data. Animation is derived from the requested frame, so individual stills match the render timeline.

Run from this directory with the versions in `package.json` already available.

```sh
node --test src/timing.test.mjs
node scripts/render.mjs --stills
node scripts/render.mjs --frames=0,45,90
node scripts/render.mjs
```

The final command writes `out/pf-trail-recap.mp4`. Timing, route geometry and metric values are in `src/timing.mjs`.

`public/assets/mountains.jpg` is a generated alpine photograph included in place of the original. If you have the original `mountains.jpg`, replace the included file. Add `GeistVF.woff2` to the same directory to use Geist. The composition falls back to Arial without it.
