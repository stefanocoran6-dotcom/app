// La materia delle figure: colonne, barre, sfere, tubi e nodi con spessore, luce e riflesso. I colori e il contorno sono quelli delle lezioni, i numeri non cambiano.
export const K={m:'#85eabe',g:'#ffda48',a:'#8fc5ff',l:'#cebcff',c:'#ffab8a',b:'#ffffff',n:'#dfe5ef'},NERO='#191b21';
export const QUI=new URL('./',import.meta.url).href;
/* più chiaro (t>0) o in ombra (t<0): l'ombra tende al blu, così il colore non si sporca */
const memo=new Map();
export const tono=(c,t)=>{const k=c+t;if(memo.has(k))return memo.get(k);const a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),b=t>0?[255,255,255]:[38,44,96],q=Math.abs(t),r='#'+a.map((x,i)=>Math.round(x+(b[i]-x)*q).toString(16).padStart(2,'0')).join('');memo.set(k,r);return r};
/* si scrive fill="url(#v8fc5ff)": v = colonna, o = barra coricata, s = sfera, a = sfuma verso il basso. svg() aggiunge da sé le sfumature che servono */
const SFUMA={
  v:c=>`<linearGradient id="ID"><stop stop-color="${tono(c,.08)}"/><stop offset=".24" stop-color="${tono(c,.5)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${tono(c,-.15)}"/></linearGradient>`,
  o:c=>`<linearGradient id="ID" x2="0" y2="1"><stop stop-color="${tono(c,.12)}"/><stop offset=".26" stop-color="${tono(c,.55)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${tono(c,-.15)}"/></linearGradient>`,
  s:c=>`<radialGradient id="ID" cx=".35" cy=".28" r=".8"><stop stop-color="${tono(c,.85)}"/><stop offset=".3" stop-color="${tono(c,.3)}"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="${tono(c,-.26)}"/></radialGradient>`,
  a:c=>`<linearGradient id="ID" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity=".06"/></linearGradient>`};
