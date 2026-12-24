// La materia delle figure: colonne, barre, punti, linee e sagome con la mano di Rally.
// Tre tinte piatte per ogni pezzo (luce, ombra, lampo), niente contorno nero, niente sfumature. I numeri non cambiano.
import {rr,tinta} from './mano.js';
// i colori delle figure: un po' più decisi di quelli dei bottoni, perché qui il contorno non c'è
export const K={m:'#5fdaae',g:'#ffcf3f',a:'#7dbbfb',l:'#b79df6',c:'#ff9b78',b:'#ffffff',n:'#cdd2e8'},INCHIOSTRO='#37346b';
const VUOTO='#e4e4f2',VUOTO2='#cfcfe5',n=x=>+x.toFixed(2);
// [luce, ombra, lampo, segno]. Il bianco sta su una scheda bianca: per farsi vedere diventa lilla chiarissimo
const BIANCO=['#f0edfb','#cbc4e6','#ffffff','#8f86bd'],NEUTRO=['#dde0f0','#aeb4d2','#f4f5fc','#6f779f'];
export const tre=c=>c==='#ffffff'?BIANCO:c===K.n?NEUTRO:tinta(c);
// le stesse tinte per le figure fatte di pagina (barre, tappe, bicchieri)
export const veste=c=>{const[a,b,z]=tre(c);return`--c:${a};--o:${b};--z:${z}`};
const pz=(d,k,o='')=>`<path d="${d}" fill="${k}" stroke="none"${o}/>`;
const tondo=(x,y,r,k)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${k}" stroke="none"/>`;
// un rettangolo con gli angoli tondi solo sopra (su) o solo sotto (giu)
const pezzo=(x,y,w,h,su,giu)=>{const a=Math.min(su,w/2,h),b=Math.min(giu,w/2,h-a);return`M${n(x)} ${n(y+a)}${a?`a${n(a)} ${n(a)} 0 0 1 ${n(a)} ${n(-a)}`:''}h${n(w-2*a)}${a?`a${n(a)} ${n(a)} 0 0 1 ${n(a)} ${n(a)}`:''}v${n(h-a-b)}${b?`a${n(b)} ${n(b)} 0 0 1 ${n(-b)} ${n(b)}`:''}h${n(-(w-2*b))}${b?`a${n(b)} ${n(b)} 0 0 1 ${n(-b)} ${n(-b)}`:''}z`};
/* una colonna. capo: 1 = finisce in alto, -1 = finisce in basso, 0 = un pezzo in mezzo. stacco: lascia un filo di carta tra un pezzo e l'altro */
export const blocco=(x,y,w,h,c,capo=1,stacco=0)=>{const[L,O,Z]=tre(c),r=Math.min(6,w*.24),s=Math.max(.8,Math.min(8,w*.24)),H=Math.max(.8,h-(capo<0?0:stacco)),Y=capo<0?y+Math.min(stacco,h-.8):y,A=capo>0?r:0,B=capo<0?r:0,q=capo<0?h-(Y-y):H;
  return pz(pezzo(x,Y,w,q,A,B),O)+pz(pezzo(x,Y,w-s,q,Math.min(A,(w-s)/2),Math.min(B,(w-s)/2)),L)+(w>13&&q>22?`<path d="M${n(x+w*.2)} ${n(Y+7+(capo<0?0:A*.3))}v${n(Math.min(20,q*.32))}" stroke="${Z}" stroke-width="${n(Math.min(4.6,w*.12))}"/>`:'')};
// lo stesso, coricato: tondo solo a sinistra (sx) o solo a destra (dx)
const coricato=(x,y,w,h,sx,dx)=>{const a=Math.min(sx,h/2,w),b=Math.min(dx,h/2,w-a);return`M${n(x+a)} ${n(y)}h${n(w-a-b)}${b?`a${n(b)} ${n(b)} 0 0 1 ${n(b)} ${n(b)}`:''}v${n(h-2*b)}${b?`a${n(b)} ${n(b)} 0 0 1 ${n(-b)} ${n(b)}`:''}h${n(-(w-a-b))}${a?`a${n(a)} ${n(a)} 0 0 1 ${n(-a)} ${n(-a)}`:''}v${n(-(h-2*a))}${a?`a${n(a)} ${n(a)} 0 0 1 ${n(a)} ${n(-a)}`:''}z`};
/* una barra coricata: l'ombra sta sotto. inizio e fine: i capi tondi. stacco: il filo di carta dopo */
export const barra=(x,y,w,h,c,{fine=true,inizio=true,stacco=0}={})=>{const[L,O,Z]=tre(c),r=Math.min(8,h*.3),W=Math.max(1,w-stacco),D=H=>coricato(x,y,W,H,inizio?r:0,fine?r:0);
  return pz(D(h),O)+pz(D(h*.77),L)+(W>30&&h>14?`<path d="M${n(x+10)} ${n(y+h*.2)}h${n(Math.min(34,W*.26))}" stroke="${Z}" stroke-width="${n(h*.12)}"/>`:'')};
