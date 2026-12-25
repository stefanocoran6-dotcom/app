// Una moneta che gira: due facce e lo spessore, disegnati per un angolo qualsiasi. Gira attorno alla diagonale, così a riposo ha lo stesso aspetto della moneta ferma.
// pezzi(dritto, rovescio) → {svg, a riposo}. Nel browser: posa(elemento, gradi).
import {conia,FORME,f,svg,terra,fresco} from './zecca.mjs';
export const STRATI=16;const fresco2=s=>s;
let conta=0; // ogni maschera ha un nome suo, sempre lo stesso a ogni ricostruzione
export const pezzi=(dr,ro,{box='-150 -150 300 300',cls='giro'}={})=>{const A=conia({...dr,senzaTerra:true}),B=conia({...ro,senzaTerra:true}),k='giro'+(++conta);
  // ogni faccia ha il suo buco: quella davanti può coprirlo (il pesce della pietra di Yap), lo spessore è bucato se lo è almeno una delle due
  const velo=(d,n)=>d?`<mask id="${k}${n}" maskUnits="userSpaceOnUse" x="-220" y="-220" width="440" height="440"><rect x="-220" y="-220" width="440" height="440" fill="#fff"/><path d="${d}" fill="#000"/></mask>`:'',bA=A.foro,bB=B.foro??A.foro,fo=velo(bA,'m')+velo(bB,'n'),D=A.D+(bA??bB??'');
  return fresco2(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" class="${cls}">${fo}<g class="strati">${Array.from({length:STRATI},(_,i)=>`<path d="${D}" fill-rule="evenodd" fill="${i<2||i>STRATI-3?A.taglio[1]:i%2?A.taglio[0]:A.taglio[0]}"/>`).join('')}</g><g class="dritto"${bA?` mask="url(#${k}m)"`:''}>${fresco(A.faccia.replace(/class="fianco"/g,'display="none"'))}</g><g class="rovescio" visibility="hidden"${bB?` mask="url(#${k}n)"`:''}>${fresco(B.faccia)}</g></svg>`)};
// questa funzione vive nel browser: si passa come testo
export const POSA=`(e,gradi,{T=34,fi=36}={})=>{const a=gradi*Math.PI/180,c=Math.cos(a),s=Math.sin(a),u=[Math.cos(fi*Math.PI/180),Math.sin(fi*Math.PI/180)],k=Math.max(.012,Math.abs(c)),davanti=c>=0,q=T*s*(davanti?1:-1),
  M='rotate('+fi+') scale('+k.toFixed(4)+' 1) rotate('+-fi+')',L=e.querySelectorAll('.strati path'),n=L.length;L.forEach((p,i)=>{const z=q*(1-i/n)-q/2;p.setAttribute('transform','translate('+(u[0]*z).toFixed(2)+' '+(u[1]*z).toFixed(2)+') '+M)});
  const d=e.querySelector('.dritto'),r=e.querySelector('.rovescio'),t='translate('+(-u[0]*q/2).toFixed(2)+' '+(-u[1]*q/2).toFixed(2)+') '+M;for(const[g,si]of[[d,davanti],[r,!davanti]]){g.setAttribute('visibility',si?'visible':'hidden');if(si)g.setAttribute('transform',t)}}`;