let conto=0;
export const sfuma=b=>{const id='f'+(++conto),viste=new Set(),d=b.replace(/url\(#([vosa])([0-9a-f]{6})\)/g,(_,t,c)=>{viste.add(t+c);return`url(#${id}${t}${c})`});return(viste.size?`<defs>${[...viste].map(x=>SFUMA[x[0]]('#'+x.slice(1)).replace('ID',id+x)).join('')}</defs>`:'')+d};
export const url=(t,c)=>`url(#${t}${c.slice(1)})`;
const n=x=>+x.toFixed(2);
export const fondo=L=>Math.max(1.6,Math.min(9,L*.24)); // quanto è profonda una colonna larga L
const OB=.62; // di quanto sale il fianco
/* un blocco in piedi: faccia davanti, fianco destro e, se è in cima, il tetto */
export const blocco=(x,y,w,h,c,d,cima=true)=>{const e=n(d*OB);return(d>1.5?`<path d="M${n(x+w)} ${n(y)}l${n(d)} ${-e}v${n(h)}l${n(-d)} ${e}z" fill="${tono(c,-.3)}"/>`+(cima?`<path d="M${n(x)} ${n(y)}l${n(d)} ${-e}h${n(w)}l${n(-d)} ${e}z" fill="${tono(c,.55)}"/>`:''):'')+`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${url('v',c)}"/>`+(w>13&&h>17?`<path d="M${n(x+w*.2)} ${n(y+6)}v${n(h-12)}" stroke="#fff" stroke-opacity=".62" stroke-width="${n(Math.min(4.4,w*.11))}"/>`:'')};
/* un blocco coricato: faccia davanti, tetto e, se è l'ultimo, la testata */
export const barra=(x,y,w,h,c,{d=7,fine=true,cima=true}={})=>{const e=n(d*OB);return(cima?`<path d="M${n(x)} ${n(y)}l${d} ${-e}h${n(w)}l${-d} ${e}z" fill="${tono(c,.5)}"/>`:'')+(fine?`<path d="M${n(x+w)} ${n(y)}l${d} ${-e}v${n(h)}l${-d} ${e}z" fill="${tono(c,-.3)}"/>`:'')+`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${url('o',c)}"/>`+(w>26&&h>14?`<path d="M${n(x+8)} ${n(y+h*.24)}h${n(w-16)}" stroke="#fff" stroke-opacity=".6" stroke-width="${n(h*.12)}"/>`:'')};
export const palla=(x,y,r,c,sp=2)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${url('s',c)}" stroke-width="${sp}"/>`+(r>4.6?`<ellipse cx="${n(x-r*.34)}" cy="${n(y-r*.42)}" rx="${n(r*.26)}" ry="${n(r*.17)}" fill="#fff" fill-opacity=".9" stroke="none" transform="rotate(-32 ${n(x-r*.34)} ${n(y-r*.42)})"/>`:'');
/* una linea come un tubo lucido: ombra, contorno, colore, riflesso */
export const tubo=(d,c,l=5)=>`<path d="${d}" stroke="#22305c" stroke-opacity=".13" stroke-width="${l+3}" transform="translate(2.400 5)"/><path d="${d}" stroke-width="${l+3.4}"/><path d="${d}" stroke-width="${l}" stroke="${c}"/><path d="${d}" stroke="#fff" stroke-opacity=".78" stroke-width="${n(l*.26)}" transform="translate(${n(-l*.1)} ${n(-l*.2)})"/>`;
/* il piano su cui poggia tutto: una mensola chiara con il suo spessore */
export const piano=(x0,x1,y,q=13)=>`<path d="M${x0} ${n(y)}l${q} ${n(-q*OB)}H${x1}l${-q} ${n(q*OB)}z" fill="#eef2f9" stroke-width="1.6"/><path d="M${x0} ${n(y)}H${x1-q}v5H${x0}z" fill="#c9d3e5" stroke-width="1.6"/><path d="M${x1-q} ${n(y)}l${q} ${n(-q*OB)}v5l${-q} ${n(q*OB)}z" fill="#aab8d2" stroke-width="1.6"/>`;
/* le sagome da contare: monete con il loro spessore, case con il tetto, persone, telefoni. s è il lato della casella, t il colore (vuoto = non c'è) */
export const SAGOME={
  punto:(s,t)=>t?palla(0,0,s*.34,t,s<17?.8:1.7):`<circle r="${n(s*.33)}" fill="#eaeff7" stroke="#aebbd1"/>`,
  moneta:(s,t)=>{const r=s*.37,C=`<path d="M${n(s*.13)} ${n(-s*.12)}a${n(s*.17)} ${n(s*.17)} 0 1 0 0 ${n(s*.24)}M0 ${n(-s*.235)}v${n(s*.47)}" fill="none"/>`;return t?`<circle cy="${n(s*.07)}" r="${n(r)}" fill="${tono(t,-.38)}"/><circle r="${n(r)}" fill="${url('s',t)}"/><circle r="${n(r*.78)}" fill="none" stroke="${tono(t,-.32)}" stroke-width="1"/>${C}<path d="M${n(-r*.62)} ${n(-r*.5)}A${n(r*.8)} ${n(r*.8)} 0 0 1 ${n(-r*.05)} ${n(-r*.8)}" fill="none" stroke="#fff" stroke-width="${n(s*.06)}"/>`:`<circle r="${n(r)}" fill="#eaeff7" stroke="#aebbd1"/>`},
  casa:(s,t)=>t?`<path d="M${n(-s*.28)} ${n(-s*.04)}h${n(s*.56)}V${n(s*.34)}h${n(-s*.56)}z" fill="${url('v',t)}"/><path d="M${n(-s*.4)} ${n(s*.02)}L0 ${n(-s*.36)}L${n(s*.4)} ${n(s*.02)}z" fill="${tono(t,-.36)}"/><path d="M${n(-s*.08)} ${n(s*.34)}v${n(-s*.18)}h${n(s*.16)}v${n(s*.18)}" fill="#fff"/>`:`<path d="M${n(-s*.36)} ${n(-s*.02)}L0 ${n(-s*.36)}L${n(s*.36)} ${n(-s*.02)}V${n(s*.34)}H${n(-s*.36)}z" fill="#eaeff7" stroke="#aebbd1"/>`,
  persona:(s,t)=>{const c=t?`fill="${url('s',t)}"`:'fill="#eaeff7" stroke="#aebbd1"';return`<path d="M${n(-s*.25)} ${n(s*.35)}v${n(-s*.13)}a${n(s*.25)} ${n(s*.21)} 0 0 1 ${n(s*.5)} 0v${n(s*.13)}z" ${c}/><circle cy="${n(-s*.19)}" r="${n(s*.155)}" ${c}/>`},
  telefono:(s,t)=>t?`<rect x="${n(-s*.17)}" y="${n(-s*.33)}" width="${n(s*.4)}" height="${n(s*.72)}" rx="${n(s*.07)}" fill="${tono(t,-.4)}"/><rect x="${n(-s*.21)}" y="${n(-s*.36)}" width="${n(s*.4)}" height="${n(s*.72)}" rx="${n(s*.07)}" fill="${url('v',t)}"/><path d="M${n(-s*.14)} ${n(-s*.25)}h${n(s*.26)}v${n(s*.44)}h${n(-s*.26)}z" fill="#fff" stroke-width="1"/>`:`<rect x="${n(-s*.2)}" y="${n(-s*.36)}" width="${n(s*.4)}" height="${n(s*.72)}" rx="${n(s*.07)}" fill="#eaeff7" stroke="#aebbd1"/>`};
/* una targhetta in rilievo */
export const nodo=(x,y,w,h,c,r=12)=>`<rect x="${n(x)}" y="${n(y+4.5)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${tono(c,-.34)}"/><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${url('o',c)}"/>`;
/* una freccia spessa, in piedi: da y0 a y1 */
export const freccia=(x,y0,y1,c,w=13)=>{const s=Math.sign(y1-y0),t=Math.min(w*.95,Math.abs(y1-y0)*.55),P=(dx,dy)=>`M${n(x-w/2+dx)} ${n(y0+dy)}V${n(y1-s*t+dy)}H${n(x-w+dx)}L${n(x+dx)} ${n(y1+dy)}L${n(x+w+dx)} ${n(y1-s*t+dy)}H${n(x+w/2+dx)}V${n(y0+dy)}z`;return`<path d="${P(3.4,-2.1)}" fill="${tono(c,-.32)}" stroke-width="1.8"/><path d="${P(0,0)}" fill="${url('v',c)}" stroke-width="1.8"/>`};
export const foto=(id,x,y,w,h,o='')=>`<image href="${QUI}resi/${id}.webp" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${o}/>`;
