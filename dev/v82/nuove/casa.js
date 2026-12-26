// La schermata Impara è la strada del corso che stai seguendo: un capitolo è un posto, con lo stesso disegno che si ritrova nella lezione.
// La città è un disegno da colorare: ogni lezione finita dà colore al suo edificio. Vale per tutti i corsi, con le lezioni nuove e con quelle di prima.
// Non c'è un registro a parte: conta quello che hai già finito. Qui si aggiungono solo le prove superate, i giri di ripasso e il posto dove sei.
const GIRI100=[1,3,7,16,35,80];
let motore100;const carica100=()=>motore100??=import('./lezioni/apri.js').then(m=>{m.colori?.(barraTelefono100);return pronto100=m}).catch(e=>{motore100=null;throw e});
const elenco100=k=>sequenza91(rotta79(k)).filter(e=>e.nuova);
const sigla100=e=>`${e.x.corso.code}-${e.nuova.c}-${e.nuova.i}`;
const trova100=id=>elenco100(id.split('-')[0]).find(e=>sigla100(e)===id);
const giorno100=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const annota100=(id,v)=>s2set(q=>({nuove100:{...q.nuove100,[id]:{...q.nuove100?.[id],...v}}}));
const fioca100=(e,s,oggi)=>{const q=s.nuove100?.[e.nuova.id];return !!q?.t&&oggi-giorno100(q.t)>=GIRI100[Math.min(q.g||0,5)]&&fatta100(e)};
const qui100=(k,c)=>{const q=s2get().qui100;if(q?.k!==k||q?.c!==c)s2set({qui100:{k,c}})};
// il corso che stai guardando; se non ne hai ancora aperto uno, quello del tuo obiettivo
const dove100=()=>{const k=s2get().qui100?.k,r=attiva79();return mappa().corsi[k]?k:(piano91(r).prossimo?.x||r.caps.at(-1)).corso.code};
// un'attività si segna nel tuo obiettivo, se la comprende; altrimenti nel suo corso
const rottaDi100=x=>{const r=attiva79();return r.caps.includes(x)?r:rotta79(x.corso.code)};
const prossima100=k=>corso94(mappa().corsi[k]).e;
// Si va in una strada: diventa il tuo corso, a meno che non faccia già parte del tuo obiettivo
// i capitoli ancora aperti l'ultima volta che si è vista la strada: servono a capire se uno è stato finito proprio adesso
let aperti100=null;
// tieni: chi ha scelto un obiettivo e dalla città entra in una strada che non ne fa parte, l'obiettivo lo conserva
function vaiStrada100(nav,k,c,tieni){
 if(c)aperti100??=new Set();
 const C=mappa().corsi[k],r=attiva79(),e=prossima100(k);
 qui100(k,c||(e?.x.corso===C?e.x.n:1));
 if(r.caps.some(x=>x.corso===C)||tieni&&!r.course)nav.tab('home');else fissa79(nav,rotta79(k));
}
function Verso100({nav,code}){
 useEffect(()=>{vaiStrada100(nav,code)},[]);
 return html`<div class="o-scr" style="background:#fff"></div>`;
}
// il capitolo da zero e quello di livello università dello stesso argomento: ognuno porta all'altro
const gemelli100=(k,n)=>{const da=PROGRAMMA100[k]?.cap[n]?.uni,su=Object.entries(PROGRAMMA100).flatMap(([a,P])=>Object.entries(P.cap).filter(([,c])=>c.uni?.[0]===k&&c.uni[1]===n).map(([b])=>[a,+b]))[0];
 const dati=x=>{const C=x&&mappa().corsi[x[0]],c=C?.caps[x[1]-1];return c?{k:x[0],n:x[1],q:c.q,lezioni:lezioni100(C,c).length}:null};return {uni:dati(da),su:dati(su)}};
