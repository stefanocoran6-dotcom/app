// Le Idi di marzo: denaro di Bruto (43-42 a.C.), rovescio. Il berretto degli schiavi liberati fra due pugnali, sotto EID MAR. Bruto la fece battere dopo aver ucciso Cesare.
import {FORME,ril,solco,incisa,giro,riga,p,tr,el,ell,rr,tondo,g,R,f} from './zecca.mjs';
const lama=m=>ril(m,'M-10 -10C-9 2 -13 14 -11.500 26C-9.500 38 -4 48 0 57C4 48 9.500 38 11.500 26C13 14 9 2 10 -10Z',{luce:[4,1.600]})+solco(m,'M0 -4V40',2.600);
const pugnaleA=m=>lama(m)+ril(m,rr(-5,-46,10,32,4),{luce:[2.400,1]})+R(3,i=>solco(m,`M-3.500 ${-38+i*8}h7`,2))+ril(m,rr(-19,-19,38,11,5),{luce:[3,3]})+ril(m,rr(-15,-57,30,12,6),{luce:[2.600,2.800],lampo:[-7,-53.500,3.800,1.700,0]});
const pugnaleB=m=>lama(m)+ril(m,rr(-5,-44,10,32,4),{luce:[2.400,1]})+ril(m,el(0,-31,8.500,6),{luce:[2,2]})+ril(m,rr(-14,-18,28,9,4),{luce:[2.600,2.600]})+[-1,1].map(k=>ril(m,el(k*16,-13.500,6.500),{luce:[1.800,1.800]})).join('')+ril(m,el(0,-52,10.500),{luce:[2.800,2.800],lampo:[-3.500,-56,3,1.600,-24]});
const figura=m=>g('translate(-53 -14) rotate(-2) scale(.96)',pugnaleA(m))+g('translate(52 -14) rotate(2) scale(.96)',pugnaleB(m))+
  // il berretto della libertà, con le cordicelle
  g('translate(0 -12)',solco(m,'M-18 20C-23 26 -16 30 -20 36M18 20C23 26 16 30 20 36',3)+[-20,20].map(x=>ril(m,el(x,39,4),{dx:1.4,dy:1.600,luce:[1.100,1.100]})).join('')+
    ril(m,'M-26 12C-29 -16 -14 -42 0 -48C14 -42 29 -16 26 12Z',{luce:[6,4],lampo:[-12,-17,3.400,8.500,18]})+solco(m,'M0 -42V8M-11 -34C-15 -20 -15 -6 -14 8M11 -34C15 -20 15 -6 14 8',2.200)+ril(m,el(0,-51,5.500),{dx:2,dy:2,luce:[1.500,1.500]})+ril(m,rr(-32,8,64,13,6.500),{luce:[3.400,3.600]}))+
  incisa(m,k=>giro('EID MAR',70,21,180,k,{sotto:true,aria:1.12}),1.700,1.700);
export default {id:'idi',nome:'Le Idi di marzo',forma:FORME.aMano(7.3,.024),materia:'argento',smalto:'vino',orlo:9,perline:40,taglio:'liscio',spesso:[12,9],figura};
