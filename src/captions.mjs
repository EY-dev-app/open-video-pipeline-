export function fixedCaptionSchedule(scenes) {
  return scenes.flatMap(scene=>scene.cues.map(cue=>({text:cue.text,start:(Math.round(scene.start*30)+cue.start)/30,
    end:(Math.round(scene.start*30)+cue.end)/30})));
}