/* un punto: una pallina piatta con un filo di carta intorno, così stacca dalle linee */
export const palla=(x,y,r,c,filo=2)=>{const[L,O,Z]=tre(c);return(filo?tondo(x,y,r+filo*.9,'#ffffff'):'')+tondo(x,y,r,O)+tondo(x-r*.13,y-r*.14,r*.85,L)+(r>5?`<ellipse cx="${n(x-r*.38)}" cy="${n(y-r*.46)}" rx="${n(r*.25)}" ry="${n(r*.14)}" fill="${Z}" stroke="none" transform="rotate(-32 ${n(x-r*.38)} ${n(y-r*.46)})"/>`:'')};
/* una linea: la corda in ombra e, un filo più su, la stessa corda in luce */
export const tubo=(d,c,l=5)=>{const[L,O]=c==='#ffffff'?['#9a95c8','#6f69a6']:tre(c);return`<path d="${d}" stroke="${O}" stroke-width="${n(l+1.8)}" transform="translate(.5 .9)"/><path d="${d}" stroke="${L}" stroke-width="${n(l)}"/>`};
/* il piano su cui poggia tutto: una mensola tonda */
export const piano=(x0,x1,y)=>pz(rr(x0,n(y),x1-x0,7,3.5),'#b9bdd9')+pz(rr(x0,n(y),x1-x0-1.5,4.6,2.3),'#dfe2f1');
/* le sagome da contare: monete, case, persone, telefoni. s è il lato della casella, t il colore (vuoto = non c'è) */
export const SAGOME={
  punto:(s,t)=>t?palla(0,0,s*.36,t,0):tondo(0,0,s*.33,VUOTO),
  moneta:(s,t)=>{const r=s*.4,C=k=>`<path d="M${n(r*.32)} ${n(-r*.3)}a${n(r*.44)} ${n(r*.44)} 0 1 0 0 ${n(r*.6)}" stroke="${k}" stroke-width="${n(r*.25)}"/>`;if(!t)return tondo(0,0,r*.94,VUOTO)+C(VUOTO2);const[L,O,Z,S]=tre(t);
    return tondo(r*.13,r*.1,r,S)+tondo(0,0,r,O)+tondo(-r*.07,-r*.07,r*.87,L)+C(S)+(s>18?`<path d="M${n(-r*.62)} ${n(-r*.36)}q${n(r*.14)} ${n(-r*.3)} ${n(r*.46)} ${n(-r*.4)}" stroke="${Z}" stroke-width="${n(r*.15)}"/>`:'')},
  casa:(s,t)=>{const T=`M${n(-s*.42)} ${n(s*.03)}L0 ${n(-s*.37)}L${n(s*.42)} ${n(s*.03)}Z`,M=(w)=>`M${n(-s*.29)} ${n(-s*.02)}h${n(s*w)}v${n(s*.38)}h${n(-s*w)}z`,sm=k=>` stroke="${k}" stroke-width="${n(s*.07)}" stroke-linejoin="round"`;if(!t)return pz(M(.58),VUOTO)+`<path d="${T}" fill="${VUOTO2}"${sm(VUOTO2)}/>`;const[L,O,,S]=tre(t);
    return pz(M(.58),O)+pz(M(.44),L)+`<path d="${T}" fill="${S}"${sm(S)}/>`+pz(rr(-s*.085,s*.13,s*.17,s*.23,s*.05),'#ffffff')},
  persona:(s,t)=>{const B=(x,w)=>`M${n(x)} ${n(s*.38)}v${n(-s*.14)}a${n(w/2)} ${n(s*.23)} 0 0 1 ${n(w)} 0v${n(s*.14)}z`;if(!t)return pz(B(-s*.27,s*.54),VUOTO)+tondo(0,-s*.19,s*.165,VUOTO);const[L,O]=tre(t);return pz(B(-s*.27,s*.54),O)+pz(B(-s*.27,s*.42),L)+tondo(0,-s*.19,s*.175,O)+tondo(-s*.025,-s*.21,s*.145,L)},
  telefono:(s,t)=>{const r=s*.08;if(!t)return pz(rr(-s*.21,-s*.38,s*.42,s*.76,r),VUOTO);const[L,O]=tre(t);return pz(rr(-s*.21,-s*.38,s*.42,s*.76,r),O)+pz(rr(-s*.21,-s*.38,s*.37,s*.72,r),L)+pz(rr(-s*.15,-s*.28,s*.25,s*.47,r*.5),'#ffffff')}};
/* una targhetta: il bordo sotto è in ombra, come un bottone di stoffa */
export const nodo=(x,y,w,h,c,r=12)=>{const[L,O]=tre(c);return pz(rr(x,y,w,h+3.5,r),O)+pz(rr(x,y,w,h-.5,r),L)};
/* una freccia spessa, in piedi: da y0 a y1 */
export const freccia=(x,y0,y1,c,w=13)=>{const s=Math.sign(y1-y0),t=Math.min(w*.95,Math.abs(y1-y0)*.55),[L,O]=tre(c),P=(dx,q)=>`M${n(x-w/2)} ${n(y0)}V${n(y1-s*t)}H${n(x-w)}L${n(x)} ${n(y1)}L${n(x+w-dx)} ${n(y1-s*(t-(q?1.5:0)))}H${n(x+w/2-dx)}V${n(y0)}z`,b=k=>` style="stroke:${k};stroke-width:${n(Math.min(4,w*.3))}"`;
  return`<path d="${P(0)}" fill="${O}"${b(O)}/><path d="${P(w*.3,1)}" fill="${L}"${b(L)}/>`};
/* i tratti sottili che uniscono due cose */
export const filo=(d,l=5)=>`<path d="${d}" stroke="#c3c6e2" stroke-width="${l}"/>`;
