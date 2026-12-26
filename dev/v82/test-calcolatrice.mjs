// La calcolatrice finanziaria: si preme un tasto alla volta e il risultato si confronta con il conto fatto a parte.
// Serve soprattutto a una cosa: sullo schermo si leggono due decimali, ma il conto dopo deve partire dal numero intero.
// Dalla radice, dopo node sfide/prepara-sito.mjs:  node dev/v82/test-calcolatrice.mjs [app.js]
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const s=readFileSync(process.argv[2]??'sfide/sito/app.js','utf8'),a=s.indexOf('function TICalculator('),b=s.indexOf('// ========== AI ON-DEVICE',a);
assert(a>0&&b>a,'La calcolatrice non si trova');
// un React ridotto all'osso: gli stati restano tra un disegno e l'altro, gli elementi sono semplici oggetti
function accendi(lingua,prop={}){
 const memo=[];let i=0;const tieni=v=>{const k=i++;return memo[k]??=v},React={createElement:(type,props,...children)=>({type,props:props??{},children}),Fragment:'f'};
 const c=vm.createContext({React,useRef:v=>tieni({current:v}),useReducer:()=>[0,()=>{}],useState:v=>[tieni({v}).v,()=>{}],useEffect(){},setTimeout:f=>f(),CalcKey:'tasto',CalcPanel82:'pannello',BullMascot:'toro',X:'x',
  FL_CALC_INK:'#000',FL_LANG:lingua,FL_FR:lingua==='fr',L:t=>t,console});
 vm.runInContext(s.slice(a,b)+';globalThis.Calc=TICalculator',c);
 const disegna=()=>{i=0;return c.Calc({onClose(){},...prop})},cerca=(e,f)=>{if(Array.isArray(e)){for(const x of e){const r=cerca(x,f);if(r)return r}return}if(!e||typeof e!=='object')return;return f(e)?e:cerca(e.children,f)};
 const premi=t=>{for(const k of t.split(' ')){const T=cerca(disegna(),e=>e.type==='tasto'&&e.props.main===k);assert(T,`Manca il tasto ${k}`);T.props.onAct()}};
 const schermo=()=>cerca(disegna(),e=>e.props.style?.fontSize===34).children[0];
 return{premi,schermo,disegna}}
const cifre=n=>[...String(Math.abs(n))].join(' ')+(n<0?' +/−':''),rata=(C,i,n)=>C*i/(1-(1+i)**-n);
const PROVE=[
 ['il tasso mensile di un mutuo, 5 ÷ 12, messo in I/Y',`${cifre(360)} N 5 ÷ 1 2 = I/Y ${cifre(100000)} PV 0 FV CPT PMT`,-rata(1e5,.05/12,360)],
 ['1 ÷ 3 =, poi × 3','1 ÷ 3 = × 3 =',1],
 ['1 + 0,035 =, poi × 2','1 + 0 . 0 3 5 = × 2 =',2.07],
 ['2 ÷ 3 =, poi × 1000','2 ÷ 3 = × 1 0 0 0 =',2000/3],
 ['1 ÷ 7 =, poi 1/x','1 ÷ 7 = 1/x',7],
 ['la radice di 2, al quadrato','2 √x x²',2],
 ['1 ÷ 3 in memoria, poi × 3','1 ÷ 3 = STO 1 CE|C RCL 1 × 3 =',1],
 ['1 ÷ 3 =, cambiato di segno, × 3','1 ÷ 3 = +/− × 3 =',-1],
 ['7 × (cambia segno al 7 sullo schermo)','7 × +/− =',-49],
 ['un numero scritto con il segno','5 +/− × 2 =',-10],
 ['0 con il segno resta 0','+/− + 3 =',3],
 ['cancella una cifra','1 2 5 ← × 2 =',24],
 ['cancella tutto dopo un risultato','1 ÷ 3 = CE|C + 2 =',2],
 ['freccia indietro dopo un risultato','1 ÷ 3 = ← + 2 =',2],
 ['ENTER lascia il numero scritto','5 ENTER × 2 =',10],
 ['10 + 5 %','1 0 + 5 % =',10.5],
 ['un conto in fila, da sinistra a destra','2 + 3 × 4 =',20],
 ['il logaritmo e il suo contrario','5 LN 2ND LN',5],
 ['1,07 alla decima','1 . 0 7 yˣ 1 0 =',1.07**10],
 ['100 € al 7% per 10 anni',`1 0 N 7 I/Y ${cifre(-100)} PV 0 PMT CPT FV`,100*1.07**10],
 ['quanto rende: da 100 a 196,72 in 10 anni',`1 0 N ${cifre(-100)} PV 0 PMT 1 9 6 . 7 2 FV CPT I/Y`,(196.72/100)**.1*100-100],
 ['VAN di −100, 60, 60 al 10%',`CF ${cifre(-100)} ENTER ↓ 6 0 ENTER ↓ 2 ENTER NPV 1 0 ENTER ↓ CPT`,-100+60/1.1+60/1.21],
 ['TIR di −100, 60, 60',`CF ${cifre(-100)} ENTER ↓ 6 0 ENTER ↓ 2 ENTER IRR`,(()=>{let l=0,h=1;for(let k=0;k<80;k++){const m=(l+h)/2;-100+60/(1+m)+60/(1+m)**2>0?l=m:h=m}return l*100})()]];
for(const lingua of['it','en'])for(const[nome,tasti,v]of PROVE){const C=accendi(lingua);C.premi(tasti);const d=C.schermo(),n=+d.replace(/,/g,'');assert(Math.abs(n-v)<=.0051,`${lingua} · ${nome}: segna ${d}, deve fare ${v.toFixed(4)}`)}
// «Usa come risposta» consegna il numero intero, non quello arrotondato
{const C=accendi('it',{answerMode:true});C.premi('5 ÷ 1 2 =');const p=C.disegna().props;assert.equal(p.value,'0.42');assert(Math.abs(p.pieno-5/12)<1e-12,'La risposta parte arrotondata')}
console.log(`OK · Calcolatrice finanziaria: ${PROVE.length} conti giusti, un tasto alla volta, in italiano e in inglese. Il conto dopo parte dal numero intero.`);
