// La civetta di Atene: tetradramma, rovescio. Civetta di profilo a destra con la testa di fronte; in alto a sinistra ramo d'ulivo e mezzaluna; a destra ΑΘΕ.
import {FORME,ril,solco,incisa,p,tr,el,ell,rr,tondo,curva,dentro,vol,g,R,f,foglia} from './zecca.mjs';
import {riga} from './zecca.mjs';
const figura=m=>g('translate(-1 -3) scale(.95)',tutto(m));
const tutto=m=>{
  const corpo='M-30 -8C-46 14 -40 50 -14 62C10 70 34 54 38 28C41 4 28 -14 6 -18C-10 -20 -22 -18 -30 -8Z',ala='M2 -4C-18 -2 -32 14 -32 34C-32 52 -44 66 -58 72C-34 78 -4 70 10 48C20 32 20 8 2 -4Z',
    testa='M-34 -40C-36 -62 -16 -72 4 -70C26 -70 42 -58 40 -38C40 -18 24 -8 4 -8C-18 -8 -32 -18 -34 -40Z';
  const occhio=(x,y)=>ril(m,el(x,y,15.5),{dx:0,dy:0,luce:[1.6,1.6]})+p(el(x,y,10.6),m.ril[3])+p(el(x,y,10.6),m.ril[1],.0)+ell([x,y,7.4],m.smaltata?m.campo[1]:m.ril[3])+ell([x-2.6,y-2.8,2.9],'#fff');
  return ril(m,rr(-10,56,9,22,4))+ril(m,rr(10,54,9,22,4))+ril(m,'M-22 80C-22 74 -12 73 -6 75C0 73 6 74 6 80Z')+ril(m,'M2 78C2 72 12 71 18 73C24 71 32 72 32 78Z')+
    ril(m,corpo,{poi:R(4,j=>R(4,i=>ell([14+i*7-j*1.5,2+j*12+i*1.5,2.5,3.2],m.ril[1])))})+
    ril(m,ala,{luce:[4,3],poi:solco(m,'M-22 16C-14 24 -4 26 8 24M-29 32C-18 42 -4 42 10 38M-34 48C-24 58 -10 58 2 52',3)})+
    ril(m,testa,{luce:[4,4]})+solco(m,'M-26 -56C-18 -62 -6 -60 2 -50C10 -60 24 -62 32 -55',4)+
    occhio(-14,-38)+occhio(20,-38)+ril(m,'M-3 -36Q3 -40 9 -36Q8 -22 3 -17Q-2 -22 -3 -36Z',{dx:1,dy:1.5,luce:[2,1]})+
    // il ramo d'ulivo (stelo, due foglie, un'oliva) e la mezzaluna
    tr('M-41 -66C-52 -58 -62 -46 -68 -28',m.ombraCampo,4)+tr('M-43 -68C-54 -60 -64 -48 -70 -30',m.ril[0],3.6)+
    ril(m,'M-56 -58C-72 -66 -84 -58 -90 -46C-76 -42 -62 -46 -56 -58Z',{dx:2,dy:2,luce:[2,2]})+ril(m,'M-62 -46C-46 -50 -40 -42 -38 -28C-52 -26 -62 -34 -62 -46Z',{dx:2,dy:2,luce:[2,2]})+ril(m,el(-70,-24,6.4),{dx:2,dy:2,luce:[1.6,1.6]})+
    ril(m,'M-44 -4C-62 -8 -76 6 -70 24C-68 12 -60 6 -46 8C-49 4 -48 0 -44 -4Z',{dx:2,dy:2,luce:[1.8,1.8]})+
    // ΑΘΕ, dall'alto in basso
    incisa(m,k=>riga(62,-22,'A',27,k)+riga(62,38,'E',27,k)+`<path d="${el(62.5,2,10)}${el(62.5,2,5.2)}" fill="${k}" fill-rule="evenodd"/><path d="M57 2h11" stroke="${k}" stroke-width="4"/>`)};
export default {id:'civetta',nome:'La civetta di Atene',forma:FORME.aMano(2.2,.026),materia:'argento',smalto:'notte',orlo:11,taglio:'liscio',spesso:[14,10],figura};
