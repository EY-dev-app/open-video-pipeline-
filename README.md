# Open Video Pipeline

Early extraction of reusable video production utilities. Currently converts scene-relative caption frame offsets into absolute timestamps at 30 FPS. Includes local vertical video conversion; full scene rendering and narration are not included yet.

Requires Node.js 22+. Run `node --test src/*.test.mjs`.

```js
import {fixedCaptionSchedule} from './src/captions.mjs';
console.log(fixedCaptionSchedule([{start:2,cues:[{text:'Hello',start:0,end:30}]}]));
```

## Convert video
Install FFmpeg, then run `node src/cli.mjs input.mp4 output.mp4`. Output is 1080×1920 H.264 with padding to preserve aspect ratio. Existing output files are not overwritten.
