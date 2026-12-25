// Foglio di prova delle mosse della marionetta di Rally.  node mosse.mjs USCITA.png "mossa:t[:costume],…"
import {createRequire} from 'node:module';import fs from 'node:fs';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const V='/home/user/app/dev/video/',[,,out,lista]=process.argv,L=lista.split(',').map(x=>x.split(':'));
const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1500,height:200},deviceScaleFactor:1.5})).newPage();
await p.setContent(`<body style="margin:0;background:#cfe3f7;font:600 13px sans-serif;display:grid;grid-template-columns:repeat(7,1fr);gap:8px;padding:8px"></body>`);
for(const f of['rally4.js','rally_mosse.js'])await p.addScriptTag({content:fs.readFileSync(V+f,'utf8')});
await p.evaluate(L=>{L.forEach(([n,t,c],i)=>{const d=document.createElement('div');d.style.cssText='background:#fff8;border-radius:12px;text-align:center;padding:6px';let s='';try{s=rallyMossa(n,+t,{costume:c||null},190,'k'+i)}catch(e){s=e.message}d.innerHTML=n+' '+t+'<br>'+s;document.body.append(d)})},L);
await p.screenshot({path:out,fullPage:true});await b.close();
