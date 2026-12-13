import {spawn} from 'node:child_process';
export function renderVertical(input, output) {
  if (!input || !output || input === output) throw new Error('Distinct input and output paths required');
  return new Promise((resolve,reject)=>{
    const child=spawn('ffmpeg',['-nostdin','-n','-i',input,'-vf','scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',output],{stdio:'inherit'});
    child.on('error',reject);child.on('close',code=>code===0?resolve(output):reject(new Error('FFmpeg exit '+code)));
  });
}
