// I livelli misurano il tipo di esercizio, indipendentemente dallo stato del corso.
const livelli86=['Adattivo','Fondamenti','Analisi','Decisione'];
const capacita86={calcolo:'Calcola',scelta:'Scegli il metodo',errore:'Scopri l’errore',inverso:'Trova il dato mancante',confronto:'Confronta',decisione:'Decidi e difendi'};
const colori86=['#ffe0ba','#b9ead4','#cddfff','#dcd5ff','#f9d4c8','#f8eab2'];
const voci86=['Metodo','Risultato','Motivazione','Limiti'];
const rubrica86=['Ho scelto i dati pertinenti, specificando ipotesi e denominatore.','Ho controllato il risultato, il segno e le unità o la conseguenza della scelta.','Ho spiegato il nesso tra i dati e la decisione, considerando l’alternativa.','Ho indicato un cambiamento concreto che potrebbe ribaltare il giudizio.'];
const temi86=Object.fromEntries([...moduli86,finale86,...tassi87,consiglio87,...rimborsi88,bivio88,...alberi89,offerte89].map((m,i)=>{
 m.banca=(alberi89.includes(m)||m===offerte89)?'alberi':(rimborsi88.includes(m)||m===bivio88)?'rimborsi':tassi87.includes(m)||m===consiglio87;const n={};m.colore=colori86[i%colori86.length];
 m.prove.forEach(q=>{
   const k=q.tipo;
   n[k]=(n[k]||0)+1;
   q.uid=m.id+'-'+k+'-'+n[k];q.variante=n[k];q.tema=m.id;
 });
 return [m.id,m];
}));
const codici86=Object.fromEntries([...moduli86,finale86,...tassi87,consiglio87,...rimborsi88,bivio88,...alberi89,offerte89].flatMap(m=>m.prove.map(q=>[q.uid,q])));
function livello86(s,m){
 for(const l of [1,2]){
  const risolti=new Set(m.prove.filter(q=>q.livello===l&&s.esiti?.[q.uid]?.solo).map(q=>q.tipo));
  if(risolti.size<2)return l;
 }
 return 3;
}
function mescola86(arr,seed){
 const a=arr.slice();let u=seed>>>0;
 for(let i=a.length-1;i>0;i--){
  u=(Math.imul(1664525,u)+1013904223)>>>0;
  const j=Math.floor((u/4294967296)*(i+1));[a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
function scegli86(s,m,fisso=0,evita=''){
 const grado=fisso||livello86(s,m),ora=s.turno||0,passati=s.esiti||{};
 const pool=m.prove.filter(q=>q.livello===grado);
 const recenti=Object.values(passati).filter(a=>a.tema===m.id).sort((a,b)=>b.turno-a.turno);
 const evitaTipo=evita||recenti[0]?.tipo;
 const priorita=q=>{
  const r=passati[q.uid],ripetuto=q.tipo===evitaTipo;
  // Se restano tracce nuove, non riproporre una traccia già vista. A parità cambia operazione.
  return (r?10000:0)+(ripetuto?1000:0)+(r?.solo?100:0)+Math.min(50,r?.volte||0)*2+(r?.turno||0)/(ora+1);
 };
 return mescola86(pool,(ora+1)*7919+m.id.charCodeAt(0)*503).sort((a,b)=>priorita(a)-priorita(b))[0];
}
function avvia86(s,m,q,serie=null){
 const giro=(s.turno||0)+1;
 return {uid:q.uid,ordine:ordine84(q.uid,giro),campi:{},scelta:null,ragione:'',aiuto:false,consegnata:false,serie,formulario:!s.aMemoria};
}
function valido86(a,q){
 return !a.consegnata&&q.numeri.every((_,j)=>leggi84(a.campi[j])!==null)&&
 (!q.opzioni.length||Number.isInteger(a.scelta))&&(q.livello<3||!!a.ragione?.trim());
}
function esame86(q,a){
 const valori=q.numeri.map(([,y],i)=>voto84(a.campi[i],{y,dec:2}));
 const n=valori.length+Number(!!q.opzioni.length);
 const punti=valori.filter(Boolean).length+Number(!!q.opzioni.length&&a.scelta===0);
 return {valori,punti,n,ok:punti===n};
}
function consegna86(s,a,oggi=Date.now()){
 const q=codici86[a.uid];if(!q||!valido86(a,q))return s;
 const v=esame86(q,a),vecchio=s.esiti?.[q.uid],solo=v.ok&&!a.aiuto;
 const serie=solo?Math.min(4,(vecchio?.serie||0)+1):0;
 const data=new Date(oggi);data.setDate(data.getDate()+[1,3,7,14,30][serie]);data.setHours(0,0,0,0);
 const turno=(s.turno||0)+1;
 const r={uid:q.uid,turno,tema:q.tema,tipo:q.tipo,livello:q.livello,volte:(vecchio?.volte||0)+1,aiuto:a.aiuto,ok:v.ok,solo,serie,ripasso:+data};
 const chiamata={...a,consegnata:true,turno,serie:a.serie?{...a.serie,risposte:[...a.serie.risposte,r]}:null};
 return {...s,turno,attuale:chiamata,esiti:{...s.esiti,[q.uid]:r}};
}
function altro86(s,q){
 return temi86[q.tema].prove.find(x=>x.tipo===q.tipo&&x.uid!==q.uid);
}
function ripassi86(s,oggi){
 return Object.values(s.esiti||{}).filter(x=>x.ripasso<=oggi&&codici86[x.uid]).sort((a,b)=>a.ripasso-b.ripasso);
}
function gruppo88(banca){return banca==='alberi'?alberi89:banca==='rimborsi'?rimborsi88:banca?tassi87:moduli86}
function nomeGiro88(banca){return banca==='alberi'?'giroAlberi':banca==='rimborsi'?'giroRimborsi':banca?'giroBanca':'giro'}
function iniziaGiro86(s,banca=false){
 const elenco=mescola86(gruppo88(banca).map(m=>m.id),((s.turno||0)+241)*18557);
 return prossimoGiro86(s,{banca,elenco,risposte:[],livello:s.livello||0});
}
function prossimoGiro86(s,g){
 const m=temi86[g.elenco[g.risposte.length]];
 return m?avvia86(s,m,scegli86(s,m,g.livello,g.risposte.at(-1)?.tipo),g):null;
}
function leggiStato86(s){return s.margini86||{}}
function aggiorna86(f){
 s2set(s=>({margini86:f(leggiStato86(s))}));
}
function cambia86(p){aggiorna86(s=>({...s,...p}))}
function modifica86(a,p){
 aggiorna86(s=>s.attuale?.uid===a.uid?{...s,attuale:{...s.attuale,...p}}:s);
}
function ricorda86(m,p){
 aggiorna86(s=>({...s,diari:{...s.diari,[m.id]:{...s.diari?.[m.id],...p}}}));
}
function apriProva86(nav,s,a,replace=false){
 const slot=x=>x?.serie?nomeGiro88(x.serie.banca):x?.uid;
 const bozze={...s.bozze};
 if(s.attuale&&(!s.attuale.consegnata||s.attuale.serie?.risposte.length<s.attuale.serie?.elenco.length))bozze[slot(s.attuale)]=s.attuale;
 const x=bozze[slot(a)]||a;
 delete bozze[slot(a)];cambia86({attuale:x,bozze});
 if(replace)nav.replace('prova86',{});else nav.go('prova86',{});
}
function mostraPassi86(s,m){return s.diari?.[m.id]?.fase??0}

