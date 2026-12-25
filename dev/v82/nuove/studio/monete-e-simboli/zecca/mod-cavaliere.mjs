// Il ducato olandese (dal 1586, si conia ancora): un cavaliere in armatura in piedi, la spada in spalla e in mano il mazzo di sette frecce, una per ogni provincia unita.
// Il motto è CONCORDIA RES PARVAE CRESCUNT: con la concordia le cose piccole crescono. Qui resta la prima parola.
import {FORME,SMALTI,ril,solco,incisa,giro,p,tr,el,ell,rr,tondo,g,R,f} from './zecca.mjs';
SMALTI.arancio=['#F57F2B','#C75B12','#FF9C52'];
// l = quanto è lunga: una sì e una no, così le punte non si coprono
const freccia=(m,x,a,l)=>g(`translate(${x} 0) rotate(${a})`,ril(m,rr(-1.900,-l+14,3.800,l+22,1.900),{dx:1.4,dy:1.4,luce:[1,0]})+
  ril(m,`M0 ${-l-6}C2.500 ${-l} 6 ${-l+8} 7.500 ${-l+16}Q4 ${-l+13} 0 ${-l+15.500}Q-4 ${-l+13} -7.500 ${-l+16}C-6 ${-l+8} -2.500 ${-l} 0 ${-l-6}Z`,{dx:1.6,dy:1.8,luce:[1.8,1.5]})+
  [-1,1].map(k=>ril(m,`M${1.200*k} 20C${5*k} 21 ${6.200*k} 25 ${6.200*k} 30V41C${4*k} 38 ${2.500*k} 37 ${1.200*k} 37Z`,{dx:1.2,dy:1.4,luce:[1.2,1]})).join(''));
const figura=m=>g('translate(-5 -7) scale(.93)',
  // la spada in spalla, dietro a tutto
  g('translate(-31 14) rotate(-29)',ril(m,'M-6.500 -4V-66L0 -79L6.500 -66V-4Z',{luce:[3.4,2]})+solco(m,'M0 -66V-12',1.800)+ril(m,rr(-17,-9,34,8,4),{dx:2,dy:2.4,luce:[2,2]})+ril(m,rr(-4,-2,8,18,4),{dx:2,dy:2,luce:[1.6,1.4]})+ril(m,el(0,18,6),{dx:2,dy:2,luce:[1.6,1.6]}))+
  // le frecce: sette, legate da un nastro
  g('translate(50 8) rotate(7)',[[-3,-31,58],[3,31,58],[-1,-10.500,58],[1,10.500,58],[-2,-21,70],[2,21,70],[0,0,72]].map(([x,a,l])=>freccia(m,x,a,l)).join(''))+
  // le gambe: cosce, ginocchia, stivali di ferro
  [[-15,-1],[13,1]].map(([x,k])=>ril(m,rr(x-10,24,20,24,8),{luce:[3,3]})+ril(m,k<0?`M${x-11} 49C${x-11} 44 ${x+8} 44 ${x+10} 50L${x+10} 63Q${x+10} 67 ${x+5} 67H${x-18}Q${x-23} 67 ${x-22} 61C${x-20} 56 ${x-12} 56 ${x-11} 49Z`:`M${x-10} 49C${x-9} 44 ${x+10} 44 ${x+11} 49C${x+12} 56 ${x+20} 56 ${x+22} 61Q${x+23} 67 ${x+18} 67H${x-5}Q${x-10} 67 ${x-10} 63Z`,{dx:2.400,dy:2.400,luce:[2.800,3]})+ril(m,el(x,40,11.500,9),{dx:1.8,dy:2.4,luce:[2.4,2.4],lampo:[x-4,36.500,3.600,1.700,-14]})).join('')+
  // il gonnellino a lamelle
  [2,1,0].map(i=>ril(m,tondo([[-23-i*3,10+i*8],[22+i*3,10+i*8],[25+i*3,21+i*8],[-26-i*3,21+i*8]],[4,4,6,6]),{dx:1.8,dy:2.8,luce:[3,2.6]})).join('')+
  // la corazza
  ril(m,'M-25 -21C-14 -27 13 -27 24 -21C31 -10 30 6 23 15C12 21 -13 21 -24 15C-31 6 -32 -10 -25 -21Z',{luce:[5,4],lampo:[-14,-13,7,3,-24]})+solco(m,'M0 -23C3 -10 3 4 0 17',2.400)+
  // il braccio con la spada: spallaccio, gomito, guanto
  ril(m,'M-29 -14C-42 -10 -48 2 -46 12C-44 19 -35 20 -31 15L-22 0Z',{luce:[3,3]})+ril(m,el(-31,13,9.500,9),{dx:1.8,dy:2.2,luce:[2.2,2.2]})+solco(m,'M-36 9.500q4 -3 9 -1M-36.500 14q5 -3 10 -1',1.800)+ril(m,el(-29,-15,13,11),{luce:[2.800,2.800],lampo:[-34,-19,4,2,-24]})+
  // il braccio con le frecce
  ril(m,'M27 -14C39 -12 48 -4 53 4C56 10 50 17 43 15L22 3Z',{luce:[3,3]})+ril(m,rr(41,-1,20,17,8),{dx:1.8,dy:2.2,luce:[2.2,2.400]})+solco(m,'M47 3.500h9M47 8h9',1.800)+ril(m,el(27,-15,13,11),{luce:[2.800,2.800],lampo:[22,-19,4,2,-24]})+
  // l'elmo con la visiera a becco e il pennacchio
  ril(m,'M-6 -63C-14 -80 -34 -82 -40 -70C-46 -58 -36 -50 -38 -40C-30 -42 -22 -46 -18 -52Z',{luce:[3,3.400]})+solco(m,'M-14 -62C-22 -70 -31 -68 -32 -58',2.200)+
  ril(m,rr(-13,-31,28,10,5),{dx:1.6,dy:2.2,luce:[2,2]})+
  ril(m,'M-24 -46C-24 -64 -10 -73 4 -72C18 -71 27 -60 27 -47C27 -34 17 -26 2 -26C-14 -26 -24 -33 -24 -46Z',{luce:[4.400,4.400],lampo:[-8,-63,7,3,-26]})+
  ril(m,'M-3 -56C12 -60 26 -56 37 -45C40 -41 38 -37 33 -36C22 -31 6 -30 -4 -34C-8 -41 -8 -50 -3 -56Z',{dx:2,dy:3,luce:[3,3]})+
  tr('M6 -49.500L28 -45.500',m.ril[3],4.200)+[[8,-39.500],[15,-39],[22,-38.800]].map(([x,y])=>p(el(x,y,1.700),m.ril[3])).join('')+ril(m,el(-6,-45,4.600),{dx:1.2,dy:1.4,luce:[1.2,1.2]}))+
  incisa(m,k=>giro('CONCORDIA',74,16,180,k,{sotto:true,aria:1.24}),1.6,1.6);
export default {id:'cavaliere',nome:'Il cavaliere delle frecce',forma:FORME.aMano(5.1,.014),materia:'oro',smalto:'arancio',orlo:8,taglio:'liscio',spesso:[9,7],figura};
