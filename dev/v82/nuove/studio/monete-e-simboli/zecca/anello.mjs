// L'anello: la montatura che dice da quanto tempo te la ricordi. Argento dopo un mese, oro dopo quattro. La moneta ci gira dentro, appesa a due perni come un mappamondo.
import {vol,su,p,ell,el,g,f,tr,R,fino} from './zecca.mjs';
export const BOXA=[-137,-137,280,280],ASSE=36;
const TINTE={argento:['#DCE4F4','#98A6C8','#FFFFFF','#64739A'],oro:['#FFCF3F','#DC941B','#FFF3B8','#9A6109']};
const giro=(a,b)=>`${el(0,0,a)}M${b} 0A${b} ${b} 0 1 0 ${-b} 0A${b} ${b} 0 1 0 ${b} 0Z`;
export const anello=(q='oro')=>{const t=TINTE[q],A=(90+ASSE)*Math.PI/180,P=[[Math.cos(A),Math.sin(A)],[-Math.cos(A),-Math.sin(A)]];
  return{dietro:`<path d="${el(5,6,129)}M${f(5+113)} 6A113 113 0 1 0 ${f(5-113)} 6A113 113 0 1 0 ${f(5+113)} 6Z" fill="#000" opacity=".16"/>`+P.map(([x,y],i)=>`<path d="M@${i}a@L${f(x*116)} ${f(y*116)}" stroke="${t[3]}" stroke-width="11" stroke-linecap="round"/><path d="M@${i}b@L${f(x*116-1)} ${f(y*116-1)}" stroke="${t[1]}" stroke-width="7" stroke-linecap="round"/>`).join(''),
    davanti:`<path d="${giro(129,112)}" fill="${t[1]}" fill-rule="evenodd"/><path d="${giro(126.500,115.500)}" fill="${t[0]}" fill-rule="evenodd" transform="translate(-1 -1)"/>`+
      // le tacche come sul bordo di un orologio, i due perni con la vite
      R(24,i=>{const a=(i*15+7.500)*Math.PI/180;return ell([Math.cos(a)*120.500-1,Math.sin(a)*120.500-1,2.200],t[1])})+
      `<path d="M${f(Math.cos(3.55)*121)} ${f(Math.sin(3.55)*121)}A121 121 0 0 1 ${f(Math.cos(4.25)*121)} ${f(Math.sin(4.25)*121)}" fill="none" stroke="${t[2]}" stroke-width="5" stroke-linecap="round" transform="translate(-1.500 -1.500)"/>`+
      P.map(([x,y])=>g(`translate(${f(x*121)} ${f(y*121)})`,vol(el(0,0,13),t,{luce:[2.600,2.600],lampo:[-4,-5,4,2.400,-35]})+tr('M-4.500 2.500L4.500 -2.500',t[3],2.400))).join('')}};
// i perni arrivano fino al bordo vero della moneta: [in basso a sinistra, in alto a destra], misurati da fa-perni.mjs
export const PERNI=[88,88];
export const lunghi=(dietro,n=PERNI)=>dietro.replace(/@(\d)([ab])@/g,(_,i,k)=>{const A=(90+ASSE)*Math.PI/180,v=i==='0'?1:-1,m=k==='b'?1:0;return(Math.cos(A)*v*n[i]-m).toFixed(1)+' '+(Math.sin(A)*v*n[i]-m).toFixed(1)});
// una moneta ferma dentro l'anello. scala: quanto rimpicciolire le forme con gli spigoli
export const montata=(svgMoneta,q,scala=.92,perni=PERNI)=>{const a=anello(q),dentro=svgMoneta.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<ellipse class="terra"[^>]*>/,'');
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BOXA.join(' ')}">${lunghi(a.dietro,perni)}${g(`scale(${scala})`,dentro)}${a.davanti}</svg>`};