/* che cosa c'è nella strada, letto dai progressi di sempre */
function strada100(){
 const s=s2get(),k=dove100(),C=mappa().corsi[k],oggi=giorno100(Date.now()),e=corso94(C,s).e,dopo=e&&e.x.corso!==C?e.x.corso:null;
 const passo=a=>{const v=statoPasso91(a,s);return {id:a.id,t:a.titolo,tipo:a.tipo,min:a.screen==='lezione'?a.min||a.l.minutes:0,fatta:!!v,fioca:v===2||!!a.nuova&&fioca100(a,s,oggi),...(a.nuova?{i:a.nuova.i,meta:!!s.nuove100?.[a.nuova.id]?.a}:{})}};
 const cap=C.caps.map(x=>{
  const nuovo=nuovo100(k,x.n),tutte=sezione91(x),righe=tutte.filter(a=>!nuovo||a.nuova).map(passo),id=k+'-'+x.n;
  return {n:x.n,q:x.q,nuovo,righe,...(nuovo?{...gemelli100(k,x.n),altre:tutte.filter(a=>!a.nuova).map(passo),tetto:s.tetti100?.[id]?'fatto':righe.every(r=>r.fatta)?'pronto':'no',palestra:s.palestra100?.[id],caso:s.caso100?.[id],appello:s.appello100?.[id]}:{})};
 });
 const fioche=Object.keys(PROGRAMMA100).flatMap(elenco100).filter(a=>fioca100(a,s,oggi)).map(sigla100),iniziato=s.basi.length>0||cap.some(x=>x.righe.some(r=>r.fatta));
 const ripassato=s.riaccese100===dayKey()||s.ripasso95===dayKey()||s.daily82?.[attiva79().title]?.date===dayKey();
 return {k,area:C.mat.cat,titolo:C.title,materia:C.mat.nome,cap,qui:s.qui100?.k===k&&C.caps[s.qui100.c-1]?s.qui100.c:e?.x.corso===C?e.x.n:1,prossima:e?.x.corso===C?e.id:null,
  meta:s.ripresa100?trova100('Ba1-1-1')?.id:null,serie:streakDays(),dopo:dopo&&{k:dopo.code,t:dopo.title},
  oggi:{minuti:todayMinutes(),meta:s.settings?.goalMin||10,fioche,ripasso:iniziato&&!ripassato,posta:s.stime95?.giorno!==dayKey()&&s.caffe95?.giorno!==dayKey()}};
}
// le lezioni di un capitolo come si vedono nella strada, e quante sono in tutto il corso (non cambiano mai mentre l'app è aperta)
const lezioni100=(C,x)=>{const v=sezione91(x);return nuovo100(C.code,x.n)?v.filter(e=>e.nuova):v};
const memoria100={},schede100=C=>memoria100[C.code]??=(()=>{const L=C.caps.flatMap(x=>lezioni100(C,x)),min=L.reduce((n,a)=>n+(a.min||a.l?.minutes||0),0);return {d:C.caps.map(x=>x.q),n:L.length,min:Math.max(1,Math.round(min/L.length))}})();
// gli obiettivi che hanno le tappe nella città, con il nome che si legge nella scelta e quello del programma; gli altri si scelgono dalla pagina di sempre
const META100=[['Casa e mutuo','Casa e mutuo'],['Preparare la pensione','La mia pensione'],['Il mio primo investimento','Il mio primo investimento'],['Capire le notizie','Capire le notizie'],['Difendermi dall’inflazione','Difendersi dall’inflazione']];
/* tutta la città: quanto è colorato ogni posto di ogni corso */
function citta100(){
 const s=s2get(),qui=dove100(),r=attiva79(),meta=META100.find(m=>m[1]===r.title);
 return {qui,scopo:meta?.[0]??null,altro:!r.course&&!meta?r.title:null,aree:mappa().cats.map(a=>({id:a.id,nome:a.nome,corsi:a.mat.flatMap(m=>m.corsi.map(C=>({k:C.code,t:C.title,m:m.nome,...schede100(C),q:C.caps.map(x=>{
  const righe=lezioni100(C,x),n=righe.filter(e=>statoPasso91(e,s)).length/righe.length;
  return n<1?n*.92:nuovo100(C.code,x.n)&&!s.tetti100?.[C.code+'-'+x.n]?.92:1})})))}))};
}
// La ricerca di sempre. Una lezione che è stata riscritta si apre nella forma nuova
function cerca100(nav,q){
 const p=pulisci78(q.trim());if(!p)return null;
 const visti=new Set(),lezioni=[];
 for(const h of cerca78(q)){
  if(lezioni.length>=40)break;
  const e=!h.programma&&!h.att&&nuovo100(h.x.corso.code,h.x.n)?sezione91(h.x).find(a=>a.nuova?.ls.includes(h.l)):h.att,id=e?e.id:h.programma?'c'+h.x.corso.code+h.x.n:h.l.key;
  if(visti.has(id))continue;visti.add(id);
  lezioni.push({k:h.x.corso.code,c:h.x.n,t:e?e.titolo:h.programma?h.x.q:h.l.title,s:(h.programma?'Capitolo':e&&e.screen!=='lezione'?e.tipo:'Lezione')+' · '+h.x.corso.title,
   apri:()=>h.programma?vaiStrada100(nav,h.x.corso.code,h.x.n):entra100(nav,h.x,e||sezione91(h.x).find(a=>a.l===h.l&&a.screen==='lezione'))});
 }
 return {corsi:Object.values(mappa().corsi).filter(c=>pulisci78(c.title+' '+c.mat.nome).includes(p)).map(c=>c.code),lezioni};
}
function entra100(nav,x,e,altro){
 if(!e)return;qui100(x.corso.code,x.n);
 if(e.nuova)nav.go('nuova100',{rid:x.corso.code,id:e.id,casa:true,...altro});else apriPasso91(nav,rottaDi100(x),e);
}
// il ripasso di oggi: prima le lezioni nuove che cominci a dimenticare, poi le domande di quelle già fatte
function ripassa100(nav,fioche){
 if(fioche.length)return nav.go('prova100',{tipo:'riaccendi',ids:fioche});
 const s=s2get(),t=attiva79().title;if(s.daily82?.[t]?.date===dayKey())return nav.go('results82');
 const items=dailyItems82(profilo80());if(items.length)return avvia80(nav,'Ripasso di oggi',items,{daily82:t});
 nav.go(scaduti83(s).length?'ripasso83':'ripasso95');
}
// Il link di una lezione: …#stanza-ba1-1-1-80. Chi lo apre gioca subito quella domanda, e il numero dell'amico lo vede dopo aver detto il suo
function invito100(){
 const m=LANG==='it'&&/^#stanza-([a-z0-9]+)-(\d+)-(\d+)(?:-(\d+))?$/i.exec(location.hash),k=m&&Object.keys(PROGRAMMA100).find(a=>a.toLowerCase()===m[1].toLowerCase()),e=k&&trova100(`${k}-${+m[2]}-${+m[3]}`);
 return e?{id:sigla100(e),k,c:e.nuova.c,amico:m[4]}:null;
}
const casa0100=()=>location.origin+location.pathname;
function chiedi100(id,domanda){
 const e=trova100(id),d=s2get().nuove100?.[e.nuova.id]?.d,t=domanda||e.nuova.t,n=d&&!d.includes(',')&&/^\d+/.exec(d.replace(/\./g,''))?.[0];
 return {testo:d?`${t} Io ho detto ${d}. E tu?`:`${t} Tu che cosa dici?`,link:`${casa0100()}#stanza-${id.toLowerCase()}${n?'-'+n:''}`};
}
// una schermata disegnata dal motore: si monta una volta, e quando torna visibile guarda che cosa è cambiato
function Disegnata100({nav,crea,tab,altrimenti}){
 const ref=useRef(null),viva=useRef(null),[male,arrenditi]=useState(false),s=useS2();
 useEffect(()=>{
  let vivo=true,occhio;const posto=document.createElement('div');posto.style.cssText='position:absolute;inset:0';ref.current.replaceChildren(posto);
  carica100().then(m=>vivo?crea(m,posto):null).then(p=>{
   if(!p)return;if(!vivo){p.chiudi();return}viva.current=p;
   if(tab==='home'){if(document.querySelector('.launch81'))addEventListener('sfuma100',()=>vivo&&p.entra?.(),{once:true});pronto100.arrivati(posto.shadowRoot).then(scenaFatta100)}
   const strato=ref.current.closest('.o-layer');if(strato){const guarda=()=>{if(strato.style.visibility==='visible')p.aggiorna();else p.ferma?.()};occhio=new MutationObserver(guarda);occhio.observe(strato,{attributes:true,attributeFilter:['style']})}
  }).catch(er=>{console.error(er);scenaFatta100();vivo&&arrenditi(true)});
  return ()=>{vivo=false;occhio?.disconnect();viva.current?.chiudi();viva.current=null};
 },[]);
 useEffect(()=>{if(ref.current?.closest('.o-layer')?.style.visibility!=='hidden')viva.current?.aggiorna()},[s]);
 if(male)return altrimenti;
 return html`<div class="o-scr c82 casa100" style=${{background:tab==='home'?attesa100(...quiOra100()).background:'#fff'}}><div ref=${ref} style="position:absolute;inset:0"></div><${TabBar} tab=${tab} go=${nav.tab}/></div>`;
}
function Casa100({nav}){
 const entra=(id,altro)=>{const e=trova100(id);entra100(nav,e.x,e,altro)};
 useEffect(()=>{
  const invitato=()=>{const i=invito100();if(!i)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}entra(i.id,{amico:i.amico})};
  // chi riapre l'app, o ha appena finito un capitolo, riparte dal primo posto ancora da finire. Chi torna apposta su un capitolo finito ci resta
  const k=dove100(),q=s2get().qui100,C=mappa().corsi[k],x=q&&C.caps[q.c-1],e=prossima100(k),fatto=y=>!!(nuovo100(k,y.n)?s2get().tetti100?.[k+'-'+y.n]:capFatto(y));
  if(x&&e&&e.x!==x&&e.x.corso===C&&fatto(x)&&!fatto(e.x)&&(!aperti100||aperti100.has(k+'-'+x.n)))qui100(k,e.x.n);
  aperti100=new Set(C.caps.filter(y=>!fatto(y)).map(y=>k+'-'+y.n));
  if(subitoDentro100){subitoDentro100=false;entra('Ba1-1-1')}
  invitato();window.addEventListener('hashchange',invitato);return ()=>window.removeEventListener('hashchange',invitato);
 },[]);
 const crea=(m,posto)=>m.strada(posto,{leggi:strada100,azioni:{
  entra:(k,id)=>{const e=sequenza91(rotta79(k)).find(a=>a.id===id);entra100(nav,e.x,e)},tetto:(k,c)=>{qui100(k,c);nav.go('prova100',{tipo:'tetto',k,c})},allena:(k,c,che)=>{qui100(k,c);nav.go('palestra100',{k,c,che})},
  ripassa:fioche=>ripassa100(nav,fioche),posta:()=>nav.go('sfida95'),citta:()=>nav.go('catalogo'),strada:(k,c)=>vaiStrada100(nav,k,c,!!c),qui:qui100,scheda:(k,c)=>{const x=mappa().corsi[k].caps[c-1];nav.go('percorso',{course:x.corso.app.id,unit:x.u.id})}}});
 return html`<${Disegnata100} nav=${nav} tab="home" crea=${crea} altrimenti=${html`<${Learn82} nav=${nav}/>`}/>`;
}
function Citta100({nav}){
 // la barra dei tasti si toglie quando si apre il foglio di un argomento; l'obiettivo si cambia restando qui
 const barra=(posto,v)=>{const e=posto.closest('.casa100');e?.classList.toggle('senza100',!v);const b=e?.querySelector('.o-tabs');if(b)b.inert=!v};
 const scopo=nome=>{const titolo=META100.find(m=>m[0]===nome)?.[1],r=nome?rotte79().find(x=>x.title===titolo):rotta79(dove100());if(r)fissa79({tab(){}},r)};
 const crea=(m,posto)=>m.citta(posto,{leggi:citta100,azioni:{indietro:nav.back,barra:v=>barra(posto,v),scopo,visti:()=>s2get().mappa100,segnaVisti:v=>s2set({mappa100:v}),strada:(k,c)=>vaiStrada100(nav,k,c,true),cerca:q=>cerca100(nav,q),obiettivo:()=>nav.go('obiettivo79')}});
 return html`<${Disegnata100} nav=${nav} tab=${nav.tabOrigine||'home'} crea=${crea} altrimenti=${html`<${Esplora79} nav=${nav}/>`}/>`;
}
/* un capitolo superato, con la prova o con l'appello: anche le lezioni non ancora aperte valgono come sapute */
const passato100=(k,c)=>{const oggi=Date.now();
 for(const e of elenco100(k).filter(e=>e.nuova.c===c&&!fatta100(e))){s2set(q=>({basi:[...new Set([...q.basi,...e.nuova.chiavi])]}));e.nuova.chiavi.forEach(a=>K.albumLearn(a));if(!s2get().nuove100?.[e.nuova.id]?.t)annota100(e.nuova.id,{t:oggi,g:1})}
 s2set(q=>({tetti100:{...q.tetti100,[k+'-'+c]:q.tetti100?.[k+'-'+c]||oggi}}))};
