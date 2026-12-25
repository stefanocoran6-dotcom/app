// Ingrandisce un ritaglio di un simbolo.  node lente.mjs out.png nome:x,y,w,h ...
import {createRequire} from 'node:module';import {fresco,terra} from '../../../../sito/mano.js';const {chromium}=createRequire('/')('playwright'),[,,out,...R]=process.argv,B=new URL('../../simboli/',import.meta.url).pathname,S={};
for(const n of [1,2,3,4])Object.assign(S,(await import(B+`lotto-${n}.mjs`)).S);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:600},deviceScaleFactor:1});
await p.setContent('<body style="margin:0;display:flex;flex-wrap:wrap;gap:6px;background:#777">'+R.map((r,i)=>{const [n,v]=r.split(':'),m=S[n](),[x,y,w,h]=v.split(',').map(Number);return`<svg viewBox="${x} ${y} ${w} ${h}" width="590" style="background:${['#ffd0dc','#b5daff','#ffe08a'][i%3]}">${terra(...m.terra)}${fresco(m.d)}</svg>`}).join(''));await p.screenshot({path:out,fullPage:true});await b.close();
