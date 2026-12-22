import {readFileSync,cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const qui=f=>new URL(f,import.meta.url);
// Le lezioni nuove entrano nella sequenza di Impara. Solo nella versione italiana.
export function integra100(s){
 const uno=(a,b)=>{if(s.split(a).length!==2)throw Error('Lezioni nuove · riferimento da aggiornare '+a);s=s.replace(a,()=>b)};
 uno(' blocchi91.set(x.u,righe);return righe;',' const nuove=ordina100(x,righe);blocchi91.set(x.u,nuove);return nuove;');
 uno(" case 'lezione':return Number(isHad(e.key));"," case 'lezione':return Number(fatta100(e));");
 uno("lista.find(e=>e.l===vecchia)","lista.find(e=>e.l===vecchia||e.nuova?.ls.includes(vecchia))");
 uno(" if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);"," if(e.nuova)return apri('nuova100',{rid:r.id,id:e.id});\n if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);");
 uno('finito:!prossima,progresso:fatte/v.length}',"finito:!prossima,progresso:fatte/v.length,...(v.some(e=>e.nuova)?{lezioni:v.filter(e=>e.screen==='lezione').length,lette:v.filter(e=>e.screen==='lezione'&&statoPasso91(e,s)).length}:{})}");
 uno('const aperto=lista.find(e=>e.id===cerca);','const aperto=lista.find(e=>segno100(e,cerca));');
 uno(' const aperta=v.find(e=>e.id===ultima)||v.find(e=>note.includes(e.id));',' const aperta=v.find(e=>segno100(e,ultima))||v.find(e=>note.some(n=>segno100(e,n)));');
 s=s.replaceAll('e.l.minutes','(e.min||e.l.minutes)');
 const codice=readFileSync(qui('host.js'),'utf8').replace('__PROGRAMMA__',()=>JSON.stringify(JSON.parse(readFileSync(qui('programma.json'),'utf8'))));
 uno('const SCREENS = {',codice+'\nconst SCREENS = {\n nuova100:p=>html`<${Nuova100} key=${p.id} ...${p}/>`,');
 return s;
}
export function copia100(sito){cpSync(fileURLToPath(qui('sito')),join(sito,'lezioni'),{recursive:true})}
export const guscio100=['apri.js','motore.js','mondi.js','citta.js','mappa.js','oggetti.js','disegni.js','base.css','motore.css','katex/katex.min.css','bricolage.woff2','testi/Ba1.json'].map(f=>'./lezioni/'+f);
