// Il ponte tra l'app e il motore delle lezioni: riceve una lezione e la suona dentro uno shadow root.
import {lezione} from './motore.js';
import {mondo,luogo,rally,ritratto} from './mondi.js';
import {strada as inStrada} from './strada.js';
import {citta as inCitta} from './vie.js';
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
async function prepara(ospite,corsi,conti=true){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});radice.replaceChildren();lettere();
  const box=h('div',{});
  const [T]=await Promise.all([Promise.all(corsi.map(testiDi)),conti&&pronte(),foglio(radice,u('base.css')),foglio(radice,u('aria.css')),foglio(radice,u('motore.css')),foglio(radice,u('katex/katex.min.css'))]);
  radice.append(box);return{radice,box,T:Object.fromEntries(corsi.map((k,i)=>[k,T[i]]))}}
/* L'app può ascoltare i colori della scena, per dare la stessa tinta alle barre del telefono: colori(f) con f(sopra, sotto, ospite) */
let ascolta;export const colori=f=>{ascolta=f};
const conTinta=(ospite,azioni)=>({tinta:(su,giu)=>ascolta?.(su,giu,ospite),...azioni});
const suona=(ospite,o)=>lezione({...o,info:{...o.info,tinta:ascolta&&((su,giu)=>ascolta(su,giu,ospite))}});
export async function apri(ospite,{corso,area,capitolo,numero,info,livello,appunto,segna,esci,dopo}){
  const{box,T}=await prepara(ospite,[corso]),l=T[corso].find(x=>x.cap===capitolo&&x.i===numero);if(!l)throw Error('Lezione mancante');
  const nota=h('textarea',{class:'appunto','aria-label':'Il tuo appunto',placeholder:'Scrivi qui il dubbio: resta salvato con la lezione.'});nota.value=appunto.testo;nota.addEventListener('input',()=>appunto.salva(nota.value));
  suona(ospite,{box,l,mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello,nota,info,segna,esci,dopo});
}
/* Il primo avvio è già la prima lezione: stessa scena, stessa domanda, stesso cursore. Poi l'app riprende la lezione dalla spiegazione */
export async function apertura(ospite,{avanti,salvataggio}){
  const{box,T}=await prepara(ospite,['Ba1'],false),l=T.Ba1.find(x=>x.cap===1&&x.i===1);
  suona(ospite,{box,l:{...l,passi:l.passi.filter(p=>p.k==='stima'),fondo:[],tosta:null,piana:null},mondo:mondo('Ba1',1),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),segna:()=>({}),esci(){},dopo:null,
    info:{id:'apertura',titolo:l.t??'Quanti caffè compri tra vent’anni?',i:1,tot:1,cap:1,capi:1,diretto:true,apertura:{avanti,salvataggio}}});
  pronte()}
/* Un posto della città per le schermate che non sono disegnate dal motore: il capitolo k-c, oppure un posto fisso ('news', 'coach'…) */
const posti=new Map();
export const posto=(k,c)=>{const id=k+(c||'');if(!posti.has(id)){const W=c?mondo(k,c):luogo(k),q=W.css;
  posti.set(id,{id,nome:W.nome,notte:!!W.notte,fondale:()=>W.fondale(),colori:{'--tinta100':q['--tinta'],'--foglio100':W.notte?'#f6f5ff':q['--foglio'],'--cta100':q['--cta'],'--ora100':q['--ora'],'--bordo100':q['--bordo-fig'],'--scritta100':q['--scritta']??'#121b2f','--piano100':q['--scritta-piano']??'#33405a'},
    edificio:alto=>ritratto(W.edificio,1,{alto}),rally:(posa,alto)=>rally(posa,W.costume,alto)})}
  return posti.get(id)};
/* Quando i disegni che si vedono sono arrivati, o comunque dopo un attimo */
export const arrivati=(radice,ms=1500)=>{const U=new Set();radice.querySelectorAll('img,image').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight)U.add(e.src||e.href?.baseVal)});
  return Promise.race([Promise.all([...U].filter(Boolean).map(u=>{const i=new Image();i.src=u;return i.decode().catch(()=>{})})),new Promise(ok=>setTimeout(ok,ms))])};
/* Gli oggetti delle lezioni per le altre schermate. oggettoDi: il primo della scena di quella lezione, o l'insegna del capitolo */
export {oggetto} from './oggetti.js';
export const oggettoDi=async(k,c,i,j=0)=>{const s=i&&(await datiDi('palazzi.json')).find(x=>x.k===k)?.cap.find(y=>y.n===c)?.lez.find(y=>y.i===i)?.scena;return s?(s[j]??s[0])[0]:mondo(k,c).insegna??'libro'};
/* La palestra, il caso lungo e l'appello di un capitolo. che: 'palestra', 'caso' o 'appello'. segna(id, stato) salva: id è l'esercizio, vuoto per gli altri due */
const palestre={},palestraDi=k=>palestre[k]??=fetch(u(`palestra/${k}.json`)).then(r=>r.ok?r.json():Promise.reject(Error(k))).catch(e=>{delete palestre[k];throw e});
export async function allena(ospite,{corso,area,capitolo,che,lezioni,stato,segna,seme,apri,chiedi,esci,finanziaria}){
  const[P,{box}]=await Promise.all([palestraDi(`${corso}-${capitolo}`),prepara(ospite,[])]),[passo,nome,titolo]={caso:[{k:'caso',...P.caso},'Il caso',P.caso.t],appello:[{k:'appello',...P.appello},'L’appello',P.appello?.titolo],palestra:[{k:'palestra',stampi:P.stampi},'Palestra','La palestra']}[che];
  suona(ospite,{box,l:{passi:[passo],fondo:[],scena:[],diversa:nome},mondo:mondo(corso,capitolo,area),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),dopo:null,esci,segna:()=>({}),
    info:{id:`${che}-${corso}${capitolo}`,titolo,cap:capitolo,chiedi,lezioni,finanziaria,palestra:{stato,segna,seme,apri}}})}
