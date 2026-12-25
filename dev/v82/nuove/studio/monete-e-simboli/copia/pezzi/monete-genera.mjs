// Prepara le monete per il browser: ogni moneta nei tre stati, il tondello bianco e la coppia di facce che gira.  → funzione genera(lista) → {id:{…}}
import fs from 'node:fs';import {monetaSvg,conia,fresco,FORME,p,ell,vol,rr,el,terra,svg,BOX} from '../../zecca/zecca.mjs';import {pezzi} from '../../zecca/gira.mjs';import {rovescio} from '../../zecca/rovescio.mjs';
import {quadro,palla,braccio} from './torchio.mjs';import {anello} from '../../zecca/anello.mjs';
export const ANELLI={argento:anello('argento'),oro:anello('oro')};
// quanto sono lunghi i perni dell'anello, forma per forma (fa-perni.mjs)
const PERNI=fs.existsSync(new URL('../perni.json',import.meta.url))?JSON.parse(fs.readFileSync(new URL('../perni.json',import.meta.url),'utf8')):{};
export const RIPOSO={GIULIA:'GIULIA'};
// il retro su misura per le forme che non sono tonde
const storto=(w,h,r,gr=15,X=-5.5,Y=-4)=>{const c=Math.cos(gr*Math.PI/180),q=Math.sin(gr*Math.PI/180),P=(x,y)=>(X+x*c-y*q).toFixed(1)+' '+(Y+x*q+y*c).toFixed(1);return`M${P(-w+r,-h)}L${P(w-r,-h)}Q${P(w,-h)} ${P(w,-h+r)}L${P(w,h-r)}Q${P(w,h)} ${P(w-r,h)}L${P(-w+r,h)}Q${P(-w,h)} ${P(-w,h-r)}L${P(-w,-h+r)}Q${P(-w,-h)} ${P(-w+r,-h)}Z`};
const ROV={
 koban:{smalto:'vino',modo:'testi',k:.62,dy:-4,righe:[[0,-60,'CONIATA DA',8.5],[0,56,'CHI',15],[0,70,'GM',9],[0,82,'ANNO',9]]},
 tacca:{forma:k=>storto(49-(1-k)*100,102-(1-k)*100,9),smalto:'corallo',modo:'testi',k:.68,dx:-6,dy:-22,gira:15,righe:[[-6,-76,'CONIATA DA',10],[-6,44,'CHI',17],[-6,60,'GM',10],[-6,74,'ANNO',10]]},
 papera:{modo:'testi',k:.7,dx:-14,dy:0,righe:[[-14,-60,'CONIATA DA',10],[-14,62,'CHI',15],[-14,77,'GM',9]]},
 tulipano:{smalto:'notteverde',modo:'testi',k:.66,dy:6,righe:[[0,-54,'CONIATA DA',9],[0,64,'CHI',15],[0,78,'GM',9]]},
 pizza:{smalto:'corallo',modo:'testi',k:.64,dx:-10,dy:2,righe:[[-10,-49,'CONIATA DA',10],[-10,58,'CHI',18],[-10,71,'GM',10]]},
 lastra:{modo:'testi',k:.74,dx:-48,dy:0,righe:[[48,-26,'CONIATA DA',12],[48,-4,'CHI',22],[48,16,'GM',12],[48,34,'ANNO',14]]},
 carta:{smalto:'corallo',modo:'testi',k:.8,dy:-16,righe:[[0,-82,'CONIATA DA',12],[0,58,'CHI',22],[0,76,'GM',12],[0,92,'ANNO',12]]},
 rosa:{smalto:'rosa'},gettone:{smalto:'notteverde'},
 bucato:{modo:'foro',rForo:38,grande:38,rScritta:78,corpo:12},rai:{smalto:'mare',modo:'foro',foro:el(0,0,21),rForo:21,grande:32,rScritta:73,corpo:12.5}};
export const rovDi=(o,altro={})=>({...rovescio({forma:o.forma,materia:o.materia,smalto:o.smalto,orlo:o.orlo,spesso:o.spesso,taglio:o.taglio,ombraTerra:o.ombraTerra,...(o.rovescio??ROV[o.id]??{}),...altro})});
export const dati=(o,scheda={})=>{const r=rovDi(o),box=o.box??BOX;
  return{id:o.id,nome:scheda.nome??o.nome,...scheda,
    scala:o.scalaAnello,perni:PERNI[o.id],fdc:fresco(monetaSvg({...o,stato:'FDC'},{box})),giro:pezzi({...o,stato:'FDC'},{...r,stato:'FDC'})}};
export const TORCHIO={quadro:fresco(quadro()),palla:fresco(palla()),braccio:`<rect x="LL" y="6" width="WW" height="17" rx="8" fill="#93A1C2"/><rect x="LL" y="6" width="WW" height="11.500" rx="5.700" fill="#C4CEE3"/>`,
  tondello:fresco(vol(rr(168,299,64,11,5),['#D9E1F1','#98A6C8','#fff'],{luce:[0,4]})),battuta:fresco(vol(rr(166,299,68,11,5),'oro',{luce:[0,4]}))};
