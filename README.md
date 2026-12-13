# Open Video Pipeline

Early extraction of reusable video production utilities. Currently converts scene-relative caption frame offsets into absolute timestamps at 30 FPS. Full rendering and narration are not included yet.

Requires Node.js 22+. Run `node --test src/*.test.mjs`.

```js
import {fixedCaptionSchedule} from './src/captions.mjs';
console.log(fixedCaptionSchedule([{start:2,cues:[{text:'Hello',start:0,end:30}]}]));
```
