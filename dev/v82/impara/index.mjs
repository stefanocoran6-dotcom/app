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
 const aree=['basi','mercati','aziende','portafoglio','economia'];
 const aperture={};
 for(const area of aree)for(const nome of [area,'ponte-'+area]){
  for(const [chiave,a] of Object.entries(JSON.parse(get(nome+'.json')))){
   if(aperture[chiave]||!a.titolo||a.opzioni.length!==3||!a.opzioni[a.ok])throw Error('Scheda non valida '+chiave);
   aperture[chiave]=a;
  }
 }
 const codice=['const aperture93='+JSON.stringify(aperture)+';','const titoliPer91='+elenco('mappa',34)+',moduliPer91='+elenco('laboratori',27)+';',
    ...['piano','impara','capitoli','attivita','console91','esperimenti91','magazzino','riserva','partenza','inventario','bilanci','prove-bilancio'].map(k=>get(k+'.js'))].join('\n');
 tratto('function Learn82({nav})','function related82(',()=>'');
 tratto('function Corso79({nav,code})','function Riserva79(',()=>'');
 tratto('function Stages79({nav,','function Hero81(',()=>'');
 uno('`;\nfunction ordInjectCss()',get('stile.css')+'\n'+get('inventario.css')+'\n`;\nfunction ordInjectCss()');
 uno('const SCREENS = {',codice+'\nconst SCREENS = {\n  magazzino92:p=>html`<${Magazzino92} ...${p}/>`,attivita91:p=>html`<${Attivita91} ...${p}/>`,esperimento91:p=>html`<${Esperimento91} ...${p}/>`,riprendi91:p=>html`<${Riprendi91} ...${p}/>`,');
 // La visita via URL non modifica la scelta del corso da seguire.
 uno('   const atlante=new Map',String.raw`   if(location.hash==='#materie'){
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab('home');nav.go('catalogo');return;
   }
   if(location.hash==='#inventario'||location.hash==='#riserva-lifo'){
     const base=location.hash==='#inventario',c=mappa().corsi[base?'Bi1':'Bi2'];
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab('home');nav.go('corso79',{code:c.code});
     nav.go('percorso',{course:c.app.id,unit:c.caps[base?4:5].u.id});
     nav.go('magazzino92',{id:base?'base':'riserva',esteso:true});
     return;
   }
   const destinazione=/^#impara-([A-Za-z]+\d+)(?:-(\d+))?$/.exec(location.hash);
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
 tratto('function Home79({nav})','function Scelta79(',()=>'');
 tratto('function Pronta79({','function Esempio79(',()=>'');
 tratto('function Tappe79({nav,','function Riserva79(',()=>get('navigazione.js')+'\n');
 // Mantieni evidenziata la scheda da cui si è aperto il catalogo.
 uno('const tabRef = useRef(tab); tabRef.current = tab;\n  const nav = useMemo(() => ({',
     'const tabRef = useRef(tab); tabRef.current = tab;\n  const nav = useMemo(() => ({\n    get tabOrigine(){return tabRef.current},');
 tratto('function Page79({','function Oggi79(',t=>t.replace('tab="home"', "tab=${nav.tabOrigine||'home'}"));
 uno("'Esplora i percorsi':'The map'","'Tutte le materie':'The map'");
 uno("stato79(route).percent+'%'","stato79(route).percent+'% delle lezioni'");
 uno("R(/* IT78 */LANG==='it' ? 'Esplora' : /* /IT78 */'La mappa', 'Tutte le materie e i tuoi percorsi'", "R('Tutte le materie', 'Corsi, capitoli e lezioni'");
 uno('title="Altri percorsi"','title="Altri obiettivi"');
 uno('<h2>Scegli un percorso</h2>','<h2>Scegli un obiettivo</h2>');
 uno("'Vedi il percorso'","'Vedi il programma'");
 // Stessi nomi anche nelle schermate collegate. Lascia intatti il lessico
 // finanziario (es. percorsi dei prezzi) e le chiavi usate nei salvataggi.
 for(const [prima,dopo] of [
   ['>Il tuo percorso</h2>','>Preferenze di studio</h2>'],
   ['Dal tuo percorso','Dalle tue lezioni'],
   ['fino a cinque domande del percorso attivo','fino a cinque domande sugli argomenti che hai scelto'],
   ['delle prime risposte nel percorso','delle prime risposte'],
   ['Cambia percorso, ','Scegli cosa studiare, '],
   ['>Cambia percorso</button>','>Scegli cosa studiare</button>'],
   ['Ritrovi le domande ancora sbagliate in questo percorso.','Qui puoi rifare le domande che hai sbagliato.'],
   ['label="Nel tuo percorso"','label="I tuoi argomenti"'],
   ['Fuori percorso. Troverai gli errori in «Imparare tutto» o nei percorsi di questo argomento.','Per rivedere gli errori su questo argomento scegli «Imparare tutto».'],
   ['Casi del percorso','Casi da risolvere'],
   ['Fino a 5 domande sul percorso','Fino a 5 domande sui tuoi argomenti'],
   ['su tutto il corso, anche sui capitoli fuori percorso','su tutti i capitoli del corso'],
   ['5 domande sul tuo percorso','5 domande sui tuoi argomenti'],
   ['Le risposte da rivedere nel percorso','Le tue risposte da rivedere'],
   ["'Continua il percorso' : 'Inizia il percorso'","'Continua il corso' : 'Inizia il corso'"],
   ['Prossima tappa · Livello','Prossimo livello ·'],
   ['Passo ${i + 1} di ${n}','Pagina ${i + 1} di ${n}'],
   ['Passo ${Math.min(i + 1, n)} di ${n}','Pagina ${Math.min(i + 1, n)} di ${n}']
 ])uno(prima,dopo);
 uno('`Passo ${iStart + 1} di ${N}`',"'Il tuo livello'");
 uno('`Passo 1 di ${N}`',"'Il tuo obiettivo'");
 tratto("  else if (step === 'esito') {", "  else if (step === 'pronta') body",t=>t
   .replace('La prima unità la sai già: Rally te la segna come fatta. Resta aperta, la ripassi quando vuoi.','Hai già le basi del primo capitolo. Puoi ripassarlo quando vuoi.')
   .replace('Le prime ${NUM_IT[nk] || nk} unità le sai già: Rally te le segna come fatte. Restano aperte, le ripassi quando vuoi.','Puoi saltare i primi ${NUM_IT[nk] || nk} capitoli e ripassarli quando vuoi.')
   .replace('Meglio partire dalla prima unità, così non resta nessun buco.','Inizia dalle basi.')
   .replace("kn ? PathIco(D_CHECK, 20, 3) : k + 1","kn ? PathIco(D_CHECK, 20, 3) : st ? Ico(Coin81,34) : capitolo92(u).n")
   .replace('>La sai già<','>Già studiato<'));
 tratto('function Percorso80({nav})','function Rivedi80(',t=>t.replace('Cambia percorso','Scegli cosa studiare').replaceAll('Cerca percorso o corso','Cerca un obiettivo o un corso').replace("'Percorsi'","'Obiettivi'"));
 uno('  <h2 class="section82">Allenamento libero</h2>','  <${Avviso91} p=${piano91(attiva79(),s)} nav=${nav}/>\n  <h2 class="section82">Allenamento libero</h2>');
 // La C segue il corso attivo anche dall'area e nel riepilogo per gruppi.
 tratto('function Gruppi79({','function Gruppo79({',t=>t
   .replace('const groups=r.id','const meta=piano91(r).prossimo?.x;\n  const groups=r.id')
   .replace('icon=${ico}', 'icon=${meta&&r.caps.slice(from,from+size).includes(meta)?Coin81:ico}'));
 // Identica presentazione dai percorsi, dal programma e dalla scheda materia.
 tratto('function PercorsoScreen({','// «Prima di cominciare»',()=>'');
 tratto('function Temi78({u})','function ',()=>'');
 tratto('      caps.map((x,j)=>html`<${Item79} key=${x.u.id} icon=${icon81(x.u,j+1)}','\n  <//>`;',()=>
  '      html`<${Capitoli92} nav=${nav} caps=${caps} p=${piano91(rotta79(rid))} origine=${true}/>`}');
 uno("const capFatto = x => { const ls = x.u ? unitLessons(x.u) : []; return ls.length > 0 && ls.every(l => isHad(l.key)); };",
  "const capFatto = x => {const s=s2get();return !!x.u&&sezione91(x).every(a=>statoPasso91(a,s));};");
 tratto('        ${parti.map(([t, caps], pk) =>','        <div style="padding:12px 0 max(30px',
  ()=>'        <${Capitoli92} nav=${nav} caps=${C.caps} p=${corso94(C).p} apri=${x=>open(x.u)} raggruppa=${true}/>\n');
 tratto('function MateriaScreen({','// Le 5 domande',t=>t
   .replace(/  const parti = C \?.*\n/,'')
   .replace('C.caps.find(x => x.u && !capFatto(x))', 'corso94(C).e?.x')
   .replace('open(daFare ? daFare.u : null)','daFare ? open(daFare.u) : nav.go("corso79",{code:C.code})')
   .replace("${!mine ? 'Aggiungi alla mia app e inizia'", "${!daFare ? 'Rivedi il corso' : !mine ? 'Aggiungi alla mia app e inizia'"));
 // Il laboratorio si apre direttamente. Un argomento del programma genera
 // al massimo una riga di ripiego per capitolo, dopo le lezioni pertinenti.
 tratto('function cerca78(q){','function suggerimento78',t=>t
  .replace('  return words.length?', '  const lezioni=words.length?')
  .replace(/\n}\s*$/,"\n  return risultati92(words,lezioni);\n}\n"));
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

