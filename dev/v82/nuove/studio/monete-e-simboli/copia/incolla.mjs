// Unisce le scene in un filmato.  node incolla.mjs out.mp4 a1,a2,a3,a4,simboli,parata
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const Q=new URL('./',import.meta.url).pathname+'fotogrammi/',[,,out,quali]=process.argv,T=Q+'tutto/';fs.rmSync(T,{recursive:true,force:true});fs.mkdirSync(T,{recursive:true});let k=0;
for(const s of quali.split(','))for(const f of fs.readdirSync(Q+s).filter(f=>f.endsWith('.jpg')).sort())fs.linkSync(Q+s+'/'+f,T+String(k++).padStart(5,'0')+'.jpg');
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',T+'%05d.jpg','-vf','format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-movflags','+faststart',out]);
console.log(k,'fotogrammi',(k/30).toFixed(1)+'s',(fs.statSync(out).size/1048576).toFixed(1)+'MB');
