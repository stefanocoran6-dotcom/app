// Da root, node dev/v82/impara/test-bilanci.mjs. KaTeX è opzionale.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const leggi=f=>readFileSync(new URL(f,import.meta.url),'utf8');
let katex;
try{katex=createRequire(import.meta.url)('katex')}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
const formule=new Set();
function controlla(tex){
 if(!tex)return;
 for(const riga of tex.split('\\\\')){
  assert(!/undefined|NaN|Infinity|[\x00-\x1f]/.test(riga),riga);
  if(katex)katex.renderToString(riga,{strict:'error',throwOnError:true});
  formule.add(riga);
 }
}
for(const gruppo of ['basi','aziende','mercati','portafoglio','economia']){
 for(const file of [gruppo,'ponte-'+gruppo]){
  for(const a of Object.values(JSON.parse(leggi(file+'.json')))){
   [a.formula,a.esempio,a.soluzione].forEach(controlla);
   assert.equal(new Set(a.opzioni.map(x=>x[0])).size,3);
  }
 }
}
const env={tex84:String.raw,html:(_, ...valori)=>valori,Formula93:()=>{},controlla,assert};
const codice=['bilanci.js','prove-bilancio.js'].map(leggi).join('\n');
vm.runInNewContext(codice+'\n('+conti.toString()+')()',env);
function conti(){
 const vicino=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' diverso da '+b);
 const primo=bilancio93(23,58,.25);
 const {l,f}=primo;
 vicino(f.u-l.u,26.25);vicino(f.pn1-l.pn1,43.50);
 vicino(f.diff,8.75);vicino(f.d1,14.50);
 vicino(f.rot,870/390.5);vicino(f.cr,958/500);
 vicino(f.roa,17625/2140.5);vicino(f.roe,17625/((817.25+943.50)/2));
 for(const [a,z] of [...saldi93,[0,0],[100,0],[0,130]]){
  for(const t of [0,.2,.25,.3,.4]){
   const b=bilancio93(a,z,t),{f,l}=b;
   assert(b.ok);
   vicino(f.u,(200+z-a)*(1-t));
   vicino(f.c,905+a-z);
   vicino(f.imposte,(200+z-a)*t);
   verificaColonna(f,a,z,t);
   verificaColonna(l,0,0,t);
   for(const v of [...Riconcilia93({b}),...Indici93({b})]){
    if(typeof v==='string'&&v.includes('='))controlla(v);
   }
  }
 }
 function verificaColonna(c,a,z,t){
  const u=(200+z-a)*(1-t);
  const e0=800+a*(1-t),e1=750+(200+z)*(1-t);
  vicino(c.pn0,e0);vicino(c.pn1,e1);
  vicino(c.cr,(900+z)/500);
  vicino(c.rot,2*(905-z+a)/(700+a+z));
  vicino(c.roa,200*u/(4200+a+z));
  vicino(c.roe,200*u/(e0+e1));
  vicino(c.pass0,1200+t*a);vicino(c.pass1,2200-e1+z);
 }
 const attesi=[[15,45,740/250,750/375,15000/1540,15000/670],
               [4,16,820/250,710/375,8800/1540,8800/672]];
 for(const [giro,riga] of attesi.entries()){
  const {prove}=eserciziRiserva93(giro);
  assert.equal(prove.length,riga.length);
  for(const [j,p] of prove.entries()){
   vicino(p.valore,riga[j]);
   assert.equal(centesimi93(p.valore),Math.round(Number(riga[j].toFixed(2))*100));
   controlla(p.formula);controlla(p.soluzione);
   for(const [valore] of p.errori)assert.notEqual(centesimi93(valore),centesimi93(p.valore));
  }
 }
}
console.log('OK · 30 bilanci, 12 prove e '+formule.size+' espressioni distinte'+(katex?' verificate con KaTeX.':' controllate come testo.'));
