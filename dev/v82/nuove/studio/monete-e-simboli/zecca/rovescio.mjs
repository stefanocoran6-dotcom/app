// Il rovescio è uguale per tutte: il volto di Rally in rilievo, chi l'ha coniata, il giorno e la strada. È la faccia che appartiene alla persona.
import {readFileSync} from 'node:fs';
import {ombra,lch,mesci,FORME,ril,incisa,giro as giro10,riga as riga10,el,rr,p,tr,g,R,f,vol,dentro,fresco} from './zecca.mjs';
const RAL=new URL('../../../sito/rally/',import.meta.url).pathname;
const grezzo={};
// giro e riga di zecca.mjs arrotondano la misura delle lettere a scatti di 10: qui si scrive sempre a 10 e poi si ingrandisce, così la misura è quella chiesta e la scritta resta centrata
const riga=(x,y,t,q,c)=>g(`translate(${f(x)} ${f(y)}) scale(${+(q/10).toFixed(3)})`,riga10(0,0,t,10,c)),giro=(t,r,q,da,c,o)=>g(`scale(${+(q/10).toFixed(3)})`,giro10(t,r*10/q,10,da,c,o));
// Rally in metallo: ogni tinta del suo disegno diventa il tono di metallo della stessa chiarezza
export const inMetallo=(posa,T4)=>{const s=grezzo[posa]??=readFileSync(RAL+posa+'.svg','utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<ellipse class="r3-shadow"[^>]*>/,'').replace(/<g class="r3-tail">[\s\S]*?<\/g><\/g><\/g>/,'').replace(/ class="[^"]*"/g,'');
  const [scuro,ombra,luce,lampo]=T4,tono=k=>{const l=lch(k.length===4?'#'+[...k.slice(1)].map(c=>c+c).join(''):k)[0],q=Math.max(0,Math.min(1,(l-.22)/.76));return q<.42?mesci(scuro,ombra,q/.42):q<.78?mesci(ombra,luce,(q-.42)/.36):mesci(luce,lampo,(q-.78)/.22)};
  return s.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi,tono)};
// per le monete bucate: il buco è il muso di Rally, attorno ci sono corna, orecchie, ciuffo e naso. r = raggio del buco, q = quanto è grande Rally
const bucato=(m,r,q)=>{const s=q/38,L=r/s, // le misure qui sotto valgono per un buco di raggio 38
    corno=k=>`M${-17*k} ${-L-3}C${-24*k} ${-L-10} ${-36*k} ${-L-6} ${-41*k} ${-L-21}C${-52*k} ${-L-8} ${-47*k} ${-L+12} ${-30*k} ${-L+13}C${-22*k} ${-L+13} ${-15*k} ${-L+4} ${-17*k} ${-L-3}Z`,
    orecchio=k=>`M${-(L+3)*k} -9C${-(L+12)*k} -21 ${-(L+25)*k} -20 ${-(L+29)*k} -9C${-(L+22)*k} 3 ${-(L+10)*k} 5 ${-(L+1)*k} 2Z`,
    ciuffo=`M-11 ${-L+1}C-16 ${-L-10} -8 ${-L-17} -3 ${-L-10}C-1 ${-L-21} 11 ${-L-20} 9 ${-L-10}C16 ${-L-13} 18 ${-L-3} 11 ${-L+1}Z`;
  return g(`scale(${f(s)})`,ril(m,orecchio(1),{luce:[2,2]})+ril(m,orecchio(-1),{luce:[2,2]})+ril(m,corno(1),{luce:[2.4,2]})+ril(m,corno(-1),{luce:[2.4,2]})+ril(m,el(0,0,L+7),{luce:[3,3]})+ril(m,ciuffo,{dx:1.4,dy:1.6,luce:[2,2]})+
    ril(m,el(0,L+10,23,13.500),{dx:2,dy:2.4,luce:[2.6,2.6],lampo:[-10,L+3,5,2.2,-14]})+p(el(-8,L+7,2.6,3.4),m.ril[3])+p(el(8,L+7,2.6,3.4),m.ril[3])+tr(`M-8 ${L+15}Q0 ${L+20} 8 ${L+15}`,m.ril[3],2.4))};
export const rovescio=({forma=FORME.tonda,chi='GIULIA',giorno='25 DICEMBRE 2026',modo='giro',k=.86,dx=0,dy=0,...o}={},...r)=>({...o,forma,figura:m=>{
  // il petto e la testa di Rally, tagliati dal tondo del campo come un busto da moneta
  const T4=[m.ril[3],m.ril[1],m.ril[0],m.ril[2]],R0=57*k/.86,cy=-5+dy,taglio=`M${f(dx-R0-14)} ${f(cy-R0-30)}H${f(dx+R0+14)}V${f(cy)}H${f(dx+R0)}A${f(R0)} ${f(R0)} 0 0 1 ${f(dx-R0)} ${f(cy)}H${f(dx-R0-14)}Z`,busto=g(`translate(${f(-80.5*k*.86+dx)} ${f(-59*k*.86+dy)}) scale(${f(k*.86)})`,fresco(inMetallo('calmo',T4)));
  const tondo=ril(m,el(dx,cy,R0+2),{dx:0,dy:0,t:[m.campo[1],m.campo[1]],luce:[0,0]})+dentro(taglio,g('translate(2.6 2.8)',`<g opacity=".85">${busto.replace(/#[0-9a-f]{6}\b/gi,ombra(m.campo[1],1.1))}</g>`)+busto);
  if(modo==='foro')return bucato(m,o.rForo??30,o.grande??o.rForo??30)+incisa(m,c=>giro('CONIATA DA '+chi,o.rScritta??77,o.corpo??12.5,0,c)+giro(giorno,o.rScritta??77,o.corpo??12.5,180,c,{sotto:true}));
  // righe libere, per le forme che non sono tonde: [[x,y,testo,corpo],…]. CHI, GM (giorno e mese) e ANNO diventano le parole vere
  const [gg,mm,aa]=giorno.split(' ');if(modo==='testi')return g(`rotate(${o.gira??0})`,tondo+incisa(m,c=>(o.righe??[]).map(([x,y,t,q])=>riga(x,y,t==='CHI'?chi:t==='GM'?gg+' '+mm:t==='ANNO'?aa:t,q,c)).join('')));
  return modo==='giro'?tondo+incisa(m,c=>giro('CONIATA DA '+chi,o.rScritta??72.5,o.corpo??14,0,c)+giro(giorno,o.rScritta??72.5,o.corpo??14,180,c,{sotto:true}))+[-1,1].map(s=>ril(m,el(s*((o.rScritta??72.5)+1.5),0,3.4),{dx:1.4,dy:1.4,luce:[.8,.8]})).join('')
    :tondo+incisa(m,c=>riga(0,-6+dy-66,'CONIATA DA',11,c)+riga(0,64+dy,chi,17,c)+riga(0,80+dy,giorno,11,c))}});
