// Eseguire con node dev/ordine/test79.mjs dopo aver rigenerato ordine.js.
// Verifica i dati e i passaggi tra percorsi sullo stesso modulo distribuito al browser.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const file = new URL('../../ordine.js',import.meta.url);
const bundle = fs.readFileSync(file,'utf8');
for (const part of ['p00_base','p30_learn','p40_train','p50_more','p60_start','p78_studio']) {
  assert.ok(bundle.includes(fs.readFileSync(new URL(part+'.js',import.meta.url),'utf8')),part+' non sincronizzato');
}
const mem=new Map();
const env={
  console, assert, React:{}, localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},
  navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/'},
  URL, setTimeout, clearTimeout
};
// Le icone non vengono disegnate nel test dei dati.
const model = bundle.replace(/import\s+([\s\S]*?)\s+from '(react|lucide-react)';/g,(_,decl)=>{
  const items=decl.match(/{([\s\S]+)}/)[1].split(',');
  for (const item of items) env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
  return '';
}).replace(/^export function /gm,'function ');
vm.runInNewContext(model+'\n('+run.toString()+')()',env,{filename:'ordine.js'});
function run(){
  K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[]};
  const m=mappa(), all=rotta79('all');
  assert.equal(m.mat.length,17);
  assert.equal(Object.keys(m.corsi).length,34);
  assert.equal(m.caps.length,261);
  assert.equal(new Set(all.caps).size,261);
  assert.equal(all.caps.length,261);
  assert.ok(m.caps.every(x=>x.u&&all.caps.includes(x)));
  assert.equal(m.mat.find(m=>m.sig==='Et').corsi.length,0);
  assert.equal(new Set(rotte79().map(r=>r.title)).size,rotte79().length);
  for(const r of rotte79()){
    const s=stato79(r);
    assert.ok(s.total&&s.active&&s.next,r.title);
    assert.equal(new Set(s.lessons.map(l=>l.key)).size,s.total,r.title);
    assert.equal(verifica79(r).items.length,5,r.title);
  }
  for(const [,,,next] of OBIETTIVI79)
    for(const id of Array.isArray(next)?next.map(r=>r[3]):[next])assert.equal(rotta79(id).id,id);
  const {lessons}=stato79(all);
  assert.equal(lessons.length,372);
  assert.equal(lessons.filter(l=>l.breve).length,236);
  for (const l of lessons) {
    assert.equal(lessonByKey(l.key),l);
    const steps=lessonSteps(l);
    assert.ok(steps.length,l.key);
    for(const {k,q} of steps)if(k==='q')assert.ok(q?.options[q.ans]!=null,l.key);
  }
  assert.equal(stato79(rotta79(0)).total,69);
  assert.equal(rotta79(13).caps.length,47);
  assert.equal(cerca78('WACC')[0].l.key,'studio-Fi1-3');
  assert.ok(cerca78('wacc').some(e=>e.programma&&e.x.corso.code==='Az2'));
  assert.ok(cerca78('attuariale').length>=27);
  assert.equal(Object.keys(LAB78).length,11);
  for(const [key,lab] of Object.entries(LAB78)){
    assert.equal(laboratorio79(key).l.key,'studio-'+key);
    for(const v of [lab[2],lab[3],lab[4]]) assert.ok(Number.isFinite(lab[7](v)),key);
  }
  assert.equal(LAB78['As2-3'][7](150),45);
  assert.equal(LAB78['As2-3'][7](200),60);
  const nav={tab:()=>{},go:()=>{}};
  const casa=rotta79(3);
  const known=casa.caps[0].u.id;
  const basi=unitLessons(casa.caps[1].u).map(l=>l.key);
  s2set({rotta78:'Da zero',basi,mis:{goal:'zero',level:'some',known:[known],add:[],more:[]}});
  fissa79(nav,casa);
  assert.equal(attiva79(),casa);
  assert.equal(stato79(casa).done,12);
  assert.equal(stato79(casa).total,18);
  const first=stato79(casa).next;
  assert.equal(first.key,'studio-Nu1-1');
  markSeen(first);
  memorizza79(first);
  s2set({basi:[...basi,first.key]});
  fissa79(nav,rotta79(13)); fissa79(nav,casa);
  s2=null;
  assert.equal(attiva79(),casa);
  assert.equal(stato79(casa).done,13);
  assert.equal(stato79(casa).next.key,'studio-Nu1-2');
  s2set({basi:lessons.map(l=>l.key)});
  assert.equal(stato79(all).percent,100);
  assert.ok(!stato79(all).next);
  console.log('OK · '+rotte79().length+' percorsi e corsi, 261 capitoli, 372 lezioni, 11 simulatori, ricerca e progressi');
}
