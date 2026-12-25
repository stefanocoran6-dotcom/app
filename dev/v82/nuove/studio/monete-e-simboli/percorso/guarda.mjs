// node guarda.mjs NOME LARGO ALTO "passo;passo;…"  → foto/NOME-0.png …   passi: foto, ms=300, js=CODICE, tocca=ID (tocco vero), muto=1
import fs from 'node:fs';import {createRequire} from 'node:module';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const Q=new URL('./',import.meta.url).pathname,[,,nome,w='402',h='874',passi='foto',dpr='2',extra='']=process.argv;fs.mkdirSync(Q+'foto',{recursive:true});
const b=await chromium.launch(),x=await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+dpr,hasTouch:+w<700,isMobile:+w<700,reducedMotion:extra.includes('calmo')?'reduce':'no-preference'}),p=await x.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));p.on('console',m=>m.type()==='error'&&E.push(m.text()));p.on('request',r=>/^https?:/.test(r.url())&&E.push('richiesta: '+r.url()));
const T=Date.now();await p.goto('file://'+(process.env.PAGINA||Q+'esce/percorso.html')+(extra.includes('muto')?'#muto':''));await p.waitForFunction(()=>window.__pronta,null,{timeout:9000}).catch(async()=>{console.log('NON PARTE',E.slice(0,4));await b.close();process.exit(1)});console.log('pronta in',Date.now()-T,'ms');await p.waitForTimeout(150);let i=0;
for(const s of passi.split(';')){const[k,...r]=s.split('='),v=r.join('=');
  if(k==='foto')await p.screenshot({path:`${process.env.FOTO||Q+'foto'}/${nome}-${i++}.png`});else if(k==='ms')await p.waitForTimeout(+v);else if(k==='js'){const o=await p.evaluate(v);if(o!==undefined)console.log(JSON.stringify(o))}
  else if(k==='tocca')await(+w<700?p.locator(v).first().tap({timeout:4000}):p.locator(v).first().click({timeout:4000}));else if(k==='tasto')await p.keyboard.press(v);else if(k==='scrivi')await p.keyboard.type(v)}
if(E.length)console.log('ERRORI',[...new Set(E)].slice(0,5));await b.close();
