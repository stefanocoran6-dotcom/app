// I numeri del registro servono solo in compilazione. Le chiavi esistenti
// continuano a identificare lezioni, capitoli e risposte sul dispositivo.
import {integra84} from './clinica/dati.mjs';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const parti=['impresa','gestione','economia','assicurazioni','etica'];
function table(file,size){
 const seen=new Set();
 return read(file).trim().split(/\r?\n/).filter(Boolean).map(line=>{
   const fields=line.split('|').map(v=>v.trim());
   if(fields.length!==size||fields.some(v=>!v)||seen.has(fields[0]))throw Error(file+' · '+line.slice(0,75)+' ('+fields.length+')');
   seen.add(fields[0]);
   return fields;
 });
}
function keyed(rows,n){
 const o=Object.fromEntries(rows.map(([id,...r])=>[id,r]));
 if(rows.length!==n||Object.keys(o).length!==n)throw Error('Righe duplicate o mancanti '+rows.length+' / '+n);
 return o;
}
export function datiAula(){
 const refs=keyed(table('riferimenti.psv',4),527), byKey={}, last={};
 for(const [id,[key,code,ch]] of Object.entries(refs)){
   last[code]=key;byKey[key]={n:+id,code,ch:+ch};
 }
 const orali=keyed([...parti,'finali'].flatMap(n=>table('orale-'+n+'.psv',5)),527);
 const guide=keyed([...parti,'finali'].flatMap(n=>table('guide-'+n+'.psv',7)),126);
 const prove=keyed(table('finali.psv',9),35);
 const lezioni=keyed(parti.flatMap(n=>table(n+'.psv',13)),142);
 const extra=keyed(table('valutazione.psv',13),3);
 const titoli=read('capitoli-etica.txt').trim().split(/\r?\n/);
 if(titoli.length!==8||!prove.Et1)throw Error('Etica incompleta');
 for(const [k,r] of Object.entries(byKey)){
   if(!orali[r.n]||!prove[r.code]||r.n>=402&&!lezioni[r.n])throw Error('Riferimento '+k);
   r.orale=orali[r.n];
   if(r.n>=402){
     r.guida=guide[r.n];
     if(!r.guida)throw Error('Guida mancante '+k);
   }
   r.chiude=k===last[r.code];
 }
 for(let n=528;n<=543;n++)if(!lezioni[n])throw Error('Etica '+n);
 for(const [id,row] of Object.entries({...lezioni,...extra})){
   const [q,a,...rest]=row[7].split('~~');
   if(!q||!a||rest.length||new Set([q,row[8],row[10]]).size!==3)throw Error('Opzioni '+id);
 }
 const dove=keyed(table('destinazioni.psv',5),382);
 const testi=keyed(['uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci'].flatMap(n=>table('approfondisci-'+n+'.psv',8)),382);
 const approfondimenti={};
 for(const [numero,[code,ch,id,pre]] of Object.entries(dove)){
   if(!testi[numero])throw Error('Approfondimento da controllare '+id);
   (approfondimenti[code+'.'+ch]??=[]).push([+numero,id,pre,...testi[numero]]);
 }
 const varianti=keyed(table('varianti.psv',11),34);
 for(const code of Object.keys(prove))if(code!=='Et1'&&varianti[code]?.[5].split(' ').length!==8)throw Error('Varianti '+code);
 return {byKey,lezioni,extra,prove,titoli,approfondimenti,varianti};
}
export function rettifica(s,lang){
 for(const [a,b] of JSON.parse(read('rettifiche.json'))[lang]){
   if(!s.includes(a))throw Error('Testo da ricontrollare '+lang+' '+a.slice(0,45));
   s=s.replaceAll(a,()=>b);
 }
 return s;
}
export function ateneo(s,swap){
 const dati=datiAula();
 s=rettifica(s,'it');
 const i=s.indexOf('function inChiaro82(tex){'),j=s.indexOf('function RigaTex82(',i);
 if(i<0||j<i)throw Error('Renderer matematico non trovato');
 s=s.slice(0,i)+read('testo.js')+s.slice(j);
 s=swap(s,'const short = !q.lesson?.schedaMercato82','const short = !q.lesson?.campus83 && !q.lesson?.schedaMercato82');
 s=swap(s,'${q.lesson?.mercato82&&html`<span class="borsaLabel82">','<${Dati83} l=${q.lesson}/>${q.lesson?.mercato82&&html`<span class="borsaLabel82">');
 s=swap(s,'${q.exp && html`<div class="o-scroll" style="flex:0 1 auto;max-height:34vh;margin-top:6px"><${Rich} text=${q.exp} cls="sm"/>', '${q.exp && html`<div class="o-scroll" style="flex:0 1 auto;max-height:34vh;margin-top:6px">${q.lesson?.campus83?html`<${Testo83} text=${q.exp}/>`:html`<${Rich} text=${q.exp} cls="sm"/>`}');

 s=swap(s,'`;\nfunction ordInjectCss()',read('aula.css')+'\n`;\nfunction ordInjectCss()');

 s=swap(s, "Guardiamo insieme il conto.'}</span></div>\n    <${Rich}" ,"Guardiamo insieme il conto.'}</span></div>\n    ${!teoriaLezione82(l)&&html`<${Avvio83} l=${l}/>`}<${Rich}");
 s=swap(s,'const MAPPA_APP = ', 'const aula83='+JSON.stringify(dati)+';\n'+read('registro.js')+'\nconst MAPPA_APP = ');
 s=swap(s,'  // indici utili','  preparaAula83(COURSES_MEMO);\n  // indici utili');
 s=swap(s,'["Ba2", "Nu1", "Az1",','["Ba2", "Et1", "Nu1", "Az1",');
 s=swap(s,"const mostraTotale82=c=>c.mat.cat==='mercati'||corsiBase82.includes(c.code);","const mostraTotale82=c=>!!c.caps.length;");
 s=swap(s,"const ISTEPS = {","const ISTEPS = { autonomia83:Autonomia83, richiamo83:Richiamo83, scritto83:Scritto83,");
 s=swap(s,"{l.kind === 'los' && calcBtn}","{(l.kind === 'los'||l.campus83||l.appro83) && calcBtn}");
 s=swap(s,'const SCREENS = {',read('cambio.js')+'\n'+read('aula.js')+'\n'+read('autonomia.js')+'\nconst SCREENS = {\n ripasso83:p=>html`<${Ripasso83} nav=${p.nav}/>`,');
 s=swap(s,'const steps = useMemo(() => lessonSteps(l), [lessonKey]);','const steps = useMemo(() => passiAula83(l), [lessonKey]);');
 s=swap(s,'  const [i, setI] = useState(() => clamp(at | 0, 0, Math.max(0, steps.length - 1))),','  const [i, setI] = useState(() => clamp((at ?? s2get().passi83?.[lessonKey]?.i) | 0, 0, Math.max(0, steps.length - 1))),');
 s=swap(s,'[res, setRes] = useState({}), [tab, setTab] = useState(`case`)'.replaceAll('`',"'"),"[res, setRes] = useState(()=>s2get().passi83?.[lessonKey]?.res||{}), [tab, setTab] = useState('case')");
 s=swap(s,'const [inizia82,studia82]=useState(()=>!at&&!ask&&!!scheda82&&steps[0]?.k!=="page");','const [inizia82,studia82]=useState(()=>!at&&!ask&&!i&&!!scheda82&&steps[0]?.k!=="page");');
 s=swap(s,'l?.key==="basi-1-1"&&!at&&!isDone(l.key)','l?.key==="basi-1-1"&&!i&&!at&&!isDone(l.key)');
 s=swap(s,'  const finish = (resNow) => {', '  useEffect(()=>{ if(!done)ricordaPasso83(l.key,i,res); },[lessonKey,i,res,done]);\n  const finish = (resNow) => {\n    ricordaPasso83(l.key,null);\n    if(l.campus83&&!s2get().ripassi83?.[l.key])programma83(l.key,true);');

 s=swap(s,'<div class="o-pad primaIdea82"><${ContenutoTeoria82}', '<div class="o-pad primaIdea82"><${Avvio83} l=${l}/><${ContenutoTeoria82}');
 s=swap(s,'<div style="margin-top:12px">${(() => { const parts = st.fig', '${!i&&(l?.campus83||l?.appro83)&&html`<${Previsione83} l=${l}/>`}${!i&&!l?.campus83&&html`<${Avvio83} l=${l}/>`}<div style="margin-top:12px">${(() => { const parts = st.fig');
 s=swap(s,'${st.widget==="primoComposto82"', '${st.widget==="beta83"&&html`<${Beta83}/>`}${st.widget==="primoComposto82"');
 s=swap(s,'function indizioQuiz82(q){','function indizioQuiz82(q){\n if(q.lesson?.campus83)return q.lesson.campus83.base;');
 s=swap(s,"if(!ok&&scheda82&&st.q.options.length>2","if(!ok&&(scheda82||l.campus83)&&st.q.options.length>2");
 s=swap(s,'const e = explState();\n    if (e.pro) { setLeft(null); setFb(`ko`); }'.replaceAll('`',"'"),"const e = explState();\n    if (e.pro||l.campus83) { setLeft(null); setFb('ko'); }");
 s=swap(s,'<div class="course79">\n      ${c.caps.map','<${InvitoScritto83} c=${c} nav=${nav}/><div class="course79">\n      ${c.caps.map');
 s=swap(s,'${outside&&html`<${Row82}', '<${Oggi83} nav=${nav}/>${outside&&html`<${Row82}');
 s=swap(s,'<${Row82} icon=${History} color="#ebe4ff" title="Ripasso libero"', '<${Oggi83} nav=${nav} ancheVuoto=${true}/><${Row82} icon=${History} color="#ebe4ff" title="Ripasso libero"');
 return integra84(s,swap);
}

export function testoApp83(s,swap){
 s=swap(s,'function Tex({ f, display = false }) {',read('testo.js')+'\nfunction Tex({ f, display = false }) {');
 return s.replace("ref.current.textContent = f.replace(","ref.current.textContent = inChiaro82(f).replace(")
  .replace("catch (e) { ref.current.textContent = f; }","catch (e) { ref.current.textContent = inChiaro82(f); }");
}
