// Dopo node sfide/prepara-sito.mjs, eseguire node dev/v82/impara/test-navigazione.mjs.
// Simuliamo i clic sui componenti del bundle italiano, senza DOM e senza rete.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const sito=f=>readFileSync(new URL('../../../sfide/sito/'+f,import.meta.url),'utf8');
const dati=new Map();
const raw={
 getItem:k=>dati.get(k)??null,setItem:(k,v)=>dati.set(k,String(v)),removeItem:k=>dati.delete(k),
 key:i=>[...dati.keys()][i]??null,get length(){return dati.size}
};
const localStorage=vm.runInNewContext(sito('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={assert,console,localStorage,URL,setTimeout,clearTimeout,
 navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/'},
 React:{useSyncExternalStore:(_,get)=>get(),createElement:(type,props,...kids)=>({type,props:props||{},kids})}};
const codice=sito('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,decl)=>{
 for(const item of decl.match(/{([\s\S]+)}/)[1].split(','))env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
 return '';
}).replace(/^export function /gm,'function ');
env.useRef=x=>({current:x});
env.useState=x=>[typeof x==='function'?x():x,()=>{}];
env.useMemo=f=>f();
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});

function verifica(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false};
 const clic=[];
 const nav={go:(nome,args={})=>clic.push({nome,args}),tab:nome=>clic.push({nome}),back:()=>clic.pop()};
 function visita(azione,nome){
  clic.length=0;
  azione();
  assert.equal(clic.length,1,nome);
  assert.equal(clic[0].nome,nome);
  return clic[0].args;
 }
 function nodi(n,tipo){
  if(Array.isArray(n))return n.flatMap(x=>nodi(x,tipo));
  if(!n?.kids)return [];
  return n.type===tipo?[n]:nodi(n.kids,tipo);
 }
 const testo=n=>Array.isArray(n)?n.map(testo).join(''):['string','number'].includes(typeof n)?String(n):n?.kids?testo(n.kids):'';
 function unico(lista,nome){
  assert.equal(lista.length,1,nome);return lista[0];
 }
 function pulsante(home,classe,label){
  const n=unico(nodi(home,'button').filter(b=>b.props.className?.split(/\s+/).includes(classe)),classe);
  assert.ok(testo(n).includes(label),label);
  return n;
 }
 const riapri=()=>{s2=null;return s2get()};
 function azzera(r){
  localStorage.removeItem(S2_KEY);
  riapri();
  fissa79(nav,r);
  riapri();
  assert.equal(attiva79().id,r.id);
 }
 function percorso(r,e){
  const s=s2get(),prima=JSON.stringify(s),salvato=localStorage.getItem(S2_KEY);
  const x=e?.x||r.caps.at(-1),c=x.corso;
  assert.equal(attiva79().id,r.id);
  assert.equal(piano91(r,s).prossimo?.id,e?.id,r.title);
  const home=Learn82({nav}),cta=unico(nodi(home,Cta82),r.title);
  assert.ok(testo(cta).includes(e?'Continua a studiare':'Rivedi il corso'),r.title);
  const apri=pulsante(home,'mio94','Il mio corso');
  assert.ok(testo(apri).includes(c.title),c.code);
  assert.ok(testo(apri).includes('Capitolo '+x.n+' di '+c.caps.length),c.code);
  assert.equal(visita(apri.props.onClick,'corso79').code,c.code,r.title);
  // Ogni corso è una strada: chi lo apre ci arriva davanti (dev/v82/nuove/casa.js)
  const corso=Corso79({nav,code:c.code});
  assert.equal(corso.type,Verso100);assert.equal(corso.props.code,c.code);
  // La strada è quella della materia del capitolo. Se il percorso è una materia, propone lo stesso passo
  const via=strada100(),posto=via.cap.find(p=>p.id===c.code+'-'+x.n);
  assert.ok(posto,r.title+': la strada non ha '+c.code+'-'+x.n);
  if(e)assert.ok([...posto.righe,...(posto.altre||[])].some(a=>a.id===e.id&&!a.fatta),e.id);
  if(e&&r.materia){assert.equal(via.m,r.materia);assert.equal(via.qui,posto.id,r.title);
   // in un capitolo riscritto un esercizio di prima non passa davanti alle lezioni nuove
   if(!posto.fondo)assert.equal(via.prossima,(posto.righe.find(a=>a.id===e.id)||posto.righe.find(a=>!a.fatta)).id,r.title)}
  const v=corso94(c,s),locale=piano91(rotta79(c.code),s);
  assert.equal(v.p.lezioni,locale.lezioni);
  assert.equal(v.p.attivita,locale.attivita);
  assert.equal(v.p.ok,locale.ok);
  assert.equal(v.p.fatte,locale.fatte);
  assert.equal(v.p.prossimo?.id,v.e?.id);
  if(e){
   assert.equal(nodi(apri,Coin81).length,1,r.title+' · C in home');
   const avvio=Pronta79({r});
   assert.equal(nodi(avvio,Coin81).length,1,r.title+' · C al primo accesso');
   assert.ok(testo(avvio).includes('Capitolo '+x.n+' di '+c.caps.length),c.code);
   assert.ok(testo(avvio).includes(e.titolo),e.id);
   assert.equal(testo(unico(nodi(home,'h1'),r.title)),e.titolo);
   assert.equal(v.mio,true,r.title);
   assert.equal(v.r.id,r.id,r.title);
   assert.equal(v.e.id,e.id,r.title);
   assert.equal(statoCap92(x,s,v.p).prossima?.id,e.id,r.title);
  }
  visita(pulsante(home,'tutte94','Tutte le materie').props.onClick,'catalogo');
  Esplora79({nav});
  assert.equal(JSON.stringify(s2get()),prima,'Una visita ha modificato i progressi di '+r.title);
  assert.equal(localStorage.getItem(S2_KEY),salvato,'Scrittura durante una visita a '+r.title);
  assert.equal(attiva79().id,r.id);
  if(e){
   // La visita al capitolo può aggiungere un corso alla raccolta di studio,
   // ma il segnalibro cambia solo quando viene aperto un passo.
   const dati=s=>JSON.stringify([s.rotta78,s.cammino91,s.chapter81,s.seen,s.focus79,s.basi]);
   {
   // la scheda di un capitolo si apre dalla strada, e segna lo stesso passo
   const scheda=PercorsoScreen({nav,course:c.app.id,unit:x.u.id});
   const elenco=unico(nodi(scheda,Capitolo91),x.q);
   assert.equal(elenco.props.stato.prossima.id,e.id);
   assert.equal(elenco.props.r.id,r.id);
   }
   assert.equal(dati(riapri()),dati(s));
  }
  if(!e)assert.equal(visita(cta.props.action,'corso79').code,c.code);
  else if(e.nuova)assert.equal(visita(cta.props.action,'nuova100').id,e.id);
  else if(e.screen==='lezione')assert.equal(visita(cta.props.action,'lezione').key,e.key);
  else {
   const param=visita(cta.props.action,'attivita91');
   assert.equal(param.rid,r.id,r.title);
   assert.equal(param.id,e.id,r.title);
   assert.equal(riapri().cammino91.posizioni[r.id],e.id);
  }
  assert.equal(attiva79().id,r.id);
 }
 function completa(passi){
  const basi=passi.filter(e=>e.screen==='lezione').flatMap(e=>e.nuova?.chiavi||e.key);
  const fatte=Object.fromEntries(passi.filter(e=>e.screen!=='lezione').map(e=>[e.id,1]));
  // le stanze che non nascono da una lezione vecchia tengono il loro esito in nuove100
  const nuove100=Object.fromEntries(passi.filter(e=>e.nuova&&!e.nuova.chiavi.length).map(e=>[e.nuova.id,{t:1}]));
  s2set({basi,cammino91:{fatte},nuove100});
  riapri();
 }

 // Segui i collegamenti effettivi nel catalogo a partire da un obiettivo misto.
 function catalogo(){
  const r=rotta79(2);
  azzera(r);
  const e=sequenza91(r).find(a=>a.screen!=='lezione'&&a.x.corso.code==='Ba2');
  segna91(r,e);
  const prima=JSON.stringify(riapri()),salvato=localStorage.getItem(S2_KEY);
  const materie=new Set(),corsi=new Set();
  function schermo(azione,nome){
   const param=visita(azione,nome),pagina=SCREENS[nome]({nav,...param});
   return {param,vista:pagina.type(pagina.props)};
  }
  function voce(componente,nome,mia){
   const riga=componente.type(componente.props);
   assert.equal(riga.type,Item79);
   assert.equal(riga.props.title,nome);
   const b=Item79(riga.props);
   assert.equal(b.props.disabled,false);
   assert.equal(nodi(b,Coin81).length,Number(mia),nome);
   return b.props.onClick;
  }
  const link=pulsante(Learn82({nav}),'tutte94','Tutte le materie');
  // In italiano il catalogo è la mappa degli argomenti. L'elenco di prima resta come riserva, se la mappa non si carica: i suoi collegamenti devono funzionare
  assert.equal(SCREENS[(visita(link.props.onClick,'catalogo'),'catalogo')]({nav}).type,Mappa100);
  // La scelta dell'obiettivo è l'altra scheda della stessa mappa, e una materia si apre da tutte e due
  assert.equal(SCREENS.obiettivo79({nav}).type,Mappa100);assert.equal(SCREENS.obiettivo79({nav}).props.scheda,'obiettivo');
  assert.equal(SCREENS.materia100({nav,m:9}).type,Materia100);assert.equal(SCREENS.percorso80({nav}).type,Percorso100);
  const M100=mappa100();
  assert.equal(M100.aree.length,5);assert.equal(M100.materie.length,22);assert.equal(M100.argomenti,154);
  assert.equal(M100.materie.reduce((n,m)=>n+m.n,0),mappa().caps.length);
  assert.equal(M100.qui,dimora100(e.x.corso.code,e.x.n));
  // Allenati si può spostare su ogni materia che ha già le lezioni
  const scelte=nodi(Percorso100({nav}),Item79);assert.equal(scelte.length,M100.materie.filter(m=>m.n).length);assert.equal(scelte.filter(x=>x.props.selected).length,1);
  // Un riquadro mancante del motore non lascia senza elenco: la riserva è quella di sempre
  assert.equal(Mappa100({nav}).props.altrimenti.type,Esplora79);assert.equal(Materia100({nav,m:1}).props.altrimenti.type,Esplora79);
  const indice=Esplora79({nav});
  const gruppi=nodi(indice,Materie79);
  assert.equal(gruppi.length,5);
  for(const g of gruppi){
   const elenco=nodi(Materie79(g.props),Materia94);
   assert.equal(elenco.length,g.props.cat.mat.length);
   for(const a of elenco){
    const m=a.props.m;
    assert.equal(m.cat,g.props.cat.id);
    assert.ok(!materie.has(m.sig),m.sig);
    materie.add(m.sig);
    const area=schermo(voce(a,m.nome,m===e.x.corso.mat),'area79');
    assert.equal(area.param.id,m.cat);
    assert.equal(area.param.sig,m.sig);
    assert.equal(area.vista.props.title,m.nome);
    const righe=nodi(area.vista,CourseRow79);
    assert.equal(righe.length,m.corsi.length);
    for(const b of righe){
     const c=b.props.course;
     assert.ok(m.corsi.includes(c),c.code);
     assert.ok(!corsi.has(c.code),c.code);
     corsi.add(c.code);
     const corso=schermo(voce(b,c.title,c===e.x.corso),'corso79');
     assert.equal(corso.param.code,c.code);
     assert.equal(corso.vista.type,Verso100);
     assert.equal(corso.vista.props.code,c.code);
     assert.equal(corso94(c).mio,c===e.x.corso);
     assert.equal(attiva79().id,r.id);
     assert.equal(piano91(r).prossimo.id,e.id);
     assert.equal(JSON.stringify(s2get()),prima,c.code);
     assert.equal(localStorage.getItem(S2_KEY),salvato,c.code);
    }
   }
  }
  assert.equal(materie.size,19);
  assert.equal(corsi.size,37);
 }
 catalogo();
 const rotte=rotte79();
 assert.equal(rotte.filter(r=>r.course).length,37);
 assert.equal(rotte.filter(r=>typeof r.id==='number').length,19);
 const materie=rotte.filter(r=>r.materia);
 assert.equal(materie.length,mappa100().materie.filter(m=>m.n).length);assert.equal(rotte.indexOf(materie.at(-1)),materie.length-1,'Le materie vengono prima dei percorsi di prima');
 assert.equal(new Set(rotte.map(r=>r.id)).size,57+materie.length);assert.equal(rotta79('una che non c’è').id,0);
 let segnalibri=0;
 for(const r of rotte){
  // un obiettivo di prima con lo stesso nome di una materia adesso è quella materia
  if(rotte.find(x=>x.title===r.title)!==r){assert.equal(r.id,1);continue}
  azzera(r);
  const passi=sequenza91(r),primo=passi[0];
  if(r.id===0)assert.equal(primo.x.corso.code,'Ba1');
  if(r.id===2){
   assert.equal(primo.x.corso.code,'Ba2');
   assert.equal(primo.x.n,7);
   assert.equal(primo.key,'basi-6-1');
  }
  percorso(r,primo);
  // Scegli un passo fuori dal primo capitolo, preferendo un corso successivo.
  const attivita=passi.filter(e=>e.screen!=='lezione');
  // Una materia nata tutta nuova ha solo stanze, senza gli esercizi di prima: allora il segnalibro va su una stanza più avanti.
  const e=attivita.find(a=>a.x.corso!==primo.x.corso)||attivita.find(a=>a.x!==primo.x)||attivita[0]||passi.find(a=>a.x!==primo.x);
  assert.ok(e,r.title);
  if(!r.course&&!r.materia){
   // La posizione autonoma del corso non deve prevalere sul percorso attivo.
   const locale=rotta79(e.x.corso.code);
   segna91(locale,sequenza91(locale)[0]);
  }
  segna91(r,e);
  if(r.materia)qui100(e.x.corso.code,e.x.n); // aprire un passo dalla strada segna anche il posto
  riapri();
  percorso(r,e);segnalibri++;
 }
 // Il corso della home cambia insieme al prossimo passo, a obiettivo invariato.
 for(const id of [0,2,'all']){
  const r=rotta79(id),lista=sequenza91(r);
  azzera(r);
  const cambio=lista.findIndex(e=>e.x.corso!==lista[0].x.corso);
  assert.ok(cambio>0);
  completa(lista.slice(0,cambio));
  percorso(r,lista[cambio]);
 }
 for(const id of ['Ba1',0,2,'all']){
  const r=rotta79(id);
  azzera(r);
  completa(sequenza91(r));
  percorso(r,undefined);
 }
 console.log(`OK · Home e corso allineati per 19 obiettivi, ${rotte.filter(r=>r.course).length} corsi, ${materie.length} materie e Imparare tutto. ${segnalibri} segnalibri, tre cambi di corso e quattro percorsi conclusi.`);

 // La mappa deve ricostruire gli edifici anche dai salvataggi precedenti.
 let capitoli=0;
 for(const r of rotte.filter(r=>r.course)){
  azzera(r);
  const c=r.caps[0].corso,v=sequenza91(r),tot=c.caps.length;
  assert.ok(tot<=edifici95.length,c.code);
  capitoli+=tot;
  for(const x of c.caps)assert.equal(temi95(x).length,3,c.code+'-'+x.n);
  for(const n of [0,Math.floor(tot/2),tot]){
   const finiti=v.filter(e=>e.x.n<=n);
   const attuale=v.filter(e=>e.x.n===n+1);
   const iniziato=n>0&&attuale.length>1;
   completa(iniziato?[...finiti,attuale[0]]:finiti);
   // chi ha cominciato un capitolo ha anche il segnalibro: l'app lo mette quando apre la lezione (segna91). Conta quando le lezioni dopo sono tutte nuove
   if(iniziato)s2set(s=>({cammino91:{...s.cammino91,posizioni:{[r.id]:attuale[0].id}}}));
   const s=s2get(),q=quartiere95(c,corso94(c,s).p,s);
   assert.equal(q.righe.length,tot,c.code);
   assert.equal(q.costruiti,n,c.code);
   assert.equal(q.notte,n===tot);
   assert.equal(q.attuale.x,c.caps[Math.min(n,tot-1)]);
   if(iniziato)assert.equal(q.attuale.fatte,1);
   assert.ok(q.righe.every(a=>a.progresso>=0&&a.progresso<=1));
   assert.ok(q.righe.slice(0,n).every(a=>a.stato==='finito'));
   if(!q.notte)assert.equal(q.attuale.stato,'cantiere');
  }
 }
 assert.equal(capitoli,280);
 assert.equal(annoComposto95(2).extra,2.5);
 assert.equal(saldoComposto95(30).toFixed(2),'4321.94');
 assert.equal(scalataPieno(9),2357);
 assert.equal(scalataPieno(27),128987);
 for(let i=1;i<=27;i++)assert.ok(quota95(i)[1]<quota95(i-1)[1]);

 // Apertura e ritorno della sfida senza account, compresi gli estremi.
 const link=idStima95(0,0),inv=leggiStima95(link);
 assert.equal(inv.a,0);
 assert.equal(inv.b,null);
 assert.equal(leggiStima95(link+'.100').b,100);
 assert.equal(leggiStima95(link+'.101'),null);
 assert.equal(leggiStima95(link+'.-1'),null);
 assert.equal(leggiStima95(link+'.2.3'),null);
 assert.equal(leggiStima95(link,inv.t+2*DAY-1).scaduta,false);
 assert.equal(leggiStima95(link,inv.t+2*DAY).scaduta,true);
 assert.equal(inizioSfida95({},link).invio,false);
 assert.equal(confrontoStima95(0,100,50),0);
 assert.equal(confrontoStima95(50,65,50),1);
 assert.equal(confrontoStima95(51,50,50),-1);

 // Incrociamo gli otto interruttori e riconciliamo anche il saldo
 // dopo il pagamento dei costi rimandati e l'incasso del rimborso.
 for(let i=0;i<256;i++){
  const bit=k=>Boolean(i&1<<k)
  const p=pianoRiva95({mese:3,attivita:[bit(0),bit(1),bit(2)],pieno:[bit(3),bit(4),bit(5)],auto:bit(6),rata:bit(7)})
  const r=saldiRiva95(p)
  const fin=1240+3*(1450-850-400-300)-500+400-p.attivita.filter(Boolean).length*140-p.pieno.filter(Boolean).length*150
  assert.equal(r.fine,fin);
  assert.equal(r.mesi[2].saldo,fin-400+(p.auto?0:500))
  assert.equal(r.mesi[0].saldo,1240+1450-850-(bit(3)?550:400)-300-(bit(0)?140:0))
  assert.equal(r.mesi[1].saldo,r.mesi[0].saldo+1450-850-(bit(4)?550:400)-(bit(7)?300:0)-(bit(1)?140:0)-(bit(6)?500:0))
  assert.equal(r.ok,[fin,...r.mesi.map(m=>m.saldo)].every(v=>v>=0))
 }
 assert.deepEqual(saldiRiva95(pianoRiva95({mese:2})).mesi.map(m=>m.saldo),[850,100,-150])
 assert.deepEqual(saldiRiva95(pianoRiva95({mese:2,auto:false})).mesi.map(m=>m.saldo),[850,600,350])
 assert.deepEqual(saldiRiva95(pianoRiva95({mese:3,pieno:[false,false,false],attivita:[true,true,true]})).mesi.map(m=>m.saldo),[1000,260,20])
 console.log('OK · Mappa sui 280 capitoli, 256 bilanci dei Riva, interesse composto, 27 livelli e inviti.');
}
