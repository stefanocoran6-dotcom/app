// Monta i simboli veri nella copia di prova del sito (mai nel progetto).  node monta.mjs
// Prende sfide/sito com'è, lo copia, e ci aggiunge: simboli.js (i disegni), un posto in più in fondo a ogni strada, il simbolo nella mappa.
import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';
const Q=path.dirname(new URL(import.meta.url).pathname),SITO=new URL('../../../../../../sfide/sito',import.meta.url).pathname,OUT=Q+'/sito',LZ=OUT+'/lezioni';
fs.rmSync(OUT,{recursive:true,force:true});fs.cpSync(SITO,OUT,{recursive:true});
const {STRADE,FILE}=JSON.parse(fs.readFileSync(Q+'/strade.json','utf8'));
// i disegni: ogni file di un autore diventa un modulo del sito, con la libreria del sito
let imp='',nomi=[];FILE.forEach((f,i)=>{let t=fs.readFileSync(f,'utf8').replace(/from\s*'[^']*\/sito\/mano\.js'/g,"from './mano.js'");fs.writeFileSync(`${LZ}/simb${i}.js`,t);imp+=`import {S as S${i}} from './simb${i}.js';\n`;nomi.push('...S'+i)});
fs.writeFileSync(LZ+'/simboli.js',imp+`export const SIMBOLI={${nomi.join(',')}};\nexport const STRADE=${JSON.stringify(STRADE)};\n`);
const uno=(f,cose)=>{let s=fs.readFileSync(f,'utf8');for(const[a,b]of cose){const n=s.split(a).length-1;if(n!==1)throw Error(f+': '+n+' volte «'+a.slice(0,70)+'»');s=s.replace(a,()=>b)}fs.writeFileSync(f,s)};
uno(LZ+'/mondi.js',[
 ["import {reso} from './oggetti.js';","import {reso} from './oggetti.js';\nimport {SIMBOLI,STRADE} from './simboli.js';"],
 ["const PALAZZI={...P1,...P2,...P3}","const PALAZZI={...P1,...P2,...P3,...Object.fromEntries(Object.entries(SIMBOLI).map(([k,f])=>['vero:'+k,f]))}"],
 // i simboli veri hanno le loro misure: un po' più alti dei palazzi, perché sono il traguardo
 ["k:Math.min(200/a,158/l),ogg:w?.insegna})","k:id.startsWith('vero')?Math.min(214/a,250/l):Math.min(200/a,158/l),ogg:id.startsWith('vero')?null:w?.insegna})"],
 ["  const id=corso+'-'+cap,riga=MAPPA[corso]?.[cap-1];if(!riga)return M.torre;","  const id=corso+'-'+cap,riga=MAPPA[corso]?.[cap-1];\n  if(!riga&&STRADE[corso]&&cap===MAPPA[corso].length+1){const v=STRADE[corso],b=mondo(corso,v.come??1);return M['vero:'+v.id]??={...b,id:'vero:'+v.id,edificio:'vero:'+v.id,tipo:'vero:'+v.id,nome:v.dove,paesaggio:v.sfondo??b.paesaggio??b.id,costume:v.costume??b.costume,css:{...b.css,...v.css},notte:v.notte??b.notte,colori:b.colori,insegna:null,fondale:p=>diorama(v.sfondo??b.paesaggio??b.id,(v.css??{})['--tinta']??b.css['--tinta'],!!(v.notte??b.notte),p)}}\n  if(!riga)return M.torre;"]]);
// la mappa: il simbolo sta in fondo a ogni strada, più grande dei palazzi
uno(LZ+'/mondi.js',[["const m=modello(id,true),s=alto*m.k/200,x0=x-m.x*s","const m=modello(id,true),s=alto*(file[i][3]??1)*m.k/200,x0=x-m.x*s"]]);
uno(LZ+'/vie.js',[
 ["import {mondo,ritratto,cartolina,rally,sagoma} from './mondi.js';","import {mondo,ritratto,cartolina,rally,sagoma,STRADE} from './mondi.js';"],
 ["export function citta(ospite,{leggi,azioni}){","export function citta(ospite,{leggi:leggi0,azioni}){\n  const leggi=()=>{const N=leggi0();for(const a of N.aree)for(const c of a.corsi)if(STRADE[c.k]){const f=c.q.filter(q=>q>=1).length/c.q.length;c.vero={q:f>=1?1:f*.92}}return N};"],
 ["const c=tutti().find(x=>x.k===e.dataset.k),n=c.q.length,","const c=tutti().find(x=>x.k===e.dataset.k),V=c.vero?1.32:0,Q=[...c.q,...(V?[c.vero.q]:[])],n=Q.length,"],
 ["M=c.q.map((_,i)=>mondo(c.k,i+1).edificio)","M=Q.map((_,i)=>mondo(c.k,i+1).edificio)"],
 ["larghi=s=>M.map(id=>{const m=sagoma(id);return m.k*m.l/200*s});","larghi=s=>M.map((id,i)=>{const m=sagoma(id);return m.k*m.l/200*s*(V&&i===n-1?V:1)});"],
 ["let alto=n>10?66:n>8?74:n>6?84:98;","let alto=n>10?66:n>8?74:n>6?84:98;if(V)alto=Math.min(alto,90);"],
 ["const q=[id,c.q[i],x];","const q=[id,Q[i],x,V&&i===n-1?V:1];"]]);
fs.appendFileSync(LZ+'/mondi.js',"\nexport {STRADE};\n");
uno(LZ+'/strada.js',[
 ["import {mondo,dipinto,ritratto,cartolina,sagoma,pronto,colora,rally,aria} from './mondi.js';","import {mondo,dipinto,ritratto,cartolina,sagoma,pronto,colora,rally,aria,STRADE} from './mondi.js';\nimport {foglioSimbolo} from './simbolo.js';"],
 ["export function strada(ospite,{leggi,azioni}){","export function strada(ospite,{leggi:leggi0,azioni}){\n  // il posto in più: il simbolo vero, in fondo. Il suo colore è quanta strada è colorata\n  const leggi=()=>{const N=leggi0(),v=STRADE[N.k];if(v)N.cap=[...N.cap,{n:N.cap.length+1,q:v.nome,righe:[],vero:v}];return N};"],
 ["  const colore=c=>finito(c)?1:quota(c)*.92,","  const colore=c=>c.vero?(q=>q>=1?1:q*.92)(cap.filter(x=>!x.vero).reduce((s,x)=>s+(finito(x)?1:0),0)/(cap.length-1)):finito(c)?1:quota(c)*.92,"],
 ["  function riempi(n,ancora){\n    const s=fogli[n];if(s.dataset.pieno&&!ancora)return;s.dataset.pieno=1;const c=cap[n],w=W(n);veste(s,w);","  function riempi(n,ancora){\n    const s=fogli[n];if(s.dataset.pieno&&!ancora)return;s.dataset.pieno=1;const c=cap[n],w=W(n);veste(s,w);\n    if(c.vero){foglioSimbolo(s,{h,raw,ico,c,w,S,cap:cap.filter(x=>!x.vero),finito,colore:colore(c),vai:j=>vai(indice(j)),azioni,tocca,rally});s.onscroll=()=>n===qui&&alza();return proporziona(n)}"],
 ["segna=","segna="]].slice(0,4));
let st=fs.readFileSync(LZ+'/strada.js','utf8');
st=st.replace("quota=c=>c.righe.length?","quota=c=>c.vero?cap.reduce((s,x)=>s+(!x.vero&&finito(x)?1:0),0)/(cap.length-1):c.righe.length?");
st=st.replace("finito=c=>c.righe.length&&","finito=c=>c.vero?cap.every(x=>x.vero||finito(x)):c.righe.length&&").replace("rally(c.righe.length&&fatte(c)===c.righe.length?'giusto'","rally(c.vero?(finito(c)?'festeggia':'indica'):c.righe.length&&fatte(c)===c.righe.length?'giusto'")
 .replace("conta.textContent=`${cap[qui].n} di ${cap.length} · ${S.titolo}`","conta.textContent=cap[qui].vero?`In fondo alla strada · ${S.titolo}`:`${cap[qui].n} di ${cap.length-(cap.at(-1).vero?1:0)} · ${S.titolo}`");
// il simbolo sta tutto nello schermo: al centro, largo al massimo quanto la scena, con Rally davanti a destra
st=st.replace("posti[n].style.setProperty('--alto',a+'px');","let b=a;if(cap[n].vero){const m=sagoma(W(n).edificio);b=Math.min(a,(Math.min(larga,560)*(m.l/m.a>1.25?.95:.86))*m.a/m.l);posti[n].style.setProperty('--dx',Math.round(larga/2-parseFloat(st.getPropertyValue('--centro'))-(m.l/m.a>1.25?0:Math.min(larga*.07,40)))+'px')}posti[n].style.setProperty('--alto',b+'px');")
 .replace("const e=h('span',{class:'posto'});","const e=h('span',{class:'posto'+(c.vero?' vero':'')});");
st=st.replace('  return{aggiorna,entra,ferma(){','  window.__strada={cresci,vai,cap:()=>cap,qui:()=>qui,giro,tutta};\n  return{aggiorna,entra,ferma(){');
if(!st.includes('window.__strada'))throw Error('gancio');
st=st.replace('if(n!==qui){giro.scrollLeft=n*larga','if(n!==qui&&!cap[qui]?.vero){giro.scrollLeft=n*larga');if(!st.includes('!cap[qui]?.vero'))throw Error('fermo');
st=st.replace("rally('festeggia',null,120)","rally('festeggia',w.costume,120)"); // festeggia senza togliersi il costume
if(!st.includes("' vero'")||!st.includes('--dx'))throw Error('misure');
fs.writeFileSync(LZ+'/strada.js',st);
for(const f of ['simbolo.js','scena.js','collezione.js'])fs.copyFileSync(Q+'/pezzi/'+f,LZ+'/'+f);fs.appendFileSync(LZ+'/strada.css','\n'+['simbolo.css','scena.css','collezione.css'].map(f=>fs.readFileSync(Q+'/pezzi/'+f,'utf8')).join('\n'));
fs.copyFileSync(Q+'/pezzi/cassetti.js',LZ+'/cassetti.js');fs.writeFileSync(OUT+'/collezione.html',fs.readFileSync(Q+'/pezzi/pagina-coll.html','utf8').replace('/*CSS*/',()=>['scena.css','collezione.css'].map(f=>fs.readFileSync(Q+'/pezzi/'+f,'utf8')).join('')));
fs.writeFileSync(OUT+'/zecca.html',fs.readFileSync(Q+'/pezzi/pagina-zecca.html','utf8').replace('/*CSS*/',()=>fs.readFileSync(Q+'/pezzi/scena.css','utf8')));
fs.copyFileSync(Q+'/pezzi/pagina-parata.html',OUT+'/parata.html');if(fs.existsSync(Q+'/parata.json'))fs.copyFileSync(Q+'/parata.json',OUT+'/parata.json');
fs.appendFileSync(LZ+'/costumi1.js',fs.readFileSync(Q+'/pezzi/costume-zecca.js','utf8'));
console.log('montata',Object.keys(STRADE).length,'strade');
