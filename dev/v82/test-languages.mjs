// Da root, dopo node sfide/prepara-sito.mjs. Test offline dei moduli distribuiti.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../../sfide/sito/'+f,import.meta.url),'utf8');
for(const f of ['ordine.js','ordine_en.js','ordine_fr.js']){
 const code=read(f);
 for(const component of ['Learn82','Gym82','Languages82','News82','CoachStart82','Profile82']){
  assert.ok(code.includes('<${'+component+'}'),f+' '+component);
 }
 assert.ok(read('sw.js').includes('./'+f));
}
function inspect(lang){
 const store={fl_country:'IT'},localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
 const env={lang,localStorage,console,assert,React:{},URL,navigator:{language:lang},location:{hostname:'localhost',origin:'http://localhost',pathname:'/'},setTimeout,clearTimeout};
 const file='ordine_'+lang+'.js';
 const model=read(file).replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,decl)=>{
  for(const item of decl.match(/{([\s\S]+)}/)[1].split(','))env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
  return '';
 }).replace(/^export function /gm,'function ');
 return JSON.parse(vm.runInNewContext(model+'\nJSON.stringify(('+run.toString()+')())',env,{filename:file}));
}
function run(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[]};
 assert.equal(LANG,lang);
 assert.equal(TAB_NAMES.map(t=>t[0]).join('/'),'home/allenati/news/coach/profilo');
 for(const goal of ['work','invest','zero']){
  s2set({mis:{goal,level:'zero',known:[],more:[],add:[]},cur:'basi',basi:[],seen:{},ans:{}});
  const p=profilo80();
  assert.ok(p.lessons.length&&p.next&&p.qs.length);
  assert.equal(dailyItems82(p).length,0);
  const first=p.qs[0];
  s2set({basi:[first.lesson.key],ans:{[first.key]:[[Date.now(),0]]}});
  assert.equal(dailyItems82(profilo80())[0].key,first.key);
  assert.equal(stato79(attiva79()).done,1);
 }
 const {lessons,qs}=profilo80();
 assert.equal(lessons.length,50);
 assert.equal(qs.length,99);
 if(lang==='fr')assert.equal(Object.keys(liveQuestionsFR).length,qs.length);
 function check(q){
  assert.ok(q.q&&q.exp&&q.options[q.ans]&&!/undefined|NaN/.test(JSON.stringify([q.q,q.options,q.exp])),q.key);
  assert.equal(new Set(q.options).size,q.options.length,q.key);
  return [q.key,q.ans,q.options.length];
 }
 const extra=[];
 for(const id of [...Object.keys(GEN.STAMPI),...Object.keys(GEN.FATTI)]){
  for(let seed=0;seed<20;seed++){
   const n=GEN.crea(id,seed);
   if(n)extra.push(check(GEN.testo(n,LANG,CUR)));
  }
 }
 return {steps:lessons.map(l=>[l.key,lessonSteps(l).map(s=>s.k)]),keys:qs.map(check),extra};
}
const en=inspect('en'),fr=inspect('fr');
assert.deepEqual(fr,en);
console.log('OK · EN/FR ·',fr.steps.length,'lezioni,',fr.keys.length,'domande e',fr.extra.length,'quiz generati con le stesse soluzioni.');
