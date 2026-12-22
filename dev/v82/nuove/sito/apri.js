// Il ponte tra l'app e il motore delle lezioni: riceve una lezione e la suona dentro uno shadow root.
import {lezione} from './motore.js';
import {mondo} from './mondi.js';
const h=(tag,attr={},...figli)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attr)){if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
  e.append(...figli.flat().filter(x=>x!=null&&x!==false));return e};
const COLORI=Object.fromEntries(Object.entries({A:'badcff',B:'ffe584',C:'d9caff',D:'bff3dc',E:'ffd2bf'}).map(([k,c])=>['\\'+k,`\\colorbox{##${c}}{$#1$}`]));
const formula=f=>{const s=h('span',{class:'formula'});try{self.katex.render(f,s,{throwOnError:false,macros:{...COLORI}})}catch{s.textContent=f}return s};
const testo=t=>t.split(/(\\\(.*?\\\)|\*\*.*?\*\*)/).map(x=>x.startsWith('\\(')?formula(x.slice(2,-2)):x.startsWith('**')?h('b',{},x.slice(2,-2)):x);
const KATEX='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.';
let carattere,formule;const testi={};
const pronte=()=>formule??=self.katex?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=KATEX+'js';s.onload=ok;s.onerror=()=>{formule=null;no(Error('katex'))};document.head.append(s)});
const testiDi=k=>testi[k]??=fetch(new URL(`testi/${k}.json`,import.meta.url)).then(r=>r.ok?r.json():Promise.reject(Error(k))).catch(e=>{delete testi[k];throw e});
const foglio=(radice,href)=>new Promise(ok=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.onload=l.onerror=ok;radice.append(l)});
export async function apri(ospite,{corso,area,capitolo,numero,info,livello,appunto,segna,esci,dopo}){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});radice.replaceChildren();
  if(!carattere){carattere=new FontFace('Bricolage',`url(${new URL('bricolage.woff2',import.meta.url)})`,{weight:'200 800',stretch:'75% 100%',display:'swap'});document.fonts.add(carattere)}
  if(!document.querySelector('link[href*="katex"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=KATEX+'css';document.head.append(l)}
  const u=f=>new URL(f,import.meta.url).href,box=h('div',{});
  const [T]=await Promise.all([testiDi(corso),pronte(),foglio(radice,u('base.css')),foglio(radice,u('motore.css')),foglio(radice,u('katex/katex.min.css'))]);
  const l=T.find(x=>x.cap===capitolo&&x.i===numero);if(!l)throw Error('Lezione mancante');
  radice.append(box);
  const nota=h('textarea',{class:'appunto','aria-label':'Il tuo appunto',placeholder:'Scrivi qui il dubbio: resta salvato con la lezione.'});nota.value=appunto.testo;nota.addEventListener('input',()=>appunto.salva(nota.value));
  lezione({box,l,mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello,nota,info,segna,esci,dopo});
}
