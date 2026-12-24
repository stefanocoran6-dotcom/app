// Il palazzo è la schermata Impara dei corsi di base: un capitolo è una casa, una lezione una stanza da accendere.
// Non tiene un registro suo: le luci sono le lezioni già finite, qui si aggiungono solo tetti, fondamenta e giri di ripasso.
const BASI100=Object.keys(PROGRAMMA100),GIRI100=[1,3,7,16,35,80];
let motore100;const carica100=()=>motore100??=import('./lezioni/apri.js').catch(e=>{motore100=null;throw e});
const elenco100=k=>sequenza91(rotta79(k)).filter(e=>e.nuova);
const sigla100=e=>`${e.x.corso.code}-${e.nuova.c}-${e.nuova.i}`;
const trova100=id=>elenco100(id.split('-')[0]).find(e=>sigla100(e)===id);
const giorno100=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const annota100=(id,v)=>s2set(q=>({nuove100:{...q.nuove100,[id]:{...q.nuove100?.[id],...v}}}));
function stato100(){
 const s=s2get(),oggi=giorno100(Date.now()),luci={},fondo={};
 for(const k of BASI100)for(const e of elenco100(k)){
  const q=s.nuove100?.[e.nuova.id]||{},id=sigla100(e);
  if(fatta100(e))luci[id]={fioca:!!q.t&&oggi-giorno100(q.t)>=GIRI100[Math.min(q.g||0,5)]};
  if(q.f)fondo[id]=1;
 }
 return {luci,fondo,palestra:{...s.palestra100},caso:{...s.caso100},tetti:{...s.tetti100},qui:s.qui100,serie:streakDays(),posta:s.stime95?.giorno!==dayKey(),ripassato:s.riaccese100===dayKey(),aMeta:s.ripresa100?'Ba1-1-1':null};
}
// il corso che stai seguendo ha il palazzo?
function basi100(){if(invito100())return true;const r=attiva79(),x=piano91(r).prossimo?.x||r.caps.at(-1);return !!PROGRAMMA100[x.corso.code]}
const qui100=(k,c)=>s2set({qui100:{k,c}});
// Il link di una stanza: …#stanza-ba1-1-1-80. Chi lo apre gioca subito quella domanda, e il numero dell'amico lo vede dopo aver detto il suo
function invito100(){
 const m=LANG==='it'&&/^#stanza-([a-z0-9]+)-(\d+)-(\d+)(?:-(\d+))?$/i.exec(location.hash),k=m&&BASI100.find(a=>a.toLowerCase()===m[1].toLowerCase()),e=k&&trova100(`${k}-${+m[2]}-${+m[3]}`);
 return e?{id:sigla100(e),k,c:e.nuova.c,amico:m[4]}:null;
}
const casa0100=()=>location.origin+location.pathname;
function chiedi100(id,domanda){
 const e=trova100(id),d=s2get().nuove100?.[e.nuova.id]?.d,t=domanda||e.nuova.t,n=d&&!d.includes(',')&&/^\d+/.exec(d.replace(/\./g,''))?.[0];
 return {testo:d?`${t} Io ho detto ${d}. E tu?`:`${t} Tu che cosa dici?`,link:`${casa0100()}#stanza-${id.toLowerCase()}${n?'-'+n:''}`};
}
function Casa100({nav}){
 const ref=useRef(null),casa=useRef(null),[vecchia,arrenditi]=useState(false),s=useS2();
 useEffect(()=>{
  let vivo=true,occhio;
  const vai=(id,da,amico)=>{const e=trova100(id);qui100(e.x.corso.code,e.nuova.c);nav.go('nuova100',{rid:e.x.corso.code,id:e.id,casa:true,da,amico})};
  const invitato=()=>{const i=invito100();if(!i)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}vai(i.id,undefined,i.amico)};
  invitato();window.addEventListener('hashchange',invitato);
  const altri=Object.keys(mappa().corsi).filter(k=>!PROGRAMMA100[k]).length;
  carica100().then(m=>vivo&&ref.current&&m.casa(ref.current,{corsi:BASI100,primo:!Object.keys(s2get().nuove100||{}).length,leggi:stato100,altri:{t:'Altre materie',p:`Azioni, obbligazioni, derivati: ${altri} corsi`},
   azioni:{entra:id=>vai(id),fondo:id=>vai(id,'fondo'),tetto:(k,c)=>{qui100(k,c);nav.go('prova100',{tipo:'tetto',k,c})},riaccendi:ids=>nav.go('prova100',{tipo:'riaccendi',ids}),allena:(k,c,che)=>{qui100(k,c);nav.go('palestra100',{k,c,che})},
    posta:()=>nav.go('sfida95'),altri:()=>nav.go('catalogo'),qui:qui100,chiedi:chiedi100,indirizzo:casa0100}})).then(p=>{
   if(!p||!vivo)return;casa.current=p;
   // le schermate aperte sopra lasciano la casa dov'è: quando torna visibile si guarda che cosa è cambiato
   const strato=ref.current.closest('.o-layer');if(strato){occhio=new MutationObserver(()=>strato.style.visibility==='visible'&&p.aggiorna());occhio.observe(strato,{attributes:true,attributeFilter:['style']})}
  }).catch(er=>{console.error(er);vivo&&arrenditi(true)});
  return ()=>{vivo=false;occhio?.disconnect();window.removeEventListener('hashchange',invitato)};
 },[]);
 useEffect(()=>{const strato=ref.current?.closest('.o-layer');if(strato?.style.visibility!=='hidden')casa.current?.aggiorna()},[s]);
 if(vecchia)return html`<${Learn82} nav=${nav}/>`;
 return html`<div class="o-scr c82 casa100" style="background:#9fd8ff"><style>.o-app .casa100 .o-tabs::after{display:none}</style><div ref=${ref} style="position:absolute;inset:0"></div><${TabBar} tab="home" go=${nav.tab}/></div>`;
}
/* il tetto di un palazzo, o le stanze da riaccendere: solo domande */
function Prova100({nav,tipo,k,c,ids}){
 const ref=useRef(null),[male,riprova]=useState(0);
 useEffect(()=>{
  let vivo=true;const es=tipo==='tetto'?elenco100(k).filter(e=>e.nuova.c===c):ids.slice(0,5).map(trova100),oggi=Date.now();
  const stanze=es.map(e=>({k:e.x.corso.code,c:e.nuova.c,i:e.nuova.i,t:e.nuova.t,giro:s2get().nuove100?.[e.nuova.id]?.r||0}));
  const segna=({esiti,passa})=>{
   const s=s2get();
   for(const[id,sbagli]of esiti){const e=trova100(id),q=s.nuove100?.[e.nuova.id]||{};if(!fatta100(e)&&!(tipo==='tetto'&&passa))continue;
    annota100(e.nuova.id,{t:oggi,g:sbagli?0:Math.min(5,(q.g||0)+1),r:(q.r||0)+1});e.nuova.chiavi.forEach(a=>K.albumReview(a,!sbagli))}
   if(tipo==='tetto'&&passa){
    const buie=es.filter(e=>!fatta100(e));
    for(const e of buie){s2set(q=>({basi:[...new Set([...q.basi,...e.nuova.chiavi])]}));e.nuova.chiavi.forEach(a=>K.albumLearn(a));if(!s2get().nuove100?.[e.nuova.id]?.t)annota100(e.nuova.id,{t:oggi,g:1})}
    s2set(q=>({tetti100:{...q.tetti100,[k+'-'+c]:q.tetti100?.[k+'-'+c]||oggi}}));
   }
   addXp(tipo==='tetto'?(passa?50:5):esiti.length*3);s2set({ripasso95:dayKey(),...(tipo==='riaccendi'?{riaccese100:dayKey()}:{})});
  };
  carica100().then(m=>vivo&&ref.current&&m.interroga(ref.current,{tipo,corso:tipo==='tetto'?k:stanze[0].k,capitolo:tipo==='tetto'?c:stanze[0].c,stanze,soglia:4,seme:giorno100(oggi),segna,chiedi:rally100(nav,'prova_'+(k||'')+(c||''),tipo==='tetto'?'Test del capitolo':'Ripasso',tipo==='tetto'?PROGRAMMA100[k].cap[c].q:''),esci:nav.back,dopo:{vai:nav.back}}))
   .catch(er=>{console.error(er);vivo&&riprova(-Math.abs(male)-1)});
  return ()=>{vivo=false};
 },[male>=0?male:0]);
 if(male<0)return html`<${Page79} nav=${nav} title="Le domande non si sono caricate"><p class="copy79">Controlla la connessione e riprova.</p><button type="button" class="vai91" onClick=${()=>riprova(1-male)}>Riprova</button><//>`;
 return html`<div ref=${ref} style="position:fixed;inset:0;z-index:70;background:#fff"></div>`;
}
/* la palestra e il caso lungo di un capitolo. Qui si salvano solo gli esiti: gli esercizi li fa il motore, con numeri sempre nuovi */
function Palestra100({nav,k,c,che}){
 const ref=useRef(null),[male,riprova]=useState(0);
 useEffect(()=>{
  let vivo=true;const id=k+'-'+c,posto=che==='caso'?'caso100':'palestra100',stato=s2get()[posto]?.[id]||{};
  const segna=(es,x)=>{const prima=s2get()[posto]?.[id]||{};
   if(es){if((x.n||0)>(prima[es]?.n||0))addXp(prima[es]?.n?3:10)}else if((x.n||0)>(prima.n||0))addXp(10);
   s2set(q=>({[posto]:{...q[posto],[id]:es?{...q[posto]?.[id],[es]:x}:x}}))};
  const cap=PROGRAMMA100[k].cap[c].q;
  carica100().then(m=>vivo&&ref.current&&m.allena(ref.current,{corso:k,area:PROGRAMMA100[k].area,capitolo:c,che,stato,segna,chiedi:rally100(nav,`${che}_${k}${c}`,che==='caso'?'Il caso':'Palestra',cap),esci:nav.back}))
   .catch(er=>{console.error(er);vivo&&riprova(-Math.abs(male)-1)});
  return ()=>{vivo=false};
 },[male>=0?male:0]);
 if(male<0)return html`<${Page79} nav=${nav} title="Gli esercizi non si sono caricati"><p class="copy79">Controlla la connessione e riprova.</p><button type="button" class="vai91" onClick=${()=>riprova(1-male)}>Riprova</button><//>`;
 return html`<div ref=${ref} style="position:fixed;inset:0;z-index:70;background:#fff"></div>`;
}
// Dal catalogo, un corso di base porta alla sua via
function Verso100({nav,code}){
 useEffect(()=>{const c=PROGRAMMA100[code],e=elenco100(code).find(a=>!fatta100(a));qui100(code,e?e.nuova.c:+Object.keys(c.cap)[0]);fissa79(nav,rotta79(code))},[]);
 return html`<div class="o-scr" style="background:#9fd8ff"></div>`;
}
// Chi ha risposto alla prima domanda entra subito: niente moduli, la stanza è quella della domanda
function subito100(inv){
 const r=rotta79(inv?.k||'Ba1'),now=Date.now(),detto=s2get().caffe95?.stima;
 s2set(s=>({rotta78:r.title,onboard:{goal:'zero',start:'zero',level:true,t:now},mis:{goal:'zero',level:'zero',known:[],more:[],add:[],t:now,go:null},cur:'basi',settings:{...s.settings,goalMin:s.settings?.goalMin||10},
  qui100:{k:inv?.k||'Ba1',c:inv?.c||1},...(!inv&&detto!=null?{ripresa100:detto+'\u00a0caffè'}:{})}));
}
