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
  const corso=Corso79({nav,code:c.code});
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
   if(!r.course){
    const programma=unico(nodi(corso,Item79).filter(a=>a.props.title===titolo79(r)),r.title);
    assert.equal(visita(programma.props.click,'tappe79').rid,r.id);
   }
   assert.equal(v.mio,true,r.title);
   assert.equal(v.r.id,r.id,r.title);
   assert.equal(v.e.id,e.id,r.title);
   const lista=unico(nodi(corso,Capitoli92),'Indice '+c.code);
   assert.equal(lista.props.p.prossimo?.id,e.id,c.code);
   const indice=Capitoli92(lista.props);
   const moneta=unico(nodi(indice,Item79).filter(n=>n.props.icon===Coin81),r.title+' · C nel corso');
   assert.equal(moneta.props.title,x.q,r.title);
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
   const indice=Capitoli92(unico(nodi(corso,Capitoli92),c.code).props);
   const scelta=nodi(indice,Item79).find(n=>n.props.icon===Coin81);
   const param=visita(scelta.props.click,'percorso');
   assert.equal(param.course,c.app.id);
   assert.equal(param.unit,x.u.id);
   const scheda=PercorsoScreen({nav,...param});
   const elenco=unico(nodi(scheda,Capitolo91),x.q);
   assert.equal(elenco.props.stato.prossima.id,e.id);
   assert.equal(elenco.props.r.id,r.id);
   assert.equal(dati(riapri()),dati(s));
  }
  if(!e)assert.equal(visita(cta.props.action,'corso79').code,c.code);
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
  const basi=passi.filter(e=>e.screen==='lezione').map(e=>e.key);
  const fatte=Object.fromEntries(passi.filter(e=>e.screen!=='lezione').map(e=>[e.id,1]));
  s2set({basi,cammino91:{fatte}});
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
  const indice=schermo(link.props.onClick,'catalogo').vista;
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
     assert.equal(corso.vista.props.title,c.title);
     assert.equal(corso94(c).mio,c===e.x.corso);
     assert.equal(attiva79().id,r.id);
     assert.equal(piano91(r).prossimo.id,e.id);
     assert.equal(JSON.stringify(s2get()),prima,c.code);
     assert.equal(localStorage.getItem(S2_KEY),salvato,c.code);
    }
   }
  }
  assert.equal(materie.size,17);
  assert.equal(corsi.size,35);
 }
 catalogo();
 const rotte=rotte79();
 assert.equal(rotte.filter(r=>r.course).length,35);
 assert.equal(rotte.filter(r=>typeof r.id==='number').length,19);
 assert.equal(new Set(rotte.map(r=>r.id)).size,55);
 for(const r of rotte){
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
  const e=attivita.find(a=>a.x.corso!==primo.x.corso)||attivita.find(a=>a.x!==primo.x)||attivita[0];
  assert.ok(e,r.title);
  if(!r.course){
   // La posizione autonoma del corso non deve prevalere sul percorso attivo.
   const locale=rotta79(e.x.corso.code);
   segna91(locale,sequenza91(locale)[0]);
  }
  segna91(r,e);
  riapri();
  percorso(r,e);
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
 console.log('OK · Home e corso allineati per 19 obiettivi, 35 corsi e Imparare tutto. Verificati 17 materie, 55 segnalibri, tre cambi di corso e quattro percorsi conclusi.');
}
