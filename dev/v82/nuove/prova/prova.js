// La cornice della prova: tiene i progressi in questo telefono e apre le schermate vere, che stanno in lezioni/.
import {apri,apertura,strada,citta,interroga,allena,posto} from './lezioni/apri.js';
const $=id=>document.getElementById(id),GIORNO=864e5,GIRI=[1,3,7,16,35,80];
const corsi=await(await fetch('corsi.json')).json(),di=Object.fromEntries(corsi.map(c=>[c.k,c])),nuovi=corsi.filter(c=>c.nuovo);
const palazzi=await(await fetch('lezioni/palazzi.json')).json();

/* ---- i progressi: solo in questo telefono, e la prova funziona anche se non si possono salvare ---- */
const VUOTO={fatte:{},prove:{},palestra:{},caso:{},qui:null,detto:null,giorni:{}};
let s;try{s={...structuredClone(VUOTO),...JSON.parse(localStorage.getItem('centcraft-prova')||'{}')}}catch{s=structuredClone(VUOTO)}
const salva=()=>{try{localStorage.setItem('centcraft-prova',JSON.stringify(s))}catch{}};
const giorno=(t=Date.now())=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/GIORNO)};
const sigla=(k,c,i)=>`${k}-${c}-${i}`,annota=(id,v)=>{s.fatte[id]={...s.fatte[id],...v};salva()};
const fatta=id=>!!s.fatte[id]?.t,fioca=id=>{const q=s.fatte[id];return !!q?.t&&giorno()-giorno(q.t)>=GIRI[Math.min(q.g||0,5)]};
const serie=()=>{let n=0,g=giorno();if(!s.giorni[g])g--;while(s.giorni[g]){n++;g--}return n};
// i minuti si contano davvero: solo con una lezione aperta e lo schermo acceso
let dentro=0;setInterval(()=>{if(dentro&&!document.hidden){s.giorni[giorno()]=(s.giorni[giorno()]||0)+10;salva()}},1e4);

/* ---- le schermate, una sopra l'altra ---- */
const palco=$('palco'),pila=[];let aperta=null;
const strato=z=>{const e=document.createElement('div');e.className='strato';e.style.zIndex=z;palco.append(e);return e};
const togli=e=>{e.classList.add('via');setTimeout(()=>e.remove(),300)};
let avviso;const di2=t=>{const e=$('avviso');e.textContent=t;e.hidden=false;clearTimeout(avviso);avviso=setTimeout(()=>e.hidden=true,4200)};
// una schermata intera sopra la strada: quando si chiude, la strada guarda che cosa è cambiato
async function sopra(monta,prima){
  const e=strato(40);e.style.visibility='hidden';dentro++;
  try{await monta(e)}catch(er){console.error(er);e.remove();dentro--;di2('Non si è caricata. Controlla la connessione e riprova.');return}
  e.style.visibility='';prima?.();const vecchia=pila.pop();if(vecchia){dentro--;setTimeout(()=>vecchia.remove(),60)}pila.push(e)}
function indietro(){aperta=null;const e=pila.pop();if(e){dentro--;togli(e)}via.aggiorna();racconta()}

/* ---- la strada ---- */
const quante=c=>c.righe.filter(r=>fatta(r.sigla)).length;
for(const c of corsi)for(const x of c.cap)for(const r of x.righe)r.sigla=r.i?sigla(c.k,x.n,r.i):r.id;
function leggiStrada(){
  const k=di[s.qui?.k]?s.qui.k:'Ba1',C=di[k],passo=r=>({id:r.id,t:r.t,tipo:r.tipo,min:r.min,fatta:fatta(r.sigla),fioca:fioca(r.sigla),...(r.i?{i:r.i}:{})});
  const cap=C.cap.map(x=>({n:x.n,q:x.q,righe:x.righe.map(passo),...(C.nuovo?{tetto:s.prove[k+'-'+x.n]?'fatto':quante(x)===x.righe.length?'pronto':'no',palestra:s.palestra[k+'-'+x.n],caso:s.caso[k+'-'+x.n]}:{})}));
  const ora=C.cap.flatMap(x=>x.righe).find(r=>!fatta(r.sigla)),fioche=nuovi.flatMap(c=>c.cap.flatMap(x=>x.righe)).filter(r=>fioca(r.sigla)).map(r=>r.sigla),dopo=nuovi[nuovi.indexOf(C)+1];
  return{k,area:C.area,titolo:C.titolo,materia:C.materia,nuovo:C.nuovo,cap,qui:C.cap[s.qui?.c-1]?s.qui.c:1,prossima:ora?.id??null,meta:s.detto?'lez:basi-1-1':null,serie:serie(),dopo:dopo&&{k:dopo.k,t:dopo.titolo},
    oggi:{minuti:Math.round((s.giorni[giorno()]||0)/60),meta:10,fioche,ripasso:false,posta:false}}}