/* La strada e la città. L'app manda i progressi, qui si aggiungono i disegni e le frasi di ogni lezione già scritta */
const dati={},datiDi=f=>dati[f]??=fetch(u(f)).then(r=>r.ok?r.json():Promise.reject(Error(f))).catch(e=>{delete dati[f];throw e});
async function schermata(ospite){const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'});lettere();await Promise.all([foglio(radice,u('aria.css')),foglio(radice,u('strada.css')),carattere.load().catch(()=>{})])}
export async function strada(ospite,{leggi,azioni}){
  const[P,V]=await Promise.all([datiDi('palazzi.json'),datiDi('strade.json'),schermata(ospite)]);
  const ricche=()=>{const D=leggi(),p=P.find(c=>c.k===D.k),v=V[D.k];
    return{...D,cap:D.cap.map(c=>{const x=p?.cap.find(y=>y.n===c.n);return{...v?.cap[c.n],...c,extra:c.nuovo?x?.extra:null,righe:c.righe.map(r=>{const l=r.i&&x?.lez.find(y=>y.i===r.i);return l?.scena?{...r,o:l.scena.map(s=>s[0]),adesso:l.adesso}:r})}})}};
  const p=inStrada(ospite,{leggi:ricche,azioni:conTinta(ospite,azioni)});
  // la lezione che stai per aprire si scarica mentre guardi la strada
  (self.requestIdleCallback??setTimeout)(()=>{pronte();if(P.some(c=>c.k===p.corso()))testiDi(p.corso()).catch(()=>{});for(const f of['motore.css','katex/katex.min.css'])fetch(u(f)).catch(()=>{})});
  return p}
/* La mappa: cinque città, le Basi davanti. Se i suoi disegni non arrivano, o il telefono non riesce a farli, c'è l'elenco delle strade */
export async function citta(ospite,cose){
  // ha un suo guscio: i suoi stili e quelli della strada non si incontrano. Si attacca subito, color Basi, perché un foglio di stile si carica solo se è nella pagina
  const azioni=conTinta(ospite,cose.azioni),radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'}),guscio=h('div',{style:'position:absolute;inset:0;z-index:0;background:#96e9cb'}),dentro=guscio.attachShadow({mode:'open'});
  const elenco=()=>{guscio.remove();return inCitta(ospite,{...cose,azioni})};let p,rotta=false;radice.append(guscio);
  try{const[m,D]=await Promise.all([import('./zone.js'),datiDi('zone.json'),foglio(dentro,u('zone.css')),schermata(ospite)]);
    p=m.zone(ospite,dentro,D,{...cose,azioni:{...azioni,guasta(){if(rotta)return;rotta=true;p?.chiudi();p=elenco()}}});ospite.citta100=()=>p}catch(e){console.error(e);await schermata(ospite);p=elenco()}
  return{aggiorna:()=>p.aggiorna(),ferma:()=>p.ferma?.(),chiudi:()=>p.chiudi()}}
/* Solo domande, prese dalle lezioni già scritte. tipo «tetto»: tutto il capitolo; tipo «riaccendi»: una per stanza.
   stanze: [{k,c,i,t,giro}], giro cambia la domanda a ogni ritorno */
const TIPI=['domanda','tosta','piana'],presa=(l,t)=>t==='domanda'?l.passi.find(p=>p.k==='domanda')??l.domanda:l[t];
export async function interroga(ospite,{tipo,corso,capitolo,stanze,soglia,seme=0,segna,chiedi,esci,dopo}){
  const{box,T}=await prepara(ospite,[...new Set(stanze.map(s=>s.k))]),trova=s=>T[s.k].find(x=>x.cap===s.c&&x.i===s.i);let D=[];
  if(tipo==='tetto'){const S=stanze.map((s,j)=>[(j*7+seme*3)%stanze.length+j/99,s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    for(const t of['tosta','domanda','piana'])for(const s of S)if(D.length<5){const q=presa(trova(s),t);if(q)D.push({...q,s})}}
  else D=stanze.map(s=>{const l=trova(s);for(let j=0;j<3;j++){const q=presa(l,TIPI[((s.giro??0)+1+j)%3]);if(q)return{...q,s}}}).filter(Boolean);
  const passi=D.map(({s,...q},j)=>({...q,k:'domanda',id:j,stanza:s.t,chi:`${s.k}-${s.c}-${s.i}`,cartello:tipo==='tetto'?'La prova del capitolo':`Dalla lezione «${s.t}»`}));
  const da=()=>suona(ospite,{box,l:{passi,fondo:[],scena:[]},mondo:mondo(corso,capitolo),h,testo,formula,ritorno:null,livello:0,nota:h('span',{}),dopo,esci,
    info:{id:'prova-'+corso+capitolo,titolo:tipo==='tetto'?'Test del capitolo':'Ripasso',cap:capitolo,tot:passi.length,chiedi,prova:{tipo,soglia:Math.min(soglia??0,passi.length),ancora:()=>da()}},
    segna:v=>segna({...v,esiti:v.esiti.map(([id,sbagli])=>[passi[id].chi,sbagli])})});
  da()}
