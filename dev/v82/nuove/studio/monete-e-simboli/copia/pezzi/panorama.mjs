// La città intera con i simboli veri: un fermo immagine o i fotogrammi del filmato.
//   node panorama.mjs fermo OUT.png quanti[,meta]     quanti simboli sono già a colori (4,.55 = quattro finiti e il quinto a metà)
//   node panorama.mjs film CARTELLA [secondi]      node panorama.mjs gradini CARTELLA   (una veduta per ogni strada finita, da 0 a 16)
import fs from 'node:fs';import {createRequire} from 'node:module';import {D,W} from './panorama-dati.mjs';
const {chromium}=createRequire('/')('playwright'),QUI=new URL('../',import.meta.url).pathname,[,,modo='fermo',OUT,arg='4,.55']=process.argv;
const b=await chromium.launch(),pg=await b.newPage({viewport:{width:600,height:600},deviceScaleFactor:1});pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>console.log(m.text()));
await pg.setContent('<canvas id="t"></canvas>');await pg.addScriptTag({path:QUI+'pezzi/panorama-pagina.js'});
const scala=modo==='fermo'?+(process.env.SCALA??1.667):modo==='gradini'?900/W:804/W;await pg.evaluate(([D,s,r])=>window.prepara(D,s,r),[D,scala,modo==='fermo'?scala:1.5]);
const salva=async(f,tipo='image/jpeg',q=.94)=>fs.writeFileSync(f,Buffer.from((await pg.evaluate(([t,q])=>document.getElementById('t').toDataURL(t,q),[tipo,q])).split(',')[1],'base64'));
if(modo==='fermo'){const[n,m=0]=arg.split(',').map(Number);await pg.evaluate(([n,m])=>window.fermo(n,m),[n,m]);await salva(OUT,'image/png');console.log(OUT)}
else if(modo==='gradini'){fs.mkdirSync(OUT,{recursive:true});for(let n=0;n<=16;n++){await pg.evaluate(n=>window.gradino(n),n);await salva(`${OUT}/${String(n).padStart(2,'0')}.jpg`,'image/jpeg',.84)}console.log('17 vedute')}
else{fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});const sec=+(process.argv[4]??8),N=Math.round(sec*30),da=+(process.env.DA??0),a=+(process.env.A??N),passo=+(process.env.PASSO??1);let k=0;for(let i=da;i<a;i+=passo){await pg.evaluate(t=>window.scena(t),i/30);await salva(`${OUT}/${String(k++).padStart(5,'0')}.jpg`)}console.log(k,'fotogrammi')}
await b.close();
