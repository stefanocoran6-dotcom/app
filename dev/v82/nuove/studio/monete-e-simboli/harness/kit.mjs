// Local rendering kit: serves a built site folder and opens it in Chromium with
// React, icons, KaTeX, Tailwind and fonts served from local copies (no network).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('/opt/node-tools/node_modules/playwright/index.js');
const H=path.dirname(new URL(import.meta.url).pathname);
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
export function serve(dir,port=0){
  return new Promise(ok=>{
    const srv=http.createServer((q,r)=>{
      let p=decodeURIComponent(new URL(q.url,'http://x').pathname); if(p.endsWith('/'))p+='index.html';
      const f=path.join(dir,p); if(p==='/ordine.js'){const b=fs.readFileSync(f,'utf8').replace('useEffect(()=>collegaMercati82(nav),[nav]);',"useEffect(()=>collegaMercati82(nav),[nav]);window.__nav=nav;window.__lez=lessonByKey;window.__mappa=mappa;window.__ul=unitLessons;window.__s2get=s2get;window.__s2set=s2set;window.__passi=passiAula83;window.__ev=c=>eval(c);");r.writeHead(200,{'content-type':MIME['.js'],'cache-control':'no-store'});r.end(b);return}
      if(!f.startsWith(path.resolve(dir))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
      r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(r);
    }).listen(port,'127.0.0.1',()=>ok({port:srv.address().port,close:()=>srv.close()}));
  });
}
const js=b=>({status:200,contentType:'text/javascript; charset=utf-8',headers:{'access-control-allow-origin':'*'},body:b});
const lib=f=>fs.readFileSync(path.join(H,'lib',f),'utf8');
export async function route(ctx){
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/,async rt=>{
    const u=rt.request().url();
    if(u.includes('esm.sh/react-dom'))return rt.fulfill(js(lib('dom.js')));
    if(u.includes('esm.sh/lucide-react'))return rt.fulfill(js(lib('lucide.js')));
    if(u.includes('esm.sh/react@18.3.1/jsx-runtime'))return rt.fulfill(js(lib('jsx.js')));
    if(u.includes('esm.sh/react@18.3.1'))return rt.fulfill(js(lib('react.js')));
    if(u.includes('cdn.tailwindcss.com'))return rt.fulfill(js('(()=>{const s=document.createElement("style");s.textContent='+JSON.stringify(lib('tw.css'))+';document.head.append(s)})()'));
    if(u.includes('/npm/katex@0.16.9/dist/')){
      const f=path.join(H,'node_modules/katex/dist',u.split('/dist/')[1].split('?')[0]);
      if(fs.existsSync(f))return rt.fulfill({status:200,contentType:MIME[path.extname(f)]||'application/octet-stream',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(f)});
    }
    if(u.includes('fonts.googleapis.com')){
      const n=u.includes('IBM+Plex')?0:u.includes('Bricolage')?1:2;
      return rt.fulfill({status:200,contentType:'text/css',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(path.join(H,'fonts/css'+n+'.css'))});
    }
    if(u.includes('fonts.gstatic.com')){
      const f=path.join(H,'fonts',crypto.createHash('md5').update(u+'\n').digest('hex').slice(0,16)+'.woff2');
      if(fs.existsSync(f))return rt.fulfill({status:200,contentType:'font/woff2',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(f)});
    }
    return rt.abort();
  });
}
// A returning learner with a bit of history. Pass {fresh:true} for first launch.
export function seedState(extra={}){
  const now=Date.now();
  return {
    'cc82-source':'80','fl_lang':'it','fl_avvio81':'1',
    'finlearn_user':JSON.stringify({uid:'guest_demo',displayName:'Ospite',guest:true}),
    'fl2_state':JSON.stringify({v:1,name:'Giulia',onboard:{goal:'zero',start:'zero',level:true,t:now-9*864e5},
      mis:{goal:'zero',level:'zero',known:[],more:[],add:[],t:now-9*864e5},cur:'basi',basi:[],seen:{},ans:{},...extra}),
  };
}
// nativo: la finestra è davvero a quella densità, così la registrazione esce in alta definizione
export async function open(base,{w=390,h=844,dpr=2,state,fresh=false,hash='',touch=true,reduced=false,nativo=false}={}){
  const browser=await chromium.launch(nativo?{args:['--force-device-scale-factor='+dpr,`--window-size=${w},${h}`,'--hide-scrollbars']}:{});
  const ctx=await browser.newContext({...(nativo?{viewport:null,hasTouch:true}:{viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch}),locale:'it-IT',timezoneId:'Europe/Rome',serviceWorkers:'block',reducedMotion:reduced?'reduce':'no-preference'});
  await route(ctx);
  if(!fresh){const st=seedState(state);await ctx.addInitScript(o=>{try{if(!sessionStorage.getItem('__seed')){sessionStorage.setItem('__seed','1');for(const k in o)localStorage.setItem(k,o[k])}}catch{}},st);}
  const page=await ctx.newPage();const errors=[];
  page.on('pageerror',e=>errors.push('PAGEERROR '+e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load resource/.test(m.text()))errors.push('CONSOLE '+m.text().slice(0,400))});
  await page.goto(base+(hash?('/#'+hash):'/'),{waitUntil:'load'});
  await page.waitForTimeout(1200);
  return {browser,ctx,page,errors};
}
