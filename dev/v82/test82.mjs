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
 assert.equal(mappa().caps.flatMap(x=>unitLessons(x.u)).length,527);
 const mercati=mappa().caps.filter(x=>x.corso.mat.cat==='mercati');
 assert.equal(mercati.length,103);
 assert.equal(new Set(mercati.map(x=>x.corso.code)).size,13);
 const mercato=mercati.flatMap(x=>unitLessons(x.u)), casi=mercato.filter(l=>l.breve);
 assert.equal(mercato.length,263);
 assert.equal(new Set(mercato.map(l=>l.key)).size,263);
 assert.equal(casi.length,93);
 assert.equal(casi.filter(l=>l.contoCaso82).length,89);
 let giochi=0;
 for(const x of mercati){
   const nuove=unitLessons(x.u).filter(l=>l.mercato82);
   assert.equal(nuove.length,1);
   const [l]=nuove, k=x.corso.code+'-'+x.n;
   assert.equal(l.mercato82,k);
   assert.equal(lessonByKey(l.key),l);
   assert.ok(cerca78(l.title).some(e=>e.l.key===l.key),k);
   const steps=lessonSteps(l), num=steps[1];
   assert.match(steps.map(s=>s.k).join('/'),/^q\/num\/page\/(bucket\/|order\/)?q$/,k);
   assert.ok(Number.isFinite(num.ans)&&num.ans>=0&&num.soluzione&&num.exp,k);
   assert.equal(indizioConto82(l,num,0),num.hint,k);
   assert.equal(metodoNum82(l,num)[1],num.soluzione,k);
   if(steps.length===5){
     giochi++;
     const g=steps[3];
     assert.ok(g.items.length>=3&&g.t&&g.after,k);
     if(g.k==='bucket')for(const [item,i,why] of g.items)assert.ok(item&&g.buckets[i]&&why,k);
     else assert.equal(new Set(g.items).size,g.items.length,k);
   }
   const qs=lessonQuestions(l);
   assert.equal(qs.length,2);
   qs.forEach((q,i)=>{
     assert.equal(indizioQuiz82(q),l.ex[i].hint,k);
     assert.equal(new Set(q.options).size,3);
     assert.equal(q.note[q.ans],'',k);
     assert.equal(q.note.filter(Boolean).length,2,k);
   });
 }
 assert.equal(giochi,50);
 for(const l of mercato.filter(l=>l.mercato82||l.breve)){
   const t=teoriaLezione82(l), m=modelliTeoria82.get(t);
   assert.ok(t?.[1]&&t[3],l.key);
   assert.doesNotMatch(t.join(' '),/NaN|undefined|Infinity/,l.key);
   if(l.mercato82||l.contoCaso82)assert.ok(m?.regola&&m.legenda&&m.esempio,l.key);
 }
 assert.equal(new Set(Object.keys(borsa82).map(k=>k.split('-')[0])).size,13);
 for(const [k,m] of Object.entries(borsa82)){
   assert.ok(lessonByKey('mercati-'+k),k);
   const [a,b,step,start,goal]=m.scala, esiti=[];
   assert.ok(!datiBorsa82(m,start).win,k);
   for(let i=0;i<=Math.round((b-a)/step);i++){
     const v=+(a+i*step).toFixed(5), d=datiBorsa82(m,v);
     assert.ok(d.high>d.low&&Number.isFinite(d.ty),k);
     assert.doesNotMatch(d.eq+d.points,/NaN|undefined|Infinity|@/,k);
     if(d.win)esiti.push(v);
   }
   assert.equal(esiti.join(','),({'Az3-4':'30,70','De3-2':'54,66'})[k]||String(goal),k);
 }
 assert.equal(datiBorsa82(borsa82['Ob1-2'],10).y.toFixed(2),'100.00');
 console.log('OK · Mercati · 103 lezioni, 93 casi, 50 giochi e 13 grafici.');
 const base=['Ba1','Ba2','Nu1','Nu2'].flatMap(c=>mappa().corsi[c].caps);
 assert.equal(base.length,32);
 const lezioni=base.flatMap(x=>unitLessons(x.u));
 assert.equal(corsiBase82.map(code=>contaLezioni82(mappa().corsi[code])).join(','),'48,39,30,21');
 const conGuida=lezioni.filter(l=>lessonSteps(l)[0].k!=='page');
 assert.equal(conGuida.length,123);
 for(const l of lezioni){
   const t=teoriaLezione82(l);
   assert.ok(t&&t[0]&&t[1].length>=50&&t[3].length>=40,l.key);
   assert.doesNotMatch(t.join(' '),/NaN|undefined|Infinity/,l.key);
   const p=lessonSteps(l)[0];
   if(p.k==='num'||p.k==='guess'&&metodoStima82(l,p)||p.k==='q'&&metodoQuiz82(p.q))assert.ok(t[2],l.key);
 }
 assert.equal(teoriaLezione82(lessonByKey('pratica-rate')),ideeCasi82.rate);
 assert.equal(teoriaLezione82(lessonByKey('basi-4-5')),ideeBase82['4-5']);
 assert.ok(teoriaLezione82(lessonByKey('studio-Nu1-2'))[2].includes('(1 + i)²'));
 assert.equal(teoriaLezione82(lessonByKey('basi-1-3'))[2],'M = C × (1 + i)ⁿ');
 for(const id in CONTI80)for(let liv=0;liv<3;liv++){
   const q=genera80({key:'conto80-'+id+'-'+liv,numeric:true,topic:CONTI80[id][0],id,liv},73);
   const t=teoriaGiro82(q);
   assert.ok(t[0]&&t[1]&&t[2]&&t[3],id);
 }
 for(const id in STORIE80)for(const q of storia80(id))assert.ok(teoriaGiro82(q)?.[2],q.key);
 const [confronto,limite]=storia80('mutuo',true);
 assert.equal(teoriaGiro82(confronto),confrontoMutui82);
 assert.ok(teoriaGiro82(limite)[2].includes('limite'));
 console.log('OK · Fondamenta · 123 nuove aperture, 15 lezioni già teoriche, 48 allenamenti e 3 storie con guida.');
 const verifica=(m,chiave)=>{
   assert.ok(m&&m.slice(0,3).length===3&&m.slice(0,3).every(x=>typeof x==='string'&&x.trim()),chiave);
   assert.doesNotMatch(m.join(' '),/NaN|undefined|Infinity|\^/,chiave);
   const {regola,dati}=datiMetodo82(m);
   assert.ok(regola&&dati,chiave+" "+m[1]);
   let level=0;
   for(const c of m[1]){
     if('(['.includes(c))level++;
     if(')]'.includes(c))level--;
     assert.ok(level>=0,chiave);
   }
   assert.equal(level,0,chiave);
 };
 let numerici=0,stime=0;
 for(const l of lezioni)for(const st of lessonSteps(l)){
   if(st.k==='num'){verifica(metodoNum82(l,st),l.key);numerici++}
   if(st.k==='guess'&&metodoStima82(l,st)){verifica(metodoStima82(l,st),l.key);stime++}
 }
 assert.equal(numerici,98);assert.equal(stime,29);
 const quiz=lezioni.flatMap(lessonQuestions);
 assert.equal(quiz.filter(metodoQuiz82).length,93);
 assert.ok(Object.keys(regoleScelta82).every(key=>quiz.some(q=>q.key===key)));
 const composto=lessonByKey('basi-1-3'),num=lessonSteps(composto).find(st=>st.k==='num');
 assert.equal(metodoNum82(composto,num)[1],'2.000 × (1 + 0,10)²');
 assert.equal(num.ans,2420);
 const [trasferisci,treAnni]=lessonQuestions(composto);
 assert.equal(metodoQuiz82(trasferisci),null);
 assert.equal(trasferisci.options[trasferisci.ans],'La stessa cifra');
 assert.equal(metodoQuiz82(treAnni)[3].n,3);
 assert.doesNotMatch(lessonSteps(composto).filter(s=>s.k==='page').map(s=>s.text).join(' '),/2\.420|1\.102,50/);
 for(const l of lezioni)for(const step of lessonSteps(l).filter(s=>s.k==='num')){
   const tip=indizioConto82(l,step,0);
   assert.ok(tip?.length>20,l.key);
 }
 assert.match(indizioConto82(composto,num,2400),/secondo anno/);
 assert.doesNotMatch(indizioConto82(composto,num,2400),/2\.?420|2\.?200/);
 for(const [id,atteso] of [['quota',24],['matrice',75],['franchigia',580],['binomiale',25]]){
   const l=lessonByKey('pratica-'+id),ex=lessonSteps(l).find(s=>s.k==='num');
   assert.equal(ex.ans,atteso,id);
   assert.doesNotMatch(indizioConto82(l,ex,0),new RegExp('\\b'+atteso+'\\b'));
 }
 for(const id of ['commissioni','matrice','effettivo','atteso']){
   const l=lessonByKey('pratica-'+id);
   assert.doesNotMatch(l.title,/\d/,id);
 }
 const modelli=lezioni.map(teoriaLezione82).filter(t=>t[2]).map(t=>modelliTeoria82.get(t));
 assert.equal(modelli.length,126);
 for(const m of modelli)assert.ok(m?.regola&&m.esempio&&m.esempio.includes('='));
 assert.equal(modelliTeoria82.get(ideeBase82['1-3']).esempio,String.raw`M=100\times (1+0{,}10)^2=121\,\text{€}`);
 for(const [id,f] of Object.entries(formule82))assert.ok(contoTex82(f),id);
 for(const q of quiz.filter(metodoQuiz82))assert.ok(datiMetodo82(metodoQuiz82(q)).regola,q.key);

 assert.equal(importo82(1000*1.05**3),'1.157,63 €');
 for(const seed of [0,1,37,194,336,526,8099]){
   for(const [id,[topic]] of Object.entries(CONTI80))for(let liv=0;liv<3;liv++){
     const q=genera80({key:'conto80-'+id+'-'+liv,topic,id,liv,numeric:true},seed);
     verifica(metodoAllenati82(q),q.key);
     assert.ok(esitoConto82(q).length>45,q.key);
     if(id==='tempo'&&liv===1){
       const {C,p,n}=q.capitalizzazione82;
       assert.ok(Math.abs(C*(1+p/100)**n-q.ans)<=.005001);
       assert.equal(metodoAllenati82(q)[3].n,n);
     }
   }
   for(const src of lessonQuestions(composto)){
     const q=variante80(src,seed),{C,p,n}=metodoQuiz82(q)[3];
     assert.equal(euro80(C*(1+p/100)**n),q.options[q.ans]);
   }
   for(const id of Object.keys(GEN.STAMPI)){
     const g=GEN.crea(id,seed);
     if(!g)continue;
     const q=GEN.testo(g,'it'),m=metodoQuiz82(q);
     assert.ok(m?.[0],id);
     if(id==='composto')assert.equal(m[3].C,g.p.C);
   }
 }
 console.log('OK · Formule su 98 esercizi numerici, 29 stime e 93 quiz quantitativi. Verificate le varianti di Allenati e delle partite.');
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
