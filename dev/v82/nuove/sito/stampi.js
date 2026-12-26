// La palestra: da uno stampo e da un numero di partenza nasce sempre lo stesso esercizio. Solo conti e testi, nessuna schermata:
// lo usano la palestra, il caso lungo e i controlli, che lo provano su migliaia di varianti.
import {calcola,contesto,fmt,riempi,riempiTex} from './conti.js';

/* numeri a caso, ma ripetibili: con lo stesso seme esce lo stesso esercizio */
export const dado=seme=>{let a=(seme*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const pesca=(n,caso)=>Array.isArray(n)?n[Math.floor(caso()*n.length)]:+(n.da+n.ogni*Math.floor(caso()*(Math.floor((n.a-n.da)/n.ogni+1e-9)+1))).toFixed(6);

/* un metodo sbagliato che per caso dà il numero giusto farebbe dire «Giusto» a chi ha sbagliato: con quei numeri l'esercizio non si dà */
const inganna=(s,V,n)=>{try{const c=contesto({...s.calc,...V.calc},n),t=calcola(s.tol,c)*1.5;return(s.errori??[]).some(([e])=>Math.abs(calcola(e,c)-c.ris)<=t)}catch{return true}};
/* seme 0: i numeri scelti a mano, quelli della prima volta. gemelle: le altre domande dello stesso compito, che devono avere gli stessi numeri */
export function esercizio(s,seme=0,gemelle=[s]){
  const caso=dado(seme),q=seme?Math.floor(caso()*s.vesti.length):s.primo?._v??0,V=s.vesti[q],num=seme?{...s.num,...V.num}:s.num,se=[...(V.se??s.se??[])],calc={...s.calc,...V.calc};let c;
  if(!seme){const{_v,...n}=V.primo??s.primo;c=contesto(calc,n)}
  else for(let k=0;;k++){const n={};for(const[a,b]of Object.entries(num))n[a]=pesca(b,caso);try{c=contesto(calc,n)}catch{c=null}if(c&&isFinite(c.ris)&&se.every(e=>calcola(e,c))&&(k>600||!gemelle.some(g=>inganna(g,g.vesti[Math.min(q,g.vesti.length-1)],n))))break;if(k>4000)throw Error(`${s.id}: nessun numero va bene`)}
  const t=x=>x==null?x:riempi(x,c),tex=(f,u)=>`\\(${riempiTex(f,c)}\\)${u?(/^[%,]/.test(u)?'':' ')+t(u):''}`,dico=v=>fmt(v,s.u==='volte'?'volta|volte':s.fm),ris=c.ris,tol=calcola(s.tol,c),visti=[];
  // un errore che dà lo stesso numero della risposta giusta non insegna niente: si salta. Se due errori danno lo stesso numero si dicono tutti e due.
  // Un numero negativo si riconosce solo dove il segno fa parte della risposta (segno)
  for(const[e,x]of s.errori??[]){const v=calcola(e,c);if(!isFinite(v)||(v<=0&&!s.segno)||Math.abs(v-ris)<=tol*1.5)continue;const o=visti.find(o=>Math.abs(o.v-v)<=tol*.5);if(!o)visti.push({v,x:t(x)});else if(!o.due){o.due=1;o.x+=' Oppure è un altro errore, che dà lo stesso numero. '+t(x)}}
  const E={id:s.id,seme,veste:q,liv:s.liv,t:s.t,da:s.da,esame:s.esame,x:t(V.x),q:t(V.q),ris,tol,u:s.u,fm:s.fm,detto:dico(ris),
    // ogni passo: titolo, frase, conti e, se ci sono, che cos'è ogni riga
    passi:s.passi.map(([a,b,f,u])=>Array.isArray(f)?[t(a),t(b),f.map(r=>tex(r[1],r[2])),f.map(r=>t(r[0]))]:[t(a),t(b),f?[tex(f,u)]:[]]),
    forma:s.forma,legenda:s.legenda,nuova:s.nuova,errori:visti,...Array.isArray(s.prova)?{prova:t(s.prova[0]),provaF:s.prova[1].map(r=>tex(r[1],r[2])),provaL:s.prova[1].map(r=>t(r[0]))}:{prova:t(s.prova)},trucco:t(s.trucco),ind:t(s.ind),poi:t(s.poi),aiuto:s.aiuto&&{conto:s.aiuto.conto,dice:t(s.aiuto.dice)},nota:s.nota,num:c};
  if(s.liv===1){ // tre risposte: quella giusta e due errori veri. La giusta a volte è la più bassa, a volte sta in mezzo, a volte è la più alta
    const lontana=o=>o.v>ris*2||o.v<ris*.5,buoni=[];for(const o of visti.map(o=>[lontana(o)+caso(),o]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]))if(dico(o.v)!==E.detto&&!buoni.some(z=>dico(z.v)===dico(o.v)))buoni.push(o);
    const vicine=buoni.filter(o=>!lontana(o)),B=vicine.length>1?vicine:buoni,giu=B.filter(o=>o.v<ris),su=B.filter(o=>o.v>ris),posti=[0,1,2].filter(k=>k<=giu.length&&2-k<=su.length),k=posti[Math.floor(caso()*posti.length)];
    E.opz=[[E.detto,1,''],...[...giu.slice(0,k),...su.slice(0,2-k)].map(o=>[dico(o.v),0,o.x])].map(o=>[caso(),o]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  return E}

/* un numero scritto da una persona: 6.706 · 6706 · 6.705,94 · 6705.94 · 8,4% · € 6.706. Se è ambiguo dà tutte e due le letture */
export function leggi(testo){
  const t=String(testo).replace(/[^\d.,\-−]/g,'').replace(/−/g,'-');if(!/\d/.test(t))return[];
  const n=x=>+x,v=t.includes(',')&&t.includes('.')?t.lastIndexOf(',')>t.lastIndexOf('.')?[n(t.replace(/\./g,'').replace(',','.'))]:[n(t.replace(/,/g,''))]
    :t.includes(',')?[n(t.replace(',','.'))]:/^-?\d{1,3}(\.\d{3})+$/.test(t)?[n(t.replace(/\./g,'')),...(t.split('.').length===2?[n(t)]:[])]:[n(t)];
  return v.filter(isFinite)}

/* che cosa dire di una risposta: giusta, un errore che si riconosce, quasi, oppure no */
export function giudica(E,valori){
  const V=[].concat(valori);if(V.some(v=>Math.abs(v-E.ris)<=E.tol+1e-9))return{ok:true};
  let meglio=null;for(const v of V)for(const o of E.errori){const d=Math.abs(v-o.v),s=Math.max(E.tol,Math.abs(o.v)*4e-4);if(d<=s&&(!meglio||d<meglio.d))meglio={d,x:o.x}}
  if(meglio)return{ok:false,x:meglio.x};
  const vicino=V.some(v=>Math.abs(v-E.ris)<=Math.max(E.tol*4,Math.abs(E.ris)*.006));
  return{ok:false,vicino,x:vicino?'Ci sei quasi. Se nei passaggi hai arrotondato, rifai il conto tenendo tutte le cifre fino alla fine. Se torna lo stesso numero, c’è un passaggio da ricontrollare.':null}}

/* ---- l'appello: i punti e il voto. 24 punti agli esercizi, 6 alla teoria, si passa con 18 */
/* i punti di un esercizio divisi fra le sue domande: numeri interi, e quello che avanza va alle ultime, che sono le più lunghe */
export const quote=(tot,n)=>Array.from({length:n},(_,i)=>Math.floor(tot/n)+(i>=n-tot%n?1:0));
/* corregge un esercizio a più domande. parti: gli stampi; F: gli esercizi già fatti, tutti con lo stesso seme; V: le risposte, null se in bianco.
   L'errore si paga una volta sola: se la domanda b parte da un numero sbagliato nella a ma il conto è giusto, vale tutti i suoi punti */
export function correggi(parti,F,V,tot){
  const Q=quote(tot,F.length),sbagliati={};
  return F.map((E,k)=>{const v=V[k],max=Q[k];if(v==null)return{max,p:0,che:'bianco'};
    const g=giudica(E,v);if(g.ok)return{max,p:max,che:'giusta'};
    const C={...parti[k].calc,...parti[k].vesti[E.veste].calc},nome=C.ris,usa=Object.entries(sbagliati).filter(([n])=>n in C&&n!==nome);let da=false;
    if(usa.length)try{const o=contesto({...C,...Object.fromEntries(usa)},E.num);da=isFinite(o.ris)&&Math.abs(v-o.ris)<=calcola(parti[k].tol,o)+1e-9}catch{/* con quel numero il conto non si può fare */}
    if(/^[a-zA-Z_]\w*$/.test(nome))sbagliati[nome]=v;
    return da?{max,p:max,che:'trascinata'}:g.vicino?{max,p:max/2,che:'vicina',x:g.x}:{max,p:0,che:'sbagliata',x:g.x}})}
/* una domanda di teoria vale 3 punti: conta quante delle cose da dire ci sono, a mezzi punti. Se manca una cosa necessaria per passare non supera 1; una cosa sbagliata toglie un punto.
   punti: l'elenco [testo, 18 | 27 | 30]; S: quelli detti */
export const puntiTeoria=(punti,S=[],falsa=false)=>{const v=Math.round(6*punti.filter((_,i)=>S[i]).length/punti.length)/2;return Math.max(0,(punti.some((p,i)=>p[1]===18&&!S[i])?Math.min(1,v):v)-(falsa?1:0))};
/* quali esercizi e quali domande escono a ogni compito. La prima volta i primi tre e le prime due; poi a caso, con le due domande di teoria da lezioni diverse.
   prima: quello che è uscito l'ultima volta, che per la teoria si evita */
export function pesca3(A,seme,prima){const caso=dado(seme*13+5),E=A.esercizi.map((_,i)=>i),T=A.teoria.map((_,i)=>i),mischia=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(caso()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  if(!seme)return{e:E.slice(0,3),t:T.slice(0,2)};
  const nuove=T.filter(i=>!prima?.t?.includes(i)),m=[...mischia(nuove),...mischia(T.filter(i=>!nuove.includes(i)))],a=m[0],b=m.slice(1).find(i=>A.teoria[i].da!==A.teoria[a].da)??m[1];
  return{e:mischia(E).slice(0,3).sort((x,y)=>x-y),t:[a,b]}}
export const votoFinale=p=>Math.min(30,Math.floor(p+.5));
