// Il ponte tra l'app e il motore delle lezioni: riceve una lezione e la suona dentro uno shadow root.
import {lezione} from './motore.js';
import {mondo} from './mondi.js';
import {palazzo} from './palazzo.js';
import {ISOLE} from './isola/posti.js';
import {moneta,tondello} from './isola/monete.js';
const h=(tag,attr={},...figli)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attr)){if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
  e.append(...figli.flat().filter(x=>x!=null&&x!==false));return e};
const COLORI=Object.fromEntries(Object.entries({A:'badcff',B:'ffe584',C:'d9caff',D:'bff3dc',E:'ffd2bf'}).map(([k,c])=>['\\'+k,'\\mathchoice'+['\\displaystyle','','\\scriptstyle','\\scriptscriptstyle'].map(m=>`{\\colorbox{##${c}}{$${m} #1$}}`).join('')]));
const formula=f=>{const s=h('span',{class:'formula'});try{self.katex.render(f,s,{throwOnError:false,macros:{...COLORI}})}catch{s.textContent=f}return s};
const testo=t=>t.split(/(\\\(.*?\\\)|\*\*.*?\*\*)/).map(x=>x.startsWith('\\(')?formula(x.slice(2,-2)):x.startsWith('**')?h('b',{},x.slice(2,-2)):x);
const KATEX='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';
// i caratteri delle formule che le lezioni usano davvero: vanno registrati nel documento, dentro lo shadow root Safari non li trova
const CARATTERI=[['Main','Main-Regular'],['Math','Math-Italic','italic'],['AMS','AMS-Regular'],['Size1','Size1-Regular'],['Size2','Size2-Regular'],['Size3','Size3-Regular'],['Size4','Size4-Regular']];
const u=f=>new URL(f,import.meta.url).href;
let carattere,formule;const testi={};
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error('katex'))};document.head.append(s)});
// la libreria delle formule sta nell'app. Se manca prova quella in rete; se manca anche quella la lezione si apre lo stesso
const pronte=()=>formule??=self.katex?Promise.resolve():script(u('katex/katex.min.js')).catch(()=>script(KATEX)).catch(()=>{formule=null});
const testiDi=k=>testi[k]??=fetch(new URL(`testi/${k}.json`,import.meta.url)).then(r=>r.ok?r.json():Promise.reject(Error(k))).catch(e=>{delete testi[k];throw e});
const foglio=(radice,href)=>new Promise(ok=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.onload=l.onerror=ok;radice.append(l)});
const lettere=()=>{if(!carattere){carattere=new FontFace('Bricolage',`url(${new URL('bricolage.woff2',import.meta.url)})`,{weight:'200 800',stretch:'75% 100%',display:'swap'});document.fonts.add(carattere);
    for(const[nome,file,style='normal']of CARATTERI)document.fonts.add(new FontFace('KaTeX_'+nome,`url(${u(`katex/KaTeX_${file}.woff2`)})`,{style,weight:'400'}))}};
async function prepara(ospite,corsi){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});radice.replaceChildren();lettere();
  const box=h('div',{});
  const [T]=await Promise.all([Promise.all(corsi.map(testiDi)),pronte(),foglio(radice,u('base.css')),foglio(radice,u('motore.css')),foglio(radice,u('katex/katex.min.css'))]);
  radice.append(box);return{radice,box,T:Object.fromEntries(corsi.map((k,i)=>[k,T[i]]))}}
// se il capitolo vive su un'isola, le schermate parlano di luci e monete invece che di stanze e tetti
const postoDi=(isola,k,c)=>{const I=ISOLE[isola],p=I?.posti.find(x=>x.k===k&&x.c===c);if(!p)return null;const q={materia:I.materia,disegno:p.moneta};
  return{...p,figura:(n,tot,px=168)=>n>=tot?moneta({...q,metallo:I.facce[k].metallo,px,nitido:.4}):tondello({...q,fatte:n,tot,px,scuro:0})}};
export async function apri(ospite,{corso,area,capitolo,numero,info,livello,appunto,segna,esci,dopo}){
  const{box,T}=await prepara(ospite,[corso]),l=T[corso].find(x=>x.cap===capitolo&&x.i===numero);if(!l)throw Error('Lezione mancante');
  const nota=h('textarea',{class:'appunto','aria-label':'Il tuo appunto',placeholder:'Scrivi qui il dubbio: resta salvato con la lezione.'});nota.value=appunto.testo;nota.addEventListener('input',()=>appunto.salva(nota.value));
  lezione({box,l,mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello,nota,info:{...info,posto:postoDi(info.isola,corso,capitolo)},segna,esci,dopo});
}
/* La palestra e il caso lungo di un capitolo. che: 'palestra' o 'caso'. segna(id, stato) salva: id è l'esercizio, vuoto per il caso */
const palestre={},palestraDi=k=>palestre[k]??=fetch(u(`palestra/${k}.json`)).then(r=>r.ok?r.json():Promise.reject(Error(k))).catch(e=>{delete palestre[k];throw e});
export async function allena(ospite,{corso,area,capitolo,che,stato,segna,seme,apri,chiedi,esci}){
  const[P,{box}]=await Promise.all([palestraDi(`${corso}-${capitolo}`),prepara(ospite,[])]),caso=che==='caso';
  lezione({box,l:{passi:[caso?{k:'caso',...P.caso}:{k:'palestra',stampi:P.stampi}],fondo:[],scena:[],diversa:caso?'Il caso':'Palestra'},mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),dopo:null,esci,segna:()=>({}),
    info:{id:`${che}-${corso}${capitolo}`,titolo:caso?P.caso.t:'La palestra',cap:capitolo,chiedi,palestra:{stato,segna,seme,apri}}})}
