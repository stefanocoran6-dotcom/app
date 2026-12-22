// Il ponte tra l'app e il motore delle lezioni: riceve una lezione e la suona dentro uno shadow root.
import {lezione} from './motore.js';
import {mondo} from './mondi.js';
import {capitolo} from './capitolo.js';
const h=(tag,attr={},...figli)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attr)){if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
  e.append(...figli.flat().filter(x=>x!=null&&x!==false));return e};
const COLORI=Object.fromEntries(Object.entries({A:'badcff',B:'ffe584',C:'d9caff',D:'bff3dc',E:'ffd2bf'}).map(([k,c])=>['\\'+k,'\\mathchoice'+['\\displaystyle','','\\scriptstyle','\\scriptscriptstyle'].map(m=>`{\\colorbox{##${c}}{$${m} #1$}}`).join('')]));
const formula=f=>{const s=h('span',{class:'formula'});try{self.katex.render(f,s,{throwOnError:false,macros:{...COLORI}})}catch{s.textContent=f}return s};
const testo=t=>t.split(/(\\\(.*?\\\)|\*\*.*?\*\*)/).map(x=>x.startsWith('\\(')?formula(x.slice(2,-2)):x.startsWith('**')?h('b',{},x.slice(2,-2)):x);
const KATEX='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.';
let carattere,formule;const testi={};
const pronte=()=>formule??=self.katex?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=KATEX+'js';s.onload=ok;s.onerror=()=>{formule=null;no(Error('katex'))};document.head.append(s)});
const testiDi=k=>testi[k]??=fetch(new URL(`testi/${k}.json`,import.meta.url)).then(r=>r.ok?r.json():Promise.reject(Error(k))).catch(e=>{delete testi[k];throw e});
const foglio=(radice,href)=>new Promise(ok=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.onload=l.onerror=ok;radice.append(l)});
const lettere=()=>{if(!carattere){carattere=new FontFace('Bricolage',`url(${new URL('bricolage.woff2',import.meta.url)})`,{weight:'200 800',stretch:'75% 100%',display:'swap'});document.fonts.add(carattere)}
  if(!document.querySelector('link[href*="katex"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=KATEX+'css';document.head.append(l)}};
const u=f=>new URL(f,import.meta.url).href;
async function prepara(ospite,corsi){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});radice.replaceChildren();lettere();
  const box=h('div',{});
  const [T]=await Promise.all([Promise.all(corsi.map(testiDi)),pronte(),foglio(radice,u('base.css')),foglio(radice,u('motore.css')),foglio(radice,u('katex/katex.min.css'))]);
  radice.append(box);return{radice,box,T:Object.fromEntries(corsi.map((k,i)=>[k,T[i]]))}}
export async function apri(ospite,{corso,area,capitolo,numero,info,livello,appunto,segna,esci,dopo}){
  const{box,T}=await prepara(ospite,[corso]),l=T[corso].find(x=>x.cap===capitolo&&x.i===numero);if(!l)throw Error('Lezione mancante');
  const nota=h('textarea',{class:'appunto','aria-label':'Il tuo appunto',placeholder:'Scrivi qui il dubbio: resta salvato con la lezione.'});nota.value=appunto.testo;nota.addEventListener('input',()=>appunto.salva(nota.value));
  lezione({box,l,mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello,nota,info,segna,esci,dopo});
}
/* La schermata dei capitoli. Le formule dei fogli arrivano dopo: la pagina si vede subito */
let programma;
export async function casa(ospite,cose){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});lettere();
  const[corsi]=await Promise.all([programma??=fetch(u('capitoli.json')).then(r=>r.ok?r.json():Promise.reject(Error('capitoli'))).catch(e=>{programma=null;throw e}),foglio(radice,u('capitolo.css')),foglio(radice,u('katex/katex.min.css'))]);
  const p=capitolo(ospite,{programma:corsi.filter(c=>cose.corsi.includes(c.k)),...cose});
  // la lezione che stai per aprire si scarica mentre guardi l'elenco
  pronte().then(()=>p.formule(formula)).catch(()=>{});(self.requestIdleCallback??setTimeout)(()=>{testiDi(p.corso()).catch(()=>{});for(const f of['base.css','motore.css'])fetch(u(f)).catch(()=>{})});
  return p}
/* Solo domande, prese dalle lezioni già scritte. tipo «test»: tutto il capitolo; tipo «ripasso»: una domanda per lezione.
   lezioni: [{k,c,i,t,giro}], giro cambia la domanda a ogni ritorno */
const TIPI=['domanda','tosta','piana'],presa=(l,t)=>t==='domanda'?l.passi.find(p=>p.k==='domanda'):l[t];
export async function interroga(ospite,{tipo,corso,capitolo,lezioni,soglia,seme=0,segna,esci,dopo}){
  const{box,T}=await prepara(ospite,[...new Set(lezioni.map(s=>s.k))]),trova=s=>T[s.k].find(x=>x.cap===s.c&&x.i===s.i);let D=[];
  if(tipo==='test'){const S=lezioni.map((s,j)=>[(j*7+seme*3)%lezioni.length+j/99,s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    for(const t of['tosta','domanda','piana'])for(const s of S)if(D.length<5){const q=presa(trova(s),t);if(q)D.push({...q,s})}}
  else D=lezioni.map(s=>{const l=trova(s);for(let j=0;j<3;j++){const q=presa(l,TIPI[((s.giro??0)+1+j)%3]);if(q)return{...q,s}}}).filter(Boolean);
  const passi=D.map(({s,...q},j)=>({...q,k:'domanda',id:j,da:s.t,chi:`${s.k}-${s.c}-${s.i}`,cartello:tipo==='test'?'Test del capitolo':`Ripasso: «${s.t}»`}));
  const da=()=>lezione({box,l:{passi,fondo:[],scena:[]},mondo:mondo(corso,capitolo),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),dopo,esci,
    info:{id:'prova-'+corso+capitolo,titolo:'',cap:capitolo,tot:passi.length,prova:{tipo,soglia:Math.min(soglia??0,passi.length),ancora:()=>da()}},
    segna:v=>segna({...v,esiti:v.esiti.map(([id,sbagli])=>[passi[id].chi,sbagli])})});
  da()}
