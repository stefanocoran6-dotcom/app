import {readFileSync,readdirSync,cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const qui=f=>new URL(f,import.meta.url);
// Le lezioni nuove entrano nella sequenza di Impara. Solo nella versione italiana.
export function integra100(s){
 const uno=(a,b)=>{if(s.split(a).length!==2)throw Error('Lezioni nuove · riferimento da aggiornare '+a);s=s.replace(a,()=>b)};
 uno(' blocchi91.set(x.u,righe);return righe;',' const nuove=ordina100(x,righe);blocchi91.set(x.u,nuove);return nuove;');
 uno(" case 'lezione':return Number(isHad(e.key));"," case 'lezione':return Number(fatta100(e));");
 uno("lista.find(e=>e.l===vecchia)","(ok||!lista[0]?.nuova?lista.find(e=>e.l===vecchia||e.nuova?.ls.includes(vecchia)):null)");
 uno(" if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);"," if(e.nuova)return apri('nuova100',{rid:r.id,id:e.id});\n if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);");
 uno('finito:!prossima,progresso:fatte/v.length}',"finito:!prossima,progresso:fatte/v.length,...(v.some(e=>e.nuova)?{lezioni:v.filter(e=>e.screen==='lezione').length,lette:v.filter(e=>e.screen==='lezione'&&statoPasso91(e,s)).length}:{})}");
 uno('const aperto=lista.find(e=>e.id===cerca);','const aperto=lista.find(e=>segno100(e,cerca));');
 uno(' const aperta=v.find(e=>e.id===ultima)||v.find(e=>note.includes(e.id));',' const aperta=v.find(e=>segno100(e,ultima))||v.find(e=>note.some(n=>segno100(e,n)));');
 s=s.replaceAll('e.l.minutes','(e.min||e.l.minutes)');
 uno(' /* IT78 */if (LANG === "it") return html`<${Learn82} nav=${nav}/>`;/* /IT78 */',' /* IT78 */if (LANG === "it") return html`<${basi100()?Casa100:Learn82} nav=${nav}/>`;/* /IT78 */');
 uno('completa=${()=>mostra95(false)}','completa=${()=>{subito100();enter(()=>auth.guest())}}');
 uno("  if(chiedi95&&!inv)body=html`<${Caffe95}","  const inv100=useMemo(()=>!dopo&&!inv&&invito100(),[]);\n  useEffect(()=>{if(inv100){subito100(inv100);enter(()=>auth.guest())}},[]);\n  if(inv100)body=html`<div class=\"o-scr\" style=\"background:#9fd8ff\"></div>`;\n  else if(chiedi95&&!inv)body=html`<${Caffe95}");
 uno('function Corso79({nav,code,vista}){','function Corso79({nav,code,vista}){\n if(PROGRAMMA100[code]&&LANG===\'it\')return html`<${Verso100} nav=${nav} code=${code}/>`;');
 const codice=(readFileSync(qui('host.js'),'utf8')+readFileSync(qui('casa.js'),'utf8')).replace('__PROGRAMMA__',()=>JSON.stringify(JSON.parse(readFileSync(qui('programma.json'),'utf8'))));
 uno('const SCREENS = {',codice+'\nconst SCREENS = {\n nuova100:p=>html`<${Nuova100} key=${p.id} ...${p}/>`,\n prova100:p=>html`<${Prova100} ...${p}/>`,\n palestra100:p=>html`<${Palestra100} ...${p}/>`,');
 return s;
}
// Rally riceve anche le istruzioni su come spiegare, quando la pagina le manda
export function integraApp100(s){
 const a="Rispondi partendo da questa pagina e usa gli stessi termini della lezione. Se chiede altro, rispondi lo stesso.`;";
 if(s.split(a).length!==2)throw Error('Chiedi a Rally · riferimento da aggiornare');
 s=s.replace(a,()=>a.slice(0,-2)+"${cq.come||''}`;");
 // «Lezione in pausa» sta in una targhetta: sotto si vede la testata della lezione e le scritte si coprivano
 const pausa=/(fontFamily: 'inherit' \} \}, )(q\.where==='News'\|\|q\.where==='Allenati'\?back:lesson \? [^\n]*?"Quiz paused · tap to return"\)\))\),/;
 if(!pausa.test(s))throw Error('Lezione in pausa · riferimento da aggiornare');
 return s.replace(pausa,(_,x,y)=>x+"React.createElement('span',{style:{display:'inline-block',background:'#121b2f',borderRadius:999,padding:'7px 13px'}}, "+y+")),");
}
export function copia100(sito){cpSync(fileURLToPath(qui('sito')),join(sito,'lezioni'),{recursive:true})}
export const guscio100=['apri.js','motore.js','conti.js','patto.js','stampi.js','palestra.js','mondi.js','citta.js','mappa.js','oggetti.js','disegni.js','base.css','motore.css','palazzo.js','quadro.js','palazzo.css','palazzi.json','isola.js','isola.css','isola/scena.js','isola/posti.js','isola/monete.js','isola/rally.json','isola/rally.webp',...readdirSync(qui('sito/isola')).filter(f=>/^sardi/.test(f)).map(f=>'isola/'+f),'katex/katex.min.css','katex/katex.min.js','katex/KaTeX_Main-Regular.woff2','katex/KaTeX_Math-Italic.woff2','katex/KaTeX_AMS-Regular.woff2','katex/KaTeX_Size1-Regular.woff2','katex/KaTeX_Size2-Regular.woff2','katex/KaTeX_Size3-Regular.woff2','katex/KaTeX_Size4-Regular.woff2','bricolage.woff2','testi/Ba1.json','testi/Ba2.json','testi/Nu1.json','testi/Nu2.json',...readdirSync(qui('sito/palestra')).map(f=>'palestra/'+f)].map(f=>'./lezioni/'+f);
