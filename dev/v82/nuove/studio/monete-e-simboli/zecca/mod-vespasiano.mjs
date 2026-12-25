// Vespasiano (imperatore dal 69 al 79 d.C.): mise una tassa sull'urina delle latrine pubbliche. Al figlio che si lamentava avvicinò una moneta al naso: puzza?
// Il ritratto segue quello delle sue monete: testa tonda e quasi calva, corona d'alloro, fronte con le rughe, naso forte, mento grosso. La mano con la monetina è una nostra aggiunta, dal racconto di Svetonio.
import {FORME,ril,solco,incisa,giro,p,tr,el,ell,rr,tondo,curva,dentro,g,R,f} from './zecca.mjs';
const foglia=(m,x,y,a,l=17)=>g(`translate(${x} ${y}) rotate(${a})`,ril(m,`M0 0C${f(l*.30)} ${f(-l*.28)} ${f(l*.30)} ${f(-l*.76)} 0 ${-l}C${f(-l*.30)} ${f(-l*.76)} ${f(-l*.30)} ${f(-l*.28)} 0 0Z`,{dx:1.300,dy:1.600,luce:[1.500,1.400]}));
const figura=m=>g('translate(-10 5) scale(.98)',
  // il collo e il petto
  ril(m,'M-34 24C-32 42 -40 56 -54 66C-34 80 8 82 30 70C22 62 16 52 16 40Z',{luce:[4,3]})+solco(m,'M-18 42C-14 50 -4 56 8 56',2.600)+
  // l'orecchio sta sopra la testa: testa, faccia, mento doppio
  ril(m,'M-44 10C-56 -22 -40 -62 -2 -64C22 -66 38 -52 42 -36C43 -30 44 -26 47 -22C54 -14 62 -6 62 1C62 7 55 9 49 9C50 14 50 17 47 19C50 23 49 28 45 30C47 38 40 48 26 50C6 53 -14 46 -26 34C-34 28 -41 20 -44 10Z',{luce:[6,5],lampo:[-14,-49,12,4.500,-20]})+
  // le rughe, l'occhio, la guancia, la bocca, il mento
  solco(m,'M24 -46C29 -45 34 -43 38 -39M23 -38C29 -38 34 -36 39 -32',2.400)+
  ril(m,'M16 -27C22 -34 34 -33 43 -26C40 -21 22 -21 16 -27Z',{dx:1.300,dy:1.800,luce:[1.700,2]})+
  p(el(30,-16.500,8.500,7),'#fff')+ell([32.500,-16,4.600,5.200],m.ril[3])+ell([33.800,-17.800,1.700],'#fff')+solco(m,'M20 -20C24 -26 36 -26 40 -19',2.400)+solco(m,'M22 -8C26 -6 32 -6 36 -8',2)+
  solco(m,'M44 -1C47 -4 52 -3 53 1',2.400)+solco(m,'M47 19C40 21 34 20 29 16C27 14 26 11 27 8',2.800)+solco(m,'M43 31C38 33 33 32 30 30',2.200)+solco(m,'M20 44C30 45 38 42 42 36',2.200)+
  solco(m,'M6 4C12 12 20 13 25 6',2.400)+
  // l'orecchio
  ril(m,'M-22 -10C-22 -24 -4 -26 -2 -12C-1 -2 -8 0 -9 8C-10 14 -20 12 -20 4C-20 -1 -22 -4 -22 -10Z',{dx:1.800,dy:2,luce:[2.200,2.200]})+solco(m,'M-16 -10C-15 -17 -8 -17 -8 -10C-8 -6 -12 -4 -13 1',2.400)+
  // la corona d'alloro, con il nodo e i nastri dietro
  solco(m,'M-46 -6C-58 4 -56 16 -66 24M-46 -6C-50 12 -46 22 -52 36',4)+tr('M-46 -8C-32 -38 0 -48 36 -46',m.ril[1],4)+
  [[-42,-14,-6],[-35,-24,2],[-26,-33,14],[-15,-39.500,26],[-3,-44,38],[10,-46.500,50],[23,-47,62]].map(([x,y,a])=>foglia(m,x,y,a,20)+foglia(m,x+2,y+3,a+92,16)).join('')+ril(m,el(-46,-7,6),{dx:1.400,dy:1.600,luce:[1.500,1.500]}))+
  // la mano con la monetina, davanti al naso
  dentro(el(0,0,91.500),g('translate(64 24) rotate(-8)',ril(m,'M60 34L26 40C12 42 -4 34 -8 22C-10 14 -4 10 2 12L8 16C4 6 6 -4 12 -6C18 -8 20 -2 20 4L26 6L60 2Z',{dx:2.400,dy:2.600,luce:[2.600,2.600]})+solco(m,'M4 24C10 20 16 20 22 22M2 31C9 28 16 28 22 30',2.200)+
    ril(m,el(2,2,11.500),{dx:2,dy:2.200,luce:[2.200,2.200],t:['#FFE27A','#E09A1E','#FFF6C8']})+tr(el(2,2,6.800),'#C98316',2)+ril(m,'M8 16C3 14 2 8 5 6C9 4 13 9 13 14Z',{dx:1,dy:1.400,luce:[1.500,1.500]})))+
  incisa(m,k=>giro('NON OLET',76,17,-54,k,{aria:1.14}),1.600,1.600);
export default {id:'vespasiano',nome:'La moneta che non puzza',forma:FORME.aMano(3.7,.018),materia:'ottone',smalto:'bosco',orlo:9,perline:0,taglio:'liscio',spesso:[12,9],figura};
