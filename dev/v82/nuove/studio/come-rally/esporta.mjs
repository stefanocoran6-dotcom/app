// Porta gli oggetti nell'app: un SVG per ognuno in sito/resi/, la copia piccola (156 px) in sito/resi/p/ e le misure in sito/resi.js.
//   node esporta.mjs            → tutti      node esporta.mjs razzo,tazza   → solo questi (gli altri restano)
import {createRequire} from 'node:module';import {writeFileSync,readFileSync,existsSync,mkdirSync,readdirSync,rmSync} from 'node:fs';import {pathToFileURL} from 'node:url';
const {chromium}=createRequire('/')('playwright'),QUI=new URL('./',import.meta.url).pathname,SITO=QUI+'../../sito/',A={};
for(const f of readdirSync(QUI).filter(f=>/^oggetti\d*\.mjs$/.test(f)).sort())Object.assign(A,(await import(pathToFileURL(QUI+f).href)).A);
const scelti=(process.argv[2]??'').split(',').filter(Boolean),nomi=scelti.length?scelti:Object.keys(A).sort();mkdirSync(SITO+'resi/p',{recursive:true});
const vecchi=scelti.length&&existsSync(SITO+'resi.js')?(await import(pathToFileURL(SITO+'resi.js').href+'?'+nomi.length)).RESI:{},RESI={...vecchi},LATO=156;
// numeri più corti e niente spazi di troppo: il disegno non cambia, il file sì
// (le scale delle scritte sono numeri piccoli, come 0.046: a quelle restano quattro cifre, altrimenti le lettere si rimpiccioliscono)
const stringi=s=>s.replace(/scale\([^)]*\)|(\d+\.\d{2})\d+/g,(t,n)=>n??t.replace(/(\d*\.\d{4})\d+/g,'$1')).replace(/(\.\d*?)0+(?=[^\d.])/g,'$1').replace(/\.(?=[^\d])/g,'').replace(/\s*\n\s*/g,'').replace(/ \/>/g,'/>').replace(/ >/g,'>');
const b=await chromium.launch(),pagine=await Promise.all([0,1,2,3].map(()=>b.newPage({viewport:{width:200,height:200}})));let peso=0,pesoP=0;
const fai=async(q,n)=>{if(!A[n])throw Error('Non c’è il disegno '+n);const s=A[n](),[x,y,w,h]=s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),m=s.match(/<ellipse class="terra"[^>]*cy="([\d.-]+)"/),terra=m?(+m[1]-y)/h:1;
  const f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">`+stringi(s.replace(/^\s*<svg [^>]*>/,'').replace(' class="terra"',''));if(/<text|Gradient|<filter/.test(f))throw Error(n+': testo o sfumature');
  writeFileSync(`${SITO}resi/${n}.svg`,f);peso+=f.length;RESI[n]=[w,h,+Math.min(1,terra).toFixed(3)];
  const k=LATO/Math.max(w,h),W=Math.round(w*k),H=Math.round(h*k),u=await q.evaluate(async([f,W,H])=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(f);await i.decode();const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,W,H);return c.toDataURL('image/webp',.92)},[f,W,H]);
  const d=Buffer.from(u.split(',')[1],'base64');writeFileSync(`${SITO}resi/p/${n}.webp`,d);pesoP+=d.length};
await Promise.all(pagine.map(async(q,i)=>{for(let j=i;j<nomi.length;j+=pagine.length)await fai(q,nomi[j])}));await b.close();
// quello che non è più tra i disegni se ne va
if(!scelti.length)for(const[d,e]of[['resi/','.svg'],['resi/','.webp'],['resi/p/','.webp']])for(const f of readdirSync(SITO+d))if(f.endsWith(e)&&(d==='resi/'&&e==='.webp'||!A[f.slice(0,-e.length)]))rmSync(SITO+d+f);
writeFileSync(SITO+'resi.js',`// Gli oggetti disegnati: [larghezza, altezza, dove tocca terra]. Lo scrive studio/come-rally/esporta.mjs\nexport const RESI=${JSON.stringify(Object.fromEntries(Object.entries(RESI).sort(([a],[b])=>a<b?-1:1)))};\n`);
console.log(`${nomi.length} oggetti · SVG ${(peso/1024).toFixed(0)} KB · piccoli ${(pesoP/1024).toFixed(0)} KB`);
