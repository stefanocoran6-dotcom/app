import './test-avvio.mjs';
// Da root, dopo node sfide/prepara-sito.mjs. Nessuna chiamata alla rete.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(new URL('../../sfide/sito/'+f,import.meta.url),'utf8');
const sigla=read('sigla.js');
assert.ok(sigla.includes('logoFrame82') && sigla.includes('.word82 path'));
assert.ok(!/word\.offsetWidth|letters\[0\]\.offsetWidth/.test(sigla));
for(const v of ['81','82']){
 const prefix=v==='82'?'':'v'+v+'/';
 assert.ok(read(prefix+'app.js').includes("const FL_VERSION = '"+v+"';"));
}
for(const f of ['ordine.js','ordine_en.js']){
 const code=read(f);
 for(const k of ['<${Frame82}','<${GameTop82}','<${CoachStart82}','<${News82}','<${Profile82}',"from './storage82.js'","gioca('a_scalata')","gioca('a_tempo')","gioca('serie')","gioca('a_quiz')","gioca('a_link')","nav.go('sfida'","nav.go('live'","gioca('a_giorno')"])assert.ok(code.includes(k),f+' '+k);
}
const scope=record=>{
 const raw={getItem:k=>record[k]??null,setItem:(k,v)=>record[k]=v,removeItem:k=>delete record[k],get length(){return Object.keys(record).length},key:i=>Object.keys(record)[i]};
 return vm.runInNewContext(read('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
};
const u='{"uid":"guest_a"}', legacy={finlearn_user:u,fl2_state:'{"v":1}', 'cc81:finlearn_user':u,'cc81:fl2_state':'{"v":1,"ans":{"a":[[10,1]]}}'};
assert.equal(scope(legacy).getItem('fl2_state'),legacy['cc81:fl2_state']);
assert.equal(scope(legacy).length,2);
const second={...legacy,'cc82-source':'','cc81:finlearn_user':'{"uid":"other"}'};
assert.equal(scope(second).getItem('finlearn_user'),u);
assert.equal(scope(second).length,2);
const env={localStorage:scope({}),console,assert,React:{},URL,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/'},setTimeout,clearTimeout};
const model=read('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,decl)=>{
 for(const item of decl.match(/{([\s\S]+)}/)[1].split(','))env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
 return '';
}).replace(/^export function /gm,'function ');
vm.runInNewContext(model+'\n('+run.toString()+')()',env,{filename:'ordine.js'});
function run(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[]};
 assert.equal(TAB_NAMES.map(t=>t[0]).join('/'),'home/allenati/news/coach/profilo');
 assert.equal(GIORNO_N,7);assert.equal(SCALATA_N,27);assert.equal(QUIZ_N,20);assert.equal(TEMPO_S,60);
 assert.equal(mappa().caps.length,261);
 assert.equal(mappa().caps.flatMap(x=>unitLessons(x.u)).length,424);
 const base=['Ba1','Ba2','Nu1','Nu2'].flatMap(c=>mappa().corsi[c].caps);
 assert.equal(base.length,32);
 const pack=base.flatMap(x=>unitLessons(x.u).filter(l=>l.caso82));
 assert.equal(pack.length,52);
 assert.equal(base.flatMap(x=>unitLessons(x.u)).length,138);
 assert.equal(new Set(pack.map(l=>l.key)).size,52);
 assert.equal(new Set(pack.map(l=>l.unit)).size,32);
 assert.equal(new Set(pack.flatMap(lessonQuestions).map(q=>q.key)).size,104);
 for(const l of pack){
   assert.equal(lessonByKey(l.key),l);
   assert.ok(cerca78(l.title).some(t=>t.l===l),l.key);
   const steps=lessonSteps(l);
   assert.equal(steps.map(s=>s.k).join('/'),'q/page/num/page/mission82/q');
   const n=steps[2];
   assert.ok(n.hint&&n.exp&&n.q&&n.ans>=0&&+n.ans.toFixed(n.dec)===n.ans);
   for(const q of lessonQuestions(l))assert.ok(q.options[q.ans]&&q.exp&&new Set(q.options).size===3);
   const first=lessonQuestions(l)[0];
   assert.ok(first.note.length===3&&first.note.every((x,j)=>j===first.ans?!x:x.length>16));
   assert.ok(new Set(first.note).size===3);
   const [,,,,out,low,step,count,a,b,calc,tip,why]=prove82[steps[4].id];
   const options=Array.from({length:count+1},(_,i)=>+(low+i*step).toFixed(6));
   assert.ok([a,b].every(v=>options.includes(v))&&a!==b&&a!==low&&tip&&why,l.key);
   const choices=scelte82(steps[4].id);
   assert.equal(new Set(choices).size,3);
   assert.ok(choices.includes(b)&&choices.every(x=>x!==a&&options.includes(x)),l.key);
   assert.ok(formule82[steps[4].id].includes('□'));
   const values=options.map(calc);
   assert.ok(values.every(Number.isFinite));
   assert.equal(new Set(values.map(y=>valore82(y,out))).size,values.length,l.key);
   if(l.fonte82)assert.ok(fontiCasi82[l.fonte82][1].startsWith('https://'));
 }
 console.log('OK · Fondamenta · 4 corsi, 32 capitoli, 138 lezioni. Verificati 52 nuovi casi, 104 quiz e 104 bersagli.');
 for(const r of rotte79()){
   s2set({ans:{},basi:[],seen:{},chapter81:{},focus79:{},cur:'basi',rotta78:r.title,mis:{goal:'zero',level:'zero',known:[],more:[],add:[]}});
   const p=profilo80(r);
   assert.equal(dailyItems82(p).length,0);
   const item=p.qs.at(-1), now=Date.now();
   s2set({basi:p.lessons.map(l=>l.key),ans:{[item.key]:[[now,0]]}});
   const session=dailyItems82(profilo80(r));
   assert.equal(session.length,5);assert.equal(new Set(session.map(q=>q.key)).size,5);
   assert.equal(session[0].key,item.key);
   assert.ok(prepara80(session).every(q=>q.q&&q.options.length>=2));
   s2set({ans:{[item.key]:[[now,0],[now+10,1]]}});
   assert.equal(profilo80(r).err.length,0);
 }
 console.log('OK · Centcraft 82. Cinque schede, giochi, dati locali, ripasso su tutti i percorsi e i corsi.');
}
