// Apre davvero, nel browser, ogni lezione per intero (la vista «rileggi tutto»): ogni figura, gioco, conto e formula deve disegnarsi, senza errori e senza buchi.
// Serve quando si tocca il motore: una lezione già online può rompersi per un ritocco fatto per un'altra.
// Dalla radice, dopo node sfide/prepara-sito.mjs:  node dev/v82/nuove/test-lettura.mjs [Corso…]     SITO=cartella per un'altra copia
import assert from 'node:assert/strict';import fs from 'node:fs';import http from 'node:http';import path from 'node:path';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);let chromium;for(const m of['playwright','/opt/node-tools/node_modules/playwright/index.js'])try{({chromium}=require(m));break}catch{}
if(!chromium){console.log('SALTATO · Lettura delle lezioni: qui non c’è un browser');process.exit(0)}
const SITO=path.resolve(process.env.SITO??'sfide/sito'),TIPI={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://x').pathname),f=path.join(SITO,u);if(u==='/vuota.html'){r.writeHead(200,{'content-type':'text/html; charset=utf-8'});return r.end('<!doctype html><html lang="it"><meta name="viewport" content="width=device-width"><body style="margin:0">')}
  // i disegni di scena li controlla test-strada: qui basta un segnaposto, così si va in fretta
  if(/\.(svg|webp|png)$/.test(u)&&!u.includes('/katex/')&&fs.existsSync(f)){r.writeHead(200,{'content-type':'image/svg+xml','cache-control':'max-age=9999'});return r.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" width="9" height="9"/>')}
  if(!f.startsWith(SITO)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':(TIPI[path.extname(f)]??'application/octet-stream')+'; charset=utf-8','cache-control':'max-age=9999'});fs.createReadStream(f).pipe(r)});
await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const base=`http://127.0.0.1:${srv.address().port}/`;
const strade=JSON.parse(fs.readFileSync(SITO+'/lezioni/strade.json','utf8')),voluti=process.argv.slice(2),corsi=fs.readdirSync(SITO+'/lezioni/testi').map(f=>f.slice(0,-5)).filter(k=>!voluti.length||voluti.includes(k));
const coda=corsi.flatMap(k=>JSON.parse(fs.readFileSync(`${SITO}/lezioni/testi/${k}.json`,'utf8')).map(l=>({k,c:l.cap,i:l.i,area:strade[k]?.area}))),tutte=coda.length,guai=[];
const b=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
await Promise.all(Array.from({length:4},async()=>{const g=await(await b.newContext({viewport:{width:390,height:760},reducedMotion:'reduce'})).newPage(),err=[];g.on('pageerror',e=>err.push(String(e.message??e)));await g.goto(base+'vuota.html');
  for(let q;q=coda.shift();){err.length=0;const id=`${q.k}-${q.c}-${q.i}`;
    const v=await g.evaluate(async q=>{const M=await import('/lezioni/apri.js');document.body.replaceChildren();const o=document.createElement('div');document.body.append(o);
      try{await M.apri(o,{corso:q.k,area:q.area,capitolo:q.c,numero:q.i,livello:0,appunto:{testo:'',salva(){}},segna:()=>({}),esci(){},dopo:null,info:{id:`prova-${q.k}-${q.c}-${q.i}`,titolo:'Prova',i:q.i,tot:9,cap:q.c,capi:9,prima:'Prima',scopri:'Dopo',leggi:true}})}catch(e){return{e:String(e.message??e)}}
      const r=o.shadowRoot,F=[...r.querySelectorAll('.fig')],x=r.querySelector('.lungo');if(!x)return{e:'non si apre'};
      const buchi=[...x.querySelectorAll('*')].flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3&&/undefined|NaN|\[object|\{[a-zA-Z(]/.test(n.data)&&!e.closest('.katex,annotation,style')).map(n=>n.data.trim().slice(0,60)));
      return{pagine:x.children.length,vuote:F.filter(f=>f.offsetParent&&(f.getBoundingClientRect().height<24||!f.textContent.trim()&&!f.querySelector('svg,img'))).map(f=>f.className),formule:[...r.querySelectorAll('.katex-error')].map(e=>e.title.slice(0,80)),buchi,larga:Math.max(0,...[...x.querySelectorAll('.fig')].map(f=>f.scrollWidth-f.clientWidth))}},q).catch(e=>({e:String(e.message??e).slice(0,160)}));
    const male=[v.e&&'errore: '+v.e,...err.map(e=>'errore: '+e),v.pagine<5&&`solo ${v.pagine} pagine`,v.vuote?.length&&'figura vuota: '+v.vuote,v.formule?.length&&'formula sbagliata: '+v.formule[0],v.buchi?.length&&'testo con un buco: '+v.buchi[0]].filter(Boolean);if(male.length)guai.push(id+' · '+male.join(' · '))}}));
await b.close();srv.close();
assert.equal(guai.length,0,guai.length+' lezioni non si aprono per intero:\n'+guai.sort().join('\n'));
console.log(`OK · Lettura: ${tutte} lezioni di ${corsi.length} corsi aperte per intero nel browser, ogni figura e ogni formula si disegna.`);
