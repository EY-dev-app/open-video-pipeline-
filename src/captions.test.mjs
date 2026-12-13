import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fixedCaptionSchedule} from './captions.mjs';
test('converts frame offsets into absolute seconds',()=>assert.deepEqual(fixedCaptionSchedule([{start:2,cues:[{text:'Hello',start:0,end:30}]}]),[{text:'Hello',start:2,end:3}]));
