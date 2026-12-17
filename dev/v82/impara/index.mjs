import {readFileSync} from 'node:fs';
const get=f=>readFileSync(new URL(f,import.meta.url),'utf8');
// Integrazione solo nella versione italiana. I punti di innesto sono
// verificati durante la compilazione, prima di sostituire il sito pubblico.
export function integra91(s){
 function uno(a,b){
  const i=s.indexOf(a);
  if(i<0||s.indexOf(a,i+a.length)!==-1)throw Error('Impara · riferimento da aggiornare '+a.slice(0,100));
  s=s.slice(0,i)+b+s.slice(i+a.length);
 }
 function tratto(a,b,fn){
  const i=s.indexOf(a),j=s.indexOf(b,i+a.length);
  if(i<0||j<0)throw Error('Impara · sezione da aggiornare '+a);
  uno(s.slice(i,j),fn(s.slice(i,j)));
 }
 const elenco=(file,n)=>{
  const rows=JSON.parse(get(file+'.json'));
  if(rows.length!==n||new Set(rows.map(x=>x.key)).size!==n)throw Error('Impara · mappa incoerente '+file);
  return JSON.stringify(Object.fromEntries(rows.map(x=>[x.key,x])));
 };
 const codice=['const titoliPer91='+elenco('mappa',34)+',moduliPer91='+elenco('laboratori',27)+';',
    ...['piano','impara','attivita','console91','esperimenti91'].map(k=>get(k+'.js'))].join('\n');
 tratto('function Learn82({nav})','function related82(',()=>'');
 tratto('function Corso79({nav,code})','function Riserva79(',()=>'');
 tratto('function Stages79({nav,','function Hero81(',()=>'');
 uno('`;\nfunction ordInjectCss()',get('stile.css')+'\n`;\nfunction ordInjectCss()');
 uno('const SCREENS = {',codice+'\nconst SCREENS = {\n  attivita91:p=>html`<${Attivita91} ...${p}/>`,esperimento91:p=>html`<${Esperimento91} ...${p}/>`,riprendi91:p=>html`<${Riprendi91} ...${p}/>`,');
 // La visita via URL non modifica la scelta del corso da seguire.
 uno('   const atlante=new Map',String.raw`   const destinazione=/^#impara-([A-Za-z]+\d+)(?:-(\d+))?$/.exec(location.hash);
   if(destinazione){
     const c=mappa().corsi[destinazione[1]],n=Number(destinazione[2]);
     if(c&&(!n||c.caps[n-1])){
       try{history.replaceState(null,'',location.pathname+location.search)}catch{}
       nav.tab('home');nav.go('corso79',{code:c.code});
       if(n)nav.go('percorso',{course:c.app.id,unit:c.caps[n-1].u.id});
       return;
     }
   }
   const atlante=new Map`);
 uno('memorizza79(l);/* /IT78 */','memorizza79(l);ricorda91(l);/* /IT78 */');
 uno('if(open&&next) apri78(nav,active,next);','if(open)apriPasso91(nav,r,piano91(r).prossimo);');
 tratto('function Tappe79({nav,','function Materie79(',part=>part
  .replace('const groups=', 'const piano=piano91(r),tappa=piano.prossimo;\n  const groups=')
  .replace('credit=changing&&done>0&&!full&&!groups','credit=false')
  .replace('else openLesson79(nav,next||lessons[0])','else apriPasso91(nav,r,tappa)')
  .replace(/const caption=.*?;\n/,"const caption=tappa?(piano.aperto||done?'Continua il percorso':'Inizia il percorso'):'Torna a Impara';\n")
  .replace('<${Meter79} done=${done} total=${total}/>','<${Meter79} done=${done} total=${total}/><div class="sintesi91">${piano.fatte} di ${piano.attivita} attività svolte</div>${!preview&&html`<${Vai91} nav=${nav} r=${r} e=${tappa}/><${Avviso91} p=${piano} nav=${nav}/>`}'));
 uno('  <h2 class="section82">Allenamento libero</h2>','  <${Avviso91} p=${piano91(attiva79(),s)} nav=${nav}/>\n  <h2 class="section82">Allenamento libero</h2>');
 tratto('      ${u.sections.map((sec, si) => { const d = hadCount','    <//>\n    ${pick &&',()=>'      <${Capitolo91} u=${u} nav=${nav} curRef=${curRef}/>\n');
 tratto('function PercorsoScreen({','// «Prima di cominciare»',t=>t
   .replace('max-width:225px','max-width:min(400px,64%)')
   .replace('w=${206} alt="Rally indica la prossima lezione" style="position:absolute;right:-20px;top:calc(var(--otop) + 6px)"','w=${180} alt="" style="position:absolute;max-width:40%;right:0;bottom:-10px"')
   .replace(/class="o-h1m" style=.*?>\$\{u.name\}/,'class="o-h1m titolo91">${u.name}'));
 tratto('function Temi78({u})','function ',t=>t
   .replace('const topics=TEMI78[code][n-1];','const topics=TEMI78[code][n-1],passi=sezione91(mappa().corsi[code].caps[n-1]),nAtt=passi.length-unitLessons(u).length;')
   .replace(/<strong>.*?<\/strong>/,'<strong>${lezioni79(unitLessons(u).length)} · ${nAtt} attività</strong>')
   .replace(/<p>\$\{l\.schedaMercato82.*/,'<p>${passi.filter(a=>a.screen!=="lezione").slice(0,3).map(a=>a.titolo).join(" · ")}</p>')
   .replace(/<small>\$\{l\.schedaMercato82.*/,'<small>Argomenti previsti dal programma</small>'));
 tratto('function LessonDone({','  const conf =',t=>t.replace(/  const goOn = .*\n/,''));
 uno('w=${300} alt="Rally festeggia con il cappello da laureato"','w=${210} alt="Rally festeggia con il cappello da laureato"');
 uno('class="o-pop" style="font-size:44px;line-height:48px;font-weight:800;letter-spacing:-.02em;text-align:center;margin-top:-18px;position:relative">Lezione finita!', 'class="o-pop" style="font-size:34px;line-height:39px;font-weight:800;letter-spacing:-.02em;text-align:center;margin-top:-12px;position:relative">Lezione finita!');
 // L’attività successiva prende il posto della festa. Gli altri accessi
 // restano nel corso, senza anticipare prove scritte o soluzioni.
 uno('<${Porta86} nav=${nav} l=${l}/><${DopoLezione84} nav=${nav} l=${l}/>${wq','${wq');
 uno('<div style="width:100%;padding:8px 0 max(34px,calc(env(safe-area-inset-bottom) + 12px))"><${Btn} cls="lg" bg="#fff" onClick=${goOn}>Continua<//></div>','<${Fine91} nav=${nav} l=${l}/>');
 uno('<div style="display:flex;align-items:flex-start;justify-content:center;gap:20px;margin-top:26px;width:100%">','<div class="premi91" style="display:flex;align-items:flex-start;justify-content:center;gap:14px;margin-top:26px;width:100%">');
 // Le schermate di allenamento libero mantengono le proprie scorciatoie.
 tratto('function LessonScreen({','function LessonAside(',t=>t.replaceAll('<${Porta86} nav=${nav} l=${l}/>',''));
 uno('<${Livelli86} s=${s}/><${Riprendi86} s=${s} nav=${nav} banca=${m.banca}/>','<${Livelli86} s=${s}/>${!nav.impara91&&html`<${Riprendi86} s=${s} nav=${nav} banca=${m.banca}/>`}');
 uno("if(finito)return nav.back();","if(finito)return (nav.continua91||nav.back)();");
 tratto('function TestDone({','function TestReview(',t=>t.replace('onClick=${nav.back}>Continua','onClick=${nav.continua91||nav.back}>Continua'));
 uno(' const [testo,scrivi]=useState(\'\'),[aiuto,guida]=useState(false),[scelta,vai]=useState(-1);',` const bozza=s.risposte91?.[x.id]||{};
 const [testo,scrivi]=useState(bozza.testo||''),[aiuto,guida]=useState(!!bozza.aiuto),[scelta,vai]=useState(bozza.scelta??-1);
 useEffect(()=>{
   if(!testo&&!aiuto&&scelta===-1&&!bozza.testo&&!bozza.aiuto)return;
   s2set(v=>({risposte91:{...v.risposte91,[x.id]:{testo,aiuto,scelta}}}));
 },[testo,aiuto,scelta]);`);
 uno('La motivazione resta su questa schermata. Prima di uscire, confrontala con il modello.','Bozza salvata in questo profilo. Usa dati inventati.');
 tratto('function Caso84({','function Equazione84(',t=>t.replaceAll('${altra&&html','${!nav.impara91&&altra&&html').replaceAll("${lesson&&html","${!nav.impara91&&lesson&&html"));
 uno("const [mostra,cambia]=useState(false),[risposta,scrivi]=useState('');","const [mostra,cambia]=useState(false),[risposta,scrivi]=useState(()=>ripasso?'':s2get().voce91?.[l.key]||'');");
 uno('const avanti=ok=>{programma83(l.key,ok);onNext()};', "const avanti=ok=>{if(!ripasso)s2set(s=>{const voce91={...s.voce91};delete voce91[l.key];return {voce91}});programma83(l.key,ok);onNext()};");
 uno('value=${risposta} onInput=${e=>scrivi(e.target.value)}></textarea></label>', 'value=${risposta} onInput=${e=>{const testo=e.target.value;scrivi(testo);if(!ripasso)s2set(s=>({voce91:{...s.voce91,[l.key]:testo}}))}}></textarea></label>');
 // Salva le risposte durante la verifica a tempo, senza riavviare il timer.
 tratto('function TestRun({','  const submit = () => {',()=>`function TestRun({ nav, test }) {
  const t = test, n = t.qs.length,b=t.bozza91;
  const [i,setI]=useState(clamp(b?.i|0,0,n-1)),[ans,setAns]=useState(b?.ans||{}),[flags,setFlags]=useState(b?.flags||{}),[tab,setTab]=useState('case'),[quit,setQuit]=useState(false);
  const [t0]=useState(()=>b?.t0||Date.now()),dead=t0+t.secs*1000,[leftS,setLeftS]=useState(()=>Math.max(0,Math.round((dead-Date.now())/1000)));
  const scrollRef=useRef(null),stripRef=useRef(null),sent=useRef(false);
  useEffect(()=>{
   if(nav.impara91&&!sent.current)salvaTest91(t,{keys:t.qs.map(q=>q.key),t0,dead,i,ans,flags});
  },[ans,i,flags]);
`);
 uno('    const r = saveTest(t, res, Math.round((Date.now() - t0) / 1000));','    if(nav.impara91)salvaTest91(t,null);\n    const r = saveTest(t, res, Math.min(t.secs,Math.round((Date.now() - t0) / 1000)));');
 uno("'Se esci adesso il test non viene salvato.'","nav.impara91?'Le tue risposte restano salvate. Il tempo continua a scorrere.':'Se esci adesso il test non viene salvato.'");
 uno("const [n,setN]=useState(1000),[indice,setIndice]=useState(3),[solo,setSolo]=useState(false),[scelta,vai]=useState([2,2]);",`const b=s2get().flussi91||{};
 const [n,setN]=useState(b.n??1000),[indice,setIndice]=useState(b.indice??3),[solo,setSolo]=useState(!!b.solo),[scelta,vai]=useState(b.scelta||[2,2]);
 useEffect(()=>{if(nav.impara91)s2set({flussi91:{n,indice,solo,scelta}})},[n,indice,solo,scelta]);`);

 tratto('function Confronto90({','// Quattro contratti',t=>t.replace('  </div>\n <//>`;', '   ${c?.[0]==="btpitalia"?html`<${VerificaBanco91} id="confronto"/>`:nav.impara91&&html`<button class="btn84" onClick=${()=>set(["btpitalia","btpei"])}>Torna alla prova su BTP Italia e BTP€i</button>`}\n  </div>\n <//>`;'));
 uno('   <details class="memo84"><summary>Prova a invertire la conclusione</summary>', '   <${VerificaBanco91} id="flussi"/>\n   <details class="memo84"><summary>Prova a invertire la conclusione</summary>');
 return s;
}

