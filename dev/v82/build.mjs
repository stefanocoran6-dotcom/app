import {integra95} from './render/index.mjs';
import {integra100,integraApp100,sigla100,copia100,guscio100} from './nuove/index.mjs';
import {USCITA82,aggiorna82} from './nuove/uscita.mjs';
import {integraAppSfida95} from './render/sfida.mjs';
import {integra91} from "./impara/index.mjs";
import {integra86} from './ateneo/margini/index.mjs';
import {ateneo,rettifica,testoApp83} from './ateneo/index.mjs';
import {aggiungiMercati} from './mercati/index.mjs';
import {strumenti82,italiano82} from './italia.mjs';
import {lezioni82} from './lezioni.mjs';
import {application as languageApp, international, chooser, french} from './locale.mjs';
import {avvioApp,avvioHtml} from './avvio.mjs';
import {centerSplash} from './splash.mjs';
// La 82 usa il programma e i motori di gioco della 81. Le versioni storiche
// sono generate dallo stesso albero prima di sostituire i file della radice.
import { readFileSync,writeFileSync,mkdirSync,cpSync,readdirSync } from 'node:fs';
import { join } from 'node:path';
const src=f=>readFileSync(new URL('./'+f,import.meta.url),'utf8');
function swap(s,a,b){
 if(!s.includes(a))throw Error('Base 82 incompatibile: '+a.slice(0,90));
 return s.replace(a,()=>b);
}
function range(s,from,to,change){
 const i=s.indexOf(from),j=s.indexOf(to,i+from.length);
 if(i<0||j<0)throw Error('Manca la sezione '+from+' / '+to);
 return s.slice(0,i)+change(s.slice(i,j))+s.slice(j);
}
function games(s){
 const header='  return html`<${Frame82} nav=${nav} tab="sfide">\n    <${GameTop82} nav=${nav} g=${g} gOk=${gOk} gFatta=${gFatta} gioca=${gioca} a=${a} fila=${fila}/>\n';
 s=range(s,'  return html`<${Room}','      <div class="o-tiles"',()=>header);
 const tiles=s.indexOf('      <div class="o-tiles"');
 const vs=s.indexOf('      <h2 class="o-h2"',tiles), trophies=s.indexOf('      <div style="display:flex;align-items:baseline',vs);
 if(vs<0||trophies<0)throw Error('Giochi mancanti');
 s=s.slice(0,tiles)+s.slice(vs,trophies)+
 '      <h2 class="section82">${it82?"Giochi in solitaria":"Solo games"}</h2>\n'+s.slice(tiles,vs)+s.slice(trophies);
 s=swap(s,'<h2 class="o-h2">${lg.name}','<h2 class="o-h2 league82">${lg.name}');
 s=swap(s,'    <//>\n    ${vivo &&','  <//>\n    ${vivo &&');
 return swap(s,'\n  <//>`;\n}', '\n  `;\n}');
}
function coach(s){
 const a=s.indexOf('  return html`<${Room}'),b=s.indexOf('<div class="o-coach">',a),c=s.indexOf('</div>`',b);
 const h=s.indexOf('${hist &&',c),end=s.lastIndexOf('  <//>`;');
 if([a,b,c,h,end].some(x=>x<0))throw Error('Chat incompleta');
 return s.slice(0,a)+[
 '  return html`<${Frame82} nav=${nav} tab="coach">',
 '    <div class="between82"><h1>AI Coach</h1><div class="o-rowf" style="gap:8px">',
 '    ${active&&html`<button class="chip82" aria-label=${it82?"Nuova chat":"New chat"} onClick=${()=>newChat()}>${Ico(Plus,20)}</button>`}',
 '    ${chats.length>0&&html`<button class="chip82" aria-label=${it82?"Conversazioni":"History"} onClick=${()=>setHist(true)}>${Ico(History,20)}</button>`}</div></div>',
 '    ${active && Chat ? html`'+s.slice(b,c+6)+'` : html`<${CoachStart82} nav=${nav} coach=${coach} newChat=${newChat}/>`}',
 '  <//>',s.slice(h,end),'  `;','}','',''].join('\n');
}
function screens(s,it){
 s=range(s,'.cc-word{','.skip81{z-index:',()=>'');
 s=swap(s,'./storage81.js','./storage82.js');
 s=swap(s,'`;\nfunction ordInjectCss()',src('theme.css')+'\n`;\nfunction ordInjectCss()');
 s=swap(s,'const ROOM = { home: AZ, allenati: MENTA, sfide: PESCA, coach: LILLA, profilo: ROSA };',
 "const ROOM = {home:'#85eabe',allenati:'#cebcff',news:'#ffdf70',coach:'#b6d8ff',profilo:'#85eabe',sfide:'#cebcff'};");
 s=swap(s,it?"['sfide', 'Sfide']":"['sfide', 'Challenges']","['news', 'News']");
 s=swap(s,'const D_TABS = {',"const D_TABS = {\n  news:'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4',");
 s=s.replaceAll('PathIco(D_TABS[id], 22, 2.2)',"id==='allenati'?Ico(Dumbbell,22,2.1):PathIco(D_TABS[id],22,2.1)");
 for(const name of ['Rail','TabBar']){
   const fn='function '+name+'({ tab, go }) {';
   s=swap(s,fn,fn+"\n  if(tab==='sfide')tab='allenati';");
 }
 s=range(s,'function SfideScreen({ nav }) {','\n}',t=>games(t+'\n}').slice(0,-2));
 s=range(s,'function CoachScreen({ nav }) {','\n}',t=>coach(t).trimEnd().slice(0,-1));
 s=swap(s,'const tabScreen = ',"const tabScreen = tab === 'news' ? html`<${News82} nav=${nav}/>` : ");
 s=swap(s,'<${ProfiloScreen} nav=${nav}/>','<${Profile82} nav=${nav}/>');
 s=range(s,'function LessonScreen(', 'function LessonAside(',t=>{
   t=swap(t,'n=${steps.length} i=${i}/>','n=${steps.length} i=${i} right=${html`<${Mark82} l=${l}/>`}/>');
   if(it)t=swap(t,'title=${l.title}/>','title=${l.title} right=${html`<${Mark82} l=${l}/>`}/>');
   return t;
 });
 s=swap(s,'right=${askBtn}', 'right=${html`<div class="o-rowf" style="gap:6px"><${Mark82} l=${l}/>${askBtn}</div>`}');
 s=swap(s,'NEWS.req = null;','NEWS.req = null; NEWS.err=true;newsPing();');
 s=swap(s,"NEWS.req = newsJson('./notizie.json')","NEWS.err=false; NEWS.req = newsJson('./notizie.json')");
 s=swap(s,"NEWS.data = (j &&","if(!j || !Array.isArray(j.articoli))throw Error('news'); NEWS.data = (j &&");
 s=swap(s,"NEWS.idx = j &&","if(!j || !Array.isArray(j.articoli))throw Error('index'); NEWS.idx = j &&");
 s=range(s,'function ArticleScreen(', 'function NewsArchiveScreen(',t=>{
   t=swap(t,'<span aria-hidden="true" style="width:44px;flex:none"></span>','<${Save82} a=${a}/>');
   return swap(t,'${a.fonti &&','<${NewsTools82} nav=${nav} a=${a}/>\n      ${a.fonti &&');
 });
 if(it){
   s=swap(s,"PRO_MONTH = '5,99 €'","PRO_MONTH = '2,99 €'");
   s=swap(s,"const [plan, setPlan] = useState('anno');","const [plan, setPlan] = useState('mese');");
   s=swap(s,"'Tutta la finanza, senza limiti.'","'Anteprima dei piani · Nessun addebito'");
   s=swap(s,'<${Home79} nav=${nav}/>','<${Learn82} nav=${nav}/>');
   s=swap(s,'<${Allenati80} nav=${nav}/>','<${Gym82} nav=${nav}/>');
   s=swap(s,'function Giro80({nav,title,items,id,','function Giro80({nav,title,items,id,daily82,');
   s=swap(s,'    registra80(q,ok);','    registra80(q,ok);\n    if(last&&daily82)s2set(s=>({daily82:{...s.daily82,[daily82]:{date:dayKey(),correct:okN+Number(ok),total:items.length}}}));');
   s=swap(s,'      ${pair&&q.offerte.map','      <${Ask82} nav=${nav} id=${q.key+"_"+(q.seed??0)+"_"+sel} title=${nome80(q)} text=${[q.q,q.options?.join(" · "), "Risposta data "+(q.numeric?sel:q.options?.[sel]),"Soluzione "+(q.numeric?q.ans:correct),q.exp].join("\\n")} tab="allenati"/>\n      ${pair&&q.offerte.map');
 }else{
   s=swap(s,"PRO_MONTH = CUR + '5.99'","PRO_MONTH = CUR + '2.99'");
   s=swap(s,'<${AllenaSwitch} on="allenati" nav=${nav}/>', '<${AllenaSwitch} on="allenati" nav=${nav}/><div><button class="chip82" style="margin-top:8px" onClick=${()=>nav.tab("sfide")}>${PathIco(D_TABS.sfide,18)} Challenges</button></div>');
 }
 const routes='const SCREENS = {\n  saved82:p=>html`<${Saved82} nav=${p.nav}/>`,\n'+
   (it?'  results82:p=>html`<${Results82} nav=${p.nav}/>`, why82:p=>html`<${Results82} nav=${p.nav} why=${true}/>`,\n':'');
 return swap(s,'const SCREENS = {',src('common.js')+'\n'+(it?src('study.js'):'')+'\n'+routes);
}
export function build82(site){
 const read=f=>readFileSync(join(site,f),'utf8'), put=(f,data)=>writeFileSync(join(site,f),data);
 const prev=join(site,'v80'), base=join(site,'v81');
 const legacy=readdirSync(site).filter(f=>!['v80','v81','_headers'].includes(f));
 mkdirSync(prev,{recursive:true});
 for(const f of legacy)cpSync(join(site,f),join(prev,f),{recursive:true});
 put('v80/sw.js',swap(read('v80/sw.js'),"k !== CACHE","k.startsWith('finlearn-v80') && k !== CACHE"));
 const extra=['menta.svg','lilla.svg','coppa.svg','stelle.svg'];
 for(const f of [...extra,'moneta.svg','storage82.js'])put(f,src(f));
 // Rally con bandana, cuffie, corona, tocco e maschera: gli accessori ridisegnati come lui (nuove/studio/come-rally/accessori.mjs)
 cpSync(new URL('./rally/',import.meta.url),join(site,'rally'),{recursive:true});
 for(const f of ['sigla.mp3','favicon.svg','icon-180.png','icon-192.png','icon-512.png','icon-512-maskable.png'])cpSync(join(base,f),join(site,f));
 put('sigla.js',sigla100(centerSplash(read('v81/sigla.js'),src('wordmark.svg'),swap,range)));
 const page=aggiorna82(swap(read('v81/index.html'),"'/v81/sw.js'","'/sw.js'"),swap);
 const manifest=JSON.parse(read('v81/manifest.webmanifest'));
 delete manifest.orientation;
 put('manifest.webmanifest',JSON.stringify(manifest,null,2));
 let application=swap(swap(read('v81/app.js'),'./storage81.js','./storage82.js'),"const FL_VERSION = '81';","const FL_VERSION = '82';");
 application=swap(application,"const back = lesson ?", "const back = q.where==='News'?L('Torna alla notizia','Back to article'):q.where==='Allenati'?L('Torna all’esercizio','Back to practice'):lesson ?");
 application=swap(application,"lesson ? L('Lezione in pausa", "q.where==='News'||q.where==='Allenati'?back:lesson ? L('Lezione in pausa");
 application=languageApp(application);
 put('index.html',avvioHtml(page,application,src,swap));
 put('app.js',integraApp100(integraAppSfida95(testoApp83(avvioApp(strumenti82(application,src,swap),swap),swap))));
 // Il vecchio link GitHub usa l'host esplicito, il Worker usa sempre la propria origine.
 const casaCorrente=s=>swap(s,"const SFIDE_HOST = 'finlearn-sfide.finlearn27.workers.dev';","const SFIDE_HOST = 'finlearn-sfide.27financelearn.workers.dev';");
 const it=chooser(screens(casaCorrente(read('v81/ordine.js')),true));
 const en=international(chooser(screens(casaCorrente(read('v81/ordine_en.js')),false)),it);
 put('ordine.js',integra100(integra95(integra91(integra86(ateneo(aggiungiMercati(italiano82(it,src,swap,lezioni82()),src,swap),swap),swap)))));
 put('ordine_en.js',rettifica(en,'en'));
 put('ordine_fr.js',rettifica(french(en),'fr'));
 let sw=read('v81/sw.js').replaceAll('centcraft-81-','centcraft-82-').replaceAll('./storage81.js','./storage82.js').replaceAll('caches.match(','localMatch(');
 sw=swap(sw,"const CACHE = 'centcraft-82-a';",`const CACHE = '${USCITA82.copia}';`);
 sw=swap(sw,'const SHELL = [','const localMatch=q=>caches.open(CACHE).then(c=>c.match(q));\nconst SHELL = ["./ordine_fr.js","./rally/calmo.svg",'+extra.map(f=>JSON.stringify('./'+f)).concat(guscio100.map(f=>JSON.stringify(f))).join(',')+',');
 sw=swap(sw,'const u = new URL(e.request.url);',"const u = new URL(e.request.url);\n  if(u.origin===self.location.origin && /^\\/v(?:80|81)\\//.test(u.pathname))return;");
 put('sw.js',sw);
 copia100(site);
}