/* la prova del capitolo e il ripasso: solo domande */
function Prova100({nav,tipo,k,c,ids}){
 const ref=useRef(null),[male,riprova]=useState(0);
 useEffect(()=>{
  let vivo=true;const es=tipo==='tetto'?elenco100(k).filter(e=>e.nuova.c===c):ids.slice(0,5).map(trova100),oggi=Date.now();
  const stanze=es.map(e=>({k:e.x.corso.code,c:e.nuova.c,i:e.nuova.i,t:e.nuova.t,giro:s2get().nuove100?.[e.nuova.id]?.r||0}));
  const segna=({esiti,passa})=>{
   const s=s2get();
   for(const[id,sbagli]of esiti){const e=trova100(id),q=s.nuove100?.[e.nuova.id]||{};if(!fatta100(e)&&!(tipo==='tetto'&&passa))continue;
    annota100(e.nuova.id,{t:oggi,g:sbagli?0:Math.min(5,(q.g||0)+1),r:(q.r||0)+1});e.nuova.chiavi.forEach(a=>K.albumReview(a,!sbagli))}
   if(tipo==='tetto'&&passa)passato100(k,c);
   addXp(tipo==='tetto'?(passa?50:5):esiti.length*3);s2set({ripasso95:dayKey(),...(tipo==='riaccendi'?{riaccese100:dayKey()}:{})});
  };
  carica100().then(m=>vivo&&ref.current&&m.interroga(ref.current,{tipo,corso:tipo==='tetto'?k:stanze[0].k,capitolo:tipo==='tetto'?c:stanze[0].c,stanze,soglia:4,seme:giorno100(oggi),segna,chiedi:rally100(nav,'prova_'+(k||'')+(c||''),tipo==='tetto'?'Test del capitolo':'Ripasso',tipo==='tetto'?PROGRAMMA100[k].cap[c].q:''),esci:nav.back,dopo:{vai:nav.back}}))
   .catch(er=>{console.error(er);vivo&&riprova(-Math.abs(male)-1)});
  return ()=>{vivo=false};
 },[male>=0?male:0]);
 if(male<0)return html`<${Page79} nav=${nav} title="Le domande non si sono caricate"><p class="copy79">Controlla la connessione e riprova.</p><button type="button" class="vai91" onClick=${()=>riprova(1-male)}>Riprova</button><//>`;
 const prima=ids?.length&&trova100(ids[0]);return html`<div ref=${ref} style=${attesa100(k||prima?.x?.corso.code,c||prima?.nuova?.c)}></div>`;
}
/* la palestra, il caso lungo e l'appello di un capitolo. Qui si salvano solo gli esiti: gli esercizi li fa il motore, con numeri sempre nuovi */
function Palestra100({nav,k,c,che}){
 const [finanziaria,calcolatrice]=useFinanziaria100(),ref=useRef(null),[male,riprova]=useState(0);
 useEffect(()=>{
  let vivo=true;const id=k+'-'+c,posto={caso:'caso100',appello:'appello100'}[che]||'palestra100',stato=s2get()[posto]?.[id]||{};
  const segna=(es,x)=>{const prima=s2get()[posto]?.[id]||{};
   if(che==='appello'){const voto=y=>Math.max(0,...(y.prove||[]).map(p=>p.v)),a=voto(prima),b=voto(x);if(b>=18&&a<18){addXp(80);passato100(k,c)}else if(b>a)addXp(10);return s2set(q=>({appello100:{...q.appello100,[id]:x}}))}
   if(es){if((x.n||0)>(prima[es]?.n||0))addXp(prima[es]?.n?3:10)}else if((x.n||0)>(prima.n||0))addXp(10);
   s2set(q=>({[posto]:{...q[posto],[id]:es?{...q[posto]?.[id],[es]:x}:x}}))};
  const cap=PROGRAMMA100[k].cap[c].q;
  carica100().then(m=>vivo&&ref.current&&m.allena(ref.current,{corso:k,area:PROGRAMMA100[k].area,capitolo:c,che,stato,segna,finanziaria,lezioni:elenco100(k).filter(e=>e.nuova.c===c).map(e=>({i:e.nuova.i,t:e.nuova.t,vai:()=>entra100(nav,e.x,e)})),chiedi:rally100(nav,`${che}_${k}${c}`,{caso:'Il caso',appello:'L’appello'}[che]||'Palestra',cap),esci:nav.back}))
   .catch(er=>{console.error(er);vivo&&riprova(-Math.abs(male)-1)});
  return ()=>{vivo=false};
 },[male>=0?male:0]);
 if(male<0)return html`<${Page79} nav=${nav} title="Gli esercizi non si sono caricati"><p class="copy79">Controlla la connessione e riprova.</p><button type="button" class="vai91" onClick=${()=>riprova(1-male)}>Riprova</button><//>`;
 return html`<${React.Fragment}><div ref=${ref} style=${attesa100(k,c)}></div>${calcolatrice}<//>`;
}
/* Il primo avvio è già la prima lezione. Si risponde, l'app entra dietro la stessa scena, e la lezione continua dalla spiegazione */
let subitoDentro100=false;
function sipario100(via){
 let e=document.getElementById('sipario100');
 if(via){if(e){e.style.opacity=0;setTimeout(()=>e.remove(),280)}return}
 if(e)return;e=document.createElement('div');e.id='sipario100';e.setAttribute('aria-hidden','true');e.style.cssText='position:fixed;inset:0;z-index:200;transition:opacity .25s;background:#99ecce;overflow:hidden';
 carica100().then(m=>{e.innerHTML=m.posto('Ba1',1).fondale()});document.body.append(e);setTimeout(()=>sipario100(true),6000);
}
function Apertura100({rest,setRest,completa}){
 const ref=useRef(null),campo=useRef(null),[pronta,segna]=useState(null);
 useEffect(()=>{
  let vivo=true;
  carica100().then(m=>vivo&&m.apertura(ref.current,{salvataggio:()=>campo.current?.querySelector('input')?.click(),avanti:detto=>{sipario100();subitoDentro100=true;s2set({caffe95:{stima:parseInt(detto,10)||0,bloccata:true,conclusa:true,giorno:dayKey()}});completa()}}))
   .then(()=>{if(vivo){segna(true);pronto100.arrivati(ref.current.shadowRoot).then(scenaFatta100)}}).catch(er=>{console.error(er);scenaFatta100();vivo&&segna(false)});
  return ()=>{vivo=false};
 },[]);
 if(pronta===false)return html`<${Caffe95} rest=${rest} setRest=${setRest} completa=${completa}/>`;
 return html`<div class="o-scr" style="background:#99ecce"><div ref=${ref} style="position:absolute;inset:0"></div>
  ${pronta&&html`<div class="capo100"><${Wordmark} size=${27}/><${Languages82}/></div>`}
  <span ref=${campo} style="position:absolute;bottom:0;left:50%"><${RestoreInput} busy=${rest?.busy} onBusy=${()=>setRest({busy:true})} onErr=${err=>setRest({err})}/></span>
  ${rest?.err&&html`<p role="alert" class="avviso100">${rest.err}</p>`}
 </div>`;
}
// Chi ha risposto alla prima domanda entra subito: niente moduli, la stanza è quella della domanda
function subito100(inv){
 const r=rotta79(inv?.k||'Ba1'),now=Date.now(),detto=s2get().caffe95?.stima;
 s2set(s=>({rotta78:r.title,onboard:{goal:'zero',start:'zero',level:true,t:now},mis:{goal:'zero',level:'zero',known:[],more:[],add:[],t:now,go:null},cur:'basi',settings:{...s.settings,goalMin:s.settings?.goalMin||10},
  qui100:{k:inv?.k||'Ba1',c:inv?.c||1},...(!inv&&detto!=null?{ripresa100:detto+'\u00a0caffè'}:{})}));
}
