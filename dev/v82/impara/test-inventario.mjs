// node dev/v82/impara/test-inventario.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('./inventario.js',import.meta.url),'utf8');
const {calcola,base,casi}=new Function('tex84',src+'\nreturn {calcola:inventario93,base:registro93,casi:proveMag93}') (String.raw);
function vicino(x,y){
 assert.ok(Number.isFinite(x)&&Math.abs(x-y)<1e-7,x+' ≠ '+y);
}
const noto=[[300,300],[460,340],[385,320]];
for(const [m,[p,t]] of noto.entries()){
 const r=calcola(base,m);
 vicino(r.periodico.c,p);
 vicino(r.permanente.c,t);
 vicino(r.ricavi,700);
 vicino(r.costo,660);
 vicino(r.pezzi,5);
}
for(const [i,j,x] of [[0,0,''],[0,0,1.2],[1,0,7],[1,1,-1],[3,0,7],[4,1,1000],[0,0,100],[2,1,'2x'],[2,1,'1e2']]){
 const righe=structuredClone(base);
 righe[i][j]=x;
 assert.equal(calcola(righe,1).i,i);
}
// Ricalcolo separato. Per FIFO e LIFO una voce per pezzo. Nella media
// mobile il primo scarico ha un solo costo e il secondo ne combina due.
const somma=v=>v.reduce((a,b)=>a+b,0);
function controlla(righe,m,prima){
 const [[a,u],[x,s],[b,v],[y,t],[d,w]]=righe;
 const l=Array(a).fill(u),k=Array(b).fill(v),h=Array(d).fill(w);
 const tutti=[...l,...k,...h],n=x+y;
 const r=calcola(righe,m,prima),costo=somma(tutti);
 const p=m===0?somma(tutti.slice(0,n)):m===1?somma(tutti.slice(-n)):n*costo/tutti.length;
 const per=prima||m===0?p:m===1?x*u+somma([...l.slice(x),...k].slice(-y)):
  x*u+y*((a-x)*u+b*v)/(a-x+b);
 for(const [z,c] of [[r.periodico,p],[r.permanente,per]]){
  vicino(z.c,c);
  vicino(z.scorte,costo-c);
  vicino(z.margine,x*s+y*t-c);
  assert.ok(z.bilancia);
 }
 vicino(r.pezzi,a+b+d-x-y);
 vicino(r.permanente.registro.at(-1).scorta,costo-per);
}
let n=0;
for(const a of [1,3,7])for(const b of [1,4,9])for(const d of [1,5])
 for(const [u,v,w] of [[11,18,29],[60,31,20],[27,27,27],[12,77,8]])
  for(const prima of [true,false])for(let x=1;x<=(prima?a+b+d-1:a);x++)
   for(let y=1;y<=a+b+(prima?d:0)-x;y++)for(const m of [0,1,2]){
    controlla([[a,u],[x,50],[b,v],[y,67],[d,w]],m,prima);
    n++;
   }
for(let g=0;g<3;g++){
 const {dati,prove}=casi(g),[fifo,lifo,media]=[0,1,2].map(m=>calcola(dati,m));
 const attendibili=[fifo.periodico.c,lifo.permanente.c,media.permanente.margine-media.periodico.margine];
 for(const [i,p] of prove.entries()){
  vicino(p.valore,attendibili[i]);
  assert.ok(p.soluzione[0].endsWith('='+p.valore));
  assert.ok(p.indizi.every(([valore])=>valore!==p.valore));
 }
}
console.log(n+' confronti fra i due sistemi, 9 prove numeriche e controlli sugli input superati.');