const leggiCitta=()=>{const aree=[];for(const c of corsi){let a=aree.find(a=>a.id===c.area);if(!a)aree.push(a={id:c.area,nome:c.zona,corsi:[]});
  a.corsi.push({k:c.k,t:c.titolo,m:c.materia,q:c.cap.map(x=>{const n=quante(x)/x.righe.length;return n<1?n*.92:c.nuovo&&!s.prove[c.k+'-'+x.n]?.92:1})})}return{qui:di[s.qui?.k]?s.qui.k:'Ba1',aree}};
let via,mappa,piano;
const vaiStrada=(k,c)=>{const ora=di[k].cap.find(x=>quante(x)<x.righe.length||di[k].nuovo&&!s.prove[k+'-'+x.n]);s.qui={k,c:c||ora?.n||1};salva();chiudiCitta();via.aggiorna();racconta()};
const chiudiCitta=()=>{if(!mappa)return;const m=mappa,p=piano;mappa=piano=null;togli(p);setTimeout(()=>m.chiudi(),320)};
async function apriCitta(){
  if(mappa)return;piano=strato(20);
  mappa=await citta(piano,{leggi:leggiCitta,azioni:{indietro:()=>{chiudiCitta();via.aggiorna()},strada:vaiStrada,cerca,obiettivo:()=>di2('Il tuo obiettivo si sceglie nell’app.')}})}
const pulita=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function cerca(q){
  const p=pulita(q.trim());if(!p)return null;const lezioni=[];
  for(const c of corsi)for(const x of c.cap){if(lezioni.length>=40)break;
    if(pulita(x.q).includes(p))lezioni.push({k:c.k,c:x.n,t:x.q,s:'Capitolo · '+c.titolo,apri:()=>vaiStrada(c.k,x.n)});
    for(const r of x.righe)if(pulita(r.t).includes(p))lezioni.push({k:c.k,c:x.n,t:r.t,s:'Lezione · '+c.titolo,apri:()=>entra(c.k,r.id)})}
  return{corsi:corsi.filter(c=>pulita(c.titolo+' '+c.materia).includes(p)).map(c=>c.k),lezioni}}

/* ---- una lezione ---- */
function entra(k,id,altro={}){
  const C=di[k],x=C.cap.find(x=>x.righe.some(r=>r.id===id)),r=x?.righe.find(r=>r.id===id);
  if(!r?.i)return di2(r?`Questa lezione è ancora quella di prima: si apre nell’app. Qui prova «${nuovi[0].titolo}» o «${nuovi[2].titolo}».`:'Questo esercizio si apre nell’app.');
  s.qui={k,c:x.n};salva();aperta={k,id};
  const voti=Object.values(s.fatte).filter(v=>v.t).sort((a,b)=>b.t-a.t).slice(0,4),media=voti.length?voti.reduce((a,v)=>a+(v.s||0),0)/voti.length:0;let contata=false;
  const segna=({s:voto,fondo,detto})=>{
    if(fondo)annota(r.sigla,{f:1});if(detto)annota(r.sigla,{d:detto});
    if(!contata){contata=true;const prima=!fatta(r.sigla);annota(r.sigla,{s:voto,t:Date.now(),g:prima?0:s.fatte[r.sigla]?.g||0});s.detto=null;s.giorni[giorno()]??=0.1;salva();return{fatte:quante(x),tot:x.righe.length,nuova:prima}}
    return{fatte:quante(x),tot:x.righe.length}};
  const poi=()=>{const j=x.righe.indexOf(r);return x.righe.slice(j+1).concat(x.righe.slice(0,j)).find(a=>!fatta(a.sigla))},prova=()=>!s.prove[k+'-'+x.n];
  return sopra(e=>apri(e,{corso:k,area:C.area,capitolo:x.n,numero:r.i,livello:media>=1.5?1:media<=-1?-1:0,segna,esci:indietro,
    dopo:{get t(){return poi()?'Prossima lezione':prova()?'Fai la prova del capitolo':'Torna in strada'},vai:()=>{const a=poi();a?entra(k,a.id):prova()?faiProva(k,x.n):indietro()}},
    appunto:{testo:s.fatte[r.sigla]?.x||'',salva:t=>annota(r.sigla,{x:t})},
    info:{id:r.id,titolo:r.t,prima:r.p,scopri:r.s,i:r.i,tot:x.righe.length,cap:x.n,capi:C.cap.length,capitolo:x.q,storia:x.storia,sai:x.sai,diretto:true,...altro}}),altro.pronta)}

/* ---- la prova del capitolo, il ripasso, la palestra ---- */
const stanza=id=>{const[k,c,i]=id.split('-');return{k,c:+c,i:+i,t:di[k].cap[c-1].righe.find(r=>r.i===+i).t,giro:s.fatte[id]?.r||0}};
function domande(tipo,k,c,ids){
  const segna=({esiti,passa})=>{
    for(const[id,sbagli]of esiti){const q=s.fatte[id]||{};if(!fatta(id)&&!(tipo==='tetto'&&passa))continue;annota(id,{t:Date.now(),g:sbagli?0:Math.min(5,(q.g||0)+1),r:(q.r||0)+1})}
    if(tipo==='tetto'&&passa){for(const id of ids)if(!fatta(id))annota(id,{t:Date.now(),g:1});s.prove[k+'-'+c]??=Date.now()}salva()};
  sopra(e=>interroga(e,{tipo,corso:k,capitolo:c,stanze:ids.map(stanza),soglia:4,seme:giorno(),segna,esci:indietro,dopo:{vai:indietro}}))}
