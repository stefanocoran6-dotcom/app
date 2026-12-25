// Scrive monete.js nella copia di prova: disegni di tutte le monete + schede.  node fa-monete.mjs
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {dati,TORCHIO,ANELLI} from './pezzi/monete-genera.mjs';import {svg,BOX,p,FORME} from '../zecca/zecca.mjs';
const Q=new URL('./',import.meta.url).pathname,{MONETE:F,SCHEDE}=JSON.parse(fs.readFileSync(Q+'schede.json','utf8')),o={};
for(const f of F){const m=await import(pathToFileURL(f).href);for(const x of m.M?Object.values(m.M):[m.default]){const D=(x.forma??FORME.tonda)(1),fo=x.foro??'';
  o[x.id]={...dati(x,SCHEDE[x.id]??{riga:'',storia:''}),ombra:svg((x.box??BOX).join(' '),`<path d="${D+fo}" fill-rule="evenodd" fill="#c3cede"/><path d="${(x.forma??FORME.tonda)(.9)}" fill="none" stroke="#a9b7cd" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round"/>`),sagoma:`<path d="${D+fo}" fill-rule="evenodd" fill="#ffffff" opacity=".13"/>`}}}
fs.writeFileSync(Q+'sito/lezioni/monete.js','export const MONETE='+JSON.stringify(o)+';\nexport const ANELLI='+JSON.stringify(ANELLI)+';\nexport const TORCHIO='+JSON.stringify(TORCHIO)+';\n');
console.log(Object.keys(o).length,'monete',(fs.statSync(Q+'sito/lezioni/monete.js').size/1024).toFixed(0)+'KB');