/* Il palazzo. Le formule delle fondamenta arrivano dopo: la casa si vede subito */
let stanze;const programmaDi=()=>stanze??=fetch(u('palazzi.json')).then(r=>r.ok?r.json():Promise.reject(Error('palazzi'))).catch(e=>{stanze=null;throw e});
// la lezione che stai per aprire si scarica mentre guardi la casa
const avvantaggiati=p=>{pronte().then(()=>p.formule(formula)).catch(()=>{});(self.requestIdleCallback??setTimeout)(()=>{testiDi(p.corso()).catch(()=>{});for(const f of['base.css','motore.css'])fetch(u(f)).catch(()=>{})});return p};
export async function casa(ospite,cose){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});lettere();
  const[programma]=await Promise.all([programmaDi(),foglio(radice,u('palazzo.css')),foglio(radice,u('katex/katex.min.css'))]);
  return avvantaggiati(palazzo(ospite,{...cose,programma:programma.filter(c=>cose.corsi.includes(c.k))}))}
/* L'isola. Se il telefono non sa disegnarla, chi chiama riceve un errore e apre il palazzo */
const modelli={},dati=f=>fetch(u(f)).then(r=>r.ok?r.json():Promise.reject(Error(f)));
export async function isola(ospite,{isola:nome,...cose}){
  if(!self.WebGL2RenderingContext||!self.DecompressionStream)throw Error('Senza tre dimensioni');
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});lettere();
  const[{isola:crea},{apri:leggi},programma,modello,rally]=await Promise.all([import('./isola.js'),import('./isola/scena.js'),programmaDi(),modelli[nome]??dati(`isola/${nome}.json`),dati('isola/rally.json'),foglio(radice,u('palazzo.css')),foglio(radice,u('isola.css')),foglio(radice,u('katex/katex.min.css')),carattere?.load().catch(()=>{})]);
  modelli[nome]=modello.V?modello:await leggi(modello);const suoi=new Set(ISOLE[nome].posti.map(p=>p.k));
  return avvantaggiati(crea(ospite,{...cose,nome,programma:programma.filter(c=>suoi.has(c.k)),altrove:programma.filter(c=>cose.corsi.includes(c.k)&&!suoi.has(c.k)).map(c=>({k:c.k,t:c.t})),modello:modelli[nome],rally:{...rally,src:u('isola/rally.webp')}}))}
/* Solo domande, prese dalle lezioni già scritte. tipo «tetto»: tutto il capitolo; tipo «riaccendi»: una per stanza.
   stanze: [{k,c,i,t,giro}], giro cambia la domanda a ogni ritorno */
const TIPI=['domanda','tosta','piana'],presa=(l,t)=>t==='domanda'?l.passi.find(p=>p.k==='domanda')??l.domanda:l[t];
export async function interroga(ospite,{tipo,corso,capitolo,stanze,soglia,seme=0,isola,segna,chiedi,esci,dopo}){
  const{box,T}=await prepara(ospite,[...new Set(stanze.map(s=>s.k))]),trova=s=>T[s.k].find(x=>x.cap===s.c&&x.i===s.i);let D=[];
  if(tipo==='tetto'){const S=stanze.map((s,j)=>[(j*7+seme*3)%stanze.length+j/99,s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    for(const t of['tosta','domanda','piana'])for(const s of S)if(D.length<5){const q=presa(trova(s),t);if(q)D.push({...q,s})}}
  else D=stanze.map(s=>{const l=trova(s);for(let j=0;j<3;j++){const q=presa(l,TIPI[((s.giro??0)+1+j)%3]);if(q)return{...q,s}}}).filter(Boolean);
  const passi=D.map(({s,...q},j)=>({...q,k:'domanda',id:j,stanza:s.t,chi:`${s.k}-${s.c}-${s.i}`,cartello:tipo==='tetto'?(isola?'La prova della moneta':'La prova del tetto'):`${isola?'Dalla lezione':'Dalla stanza'} «${s.t}»`}));
  const da=()=>lezione({box,l:{passi,fondo:[],scena:[]},mondo:mondo(corso,capitolo),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),dopo,esci,
    info:{id:'prova-'+corso+capitolo,titolo:tipo==='tetto'?'Test del capitolo':'Ripasso',cap:capitolo,tot:passi.length,chiedi,posto:postoDi(isola,corso,capitolo),prova:{tipo,soglia:Math.min(soglia??0,passi.length),ancora:()=>da()}},
    segna:v=>segna({...v,esiti:v.esiti.map(([id,sbagli])=>[passi[id].chi,sbagli])})});
  da()}
