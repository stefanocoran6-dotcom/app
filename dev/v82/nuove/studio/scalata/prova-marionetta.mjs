import {createRequire} from 'node:module';import fs from 'node:fs';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const V='/home/user/app/dev/video/',Q=new URL('./',import.meta.url).pathname,[,,out,lista,fondo='#b9dcf7']=process.argv,L=lista.split(',').map(x=>x.split(':'));
const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1500,height:200},deviceScaleFactor:1.3})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.setContent(`<body style="margin:0;background:${fondo};font:600 12px sans-serif;display:grid;grid-template-columns:repeat(8,1fr);gap:6px;padding:6px"></body>`);
await p.addScriptTag({content:['rally4.js','rally_mosse.js'].map(f=>fs.readFileSync(V+f,'utf8')).join('\n').replace(/^const R4M/m,'var R4M')+'\n'+fs.readFileSync(Q+'marionetta.js','utf8')});
await p.evaluate(L=>{L.forEach(([c,n,t])=>{const d=document.createElement('div');d.style.cssText='text-align:center;padding:34px 0 0';let s='';try{s=scalatore(c,n,+t,{larga:165})}catch(e){s=e.message}d.innerHTML=s+'<br>'+n+' '+t;document.body.append(d)})},L);
await p.screenshot({path:out,fullPage:true});await b.close();
