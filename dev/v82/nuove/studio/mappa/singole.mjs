// Foto singole della mappa di prova.  node singole.mjs CARTELLA W H DPR nome=query …
import {serve} from './server.mjs';import {createRequire} from 'node:module';import fs from 'node:fs';
const {chromium}=createRequire('/')('playwright'),[,,dir,W,H,dpr,...Q]=process.argv,s=await serve(),b=await chromium.launch();fs.mkdirSync(dir,{recursive:true});
await Promise.all(Q.map(async x=>{const i=x.indexOf('='),n=x.slice(0,i),q=x.slice(i+1),c=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:+dpr,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',n,e.message));await p.goto(`http://127.0.0.1:${s.porta}/prova.html?${q}`);await p.waitForFunction(()=>window.pronto,null,{timeout:15000});const f=new URLSearchParams(q).get('fai');if(f)await p.evaluate(f);await p.waitForTimeout(+(new URLSearchParams(q).get('ms')??1200));await p.screenshot({path:`${dir}/${n}.png`});await c.close()}));
await b.close();s.chiudi();console.log(fs.readdirSync(dir).join(' '));
