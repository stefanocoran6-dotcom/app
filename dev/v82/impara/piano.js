// La progressione si appoggia agli esiti reali. Mai inserire chiavi sintetiche
// nelle figurine, né cambiare gli indici dei passaggi di una lezione salvata.
const piani91=new WeakMap(), blocchi91=new WeakMap(), casiLezione91=new Map();
for(const x of tutte84){
 if(!casiLezione91.has(x.k))casiLezione91.set(x.k,[]);
 casiLezione91.get(x.k).push(x);
}
function sezione91(x){
 if(blocchi91.has(x.u))return blocchi91.get(x.u);
 const cap=x.corso.code+'-'+x.n, righe=[],prima=unitLessons(x.u)[0];
 const fine=l=>l.key.startsWith('finale-');
 for(const [j,sec] of x.u.sections.entries()){
  const normali=sec.lessons.filter(l=>!fine(l)),ultima=normali.at(-1);
  const assegnati=new Map();
  // Una prova mirata per ogni lezione di sola lettura e richiamo. Negli
  // altri capitoli alterniamo casi e critiche, senza raddoppiare ogni quiz.
  const candidati=normali.filter(l=>!titoliPer91[l.key]&&!moduliPer91[l.key]&&
   !(l===prima&&LAB78[cap])&&casiLezione91.has(l.key));
  for(const l of candidati){
   if(!passiAula83(l).some(p=>['num','q','autonomia83'].includes(p.k)))assegnati.set(l,1);
  }
  if(!assegnati.size&&candidati.length)assegnati.set(candidati[(x.n+j-1)%candidati.length],1);
  for(const l of sec.lessons){
   const key=l.key, esame=fine(l);
   const add=(id,tipo,titolo,obiettivo,screen,params={})=>righe.push({id,tipo,titolo,obiettivo,screen,params,l,x,key});
   add('lez:'+key,esame?'Prova scritta':'Lezione',l.title,esame?'Difendi la decisione e valuta metodo, risultato, motivazione e limiti.':l.minutes+' min','lezione',{key});
   if(esame)continue;
   if(l===prima&&LAB78[cap])add('esperimento:'+cap,'Esperimento',LAB78[cap][0],LAB78[cap][5],'esperimento91',{id:cap});
   const t=titoliPer91[key];
   if(t)for(const id of t.ids)add('titolo:'+id,'Scheda e due prove',indice90[id].nome,t.obiettivo,'titolo90',{id});
   const m=moduliPer91[key];
   if(m)add('modulo:'+m.id,m.screen==='studio86'?'Laboratorio':m.id==='nodo'?'Trova il valore':m.id==='confronto'?'Confronto':m.id==='flussi'?'Simulatore':'Decisione',m.titolo,m.obiettivo,m.screen,m.params);
   const casi=casiLezione91.get(key)||[];
   if(key==='aula-Bi1-5')add('magazzino:base','Laboratorio','FIFO, LIFO e costo medio','Confronta i costi con inventario periodico e permanente.','magazzino92',{id:'base'});
   if(key==='aula-Bi2-6'){
    add('magazzino:riserva','Laboratorio','La riserva LIFO','Rettifica costi, utile, imposte e patrimonio. Confronta gli indici.','magazzino92',{id:'riserva'});
    const caso=casi.find(v=>v.id==='II-015.3');
    add('caso:'+caso.id,'Caso pratico',caso.focus,'Motiva la rettifica delle scorte e dei costi.','scelta84',{id:caso.id});
   }
   if(assegnati.has(l)){
    const c=casi.find(v=>v.g==='R'||v.g==='CC')||casi[0];
    add('caso:'+c.id,c.g==='R'?'Trova l’errore':'Caso pratico',c.focus,c.g==='R'?'Correggi il ragionamento e valuta la tua risposta.':'Motiva la scelta, poi confrontala con la soluzione.','scelta84',{id:c.id});
   }
   for(const [id,b] of Object.entries(laboratori84)){
    if(perId84.get(origine85(id))?.k===key)add('banco:'+id,'Laboratorio',b.titolo,b.frase,'lab84',{id});
   }
   if(l===ultima){
    if(j===x.u.sections.length-1&&borsa82[cap])add('grafico:'+cap,'Sfida sul grafico',borsa82[cap].nome,'Regola il valore fino a raggiungere l’obiettivo.','grafico82',{id:cap});
    if(sec.lab)add('calcoli:'+sec.id,'Calcolo','Esercizi con dati nuovi','Risolvi la serie di calcoli.','pratica',{mode:'lab',lab:sec.lab});
    const qn=allQuestions(sec.lessons).length;
    if(qn>=3)add('test:'+sec.id,'Verifica',x.u.sections.length>1?sec.name:x.q,Math.min(qn,10)+' domande a tempo','testInizio',{kind:'unit',course:l.course.id,section:sec.id});
   }
  }
 }
 blocchi91.set(x.u,righe);return righe;
}
function sequenza91(r){
 if(!piani91.has(r))piani91.set(r,r.caps.flatMap(sezione91));
 return piani91.get(r);
}
// 0 = da svolgere, 1 = svolta, 2 = da rivedere. Un giudizio scritto è
// autovalutato. Un tentativo svolto non certifica la padronanza.
function esito91(e,s){
 const id=e.params.id, t=leggiStato86(s);
 switch(e.screen){
 case 'lezione':return Number(isHad(e.key));
 case 'magazzino92':return s.magazzino92?.[id]?.esito||0;
 case 'scelta84':{
   const a=s.prove84?.[id];
   return Number.isInteger(a?.voto)?(a.voto<2||a.scelta>0?2:1):0;
 }
 case 'titolo90':{
   const a=t.titoli90?.casi?.[id];
   return [0,1].every(i=>a?.[i]?.consegnata||a?.[i]?.solo)?([0,1].every(i=>a[i].solo)?1:2):0;
 }
 case 'lab84':{
   const v=s.banchi84?.[id]?.storico;
   return v?.length?(v.some(a=>a.corretti===a.totale&&!a.aiuto)?1:2):0;
 }
 case 'testInizio':{
   const a=s.tests?.['unit:'+e.params.section];return a?.passedEver?1:a?.n?2:0;
 }
 case 'pratica':return s.labs?.[e.params.lab]?.n?1:0;
 case 'esperimento91':return s.esperimenti91?.[id]?.ok?1:0;
 case 'grafico82':return s.grafici82?.[id]?1:0;
 case 'nodo89':return t.nodo89?.punti?1:t.nodo89?.fatto||t.nodo89?.i?2:0;
 case 'flussi90':return s.esercizi91?.flussi?.ok?1:0;
 case 'confronto90':return s.esercizi91?.confronto?.ok?1:0;
 default:{
   const risultati=Object.values(t.esiti||{}).filter(a=>'modulo:'+a.tema===e.id);
   return risultati.some(a=>a.solo)?1:risultati.length?2:0;
 }
 }
}
function statoPasso91(e,s){
 const v=esito91(e,s),salvato=s.cammino91?.fatte?.[e.id];
 if(e.screen==='lezione'||v)return v;
 return [1,2].includes(salvato)?salvato:0;
}
function percorsoDi91(l){
 const r=attiva79();
 return r.caps.some(x=>x.u===l.unit)?r:rotta79(mappa().caps.find(x=>x.u===l.unit)?.corso.code);
}
function piano91(r,s=s2get()){
 const lista=sequenza91(r), cerca=s.cammino91?.posizioni?.[r.id];
 const aperto=lista.find(e=>e.id===cerca);
 const pendenti=[],ripasso=[],esiti=new Map();
 let lezioni=0,ok=0;
 for(const e of lista){
  const v=statoPasso91(e,s);
  esiti.set(e,v);
  if(!v)pendenti.push(e);
  if(v===2)ripasso.push(e);
  if(e.screen==='lezione'){lezioni++;if(v)ok++}
 }
 // Al primo accesso rispettiamo il vecchio segnalibro. Le attività nuove
 // delle lezioni già acquisite rimangono in coda, visibili nel capitolo.
 const vecchia=aperto?null:stato79(r).next;
 const preferita=aperto||lista.find(e=>e.l===vecchia);
 const start=preferita?lista.indexOf(preferita):0;
 const fila=lista.slice(start).concat(lista.slice(0,start)).filter(e=>!esiti.get(e));
 const attivita=lista.length-lezioni, fatte=attivita-pendenti.length+lezioni-ok;
 return {r,lista,esiti,lezioni,ok,attivita,fatte,ripasso,prossimo:fila[0],fila,aperto};
}
function segna91(r,e){
 if(!e||statoPasso91(e,s2get()))return;
 s2set(s=>({cammino91:{...s.cammino91,ultima:r.id,capitoli:{...s.cammino91?.capitoli,[unitLessons(e.x.u)[0].key]:e.id},posizioni:{...s.cammino91?.posizioni,[r.id]:e.id}}}));
}
function ricorda91(l){
 if(!l||isHad(l.key))return;
 const r=percorsoDi91(l);
 segna91(r,sequenza91(r).find(e=>e.l===l));
}
function dopo91(r,e){
 const lista=sequenza91(r),i=lista.indexOf(e);
 return lista.slice(i+1).concat(lista.slice(0,i)).find(a=>!statoPasso91(a,s2get()));
}
function apriPasso91(nav,r,e,cambia=false){
 if(!e)return nav.tab('home');
 const apri=cambia?nav.replace:nav.go;
 if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);
 segna91(r,e);
 const p={rid:r.id,id:e.id};
 const s=leggiStato86(s2get());
 const sospesa=x=>x&&!x.serie&&!x.consegnata&&'modulo:'+codici86[x.uid]?.tema===e.id;
 const bozza=[s.attuale,...Object.values(s.bozze||{})].find(sospesa);
 if(bozza){
  apriProva86({go:()=>apri('attivita91',{...p,prova:true})},s,bozza);
  return;
 }
 apri('attivita91',p);
}

