// Il leone di Lidia: terzo di statere in elettro, circa 600 a.C. Testa di leone che ruggisce verso destra, con un piccolo sole sulla fronte. Nessuna scritta.
import {FORME,ril,solco,p,tr,el,ell,rr,tondo,curva,dentro,vol,g,R,f} from './zecca.mjs';
const figura=m=>g('translate(1 5) scale(.99)',tutto(m));
const tutto=m=>{
  // la criniera: tre file di ciocche, da dietro in avanti
  const ciocca=(x,y,l,a,w=13)=>g(`translate(${f(x)} ${f(y)}) rotate(${a})`,ril(m,`M0 ${-w}C${f(-l*.5)} ${-w-2} ${f(-l*.95)} ${f(-w*.6)} ${f(-l)} 5C${f(-l*.72)} 3 ${f(-l*.35)} ${w+1} 0 ${w}C6 6 6 -6 0 ${-w}Z`,{dx:0,dy:0,luce:[1.6,2.6]})),
    fila=(r,n,da,a,l,cx=-6,cy=-4,w=13)=>R(n,i=>{const q=(da+(a-da)*i/(n-1))*Math.PI/180;return ciocca(cx+Math.cos(q)*r,cy+Math.sin(q)*r,l,q*180/Math.PI+180,w)});
  const testa='M-28 -34C-16 -57 20 -60 35 -42C42 -32 42 -20 39 -10C35 10 20 28 -2 28C-22 28 -34 12 -34 -6C-34 -18 -32 -27 -28 -34Z',
    muso='M17 -22C22 -34 40 -40 56 -37C72 -34 80 -18 75 -5C71 5 60 7 52 4C46 2 42 9 34 11C22 13 12 3 12 -7C12 -13 14 -17 17 -22Z',
    naso='M47 -41C56 -47 74 -43 78 -33C80 -26 73 -20 65 -21C56 -22 45 -33 47 -41Z',
    mascella='M-2 22C8 30 22 22 34 25C48 28 57 39 51 49C43 60 16 62 2 53C-12 45 -14 30 -2 22Z',gola='M4 24C20 26 28 4 64 2L58 34C44 42 18 42 4 24Z';
  return g('translate(3.4 3.4)',`<path d="${el(-12,0,64,63)}" fill="${m.ombraCampo}"/>`)+
    fila(50,11,72,284,30)+fila(35,9,86,276,29)+
    // l'orecchio tondo, la gola con la lingua, la mascella con la barba
    ril(m,el(-24,-44,14.5,14),{dx:2,dy:2,luce:[2.6,2.6]})+ell([-22.500,-42.500,7.6,7],m.ril[1])+
    [[6,54,16,-62],[22,58,17,-84],[38,55,15,-108]].map(([x,y,l,a])=>ciocca(x,y,l,a,8)).join('')+
    p(gola,m.ril[3])+dentro(gola,ell([36,37,20,11,-8],m.ril[1]))+
    ril(m,mascella,{luce:[3,3.4]})+p('M39 28L44 11L51 31Z',m.ril[2])+p('M27 26L31 16L36 26Z',m.ril[2])+
    ril(m,testa,{luce:[4,4]})+
    p('M49 2L55 19L62 3Z',m.ril[2])+p('M36 8L41 19L46 4Z',m.ril[2])+
    ril(m,muso,{dx:1.6,dy:2.4,luce:[3.4,3.6]})+p(naso,m.ril[3])+ell([58,-38,6,2.6,14],m.ril[1])+
    // i baffi: tre punti; la piega della guancia
    [[32,-8],[42,-13],[43,-3],[53,-9]].map(([x,y])=>ell([x,y,2.3],m.ril[1])).join('')+solco(m,'M12 42C20 48 32 48 41 43',2.6)+
    // l'occhio, grande, con il sopracciglio
    ril(m,el(2,-23,14.5),{dx:0,dy:0,luce:[1.8,1.8]})+p(el(3.200,-22.500,9.8),m.ril[3])+ell([0,-25.500,3.2],'#fff')+solco(m,'M-17 -35C-11 -46 8 -48 17 -37',4.6)+solco(m,'M-20 6C-14 15 -4 17 4 13',2.8)+
    // il sole sulla fronte
    R(8,i=>{const a=(-166+i*21)*Math.PI/180;return[[1.4,m.ombraCampo,4.6],[0,m.ril[0],4.4]].map(([k,c,w])=>`<path d="M${f(33+Math.cos(a)*14+k)} ${f(-59+Math.sin(a)*14+k)}L${f(33+Math.cos(a)*21+k)} ${f(-59+Math.sin(a)*21+k)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')})+
    ril(m,el(33,-57.500,10.5),{dx:1.6,dy:1.6,luce:[2.2,2.2],lampo:[30,-61.500,3.2,2,-35]})};
export default {id:'leone',nome:'Il leone di Lidia',forma:FORME.aMano(3.4,.034),materia:'elettro',smalto:'corallo',orlo:10,taglio:'liscio',spesso:[16,12],figura};
