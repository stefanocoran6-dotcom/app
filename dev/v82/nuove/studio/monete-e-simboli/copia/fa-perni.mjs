// Misura dove l'asse dell'anello incontra il bordo di ogni moneta, così i perni la toccano davvero.  node fa-perni.mjs → perni.json
import fs from 'node:fs';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';import {FORME} from '../zecca/zecca.mjs';
const Q=new URL('./',import.meta.url).pathname,{MONETE:F}=JSON.parse(fs.readFileSync(Q+'schede.json','utf8')),L=[];
for(const f of F){const m=await import(pathToFileURL(f).href);for(const x of m.M?Object.values(m.M):[m.default])L.push([x.id,(x.forma??FORME.tonda)(1),x.scalaAnello??.92])}
const {chromium}=createRequire('/')('playwright'),b=await chromium.launch(),p=await b.newPage();
const R=await p.evaluate(L=>{const c=document.createElement('canvas').getContext('2d'),A=126*Math.PI/180;return Object.fromEntries(L.map(([id,d,s])=>{const P=new Path2D(d);return[id,[1,-1].map(v=>{let r=150;while(r>8&&!c.isPointInPath(P,Math.cos(A)*v*r,Math.sin(A)*v*r))r-=.5;return Math.round(Math.min(104,r*s-7))})]}))},L);
await b.close();fs.writeFileSync(Q+'perni.json',JSON.stringify(R));console.log('perni',JSON.stringify(R));
