// Eseguire con node dev/ordine/test80.mjs dopo aver rigenerato ordine.js.
// Verifica i dati e i passaggi tra percorsi sullo stesso modulo distribuito al browser.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const file = new URL('../../ordine.js',import.meta.url);
const bundle = fs.readFileSync(file,'utf8');
for (const part of ['p00_base','p30_learn','p40_train','p50_more','p60_start','p78_studio','p80_allena']) {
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
  const album={};
  K={flShuffle:a=>a.slice().reverse(),albumLoad:()=>album,losProgress:[]};
  const all=rotta79('all'), casa=rotta79(3), att=rotta79(13), zero=rotta79(0);
  const now=Date.now(), qkey='basi-4-2', before='basi-4-1';
  const reset=()=>{s2set({ans:{},basi:[],semi80:{},giorni80:{},rotta78:casa.title})};
  reset();
  const valid=q=>{
    assert.ok(q.key&&q.q&&q.options.length>=2&&q.exp,q.key);
    assert.ok(q.ans>=0&&q.ans<q.options.length,q.key);
  };
  assert.equal(piano80(profilo80(casa)).id,'mutuo');
  assert.equal(piano80(profilo80(zero)).id,'budget');
  assert.equal(piano80(profilo80(att)).id,'riserva');
  assert.equal(storie80(att).includes('mutuo'),false);
  for(const r of rotte79()){
    const p=profilo80(r);
    assert.equal(p.err.length+p.rip.length+p.results.length,0);
    const plan=piano80(p);
    assert.ok(plan.title&&plan.desc&&(plan.l||plan.id||plan.items.length),r.title);
    const lessons=new Set(p.lessons);
    assert.ok(p.qs.length>=5&&p.qs.every(x=>lessons.has(x.lesson)));
    assert.equal(new Set(p.qs.map(q=>q.key)).size,p.qs.length);
    assert.ok(p.ext.some(q=>q.numeric));
    const level=test80('level',r);
    assert.ok(level.qs.length===5&&level.qs.every(q=>lessons.has(q.lesson))&&level.pass===3);
    const single=p.lessons.find(l=>lessonQuestions(l).length);
    s2set({basi:[single.key]});
    const old=profilo80(r);
    assert.equal(old.rip.length,lessonQuestions(single).length);
    assert.ok(old.rip.every(q=>q.lesson===single));
    reset();
  }
  for(const x of all.caps){
    const t=test80('cap',all,x);
    assert.ok(t.qs.length>0&&t.qs.length<=10&&t.qs.every(q=>q.lesson.unit===x.u));
    assert.ok(t.secs>0&&t.pass>0&&t.pass<=t.qs.length);
    const f=test80('fine',all,x.corso);
    assert.ok(f.qs.length>0&&f.qs.length<=20&&f.qs.every(q=>x.corso.caps.some(c=>q.lesson.unit===c.u)));
    assert.ok(f.label80&&f.title&&t.label80&&t.title);
  }
  for(const q of profilo80(all).qs){
    const v=variante80(q,10);
    valid(v);
    if(!v.variant){
      assert.equal(v.options[v.ans],q.options[q.ans]);
      if(q.note)assert.deepEqual(v.note[0],q.note[q.options.length-1]);
    }
  }
  // Nessuna lezione proposta per un quiz di ingresso o un semplice salto di unità.
  const lesson=lessonByKey(qkey);
  s2set({mis:{goal:'zero',known:[lesson.unit.id],more:[],add:[]}});
  assert.equal(profilo80().rip.length,0);
  s2set({basi:[qkey],ans:{[qkey]:[[now-1,0]],[before]:[[now-10,0]]}});
  assert.equal(profilo80().rip.length,1);
  assert.equal(profilo80().err.length,2);
  assert.equal(profilo80(att).err.length,0);
  const plan=piano80(profilo80());
  assert.equal(plan.mode,'Correggi');
  assert.equal(plan.items[0].key,qkey);
  const q=prepara80(plan.items)[0];
  assert.ok(q.q.includes('TAEG')&&q.options[q.ans]===(q.seed%2?'Blu':'Verde'));
  registra80(q,false);
  const retry=prepara80(piano80(profilo80()).items)[0];
  assert.notEqual(q.q,retry.q);
  registra80(retry,true);
  assert.deepEqual(profilo80().err.map(x=>x.key),[before]);
  assert.equal(profilo80().results.find(x=>x.id===qkey).ok,1);
  reset();
  s2set({basi:[qkey,before],ans:{[qkey]:[[now-DAY*4,1]],[before]:[[now-1,1]]}});
  assert.equal(profilo80(casa,now).due[0].key,qkey);
  assert.equal(piano80(profilo80()).mode,'Ripassa');
  album[before]={due:now-DAY,t:now-2*DAY};
  assert.equal(profilo80().rip[0].lesson.key,before);
  delete album[before];reset();
  for(let seed=0;seed<18;seed++){
    for(const id of Object.keys(STORIE80)){
      const qs=caso80(id,seed);
      assert.equal(qs.length,STORIE80[id].n);
      for(const q of qs)assert.equal(new Set(q.options).size,q.options.length,q.title);
    }
    const [a,b]=dueMutui80(seed);
    assert.equal(a.v[a.ans],Math.min(...a.v));
    assert.ok(b.offerte[b.ans].r<=b.limite&&b.offerte[1-b.ans].r>b.limite);
    assert.equal(a.delta,Math.abs(a.v[0]-a.v[1]));
  }
  const short=storia80('mutuo',true);
  assert.equal(short.length,2);
  assert.equal(short[0].delta,11400);
  assert.equal(short[1].limite,620);
  registra80(short[0],false);registra80(short[1],true);
  assert.equal(profilo80().err[0].key,short[0].key);
  assert.equal(profilo80().rip.length,0);
  registra80(prepara80(profilo80().err)[0],true);
  assert.equal(profilo80().err.length,0);
  reset();
  for(const [text,expected] of [['1.234,56',1234.56],['1 250',1250],['0',0],['3,5',3.5],['5.25',5.25],['1,234',null],['',null],['2q',null],['1e3',null]]){
    assert.equal(input80(text),expected);
  }
  for(const id of Object.keys(CONTI80))for(let liv=0;liv<=2;liv++){
    const items=serie80(id,liv,16);
    assert.equal(new Set(items.map(x=>x.q)).size,16,id);
    assert.equal(new Set(items.map(x=>x.key)).size,16,id);
    for(const q of items)assert.ok(Number.isFinite(q.ans)&&q.ans>=0&&q.ans===input80(fmt80(q.ans))&&q.formula&&q.unita);
    const [a,b,c]=items;
    registra80(a,false);registra80(b,true);registra80(c,false);
    const p=profilo80(all);
    assert.equal(p.err.length,2,id);
    assert.equal(p.results.length,1);
    assert.equal(p.results[0].ok,1);
    assert.equal(p.results[0].n,3);
    const re=prepara80(p.err.filter(x=>x.key===a.key))[0];
    assert.ok(re&&re.id===a.id&&re.liv===liv&&re.q!==a.q,id);
    registra80(re,true);
    assert.equal(profilo80(all).err[0].key,c.key);
    assert.equal(profilo80(all).err.length,1);
    s2=null; // rilettura dopo chiusura della pagina
    assert.equal(profilo80(all).err[0].key,c.key);
    registra80(prepara80(profilo80(all).err)[0],true);
    assert.equal(profilo80(all).err.length,0);
    reset();
  }
  console.log('OK · Allenati · '+rotte79().length+' percorsi e corsi, '+all.caps.length+' verifiche, '+profilo80(all).qs.length+' domande, 3 casi, '+Object.keys(CONTI80).length+' argomenti × 3 difficoltà, errori e persistenza');
}
