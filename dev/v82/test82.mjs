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
 assert.ok(/(<\$\{GameTop82\}|\$\{GameTop82\(\{)/.test(code),f+' GameTop82');
 for(const k of ['<${Frame82}','<${CoachStart82}','<${News82}','<${Profile82}',"from './storage82.js'","gioca('a_scalata')","gioca('a_tempo')","gioca('serie')","gioca('a_quiz')","gioca('a_link')","nav.go('sfida'","nav.go('live'","gioca('a_giorno')"])assert.ok(code.includes(k),f+' '+k);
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
 // Due corsi sono nati con la mappa degli argomenti (undici capitoli): hanno le lezioni nuove e una domanda di ripasso per capitolo, niente prova scritta finale
 const dellaMappa=['Pi1','So1'];
 assert.equal(mappa().caps.length,280);
 assert.equal(mappa().caps.flatMap(x=>unitLessons(x.u)).length,1100);
 const m=mappa(), all=m.caps.flatMap(x=>unitLessons(x.u));
 assert.equal(Object.keys(m.corsi).length,37);
 assert.equal(m.mat.filter(x=>x.corsi.length).length,19);
 assert.equal(m.caps.filter(x=>unitLessons(x.u).length<2).map(x=>x.corso.code).join(),m.caps.filter(x=>dellaMappa.includes(x.corso.code)).map(x=>x.corso.code).join());
 assert.equal(new Set(all.map(l=>l.key)).size,1100);
 assert.equal(new Set(rotta79('all').caps.map(x=>x.u)).size,280);
 assert.equal(all.filter(l=>l.campus83).length,145);
 assert.equal(all.filter(l=>l.esame83).length,35);
 // Ricalcolo separato. Gli esiti delle schede sono salvati come numeri decimali.
 const controlla={
  Ba1:x=>Math.max(x-1770,0),Ba2:x=>x*25/26,Nu1:x=>(x-76)*1.25,Nu2:x=>2.5*x,
  Az1:x=>x/8,Az2:x=>2*x-4,Az3:x=>.4*x-2,Ob1:x=>x*20/21,Ob2:x=>Math.min(x,102),Ob3:x=>500*x,
  Fo1:x=>3*x+10,Fo2:x=>x*1.25-100,De1:x=>100*x-230000,De2:x=>Math.max(94-x,-6),De3:x=>100*Math.max(0,x-100),
  Al1:x=>80000-x,Al2:x=>84-x,Bi1:x=>150-x,Bi2:x=>.3*x,Fi1:x=>(x-90)/1.1,Fi2:x=>48-x,
  Po1:x=>Math.max(0,105-x),Po2:x=>x*1.25,Mi1:x=>x-8,Mi2:x=>Math.max(0,x-180),Sa1:x=>x/5+10,
  Ec1:x=>x+20,Ec2:x=>Math.round((x-4)*100/1.04)/100,Ca1:x=>10*x/11,Ca2:x=>Math.max(8800,100*x-200),
  As1:x=>Math.max(0,Math.min(x,3500)-500),As2:x=>x/5+20,As3:x=>x*1.25,IT1:x=>Math.max(0,50000-x)
 };
 for(const code of Object.keys(m.corsi).filter(k=>!dellaMappa.includes(k))){
  const differenti=new Set();
  for(let i=0;i<4;i++){
   const v=variante83(code,i);
   assert.ok(v.regola&&v.domanda&&v.soluzione&&v.indizio,code);
   differenti.add(v.domanda);
   assert.doesNotMatch(v.soluzione+v.domanda,/undefined|NaN|[@~]|\. –$/,code);
   if(code==='Et1')continue;
   const n=Number(aula83.varianti[code][5].split(' ')[i*2]);
   assert.ok(Math.abs(controlla[code](n)-v.valore)<1e-6,code+' '+i);
  }
  assert.equal(differenti.size,4,code);
 }
 console.log('OK · 35 esempi e 105 varianti. Ricalcolati 136 risultati numerici, inclusi i 34 esempi.');

 const approfondite=all.filter(l=>l.appro83);
 assert.equal(approfondite.length,382);
 assert.equal(new Set(approfondite.map(l=>l.appro83.numero)).size,382);
 assert.equal(all.filter(l=>schedaRipasso83(l)).length,1054);
 for(const l of approfondite){
   assert.equal(passiAula83(l).map(s=>s.k).join('/'),'page/page/richiamo83',l.key);
   assert.ok(l.appro83.orale.every(s=>s.length>15),l.key);
   assert.ok(l.appro83.previsione&&l.appro83.esempio&&l.appro83.pre,l.key);
   assert.equal(lessonByKey(l.key),l);
 }
 for(const l of all.filter(l=>l.esame83))assert.equal(unitLessons(l.unit).at(-1).key,l.key);
 assert.equal(all.filter(l=>l.aula83).length,527);
 assert.equal(corso84.casi.length,1065);
 assert.equal(corso84.critiche.length,369);
 assert.equal(new Set(tutte84.map(x=>x.k)).size,1089);
 for(const x of tutte84){
   assert.equal(lessonByKey(x.k)?.key,x.k,x.id);
   for(const k of x.altri)assert.equal(lessonByKey(k)?.key,k,x.id);
   assert.ok(x.focus.length>6&&x.focus!==x.q);
   assert.ok(visibili84({}, {lezione:x.k},0).some(c=>c.id===x.id),x.id);
 }
 assert.equal(Object.keys(laboratori84).length,9);
 for(const [id,l] of Object.entries(laboratori84)){
  assert.equal(perId84.get(origine85(id)).c,l.code,id);
  assert.equal(l.prove.length,3,id);
  if(l.selezione){
   assert.equal(l.selezione[1].length,3,id);
   assert.equal(l.dibattiti.length,3,id);
   for(const a of l.prove){
    const m=l.fn(a);
    assert.ok(m.entries.every(e=>Number.isFinite(e.y)&&e.tex&&e.h),id);
    assert.ok(m.replica?.length&&m.replica.every(x=>x[0]&&x[1]),id);
   }
  }
 }
 console.log('Clinica • 1065 casi + 369 correzioni, 1089 attività con rientro, 9 laboratori');
 for(const l of all){
  assert.equal(lessonByKey(l.key),l);
  if(l.aula83){
   assert.equal(passiAula83(l).at(-1).k,'richiamo83');
   assert.equal(l.aula83.orale.length,4);
   if(l.aula83.n>=402){
    const t=teoriaLezione82(l);assert.ok(t?.[1]&&t[3],l.key);
    if(l.contoCaso82)assert.ok(modelliTeoria82.get(t)?.esempio,l.key);
   }
  }
  if(l.campus83){
   const qs=lessonQuestions(l);
   assert.equal(qs.length,1,l.key);
   const q=qs[0];assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
   assert.ok(q.exp&&!q.note[q.ans]&&q.note.filter(Boolean).length===2,l.key);
   assert.equal(passiAula83(l).at(-1).k,l.campus83.n>=544?'autonomia83':'q',l.key);
   assert.ok(passiAula83(l).filter(s=>s.k==='page').length>=3,l.key);
  }
  if(l.esame83){
   assert.equal(passiAula83(l)[0].dati.length,7);
   assert.equal(rotta79(l.esame83).caps.at(-1).u,l.unit);
  }
 }
 for(const s of ['g=(1-p)\\times\\text{ROE}','\\frac{3}{\\frac{2}{7}}','\\tfrac12\\Gamma x^2','A\\quad\\text{se }y>0']){
   assert.doesNotMatch(inChiaro82(s),/times|frac|big|quad|Gamma|\\/);
 }
 for(const [id,rows] of [[544,[2,1.75,.75]],[545,[1,1.5,1.5]],[546,[8.2,9,10.8]]]){
   for(let i=0;i<3;i++)assert.equal(problema83(id,i).valore.toFixed(5),rows[i].toFixed(5));
 }
 const noRisk=calcolaBeta83(.5,0,108.5),withTax=calcolaBeta83(.5,.2,108.5);
 // il debito al 6% ha beta 0,6: senza imposte il costo medio resta 8%, con le imposte scende di t·D/V
 assert.equal(withTax.van.toFixed(2),'0.96');assert.equal(noRisk.van.toFixed(2),'0.46');
 for(let i=0;i<=15;i++)for(let j=0;j<=8;j++)for(let f=412;f<=456;f++){
   const k=calcolaBeta83(i/10,j/20,f/4);
   const e=1/(1+i/10),d=1-e;
   const independent=.08*(1-d*j/20);
   assert.ok(Math.abs(k.k-independent)<1e-10);
   assert.ok(Math.abs(k.van-(f/4/(1+independent)-100))<1e-9);
 }
 const old='studio-Bi1-1',lm=lessonByKey(old);
 s2set({mis:{goal:'zero',level:'zero',known:[],more:[],add:[]},cur:'basi',basi:[old],seen:{},ans:{}});
 assert.equal(chapter81(lm.unit).id,old);
 assert.equal(chapter81(lm.unit).next.key,'aula-Bi1-1');
 ricordaPasso83('aula-Bi1-1',2,{});assert.equal(s2get().passi83['aula-Bi1-1'].i,2);
 ricordaPasso83('aula-Bi1-1',null);assert.ok(!s2get().passi83['aula-Bi1-1']);
 const now=Date.now();
 programma83(old,false,now);assert.equal(scaduti83(s2get(),now).length,0);
 assert.ok(scaduti83(s2get(),now+86400000*2).includes(old));
 programma83(old,true,now);assert.equal(s2get().ripassi83[old].livello,1);
 s2set({basi:[],ripassi83:{}});
 console.log('OK · Ateneo · 1100 lezioni, 280 capitoli, 35 prove scritte, 1054 schede di ripasso, 6.480 scenari WACC.');
 const mercati=mappa().caps.filter(x=>x.corso.mat.cat==='mercati'&&!dellaMappa.includes(x.corso.code));
 assert.equal(mercati.length,103);
 assert.equal(new Set(mercati.map(x=>x.corso.code)).size,13);
 const mercato=mercati.flatMap(x=>unitLessons(x.u)), casi=mercato.filter(l=>l.breve);
 assert.equal(mercato.filter(l=>l.aula83).length,263);
 assert.equal(new Set(mercato.map(l=>l.key)).size,452);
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
 const lezioni=base.flatMap(x=>unitLessons(x.u)).filter(l=>!l.esame83&&!l.appro83);
 assert.equal(corsiBase82.map(code=>contaLezioni82(mappa().corsi[code])).join(','),'49,40,38,46');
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
 assert.equal(base.flatMap(x=>unitLessons(x.u)).length,173);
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
 console.log('OK · Fondamenta · 4 corsi, 32 capitoli, 138 lezioni iniziali e 35 attività aggiuntive. Verificati 52 nuovi casi, 104 quiz e 104 bersagli.');
 for(const r of rotte79()){
   s2set({ans:{},basi:[],seen:{},chapter81:{},focus79:{},cur:'basi',rotta78:r.title,mis:{goal:'zero',level:'zero',known:[],more:[],add:[]}});
   const p=profilo80(r);
   assert.equal(dailyItems82(p).length,0);
   const item=p.qs.at(-1), now=Date.now();
   s2set({basi:p.lessons.map(l=>l.key),ans:{[item.key]:[[now,0]]}});
   const session=dailyItems82(profilo80(r));
   // cinque domande, o tutte quelle che ci sono se la materia è ancora piccola
   const quante=Math.min(5,new Set([...p.qs,...p.ext.filter(q=>q.lesson)].map(q=>q.key)).size);
   assert.ok(quante===5||r.materia||dellaMappa.includes(r.id),r.title);assert.equal(session.length,quante,r.title);assert.equal(new Set(session.map(q=>q.key)).size,quante);
   assert.equal(session[0].key,item.key);
   assert.ok(prepara80(session).every(q=>q.q&&q.options.length>=2));
   s2set({ans:{[item.key]:[[now,0],[now+10,1]]}});
   assert.equal(profilo80(r).err.length,0);
 }
 console.log('OK · Centcraft 82. Cinque schede, giochi, dati locali, ripasso su tutti i percorsi e i corsi.');
}
