// Il piccolo linguaggio dei conti: lo usano le lezioni, la palestra e i controlli. Nessuna schermata, solo numeri.
import {num,N,bs} from './disegni.js';

/* ---------- conti: un piccolo linguaggio, uguale in ogni lezione ---------- */
const LISTE={somma:[0,(a,b)=>a+b],minimo:[Infinity,Math.min],massimo:[-Infinity,Math.max],conta:[0,(a,b)=>a+(b?1:0)]};
const FUN={min:Math.min,max:Math.max,abs:Math.abs,giu:Math.floor,su:Math.ceil,arr:(x,d=0)=>Math.round((x+Number.EPSILON)*10**d)/10**d,ln:Math.log,exp:Math.exp,rad:Math.sqrt,N,bs,
  rata:(C,i,n)=>i?C*i/(1-(1+i)**-n):C/n,residuo:(C,i,n,k)=>i?C*((1+i)**n-(1+i)**k)/((1+i)**n-1):C*(1-k/n),va:(i,n)=>i?(1-(1+i)**-n)/i:n,fi:x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),
  // il tasso che fa valere V una fila di n rate da R, più eventualmente una cifra finale F al periodo m
  tasso:(V,R,n,F=0,m=n)=>{let a=0,b=1;for(let k=0;k<90;k++){const t=(a+b)/2;R*FUN.va(t,n)+F*(1+t)**-m>V?a=t:b=t}return(a+b)/2},
  caso:Math.random,gauss:()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random())};
const BIN={'|':[1,(a,b)=>a||b],'&':[2,(a,b)=>a&&b],'<':[3,(a,b)=>a<b],'>':[3,(a,b)=>a>b],'<=':[3,(a,b)=>a<=b+1e-9],'>=':[3,(a,b)=>a>=b-1e-9],'==':[3,(a,b)=>Math.abs(a-b)<1e-9],'!=':[3,(a,b)=>Math.abs(a-b)>=1e-9],
  '+':[4,(a,b)=>a+b],'-':[4,(a,b)=>a-b],'*':[5,(a,b)=>a*b],'/':[5,(a,b)=>a/b],'^':[7,(a,b)=>a**b]};
const memo=new Map();
function compila(s){
  if(memo.has(s))return memo.get(s);
  const T=s.replace(/−/g,'-').match(/\d+(?:\.\d+)?|[a-zA-Z_]\w*|<=|>=|==|!=|[-+*/^(),<>&|]/g)??[];let p=0;
  const vuole=t=>{if(T[p++]!==t)throw new Error(`manca ${t} in «${s}»`)};
  const espr=min=>{let a=unario();for(;;){const o=BIN[T[p]];if(!o||o[0]<min)return a;const pot=T[p++]==='^',b=espr(pot?o[0]:o[0]+1),x=a;a=c=>o[1](x(c),b(c))}};
  const unario=()=>{if(T[p]==='-'){p++;const a=espr(6);return c=>-a(c)}return atomo()};
  const atomo=()=>{const t=T[p++];
    if(t==='('){const a=espr(1);vuole(')');return a}
    if(/^\d/.test(t)){const n=+t;return()=>n}
    if(T[p]!=='(')return c=>{if(!(t in c))throw new Error(`«${t}» non definito in «${s}»`);return c[t]};
    p++;
    if(LISTE[t]){const v=T[p++];vuole(',');const da=espr(1);vuole(',');const a=espr(1);vuole(',');const e=espr(1);vuole(')');const[r0,f]=LISTE[t];
      return c=>{let r=r0;const z=a(c);for(let i=da(c);i<=z;i++)r=f(r,e({...c,[v]:i}));return r}}
    const A=[];if(T[p]!==')'){A.push(espr(1));while(T[p]===','){p++;A.push(espr(1))}}vuole(')');
    if(t==='se')return c=>A[0](c)?A[1](c):A[2](c);
    if(!FUN[t])throw new Error(`funzione «${t}» sconosciuta`);return c=>FUN[t](...A.map(x=>x(c)))};
  const f=espr(1);if(p<T.length)throw new Error(`resta «${T.slice(p).join(' ')}» in «${s}»`);memo.set(s,f);return f}
export const calcola=(x,c={})=>typeof x==='string'?+compila(x)(c):x;
export const contesto=(calc,c)=>{const o={...c};for(const[k,e]of Object.entries(calc??{}))o[k]=calcola(e,o);return o};
const ARTICOLI={il:['il ','l’','lo '],al:['al ','all’','allo '],del:['del ','dell’','dello '],dal:['dal ','dall’','dallo ']};
export const fmt=(v,c='n')=>{
  if(ARTICOLI[c]){const n=Math.floor(Math.abs(v)+1e-9);return ARTICOLI[c][n===0?2:n===1||n===8||n===11||(n>=80&&n<90)?1:0]+fmt(v,'p')}
  const segno=c[0]==='+';if(segno)c=c.slice(1);
  const cifra=(x,d,m)=>(x<0&&Math.abs(x)>=.5*10**-(m??d)?'−':segno&&x>0?'+':'')+num(Math.abs(x),d,m);let m;
  if(m=/^e(\d?)$/.exec(c)){const d=m[1]?+m[1]:Math.abs(v-Math.round(v))<.005?0:2;return cifra(v,d)+'\u00a0€'}
  if(m=/^%(\d?)$/.exec(c))return cifra(v*100,m[1]?+m[1]:0,m[1]?+m[1]:2)+'%';
  // p: il numero è già in punti percentuali (20 si scrive 20%)
  if(m=/^p(\d?)$/.exec(c))return cifra(v,m[1]?+m[1]:0,m[1]?+m[1]:2)+'%';
  if(m=/^n(\d?)$/.exec(c))return cifra(v,m[1]?+m[1]:0,m[1]?+m[1]:2);
  // x: tutte le cifre che servono, fino a sei (tassi e fattori: 0,0035 resta 0,0035)
  if(c==='x')return cifra(v,0,6);
  const[uno,molti]=c.split('|');return cifra(v,0,2)+'\u00a0'+(Math.abs(v)===1?uno:molti??uno)};
export const riempi=(t,c)=>String(t).replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g,(_,e,f)=>fmt(calcola(e.trim(),c),f));
// un numero dentro una formula in LaTeX: @conto|formato@. Le graffe servono a KaTeX per non mettere spazio dopo la virgola
export const riempiTex=(t,c)=>String(t).replace(/@([^@|]+)(?:\|([^@]+))?@/g,(_,e,f)=>fmt(calcola(e.trim(),c),f).replace(/,/g,'{,}').replace(/−/g,'-').replace(/%/g,'\\%').replace(/\u00a0/g,'\\,'));
