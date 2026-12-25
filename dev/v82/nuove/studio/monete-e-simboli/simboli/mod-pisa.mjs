// La Torre di Pisa: otto piani, il primo con gli archi ciechi e le losanghe, sei di logge, in cima la cella delle campane più stretta. Pende verso destra (sud).
// Il dettaglio che fa sorridere: i conigli di Fibonacci, il pisano che portò in Europa le cifre indo-arabe (Liber abaci, 1202).
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo} from '../../../sito/mano.js';
export const S={};
const buco=(x,y,w,h)=>`M${f(x+w)} ${f(y+h)}V${f(y+w/2)}A${f(w/2)} ${f(w/2)} 0 0 0 ${f(x)} ${f(y+w/2)}V${f(y+h)}Z`; // un arco al contrario: buca la forma
const coniglio=(x,y,s,t=['#FFFFFF','#DCD5F1','#fff'],giro=1)=>g(`translate(${x} ${y}) scale(${s*giro} ${s})`,vol('M-17 0C-24 -14 -10 -24 2 -19C14 -15 17 -6 16 0Z',t,{luce:[2.6,2.4]})+vol(el(-18,-7,5.4),t,{luce:[1.4,1.4]})+
  vol('M9 -30C4 -44 9 -52 13 -50C17 -48 16 -38 15 -30Z',t,{luce:[1.4,1]})+vol('M16 -30C17 -44 23 -49 26 -46C29 -43 24 -34 21 -28Z',t,{luce:[1.4,1]})+tr('M12.500 -45L13 -34M23.500 -42L19.500 -33',T.rosino[0],2.6)+
  vol(el(16,-23,11,10),t,{luce:[2.4,2.4]})+ell([18.500,-25,2.3,2.7],'#40291F')+ell([19.300,-26,.8],'#fff')+ell([26,-22,1.9,1.5],T.rosa[0])+vol(rr(4,-6,14,6,3),t,{luce:[1.6,1.4]}));
S.pisa=()=>{
  const C=150,A='avorio',DIETRO=['#B9A6D6','#8E7BB4','#B9A6D6'],
    // un piano di logge: il muro in ombra dietro, davanti gli archi su colonne, più stretti verso i lati perché la torre è tonda
    loggia=(y,h,r,n,passo,w0,dentroY='')=>{const D=rr(C-r,y,2*r,h,2),B=R(n,i=>{const a=(i-(n-1)/2)*passo*Math.PI/180,w=w0*Math.cos(a);return buco(C+(r-1)*Math.sin(a)-w/2,y+4.5,w,h-4.5)});
      return p(rr(C-r+2,y+2,2*r-4,h-2,2),DIETRO[1])+dentro(rr(C-r+2,y+2,2*r-4,h,2),p(rr(C-r-8,y,2*r-12,h,2),DIETRO[0]))+dentroY+vol(D+B,A,{luce:[r*.17,0]})+fino(R(n+1,i=>{const a=(i-n/2)*passo*Math.PI/180;if(Math.abs(a)>1.32)return'';const x=C+(r-1)*Math.sin(a);return tr(`M${f(x-1.700*Math.cos(a))} ${f(y+h-1.500)}h${f(3.4*Math.cos(a))}M${f(x-1.700*Math.cos(a))} ${f(y+w0/2+4)}h${f(3.4*Math.cos(a))}`,T.avorio[3],1.7,.8)}))},
    cornice=(y,r,h=7)=>vol(rr(C-r,y,2*r,h,h/2),'bianco',{luce:[r*.2,h*.36]}),
    BASE=rr(C-52,226,104,70,3);
  const torre=
    // il piano terra: archi ciechi, colonne addossate, una losanga sotto ogni arco, la porta
    vol(BASE,A,{luce:[17,0]})+dentro(BASE,R(5,i=>{const a=(i-2)*31*Math.PI/180,x=C+51*Math.sin(a),w=25*Math.cos(a);return p(arco(x-w/2,234,w,64),i<4?'#F3DDB2':'#D9B987')+tr(arco(x-w/2,234,w,64),i<4?'#CFAE76':'#B8935A',2.4)+(i===1?'':g(`translate(${f(x)} 254) scale(${f(Math.cos(a))} 1)`,p('M0 -8L8 0L0 8L-8 0Z',['#5F8FD6','','#FF7F68','#37B088','#C98A2E'][i])+fino(p('M0 -3.500L3.500 0L0 3.500L-3.500 0Z','#FFF4DE'))))}))+
    vol(arco(C-37,258,19,38),'legno',{luce:[4,3]})+fino(tr(`M${C-27.500} 264V296`,T.legno[3],1.6)+ell([C-23,280,1.5],T.oro[0]))+
    cornice(222,57,8)+
    // sei piani di logge
    R(6,i=>loggia(198-i*25.500+1,24,49.500-i*.35,7,24,16.500)+cornice(194.500-i*25.500+1,55-i*.35,7))+
    // la cella delle campane
    loggia(27,40,34,5,38,16.500,vol('M141 58C143 54 143 47 144 44C145 39 155 39 156 44C157 47 157 54 159 58Z','oro',{luce:[3,1]})+ell([150,60,3],T.oro[3])+tr('M150 39V32',T.legno[1],2.6))+
    vol(rr(C-39,23,78,8,4),'bianco',{luce:[13,3]})+vol(rr(C-41,63.500,82,7,3.5),'bianco',{luce:[14,2.6]})+
    // la croce pisana sulla bandiera
    tr('M150 24V-13',T.legno[1],3.4)+vol('M151.500 -13C160 -18 167 -8 183 -13V9C167 14 160 4 151.500 9Z','corallo',{luce:[3,3],poi:tr('M167 -16V13M151 -2.500Q160 -6 167 -2T184 -2.500','#FFF',4.4)})+vol(el(150,-14,3.6),'oro',{luce:[1,1]});
  return{box:[8,-27,284,330],terra:[150,300,136,9],d:
    // il prato e la conca di marmo intorno alla base
    vol('M14 298C14 284 40 279 74 280C120 276 190 276 230 280C262 279 288 285 288 298Q288 302 280 302H22Q14 302 14 298Z','verde',{luce:[3,5]})+
    p(el(155,290,76,9.500),T.verde[1])+vol(el(152,289,72,8.500),'pietra',{luce:[4,3]})+p(el(156,290,58,6),T.pietra[1])+
    g('rotate(5.500 150 296)',torre)+
    // l'ombra che la torre fa sulla conca, l'erba davanti
    vol('M60 296C90 287 214 287 244 296L240 303H64Z','verde',{luce:[2,3.500]})+fino(ciuffo(40,289,.62)+ciuffo(262,290,.7)+ciuffo(206,300,.5)+[[84,298,'#FFCF3F'],[112,300,'#fff'],[190,299,'#FF9DC0'],[276,296,'#fff'],[26,295,'#FF9DC0']].map(([x,y,k])=>ell([x,y,2.6],k)+ell([x,y,1],'#E09A1E')).join(''))+
    coniglio(58,301,.86)+coniglio(236,300,.74,['#C98A5E','#9A5F3A','#E9B48C'],-1)+coniglio(263,302,.62,undefined,-1)}};
export default S;