const faiProva=(k,c)=>domande('tetto',k,c,di[k].cap[c-1].righe.map(r=>r.sigla));
const ripassa=fioche=>{const v=fioche.slice(0,5);if(v.length)domande('riaccendi',v[0].split('-')[0],+v[0].split('-')[1],v)};
const inPalestra=(k,c,che)=>{const id=k+'-'+c,dove=che==='caso'?'caso':'palestra';
  sopra(e=>allena(e,{corso:k,area:di[k].area,capitolo:c,che,stato:s[dove][id]||{},segna:(es,x)=>{s[dove][id]=es?{...s[dove][id],[es]:x}:x;salva()},esci:indietro}))};

/* ---- la barra in basso e la guida ---- */
function racconta(){const C=di[di[s.qui?.k]?s.qui.k:'Ba1'],tot=nuovi.flatMap(c=>c.cap.flatMap(x=>x.righe)),n=tot.filter(r=>fatta(r.sigla)).length;
  $('avanti').textContent=C.nuovo?`Hai fatto ${n} lezioni su ${tot.length}`:'Qui le lezioni sono ancora da rifare'}
function guida(){
  const V=nuovi.flatMap(c=>c.cap.filter(x=>x.pronto).map(x=>({c,x}))),n=V.reduce((a,v)=>a+v.x.righe.length,0),tot=nuovi.flatMap(c=>c.cap.flatMap(x=>x.righe)).length;
  $('quanti').textContent=n===tot?`Le ${tot} lezioni di questi corsi sono spiegate passo per passo, dall’inizio alla fine.`:`Queste ${n} lezioni sono già riscritte passo per passo. Le altre ${tot-n} dei primi quattro corsi si aprono, ma il testo è ancora da rifare.`;
  $('pronti').replaceChildren(...V.map(({c,x})=>{const P=posto(c.k,x.n),b=document.createElement('button'),q=document.createElement('span'),t=document.createElement('b'),m=document.createElement('small');
    b.type='button';q.style.background=P.colori['--tinta100'];q.innerHTML=P.fondale+'<i>'+P.edificio(84)+'</i>';t.textContent=x.q;m.textContent=c.titolo;b.append(q,t,m);b.onclick=()=>{$('guida').close();vaiStrada(c.k,x.n)};return b}));
  $('guida').showModal();$('guida').querySelector('.foglio').scrollTop=0}
$('cosa').onclick=guida;$('chiudi').onclick=()=>$('guida').close();$('guida').onclick=e=>{if(e.target===$('guida'))$('guida').close()};
let sicuro;$('daccapo').onclick=e=>{const b=e.currentTarget;if(!sicuro){b.textContent='Tocca ancora: cancella i progressi di questa prova';sicuro=setTimeout(()=>{sicuro=0;b.textContent='Ricomincia da capo'},4e3);return}
  s=structuredClone(VUOTO);salva();location.reload()};

/* ---- si comincia ---- */
async function inStrada(){
  const e=strato(10);
  via=await strada(e,{leggi:leggiStrada,azioni:{entra,tetto:faiProva,allena:inPalestra,ripassa,posta(){},citta:apriCitta,strada:vaiStrada,qui:(k,c)=>{s.qui={k,c};salva()},scheda:()=>di2('Il programma con gli altri casi si apre nell’app.')}});
  $('barra').hidden=false;racconta()}
const diretta=()=>{const m=/^#([a-z]+\d)-(\d+)(?:-(\d+))?$/i.exec(location.hash),C=m&&corsi.find(c=>c.k.toLowerCase()===m[1].toLowerCase()),x=C?.cap[m[2]-1];if(!x)return false;
  const r=m[3]&&x.righe.find(r=>r.i===+m[3]);if(r)entra(C.k,r.id);else vaiStrada(C.k,x.n);return true};
// se la pagina si aggiorna mentre studi, riapre la lezione che avevi davanti
const parti=async d=>{
const primaVolta=!Object.keys(s.fatte).length&&!s.qui&&!location.hash;
if(primaVolta){
  const e=strato(50);
  await apertura(e,{salvataggio:()=>di2('Il salvataggio si apre nell’app. Qui si parte da zero.'),avanti:async detto=>{
    s.qui={k:'Ba1',c:1};s.detto=detto;salva();await inStrada();const r=di.Ba1.cap[0].righe[0];
    await entra('Ba1',r.id,{ripresa:{detto},pronta:()=>togli(e)})}});
}else{await inStrada();diretta()||d?.aperta&&entra(d.aperta.k,d.aperta.id)}
addEventListener('hashchange',diretta)};
self.claude?.hot?.snapshot?.(()=>({aperta}));
self.claude?.hot?.ready?self.claude.hot.ready(parti):parti(self.claude?.hot?.data??{});
