// Lezioni nuove (prova): prendono il posto di quelle vecchie dentro il percorso del corso. Le attività che le seguono restano.
// Ogni lezione nuova tiene l'identificativo della prima da cui nasce, così i segnalibri salvati valgono ancora.
// I progressi si scrivono sulle chiavi delle lezioni da cui nascono: chi le aveva già finite non perde niente.
// Una lezione che non nasce da nessuna di quelle vecchie (da: []) sta al suo posto nel capitolo, anche il primo, e il suo progresso vive solo in nuove100:
// niente chiavi inventate nelle figurine o in «basi».
// Un corso può avere solo qualche capitolo nuovo: gli altri restano com'erano finché non sono riscritti.
const PROGRAMMA100=__PROGRAMMA__,nuovo100=(k,n)=>!!PROGRAMMA100[k]?.cap[n];
const codaTipi100=/^(grafico|calcoli|test):/;
const titolo100=t=>t.replace(/\u00a0/g,' ').replace(/[’']/g,"'").trim().toLowerCase();
function ordina100(x,righe){
 if(!nuovo100(x.corso.code,x.n))return righe;
 const P=PROGRAMMA100[x.corso.code],nuove=P.lez.filter(l=>l.c===x.n),usate=new Set(),fuori=[];
 for(const n of nuove){
  const base0=!n.da.length&&(fuori.findLast(r=>r.screen==='lezione')||righe.find(r=>r.screen==='lezione'));
  if(base0){fuori.push({...base0,id:'nuova:'+n.id,key:'nuova:'+n.id,titolo:n.t,obiettivo:n.m+' min',min:n.m,nuova:{...n,chiavi:[],ls:[]}});continue}
  const da=n.da.map(titolo100),vecchie=righe.filter(r=>r.screen==='lezione'&&da.includes(titolo100(r.titolo)));
  if(!vecchie.length){console.error('Lezione nuova senza origine',n.t);return righe}
  vecchie.forEach(r=>usate.add(r));
  const chiavi=vecchie.map(r=>r.key),base=vecchie[0];
  fuori.push({...base,tipo:base.tipo,titolo:n.t,obiettivo:n.m+' min',min:n.m,nuova:{...n,chiavi,ls:vecchie.map(r=>r.l)}});
  for(const r of righe)if(r.screen!=='lezione'&&chiavi.includes(r.key)&&!codaTipi100.test(r.id)&&!usate.has(r)){usate.add(r);fuori.push(r)}
 }
 return fuori.concat(righe.filter(r=>!usate.has(r)));
}
const segno100=(e,id)=>e.id===id||!!e.nuova?.chiavi.some(k=>'lez:'+k===id);
const fatta100=e=>e.nuova?e.nuova.chiavi.length?e.nuova.chiavi.every(isHad):!!s2get().nuove100?.[e.nuova.id]?.t:isHad(e.key);
/* Chiedi a Rally: la chat di sempre, aperta sopra la lezione. Rally riceve la pagina che hai davanti, la tua risposta e come deve spiegare.
   Una chat per ogni pagina: se c'è già, si riapre dov'era */
const COME100=`

COME SPIEGARE QUI (vale più della regola delle 150 parole):
- Parla a chi non sa niente di finanza: frasi corte, parole di tutti i giorni.
- La prima volta che usi una parola tecnica, spiegala subito.
- Se c'è un conto scrivi tutti i passaggi, uno per riga, e di' da dove arriva ogni numero.
- Dopo il conto spiega perché succede, qual è l'errore più comune e un trucco per ricordarlo.
- Usa solo esempi con i soldi: niente paragoni con cose che non c'entrano.
- Chiudi chiedendo se è chiaro, oppure proponendo una domanda facile per provare.`;
const rally100=(nav,id,titolo,dove)=>({passo,nome,testo,prima})=>nav.askAbout({id:`nuova_${id}_${passo}`,title:'Lezione: '+titolo,back:{tab:'home'},first:prima,
 ctx:{kind:'lesson',title:titolo,where:dove,page:nome.slice(0,200),text:testo.slice(0,6000),others:'',come:COME100}});
/* La calcolatrice finanziaria di sempre, aperta sopra una lezione o un esercizio. Il numero che scegli torna nel campo da cui sei partito */
function useFinanziaria100(){
 const [usa,scegli]=useState(null);
 return [f=>scegli(()=>f),usa&&html`<${K.TICalculator} answerMode=${true} onClose=${()=>scegli(null)} onInsert=${v=>{const n=Number(v.replace(',','.'));if(Number.isFinite(n))usa(n)}}/>`];
}
function Nuova100({nav,rid,id,casa,da,amico}){
 const [finanziaria,calcolatrice]=useFinanziaria100(),ref=useRef(null),r=rotta79(rid),e=sequenza91(r).find(a=>a.id===id),[male,riprova]=useState(0);
 useEffect(()=>{
  if(!e)return;
  let vivo=true;const n=e.nuova,P=PROGRAMMA100[e.x.corso.code],cap=P.cap[n.c],s=s2get();
  if(n.chiavi.length){markSeen(e.l);memorizza79(e.l)}segna91(r,e);
  const sorelle=sezione91(e.x).filter(a=>a.nuova);
  const voti=Object.values(s.nuove100||{}).filter(v=>v.t).sort((a,b)=>b.t-a.t).slice(0,4),media=voti.length?voti.reduce((a,v)=>a+(v.s||0),0)/voti.length:0;
  const registra=v=>annota100(n.id,v);let contata=false;
  const segna=({s:voto,fondo,detto})=>{
   if(fondo)registra({f:1});if(detto)registra({d:detto});if(da==='fondo'){addXp(10);return}
   if(contata){addXp(5);return {fatte:sorelle.filter(fatta100).length,tot:sorelle.length}}contata=true;
   const prima=!fatta100(e);
   registra({s:voto,t:Date.now(),g:prima?0:s2get().nuove100?.[n.id]?.g||0,a:null});if(s.ripresa100)s2set({ripresa100:null});
   if(prima){s2set(q=>({basi:[...new Set([...q.basi,...n.chiavi])]}));n.chiavi.forEach(k=>K.albumLearn(k))}
   else n.chiavi.forEach(k=>K.albumReview(k,voto>=0));
   addXp(prima?20:5);s2set({lezione95:dayKey()});
   return {fatte:sorelle.filter(fatta100).length,tot:sorelle.length,nuova:prima};
  };
  // dalla strada: la lezione dopo dello stesso capitolo, poi la sua prova. Da altrove: il passo dopo del percorso, che può essere un caso o una verifica
  const poi=()=>{const j=sorelle.indexOf(e);return sorelle.slice(j+1).concat(sorelle.slice(0,j)).find(a=>!fatta100(a))};
  const prova=()=>!s2get().tetti100?.[e.x.corso.code+'-'+n.c];
  const dopo=casa?{get t(){return poi()?'Prossima lezione':prova()?'Fai la prova del capitolo':'Torna al capitolo'},vai:()=>{const a=poi();a?nav.replace('nuova100',{rid,id:a.id,casa:true}):prova()?nav.replace('prova100',{tipo:'tetto',k:e.x.corso.code,c:n.c}):nav.back()}}
   :{t:'Continua',vai:()=>{const p=dopo91(r,e);capFatto(e.x)?apriFesta95(nav,e.x,true):p?apriPasso91(nav,r,p,true):nav.back()}};
  carica100().then(m=>vivo&&ref.current&&m.apri(ref.current,{corso:e.x.corso.code,area:P.area,capitolo:n.c,numero:n.i,
   livello:media>=1.5?1:media<=-1?-1:0,segna,esci:()=>nav.back(),dopo,
   appunto:{testo:s.nuove100?.[n.id]?.x||'',salva:x=>registra({x})},
   info:{id:n.id,avanzo:s.nuove100?.[n.id]?.a,tieni:a=>registra({a}),titolo:n.t,prima:n.p,scopri:n.s,i:n.i,tot:sorelle.length,dove:luogo100(e.x.corso.code,n.c),capitolo:cap.q,storia:cap.storia,sai:cap.sai,diretto:casa,da,amico,chiedi:rally100(nav,n.id,n.t,`${r.title} · ${cap.q}`),finanziaria,ripresa:casa&&!da&&n.id==='basi-1-1'&&s.ripresa100&&!fatta100(e)?{detto:s.ripresa100}:null}
  })).then(()=>sipario100(true)).catch(er=>{console.error(er);sipario100(true);vivo&&riprova(-Math.abs(male)-1)});
  return ()=>{vivo=false};
 },[id,male>=0?male:0]);
 if(!e||male<0)return html`<${Page79} nav=${nav} title="La lezione non si è caricata"><p class="copy79">Controlla la connessione e riprova.</p>${e&&html`<button type="button" class="vai91" onClick=${()=>riprova(1-male)}>Riprova</button>`}<//>`;
 return html`<${React.Fragment}><div key=${id} ref=${ref} style=${attesa100(e.x.corso.code,e.nuova.c)}></div>${calcolatrice}<//>`;
}
