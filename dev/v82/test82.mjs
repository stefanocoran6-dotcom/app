// Da root, dopo node sfide/prepara-sito.mjs. Nessuna chiamata alla rete.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(new URL('../../sfide/sito/'+f,import.meta.url),'utf8');
const sigla=read('sigla.js');
assert.ok(sigla.includes('logoFrame82') && sigla.includes('.word82 path'));
assert.ok(!/word\.offsetWidth|letters\[0\]\.offsetWidth/.test(sigla));
// Esegui il componente e il timer generati con un orologio controllato.
// La geometria del logo viene verificata separatamente sul simulatore.
async function checkIntro(code,seen,search,full,duration,offset=0){
 let frame,position,scene,done=0;
 const audio={paused:true,playbackRate:1,pause(){},play(){}},sound={setAttribute(){}};
 const parts={audio,'.audio81':sound,'.stage81':{style:{},replaceChildren(){}},'.skip81':{}};
 const root={style:{},clientWidth:393,clientHeight:852,querySelector:q=>parts[q]};
 const env={window:{matchMedia:()=>({matches:false}),addEventListener(){},removeEventListener(){}},
   document:{documentElement:{lang:'it'}},requestAnimationFrame:fn=>{frame=fn},cancelAnimationFrame(){},
   useEffect:fn=>fn(),useRef:()=>({current:root}),ordInjectCss(){},html:()=>null,LANG:'it',
   location:{search},URLSearchParams,LS:{raw:()=>seen},localStorage:{setItem(){}},
   onComplete:()=>done++,full,record:(name,ms)=>{scene=name;position=ms}};
 const component=code.slice(code.indexOf('export function OrdineSplash'),code.indexOf('const GOALS =',code.indexOf('export function OrdineSplash')));
 const run=`makeSplash=()=>({}); prepareFirst=()=>{};
   firstFrame=(_,ms)=>record('coin',ms); splashFrame=(_,ms)=>record('classic',ms);
   OrdineSplash({onComplete,full});`;
 vm.runInNewContext([sigla,component,run].join('\n').replaceAll('export function ','function '),env);
 frame(100);
 assert.equal(position,offset);
 assert.equal(scene,duration===3000?'coin':'classic');
 assert.equal(!!audio.src?.startsWith('data:audio/mpeg;base64,'),scene==='coin');
 frame(100+duration/2);
 await sound.onclick();
 assert.equal(position,offset+duration/2);
 assert.equal(audio.currentTime,position/1000);
 assert.equal(audio.playbackRate,1);
 frame(100+duration-1); assert.equal(done,0);
 frame(100+duration); assert.equal(done,1);
}
for(const v of ['81','82']){
 const prefix=v==='82'?'':'v'+v+'/';
 assert.ok(read(prefix+'app.js').includes("const FL_VERSION = '"+v+"';"));
}
for(const f of ['ordine.js','ordine_en.js']){
 const code=read(f);
 await checkIntro(code,null,'',false,3000);
 await checkIntro(code,'1','',false,1480,4240);
 await checkIntro(code,'1','?sigla=iniziale',false,3000);
 await checkIntro(code,'1','?sigla=1',false,5720);
 await checkIntro(code,'1','',true,5720);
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
 assert.equal(mappa().caps.flatMap(x=>unitLessons(x.u)).length,372);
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
