// Esegue lo script della pagina e il componente radice del bundle generato.
// Il test controlla la sequenza dei render, non la velocità della macchina.
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../../sfide/sito/'+f,import.meta.url),'utf8');
const page=read('index.html'), app=read('app.js');
const inline=page.match(/<script id="avvio82">([\s\S]*?)<\/script>/)[1];
assert.ok(page.indexOf(inline)<page.indexOf('<script type="module" src="app.js"'));
assert.match(page,/<script defer src="https:\/\/cdn.tailwindcss.com"/);
assert.match(page,/prefers-reduced-motion: reduce/);
assert.match(page,/class="word82" transform="translate\(196.5 575\)/);
const component=app.slice(app.indexOf('function useAvvio82('),app.indexOf('import { createRoot }'));
const storage=read('storage82.js').replaceAll('export const','const');
function area(items){
 return {
   getItem(k){if(!items)throw Error('disabled');return items[k]??null},
   setItem(k,v){if(!items)throw Error('disabled');items[k]=v}
 };
}
function start(data={},search='',session={},hash='',language='it-IT',scena=null){
 let boot={dataset:{},style:{},classList:{add(){}},setAttribute(){},replaceChildren(){this.illustrated=true},querySelector(){return {}}};
 const tpl={content:{cloneNode(){return {}}},remove(){}};
 const window={localStorage:area(data),sessionStorage:area(session),scena100:scena,dispatchEvent(){}};
 const context={window,URLSearchParams,Promise,Event:class{},setTimeout:(f,ms)=>ms<1000&&f(),location:{search,hash},navigator:{language},
   document:{getElementById:id=>id==='boot'?boot:tpl}};
 boot.remove=()=>{boot=null};
 vm.runInNewContext(inline,context);
 const {lang,illustrated}=boot, {mode}=boot.dataset;
 assert.equal(!!illustrated,mode==='reading');
 const hooks=[],layout=[];
 let i=0;
 Object.assign(context,{
   React:{Fragment:'insieme',createElement:(tag,_,...dentro)=>tag==='insieme'?dentro.filter(Boolean):tag,useLayoutEffect:f=>layout.push(f)},
   useState(init){
     const idx=i++;
     if(idx>=hooks.length)hooks.push(typeof init==='function'?init():init);
     return [hooks[idx],value=>hooks[idx]=value];
   },
   useEffect(){},flUiGet:()=>'ordine',OrdineWelcome:'welcome',OrdineSplash:'splash',
   MainApp:'home',CFA_CURRICULUM:{},flShortTitle(){},flShuffle(){},RichText(){}
 });
 const main=vm.runInNewContext(storage+'\n'+component+'\nFinLearnMain',context);
 function render(){
   i=0;
   const content=main();
   layout.splice(0).forEach(f=>f());
   return content;
 }
 return {mode,lang,visible:()=>!!boot,render,finita(){hooks[3]=false},ready(user=null){hooks[0]=user;hooks[2]=false;return render()}};
}
const user={uid:'a'},data={fl2_state:'{"ans":{"a":[[10,1]]}}'};
const first=start(data);
assert.equal(first.mode,'reading');
for(let i=0;i<3;i++){assert.equal(first.render(),null);assert.ok(first.visible())}
assert.equal(data.fl_avvio81,undefined);
assert.equal(first.ready(),'welcome');
assert.equal(first.visible(),false);
assert.equal(data.fl_avvio81,'1');
assert.equal(data.fl2_state,'{"ans":{"a":[[10,1]]}}');
const again=start(data);
assert.equal(again.mode,'quick');
assert.equal(again.render(),'splash');
assert.equal(again.visible(),false);
// in italiano la casa si prepara sotto la sigla, nello stesso posto dell'albero: quando la sigla finisce non si rimonta
const sotto=start(data,'',{},'','it-IT',Promise.resolve());
assert.deepEqual([...sotto.render()],['splash']);
assert.deepEqual([...sotto.ready(user)],['home','splash']);
sotto.finita();assert.deepEqual([...sotto.render()],['home']);
// il disegno del primo avvio resta finché la prima domanda non è pronta
let pronta;const lento=start({},'',{},'','it-IT',new Promise(ok=>{pronta=ok}));
assert.equal(lento.render(),null);assert.equal(lento.ready(),'welcome');await new Promise(ok=>setTimeout(ok,5));assert.equal(lento.visible(),true);
pronta();await new Promise(ok=>setTimeout(ok,5));assert.equal(lento.visible(),false);
const preview=start(data,'?sigla=iniziale');
assert.equal(preview.render(),null);
assert.equal(preview.ready(user),'home');
assert.equal(preview.visible(),false);
assert.equal(start(data,'?sigla=1').mode,'replay');
assert.equal(start({},'?code=abc').mode,'skip');
assert.equal(start({},'',{},'#sfida=ABCDEF').mode,'skip');
for(const k of ['fl_resume','finlearn_gara_invito','finlearn_sfida_invito']){
 const resumed=start({},'',{[k]:'1'});
 assert.equal(resumed.mode,'skip');
 assert.notEqual(resumed.render(),'splash');
}
const old={'cc82-source':'81',fl_avvio81:'0','cc81:fl_lang':'en'};
const legacy=start(old);
assert.equal(legacy.lang,'en');
legacy.render();assert.equal(legacy.ready(user),'home');
assert.equal(old['cc81:fl_avvio81'],'1');
assert.equal(old.fl_avvio81,'0');
assert.equal(start(old).mode,'quick');
const blocked=start(null,'',null);
assert.equal(blocked.render(),null);
assert.equal(blocked.ready(),'welcome');
assert.equal(blocked.visible(),false);
assert.equal(start({},'',{},'','en-US').lang,'en');
console.log('OK · Avvio, riapertura, inviti, ripresa, lingue e profili locali.');
