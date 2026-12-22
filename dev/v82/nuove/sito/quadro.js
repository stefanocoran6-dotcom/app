// L'immagine da mandare: il disegno colorato con le frasi che adesso sai, oppure tutti i disegni insieme.
// Il disegno è un SVG, il testo si scrive sulla tela: un'immagine SVG non vede i caratteri della pagina.
import {sagoma,rally,QUI} from './mondi.js';
const B='#191b21',L=540,A=675,Q=2;
const foto=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('quadro'));i.src=src});
const carica=(d,l=L,a=A)=>foto('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${l*Q}" height="${a*Q}" viewBox="0 0 ${l} ${a}" fill="none" stroke-linejoin="round" stroke-linecap="round"><style>.b [fill]:not([fill=none]){fill:#fff}.b,.b *{stroke:#93a6c2}.b [stroke=none]{stroke:none}.b text{display:none}</style>${d}</svg>`));
const tela=()=>{const c=document.createElement('canvas');c.width=L*Q;c.height=A*Q;const x=c.getContext('2d');x.scale(Q,Q);return[c,x]};
const forma=(x,p,m)=>{x.font=`${p} ${m}px Bricolage, "Avenir Next", system-ui, sans-serif`};
const spezza=(x,t,l)=>{const o=[];let r='';for(const p of t.split(' ')){const n=r?r+' '+p:p;if(x.measureText(n).width>l&&r){o.push(r);r=p}else r=n}o.push(r);return o};
// stesse righe, ma tutte lunghe uguali: niente parole sole in fondo
function righe(x,t,l){let o=spezza(x,t,l);for(let m=l-10;m>l*.5;m-=10){const n=spezza(x,t,m);if(n.length>o.length||n.some(r=>x.measureText(r).width>m))break;o=n}return o}
const png=c=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('tela')),'image/png'));
// l'edificio dentro un riquadro, appoggiato in basso e colorato fino alla quota
let conto=0;
function edificio(W,q,x,y,w,h){const[a,b,c,d]=sagoma(W.edificio),alto=207-b,id='q'+ ++conto,su=204-alto*Math.min(1,q);
  return`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a-2} ${b-3} ${c+4} ${alto}" preserveAspectRatio="xMidYMax meet" stroke="${B}" stroke-width="3" overflow="visible">${q<1?`<g class="b">${d}</g>`:''}<clipPath id="${id}"><rect x="${a-6}" y="${su-4}" width="${c+12}" height="${214-su}"/></clipPath><g clip-path="url(#${id})">${d}</g></svg>`}
async function toro(x,posa,costume,dx,dy,alto){const l=alto*228/236;x.drawImage(await foto(`${QUI}rally/${posa}.svg`),dx,dy,l,alto);const s=/<svg[\s\S]*<\/svg>/.exec(rally(posa,costume))?.[0];
  if(s)x.drawImage(await foto('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${l*Q}" height="${alto*Q}"`))),dx,dy,l,alto)}
async function firma(x,k){forma(x,800,23);x.fillStyle=k;x.textAlign='left';x.fillText('centcraft',30,A-24);forma(x,620,14.5);x.textAlign='right';x.fillText('la finanza, una lezione alla volta',L-30,A-25)}

/* un capitolo: il disegno sopra, sotto quello che adesso sai */
export async function dipingi({titolo,W,quota,frasi}){
  await document.fonts.load('700 20px Bricolage').catch(()=>{});
  const[c,x]=tela(),scritta=W.css['--scritta']||'#121b2f';
  // prima si misura il testo: il disegno prende tutto lo spazio che resta
  let m=18.5,F;const misura=()=>{forma(x,680,m);F=frasi.map(f=>righe(x,f,L-60-34));return F.reduce((s,r)=>s+r.length*m*1.24+m*.52,0)};
  let h=misura();while(h>292&&m>13)m-=.5,h=misura();
  const foglio=A-58-h-52,base=foglio+22;
  const fon=W.fondale().replace('<svg class="fondale"',`<svg x="0" y="0" width="${L}" height="${base+20}" stroke="none"`);
  x.drawImage(await carica(`<path d="M0 0H${L}V${A}H0z" fill="${W.css['--tinta']}"/><g opacity=".8">${fon}</g>${edificio(W,quota,84,106,232,base-106-34)}<path d="M0 ${foglio+34}a34 34 0 0 1 34-34H${L-34}a34 34 0 0 1 34 34V${A}H0z" fill="#fff"/>`),0,0,L,A);
  const alto=Math.min(168,base-190);await toro(x,'festeggia',W.costume,312,base-34-alto,alto).catch(()=>{});
  // il foglio copre i piedi, come nell'app
  x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle=scritta;let t=34;forma(x,800,t);let R=righe(x,titolo,L-60);while(R.length>2&&t>24){forma(x,800,--t);R=righe(x,titolo,L-60)}
  forma(x,720,17);x.fillText(quota>=1?'Capitolo finito':'Sto imparando',30,R.length>1?38:46);forma(x,800,t);R.forEach((r,i)=>x.fillText(r,30,(R.length>1?38:46)+t*(1.02+i*1.05)));
  x.fillStyle='#121b2f';forma(x,800,20);x.fillText('Adesso so',30,foglio+38);let y=foglio+52;
  for(const r of F){x.strokeStyle='#2c9d75';x.lineWidth=3.4;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(32,y+m*.72);x.lineTo(38,y+m*1.02);x.lineTo(48,y+m*.4);x.stroke();forma(x,680,m);r.forEach((s,i)=>x.fillText(s,60,y+m*(1.02+i*1.24)));y+=r.length*m*1.24+m*.52}
  await firma(x,'#121b2f');return png(c)}

/* tutti i disegni insieme, corso per corso */
export async function dipingiAlbum({pagine}){
  await document.fonts.load('700 20px Bricolage').catch(()=>{});
  const[c,x]=tela(),n=pagine.reduce((a,p)=>a+p.disegni.filter(d=>d.quota>=1).length,0),su=98,passo=(A-su-52)/pagine.length,h=passo-32,d=[];
  pagine.forEach((p,j)=>{const w=Math.min(74,(L-48+6)/p.disegni.length-6),y=su+passo*j+24;p.disegni.forEach((q,i)=>{const a=24+i*(w+6);
    d.push(`<rect x="${a}" y="${y}" width="${w}" height="${h}" rx="11" fill="${q.quota?q.W.css['--tinta']:'#e9eef6'}" stroke="${q.quota?B:'#c6cfde'}" stroke-width="2"/>${edificio(q.W,q.quota,a+5,y+8,w-10,h-9)}`)})});
  x.drawImage(await carica(`<path d="M0 0H${L}V${A}H0z" fill="#f7f9fd"/>${d.join('')}`),0,0,L,A);
  x.textAlign='left';x.fillStyle='#121b2f';forma(x,800,36);x.fillText('I miei disegni',24,50);forma(x,650,18);x.fillText(n?`${n} ${n===1?'capitolo finito':'capitoli finiti'}: ne so qualcosa.`:'Appena cominciati.',24,78);
  pagine.forEach((p,j)=>{forma(x,780,15.5);x.fillText(p.t,24,su+passo*j+16)});
  await firma(x,'#121b2f');return png(c)}
