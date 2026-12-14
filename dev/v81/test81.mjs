// Da root: node sfide/prepara-sito.mjs && node dev/v81/test81.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../../',import.meta.url);
const file=name=>fs.readFileSync(new URL(name,root),'utf8');
const read=f=>file('sfide/sito/v81/'+f);
for(const name of ['app.js','ordine.js','ordine_en.js','index.html','manifest.webmanifest','sw.js'])
 assert.equal(file('sfide/sito/v80/'+name),name==='sw.js'?file(name).replace('k !== CACHE',"k.startsWith('finlearn-v80') && k !== CACHE"):file(name));
for(const file of ['app.js','ordine.js','ordine_en.js'])assert.ok(read(file).includes("from './storage81.js'"));
assert.ok(!read('sigla.js').includes('emblem'));
assert.ok(!read('sigla.js').includes('r3-'));
assert.ok(read('sw.js').includes("k.startsWith('centcraft-81-')"));
const store=new Map([['fl2_state','{"seen":{}}'],['finlearn_chats_guest','private']]);
const raw={
  getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k),
  get length(){return store.size;},key:i=>Array.from(store.keys())[i]
};
const adapter=()=>vm.runInNewContext(read('storage81.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const local=adapter();
assert.equal(local.getItem('fl2_state'),raw.getItem('fl2_state'));
assert.equal(local.getItem('finlearn_chats_guest'),null);
local.setItem('fl2_state','{"test":1}');
assert.notEqual(local.getItem('fl2_state'),raw.getItem('fl2_state'));
assert.equal(local.length,1);
assert.equal(local.key(0),'fl2_state');
local.removeItem('fl2_state');
assert.equal(adapter().getItem('fl2_state'),null);
assert.equal(raw.getItem('fl2_state'),'{"seen":{}}');

const env={localStorage:local,console,assert,React:{},URL,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/v81/'},setTimeout,clearTimeout};
const model=read('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,decl)=>{
 for(const item of decl.match(/{([\s\S]+)}/)[1].split(','))env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
 return '';
}).replace(/^export function /gm,'function ');
vm.runInNewContext(model+'\n('+run.toString()+')()',env,{filename:'v81/ordine.js'});
function run(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[]};
 const units=mappa().caps.map(x=>x.u), all=rotta79('all');
 const lessons=units.flatMap(unitLessons);
 assert.equal(units.length,261);
 assert.equal(lessons.length,372);
 assert.equal(new Set(units.map(u=>chapter81(u).id)).size,units.length);
 const fresh={basi:[],seen:{},chapter81:{},focus79:{},cur:'basi',rotta78:'Da zero',mis:{goal:'zero',level:'zero',known:[],more:[],add:[]}};
 s2set(fresh);
 for(const u of units){
   assert.equal(icon81(u,12),12);
   const item=unitLessons(u).at(-1);
   markSeen(item);
   assert.equal(chapter81(u).next,item);
   assert.equal(icon81(u,12),Coin81);
 }
 s2=null;
 for(const u of units)assert.equal(chapter81(u).next,unitLessons(u).at(-1));
 for(const r of rotte79()){
   const st=stato79(r);
   assert.equal(st.next,chapter81(st.active.u).next);
 }
 const [a,b]=units, [one,two,three]=unitLessons(a);
 const other=unitLessons(b)[1];
 s2set({...fresh,seen:{[three.course.id]:three.key}});
 markSeen(other);memorizza79(other);
 assert.equal(chapter81(a).next,three);
 assert.equal(chapter81(b).next,other);
 assert.equal(stato79(rotta79(0)).next,other);
 s2set({basi:[one.key]});
 markSeen(one);memorizza79(one);
 assert.equal(chapter81(a).next,three);
 assert.equal(stato79(rotta79(0)).next,other);
 markSeen(three);memorizza79(three);
 s2set({basi:[one.key,three.key]});
 assert.equal(stato79(rotta79(0)).next,two);
 s2set({...fresh,mis:{...fresh.mis,known:[a.id]}});
 assert.equal(icon81(a,1),Check);
 assert.equal(icon81(b,2),2);
 assert.equal(stato79(rotta79(0)).next,unitLessons(b)[0]);
 s2set({basi:lessons.map(l=>l.key)});
 for(const u of units){
   assert.equal(icon81(u,1),Check);
   assert.ok(!chapter81(u).next);
 }
 assert.equal(stato79(all).percent,100);
 console.log('OK · Avanzamento di '+units.length+' capitoli, '+rotte79().length+' percorsi e corsi. Migrazione e isolamento OK.');
}
