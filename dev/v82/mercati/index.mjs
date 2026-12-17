import azioni from './azioni.mjs';
import valutazione from './valutazione.mjs';
import obbligazioni from './obbligazioni.mjs';
import fondi from './fondi.mjs';
import derivati from './derivati.mjs';
import alternativi from './alternativi.mjs';
import base from './guide.mjs';
import bond from './guide-obbligazioni.mjs';
import etf from './guide-fondi.mjs';
import contratti from './guide-derivati.mjs';
import altri from './guide-altri.mjs';
import gAz from './giochi-azioni.mjs';
import gOb from './giochi-obbligazioni.mjs';
import gFo from './giochi-fondi.mjs';
import gDe from './giochi-derivati.mjs';
import gAl from './giochi-altri.mjs';

const giochi={...gAz,...gOb,...gFo,...gDe,...gAl};
const guide={...base,...bond,...etf,...contratti,...altri};

// La posizione è stabile rispetto a riordini e aggiunte. La spiegazione
// di ciascun distrattore si sposta insieme alla risposta anche nel ripasso.
function domanda(id,r){
 const [q,ok,b,c,exp,e1,e2,hint]=r;
 if(r.length!==8||r.some(s=>!s?.trim())||new Set([ok,b,c]).size!==3)throw Error('Quiz incompleto '+id);
 const ans=[...id].reduce((v,ch)=>Math.imul(v^ch.charCodeAt(0),16777619)>>>0,2166136261)%3;
 const options=[b,c],note=[e1,e2];
 options.splice(ans,0,ok);note.splice(ans,0,'');
 return {type:'mcq',q,options,ans,exp,note,hint};
}

export function costruisciMercati(){
 const schede={},lezioni=[];
 for(const [code,rows] of Object.entries(guide)){
   rows.forEach((r,i)=>{
     const key='studio-'+code+'-'+(i+1);
     if(![2,6].includes(r.length)||r.some(x=>!x.trim()))throw Error('Scheda incompleta '+key);
     schede[key]=r;
   });
 }
 for(const l of [...azioni,...valutazione,...obbligazioni,...fondi,...derivati,...alternativi]){
   const {cap,title,idea,regola,legenda,esempio,svolto,senso,quiz,prova,focus,fondo,finale}=l;
   const key='mercati-'+cap,cap82='studio-'+cap;
   const [q,v,unit,dec,hint,soluzione,exp]=prova;
   if(schede[key]||(!cap.startsWith('Az1-')&&!schede[cap82])||
      [title,idea,regola,legenda,esempio,svolto,senso,focus,fondo,q,hint,soluzione,exp].some(x=>!x?.trim())||
      !Number.isFinite(v)||v<0||![0,1,2].includes(dec))throw Error('Lezione incompleta '+cap);
   const ans=Number(v.toFixed(dec));
   schede[key]=[idea,regola,legenda,esempio,svolto,'',senso];
   const game=giochi[cap],testo=q+(dec&&!/decimal|centesim|arrotond/i.test(q)?' Arrotonda a '+(dec===1?'un decimale.':'due decimali.'):'');
   lezioni.push({
     key,cap82,mercato82:cap,sym:cap.slice(0,2),title,minutes:6+Number(cap[2])+Number(!!game),
     ex:[domanda(key,quiz),domanda(key+'#1',finale)],
     flow:[{type:'ex',i:0},
       {type:'num',q:testo,ans,unit,tol:0,dec,hint,exp,soluzione},
       {type:'page',t:focus,x:fondo},
       ...(game?[game]:[]),{type:'ex',i:1}]
   });
 }
 if(Object.keys(giochi).some(cap=>!schede['mercati-'+cap]))throw Error('Gioco senza lezione');
 return {schede,lezioni};
}

export function aggiungiMercati(s,src,swap){
 const {schede,lezioni}=costruisciMercati();
 s=swap(s,'`;\nfunction ordInjectCss()',src('mercati/laboratori.css')+'\n`;\nfunction ordInjectCss()');
 s=swap(s,'const BASI_LIST = ',[
   'RACCOLTA82.push(...'+JSON.stringify(lezioni)+');',
   'const schedeMercato82 = '+JSON.stringify(schede)+';',
   src('mercati/laboratori.js'),src('mercati/registro.js'),'const BASI_LIST = '
 ].join('\n'));
 s=swap(s,'const l = {key, title, sym:m.s, minutes:2, ex, flow, breve:true, note:exp};',
   'const l = {key, title, sym:m.s, minutes:2, ex, flow, breve:true, note:exp};\n      preparaCasoMercato82(l);');
 s=swap(s,'const body=pulisci78([...(l.flow||l.pages||[])','const body=pulisci78([...(l.schedaMercato82||[]),...(l.flow||l.pages||[])');
 s=swap(s,'const short = !metodoQuiz82(q)', 'const short = !q.lesson?.schedaMercato82 && !metodoQuiz82(q)');
 s=swap(s,'<p>${l.title}</p>\n    <details key=${id}>', '<p>${l.schedaMercato82?"Un caso guidato e una lezione pratica con un problema da risolvere.":l.title}</p>\n    <details key=${id}>');
 s=swap(s,'Il caso sviluppa un esempio. Il programma completo comprende anche questi argomenti.',
   '${l.schedaMercato82?"Le due lezioni approfondiscono alcuni dei temi del capitolo.":"Il caso sviluppa un esempio. Il programma completo comprende anche questi argomenti."}');
 s=swap(s,'title=${sig?mats[0].nome:AREE79[id][0]} tag="Esplora"\n    pill=${plural(cs.length',
   'title=${sig?mats[0].nome:AREE79[id][0]} tag="Esplora"\n    pill=${id==="mercati"?cs.length+" corsi · "+size+" capitoli · "+cs.reduce((t,c)=>t+contaLezioni82(c),0)+" lezioni":plural(cs.length');
 s=swap(s,'${q.lesson?.caso82&&q.key===q.lesson.key', '${q.lesson?.mercato82&&html`<span class="borsaLabel82">${q.key===q.lesson.key?"Trova l’indizio decisivo":"Ora decidi tu"}</span>`}${q.lesson?.caso82&&q.key===q.lesson.key');
 s=swap(s,'${l.caso82&&st.note&&html', '${l.mercato82&&html`<${InvitoBorsa82} nav=${nav} cap=${l.mercato82}/>`}${l.caso82&&st.note&&html');
 s=swap(s,'const SCREENS = {', 'const SCREENS = {\n  grafici82:p=>html`<${LaboratoriMercati82} ...${p}/>`, grafico82:p=>html`<${GiocaBorsa82} ...${p}/>`,');
 s=swap(s,'    ${mats.map(m=>html`<section key=${m.sig} class="subject79">',
   '    ${id==="mercati"&&html`<${Item79} card=${true} color=${GIALLO} icon=${SlidersHorizontal} title="Sfide sul grafico" sub=${sig?"Prova i simulatori della materia":"13 simulatori con Rally"} click=${()=>nav.go("grafici82",{sig})}/>`}\n    ${mats.map(m=>html`<section key=${m.sig} class="subject79">');
 s=swap(s,'const invRef = useRef(null), [dopo, setDopo] = useState(false);',
  'const invRef = useRef(null), [dopo, setDopo] = useState(false);\n  useEffect(()=>collegaMercati82(nav),[nav]);');
 return s;
}
