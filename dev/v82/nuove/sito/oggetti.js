// Gli oggetti di scena: ogni lezione ne sceglie due o tre e li mette sul palco del suo capitolo.
// Sono disegnati con la mano di Rally in studio/come-rally: qui c'è un SVG per ognuno (resi/), con la sua copia piccola per le righe e le insegne (resi/p/).
import {RESI} from './resi.js';
const QUI=new URL('./',import.meta.url).href;
// un disegno con le sue misure: w e h, e b = dove tocca terra (il resto è la sua ombra)
export const reso=id=>RESI[id]&&{src:`${QUI}resi/${id}.svg`,piccolo:`${QUI}resi/p/${id}.webp`,w:RESI[id][0],h:RESI[id][1],b:RESI[id][2]};
// in piccolo basta la copia piccola
export const oggetto=(id,alto=92)=>{const f=reso(id)??reso('zero');return`<img class="reso" src="${alto<=56?f.piccolo:f.src}" width="${Math.round(alto*f.w/f.h)}" height="${alto}" style="--r:${(f.h/f.w).toFixed(4)};--b:${f.b}" alt="" decoding="async" draggable="false">`};
// sul palco della lezione l'oggetto arriva con un salto e poi gli passa sopra un lampo di luce
export const brillante=(id,alto,q=0)=>{const f=reso(id)??reso('zero');return`<span class="reso vivo" style="--r:${(f.h/f.w).toFixed(4)};--b:${f.b};--q:${q};aspect-ratio:${f.w}/${f.h}">${oggetto(id,alto)}<i style="-webkit-mask-image:url(${f.src});mask-image:url(${f.src})"></i></span>`};
export {RESI};
