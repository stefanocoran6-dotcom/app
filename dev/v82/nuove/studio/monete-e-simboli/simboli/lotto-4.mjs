// Lotto 4: Fort Knox (il deposito dell'oro, 1936) e la Torre Bianca di Londra (la vecchia Zecca, dove lavorò Newton).
import {T,R,rr,el,arco,tondo,p,tr,ell,g,dentro,vol,su,fino,f,tinta,ciuffo,moneta} from '../../../sito/mano.js';
export const S={};
const rad=Math.PI/180,
  // un poligono con gli angoli tondi fatti dal bordo: pesa pochissimo
  smusso=(d,k,w=2.4)=>`<path d="${d}" fill="${k}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`,
  // un rettangolo, e una cassa: lo stesso effetto di vol() su un rettangolo con un quarto del peso (la luce è tonda solo in alto a sinistra e in basso a destra)
  rett=(x,y,w,h,r,k,o)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r?` rx="${f(Math.min(r,w/2,h/2))}"`:''} fill="${k}"${o?` opacity="${o}"`:''}/>`,
  cassa=(x,y,w,h,r,t,[a,b]=[4,3])=>{const[L,O]=tinta(t),W=w-a,H=h-b;r=Math.min(r,W/2,H/2);const s=Math.max(0,r-a),z=Math.max(0,r-b);
    return rett(x,y,w,h,r,O)+p(`M${f(x+r)} ${f(y)}h${f(W-r-s)}${s?`q${f(s)} 0 ${f(s)} ${f(s)}`:''}v${f(H-r-s)}q0 ${f(r)} ${f(-r)} ${f(r)}h${f(r+z-W)}${z?`q${f(-z)} 0 ${f(-z)} ${f(-z)}`:''}v${f(r+z-H)}q0 ${f(-r)} ${f(r)} ${f(-r)}z`,L)},
  // tante casse della stessa tinta in due tracciati soli: L = [x,y,w,h]
  casse=(L,r,t,[a,b]=[4,3])=>{const[C,O]=tinta(t),q=(e,i)=>L.map(([x,y,w,h])=>`M${f(x+r)} ${f(y+r)}h${f(w-2*r-e)}v${f(h-2*r-i)}h${f(2*r+e-w)}z`).join('');return smusso(q(0,0),O,2*r)+smusso(q(a,b),C,2*r)},
  // una palla: due tondi
  palla=(x,y,r,t='oro')=>{const[L,O]=tinta(t);return ell([x,y,r],O)+ell([x-r*.14,y-r*.14,r*.86],L)},
  // tanti rettangoli in un tracciato solo: L = i punti in alto a sinistra
  file=(L,w,h)=>L.map(([x,y])=>`M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`).join('');

/* ================= Fort Knox =================
   Il blocco basso e largo di granito, il secondo piano arretrato come una scatola sopra una scatola, il tetto a gradoni bassissimo, le garitte a otto lati
   agli angoli e ai lati del cancello, la scala, la terrazza, la recinzione. La collina è tagliata a metà: sotto l'erba il caveau (invenzione nostra).
   Il dettaglio che fa sorridere: la talpa minatrice con la mappa al contrario, sbucata dalla parte sbagliata della porta. */
const GRAN=['#E6E4F1','#AEAACB','#FBFAFE','#8883AD'],TETTO=['#BDBEDF','#8C8BBE','#DCDDF1'],ZOLLA=['#BC7E57','#91583A','#DBA681','#6D3E28'],
  TALPA=['#8579AB','#5E5385','#ADA4CB','#453B66'],VETRI=['#5E8FE0','#365FB4'],LUME=['#FFE27A','#F8B93C'],MURATA=['#A3AFCF','#7683A8','#C9D2E8','#56638A'];
// una pila di lingotti visti di fronte: righe = [quanti, x, y]
const lingotti=(righe,w=25,h=10.6,passo=26)=>{const tutti=fn=>righe.map(([n,x,y])=>R(n,i=>fn(f(x+i*passo),y))).join('');
  return smusso(tutti((x,y)=>`M${f(x+4.4)} ${f(y+1.2)}h${f(w-8.8)}l3.2 ${f(h-2.4)}h${f(2.4-w)}z`),T.oro[1])+smusso(tutti((x,y)=>`M${f(x+4.4)} ${f(y+1.2)}h${f(w-11.8)}l2.3 ${f(h-5)}h${f(4.4-w+4.2)}z`),T.oro[0])+fino(tr(tutti((x,y)=>`M${f(x+6.5)} ${f(y+3)}h${f(w*.3)}`),T.oro[2],2.2))};
// una scintilla sull'oro
const scintilla=(x,y,r)=>fino(p(`M${x} ${y-r}Q${f(x+r*.14)} ${f(y-r*.14)} ${x+r} ${y}Q${f(x+r*.14)} ${f(y+r*.14)} ${x} ${y+r}Q${f(x-r*.14)} ${f(y+r*.14)} ${x-r} ${y}Q${f(x-r*.14)} ${f(y-r*.14)} ${x} ${y-r}Z`,'#FFFFFF'));
// una garitta a otto lati: tre facce, le feritoie, lo zoccolo, il tettuccio basso a tre falde (q). x = il centro, y = dove poggia
const garitta=(x,y,w,h,k=GRAN,q=['#CFCDE7','#B4B1D7','#9390C0'])=>{const a=w/2,b=w*.21,e=a+2.4,s=y-h,t=s-w*.25;
  return rett(x-a,s,w,h,1.5,k[0])+rett(x-a,s,a-b,h,0,k[2])+rett(x+b,s,a-b,h,0,k[1])+
    fino(p([[-(a+b)/2,w*.1],[0,w*.13],[(a+b)/2,w*.1]].map(([d,l])=>rr(x+d-l/2,y-h*.72,l,h*.34,l/2)).join(''),T.notte[0])+rett(x-a,s+1,w,3,0,k[3],.45))+cassa(x-a-1.4,y-4,w+2.8,4,1.4,[k[2],k[1]],[a-b+1.4,0])+
    smusso(`M${f(x-e+1)} ${f(s)}L${f(x-b*.8)} ${f(t)}H${f(x)}V${f(s)}Z`,q[0],2.6)+smusso(`M${f(x+b)} ${f(s)}L${f(x+b*.8)} ${f(t)}L${f(x+e-1)} ${f(s)}Z`,q[2],2.6)+p(`M${f(x-b*.8)} ${f(t-1.3)}H${f(x+b*.8)}L${f(x+b)} ${f(s+1.3)}H${f(x-b)}Z`,q[1])};
// la bandiera degli Stati Uniti, semplificata: sette strisce, poche stelle. Le strisce e il riquadro blu sono la stessa onda, così combaciano
const usa=(x,y,w,h)=>{const s=h/7,o=v=>`M${x} ${f(v)}C${f(x+w*.3)} ${f(v-7)} ${f(x+w*.55)} ${f(v+7)} ${x+w} ${f(v)}`,D=`${o(y)}V${y+h}C${f(x+w*.55)} ${y+h+7} ${f(x+w*.3)} ${y+h-7} ${x} ${y+h}Z`;
  return p(D,T.corallo[0])+dentro(D,tr([1.5,3.5,5.5].map(i=>o(y+s*i)).join(''),'#FFFFFF',s)+tr(o(y+h),T.corallo[1],4.6)+dentro(rr(x-3,y-9,w*.44+3,h+18,0),tr(o(y+s*2),'#3F56A6',s*4+.4))+
    fino(p(R(3,r=>R(3-r%2,i=>el(x+w*(.085+i*.135+(r%2)*.067),y+s*(.62+r*1.18)-1.2-i*.3,1.6))),'#FFFFFF'))+rett(x+w*.72,y-9,w,h+18,0,'#3A3578',.16))};
// la porta tonda del caveau: i cardini, il telaio con i bulloni, il disco, tre manopole (nessuno, da solo, sa aprirla), il volante
const caveau=(x,y,r,raggio='')=>{const a=(q,k)=>[f(x+Math.sin(q*rad)*k),f(y-Math.cos(q*rad)*k)];
  return casse([-19,9].map(d=>[x+r-9,y+d,15,10]),2.4,'acciaio',[3,3])+vol(el(x,y,r),'acciaio',{luce:[r*.1,r*.1]})+fino(p(R(12,i=>el(...a(i*30+15,r*.89),2)),T.acciaio[3]))+p(el(x,y,r*.79),T.acciaio[3])+
    vol(el(x,y,r*.74),['#E6ECF8','#AFBBD9','#FFFFFF'],{luce:[r*.09,r*.09]})+raggio+
    vol([60,180,300].map(q=>el(...a(q,r*.53),r*.14)).join(''),'oro',{luce:[1.5,1.5]})+fino(tr([60,180,300].map(q=>{const[X,Y]=a(q,r*.53);return`M${X} ${Y}l${q===180?0:1.8} -3`}).join(''),T.oro[3],1.8))+
    tr(R(3,i=>`M${x} ${y}L${a(i*120,r*.42).join(' ')}`)+el(x,y,r*.26),T.notte[0],4.4)+vol(R(3,i=>el(...a(i*120,r*.44),3.8)),'notte',{luce:[1,1]})+palla(x,y,r*.13)};
// la mano da scavo della talpa, rosa, con le dita grosse
const zampa=(x,y,giro=0,s=1)=>g(`translate(${x} ${y}) rotate(${giro}) scale(${s})`,vol('M-7 2C-9 -4 -8 -9 -5.8 -9.4C-4 -9.6 -3.4 -8 -3 -6.5C-2.8 -9.6 -1.6 -11.6 0 -11.6C1.6 -11.6 2.8 -9.6 3 -6.5C3.4 -8 4 -9.6 5.8 -9.4C8 -9 9 -4 7 2C5 7 -5 7 -7 2Z','rosino',{luce:[1.8,1.6]}));
// la talpa minatrice: origine a terra, guarda a destra
export const talpa=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  tr('M-20 -10C-27 -8 -29 -14 -33 -13',T.rosa[1],4)+vol(el(-10,-2.5,9.5,4.5)+el(11,-2.5,9.5,4.5),'rosino',{luce:[2,1.6]})+
  // il braccio che gratta il casco nasce da dietro il corpo
  tr('M-12 -26C-30 -20 -43 -36 -31 -56',TALPA[1],12)+tr('M-13 -27.5C-31 -22 -43.5 -37 -32 -56',TALPA[0],8.4)+
  vol('M0 -52C18 -52 27 -34 26 -18C25 -6 16 -3 0 -3C-16 -3 -25 -6 -26 -18C-27 -34 -18 -52 0 -52Z',TALPA,{luce:[5,4]})+ell([5,-18,15,13.5],'#CFC6E4')+
  // la testa col muso a punta
  vol('M-20 -46C-20 -62 -8 -68 4 -67C14 -66 20 -60 25 -55C31 -52 38 -49 38 -44C38 -38 28 -35 18 -33C6 -29 -20 -30 -20 -46Z',TALPA,{luce:[4,4]})+
  p('M20 -56C28 -53 37 -49 37 -44C37 -39 27 -36 19 -35C13 -38 12 -50 20 -56Z','#CFC6E4')+vol(el(37,-46,5,4.6),'rosa',{luce:[1.4,1.4]})+
  tr('M21 -39.5q4 -2 8 .5',TALPA[3],2)+ell([14,-52,2.9,3.4],'#2A1812')+ell([15,-53.2,1.1],'#FFFFFF')+ell([8,-43,4,2.8],T.rosa[0],.85)+
  // il caschetto con la pila
  vol('M-19 -58C-20 -82 20 -84 22 -61Z','corallo',{luce:[4,3.5],lampo:[-6,-74,5,2.2,-30]})+g('rotate(-4 0 -59)',cassa(-24,-62,51,7,3.5,'corallo',[2.4,2]))+
  vol(el(17,-69,7),'acciaio',{luce:[1.6,1.6]})+ell([18,-69,4.7],'#FFF6C8')+
  // la mappa, tenuta al contrario: il forte ha il tetto in giù e la bandiera pure
  g('translate(8 -36) rotate(5)',p('M0 2L15 -2L30 2L45 -2V29L30 33L15 29L0 33Z',T.avorio[1])+p('M0 1L15 -3V27L0 31ZM30 1L45 -3V27L30 31Z',T.avorio[0])+p('M15 -3L30 1V31L15 27Z','#F1DCB2')+
    p('M8 4h29v7.5h-29zM13 11h19v5.5h-19zM18 16h9v3h-9z',T.azzurro[1])+fino(tr('M22.5 19V28',T.legno[1],1.6)+p('M23 22.5l7.5 2.7l-7.5 3z',T.corallo[0])+tr('M4 26q4 -5 8 -2t6 1',T.corallo[1],1.8).replace('/>',' stroke-dasharray="2.6 3.4"/>'))+tr('M35 20l6 6M41 20l-6 6',T.corallo[1],2.6))+
  zampa(53,-17,-78,.92)+zampa(-27,-59,34,1));
S.fortknox=()=>{
  const C=150,orlo=x=>195+8*((x-C)/196)**2,
    TAGLIO='M-46 203C20 192.5 280 192.5 346 203V286Q346 300 332 300H-32Q-46 300 -46 286Z',
    PRATO='M-46 204C-36 188 0 170 40 168H260C300 170 336 188 346 204C280 193 20 193 -46 204Z',
    TANA='M-31.5 197C-36 232 -34 254 -14 262C-21 273 -21 290 -12 295H98V203C60 199 20 201 0 218C-5 222 -7 229 -8 235C-12 228 -12 214 -10.5 197C-10.5 181.5 -31 181.5 -31.5 197Z',
    buio=()=>p(TANA,'#4B2A1E'),lume=()=>dentro(TANA,`<path d="${TANA}" transform="translate(6 7)" fill="#6A3F2E"/>`),MONTE='M-43 208Q-47 207 -46 202C-45 195 -43 189 -40 184C-37 178 -33 177 -30 174C-24 169 -13 169 -8 174C-4 176 -1 180 1 185C5 191 9 197 11 205C-2 209 -30 210 -43 208Z',
    // una fila di finestre strette con le grate: X = i bordi sinistri, accese = quali hanno la luce
    grate=(X,y,w,h,accese)=>{const q=(L,a,b,l,m)=>file(L.map(x=>[x+a,y+b]),l,m),si=X.filter((_,i)=>accese.includes(i)),no=X.filter((_,i)=>!accese.includes(i));
      return smusso(q(X,-1.2,-1.2,w+2.4,h+2),GRAN[1],2)+p(q(no,0,0,w,h),VETRI[1])+p(q(no,0,0,w-1.8,h-2.6),VETRI[0])+p(q(si,0,0,w,h),LUME[1])+p(q(si,0,0,w-1.8,h-2.6),LUME[0])+
        fino(tr(X.map(x=>`M${f(x+w/3)} ${y+.5}v${h-1}M${f(x+w*2/3)} ${y+.5}v${h-1}`).join(''),T.notte[0],1.4))+smusso(q(X,-2.4,h+.6,w+4.8,2.6),GRAN[1],1.2)+smusso(q(X,-2.4,h+.6,w+3.4,1.2),'#FFFFFF',1.2)},
    // un piano: il muro con lo spigolo in luce a sinistra e in ombra a destra (gli spigoli smussati), l'ombra del cornicione, il cornicione
    piano=(x,y,w,h,s,l)=>rett(x,y,w,h,0,GRAN[0])+rett(x,y,s,h,0,GRAN[2])+rett(x+w-s,y,s,h,0,GRAN[1])+fino(rett(x,y,w,4.5,0,GRAN[3],.38))+cassa(x-l,y-9.5,w+2*l,10,3.5,GRAN,[8,3]),
    lancia=(a,b)=>{let d='';for(let x=a;x<=b;x+=11)d+=`M${f(x)} ${f(orlo(x)+3)}V${f(orlo(x)-17)}`;return d},
    corda=(a,b,q)=>`M${a} ${f(orlo(a)+q)}Q${(a+b)/2} ${f(2*orlo((a+b)/2)-(orlo(a)+orlo(b))/2+q)} ${b} ${f(orlo(b)+q)}`,RETRO=['#CFCDE4','#9A96C0','#DEDCEC','#746FA3'];
  return{box:[-51,-12,399,316],terra:[150,300,198,8],d:
    // dietro: le due garitte del retro
    garitta(-10.2,160,28,27,RETRO,['#BBB9DB','#A09DCA','#8683B6'])+garitta(310.2,160,28,27,[RETRO[0],RETRO[1],RETRO[0],RETRO[3]],['#A09DCA','#A09DCA','#8683B6'])+
    // il tetto a gradoni, il secondo piano arretrato, il primo piano largo
    [[122,48,56],[100,54.5,100],[78,61,144]].map(([x,y,w])=>cassa(x,y,w,10,3,TETTO,[w*.08,2])+fino(rett(x+3,y+1,w*.92-6,1.8,.9,TETTO[2]))).join('')+
    piano(56,75.5,188,34,9,6)+grate([75.5,103.1,130.7,158.3,185.9,213.5],80.5,11,13.5,[1,4])+
    piano(14,109.5,272,48,12,7)+fino(tr('M255 124h8M253 131h7M255 138h7',GRAN[1],2))+grate([53,76,99,189,212,235],118,12,25,[1,4])+rett(9,151,282,8,0,'#F6F5FB')+
    // l'ingresso sporge appena: il cornicione gira intorno
    fino(rett(179,110,6,48,0,GRAN[3],.35))+cassa(121,104,58,54,0,GRAN,[7,0])+rett(121,104,5,54,0,GRAN[2])+fino(rett(121,111,58,4.5,0,GRAN[3],.38))+cassa(115.5,99,69,12.5,4,['#FFFFFF',GRAN[1]],[6,3.5])+rett(133,114.5,34,44,3,GRAN[1])+cassa(136,117.5,28,42,1.5,'notte',[3,0])+tr('M150 119V159',T.notte[3],2)+fino(tr('M141 123V144M145.5 123V144M154.5 123V144M159 123V144',T.oro[0],1.7))+p(el(146.5,149,1.9)+el(153.5,149,1.9),T.oro[0])+
    casse([[124.5,122,5.4,9],[170.5,122,5.4,9]],1.6,'luce',[1.6,1.6])+
    garitta(13,160,35,30)+garitta(287,160,35,30)+
    // la terrazza con il suo muro, i gradini davanti alla porta
    cassa(-26,157,352,44,3,GRAN,[7,0])+cassa(-26,157,352,5,2.5,'bianco',[7,0])+fino(tr('M62 165.5h10M284 165.5h10M303 171h9',GRAN[1],2))+casse([[119,158,62,6],[126,153,48,6]],1.6,'bianco',[4,2.4])+
    // il pennone
    cassa(31,158,18,7,3,GRAN,[3,2.5])+tr('M40.6 160V-4',GRAN[3],4.2)+tr('M40 160V-4','#FFFFFF',2.6)+usa(42,-2,68,43)+palla(40,-5,4.6)+
    // la collina tagliata a metà, il tunnel e la tana
    p(TAGLIO,ZOLLA[1])+dentro(TAGLIO,`<path d="${TAGLIO}" transform="translate(-6 -6)" fill="${ZOLLA[0]}"/>`)+
    fino(vol(el(-36,272,4.6,3.6)+el(-29,285,3.4,2.8)+el(-40,232,3,2.6),'pietra',{luce:[1.2,1.2]}))+buio()+lume()+
    // il caveau: una scatola d'acciaio, a sinistra la porta, a destra l'oro
    cassa(80,200,258,95,8,MURATA,[4,4])+rett(171,211,160,77,5,T.notte[1])+dentro(rr(171,211,160,77,5),rett(174,214,170,80,5,T.notte[0])+tr('M212 211V290M251 211V290M290 211V290',T.notte[1],2)+
      [231,271].map(x=>p(`M${x-6} 214L${x-24} 290H${x+24}L${x+6} 214Z`,'#5F67A6',.55)+rett(x-7,210,14,6,2.5,T.luce[0])).join('')+
      lingotti([[6,173,277],[6,174.5,266],[3,172.5,255],[3,251.5,255],[3,175,244],[2,278.5,244],[3,179,233],[1,290,233],[2,187,222]])+scintilla(196,222,6.5)+scintilla(318,246,5))+
    // la luce della pila: calda sulla terra, chiara sull'acciaio, un tondo pieno sulla porta
    p('M47 219L80 221.7V253.2L47 231Z','#D08F45')+caveau(125,250,39,p('M80 221.7L122 225.1A25 25 0 1 1 106 270.7L80 253.2Z','#FFF0B4',.62)+p(el(120,250,24),'#FFF7D6'))+
    talpa(30,294,1)+
    // il prato, l'orlo d'erba, la scala
    p(PRATO,T.verde[2])+dentro(PRATO,`<path d="${PRATO}" transform="translate(1 3.5)" fill="${T.verde[0]}"/>`)+p(`M-46 203C20 192.5 280 192.5 346 203V209${R(28,i=>`q-7 ${[8,4,7,3][i%4]} -14 0`)}Z`,T.verde[1])+
    // fuori dalla recinzione: il piccone, il mucchio di terra e l'imbocco del tunnel
    g('translate(7 202) rotate(14)',tr('M.8 0V-32',T.legno[1],4.6)+tr('M0 0V-32',T.legno[0],2.8)+vol('M-18 -25C-11 -38 12 -38 19 -25C11 -30 -10 -30 -18 -25Z','acciaio',{luce:[1,1.8]})+cassa(-4,-37,9,9.5,2.5,'acciaio',[1.8,1.8]))+
    vol(MONTE,ZOLLA,{luce:[4.5,3]})+dentro('M-44 180H-5V221H-44Z',buio())+dentro('M-44 180H-5V225H-44Z',lume())+
    vol(el(-40,206,5.5,4)+el(-5,206,5.5,4)+el(14,204,3.6,3)+el(-31,173.5,3,2.4),ZOLLA,{luce:[1.5,1.5]})+fino(tr('M-22 176h6M-40 193h4',ZOLLA[1],2.2))+
    casse([0,1,2,3].map(i=>[C-23-i*4.5,168+i*7,46+i*9,9]),2.2,'bianco',[4,3])+
    // la recinzione, il cancello e le sue garitte
    fino(tr(lancia(35,88)+lancia(223.5,323)+corda(35,96,-12)+corda(35,96,-3)+corda(206,322.5,-12)+corda(206,322.5,-3),T.notte[0],2.7))+
    tr(R(7,i=>`M${f(119.4+i*10.2)} 197V${f(177-5*Math.sin((i+.5)/7*Math.PI))}`)+'M112 180Q150 170 188 180M112 192H188',T.notte[0],2.7)+cassa(146,183,8,9,2.5,'oro',[1.6,1.6])+
    garitta(101,199,25,27)+garitta(199,199,25,27)}};

/* ================= La Torre Bianca =================
   Vista da sud: il blocco quasi quadrato, più largo che alto, con i contrafforti piatti, due file di finestre ad arco tondo e i merli lungo tutto il bordo;
   quattro torrette con i merli, la cupoletta a cipolla e la banderuola, tre quadrate e una sola tonda (dietro a destra); a destra sporge l'abside della cappella.
   Il dettaglio che fa sorridere: un corvo della Torre, con gli occhiali da orefice, morde una moneta per capire se è falsa. */
const CAEN=['#FFF3DF','#DCC7AA','#FFFCF5','#B49A74'],DIETRO=['#F1E1CA','#CDB798','#FBF1E0','#A98F69'],PIOMBO=['#8EA5DC','#5F75B8','#C4D3F6','#43558F'],VETRO=['#78AEF0','#4279CB'],ORO=['#FFE27A','#F8B93C'],
  CORVO=['#464D8C','#2A305F','#7079BB','#1C2048'],ALA=['#5E67AC','#383F7E','#8F97D4','#262C5C'],BECCO=['#8C94BC','#585F8E','#C3C9E2','#444B73'],ASSE=['#E9A56C','#B66A36'];
// i cerchi di un corpo tondo visto dal basso: la curva sale al centro di c; y a un angolo q
const arcata=(cx,r,y,c)=>`${f(cx+r)} ${f(y)}Q${f(cx)} ${f(y-2*c)} ${f(cx-r)} ${f(y)}`,alza=(q,y,c)=>f(y-c*Math.cos(q*rad)**2),
  // un corpo tondo (torretta, abside): riflesso, luce, mezza ombra, ombra
  tonda=(D,cx,r,k,extra='')=>p(D,k[1])+dentro(D,rett(cx-r-4,0,r*1.64+4,300,0,k[4])+rett(cx-r-4,0,r*1.24+4,300,0,k[0])+rett(cx-r*.74,0,r*.26,300,0,k[2])+extra),
  // la corona di merli intorno a un corpo tondo: larghi al centro, stretti ai lati
  corona=(cx,r,y,h,c,A,m)=>`M${f(cx-r)} ${f(y+h+8)}`+A.map((q,i)=>[[q-m,0],[q+m,0],[q+m,h],[A[i+1]-m,h]].filter(([a])=>a===a).map(([a,b])=>`L${f(cx+r*Math.sin(a*rad))} ${alza(a,y+b,c)}`).join('')).join('')+`L${arcata(cx,r,y+h+8,c)}Z`,
  // il cordone bianco che gira intorno a un corpo tondo: l'ombra è spessa uguale lungo tutta la curva
  fascia=(cx,r,y,h,c)=>{const D=(s,o)=>`M${f(cx-r)} ${f(y)}Q${f(cx)} ${f(y-2*c)} ${f(cx+r)} ${f(y)}V${f(y+h-o)}Q${f(cx)} ${f(y+h-o-2*c)} ${f(cx-r)} ${f(y+h-o)}Z`;return p(D(0,0),T.bianco[1])+dentro(`M${f(cx-r-2)} 0H${f(cx+r*.74)}V300H${f(cx-r-2)}Z`,p(D(0,2.4),'#FFFFFF'))},
  // i merli dritti: una greca sola. x0 = dove cominciano, n merli larghi w, v = il vuoto
  merli=(x0,n,w,v,y,h)=>{let d=`M${f(x0)} ${y+h+4}V${y}`;for(let i=0;i<n;i++)d+=`h${f(w)}v${h}`+(i<n-1?`h${f(v)}v${-h}`:'');return d+`v4Z`};
// la cupoletta a cipolla di piombo con la palla e la banderuola d'oro: x = il centro, y = la base
const cupola=(x,y,w,h)=>{const a=w/2,X=k=>f(x+a*k),Y=k=>f(y-h*k),t=y-h,
    D=`M${X(-.9)} ${y}C${X(-1.17)} ${Y(.2)} ${X(-1.02)} ${Y(.42)} ${X(-.47)} ${Y(.62)}C${X(-.19)} ${Y(.73)} ${X(-.07)} ${Y(.86)} ${x} ${f(t)}C${X(.07)} ${Y(.86)} ${X(.19)} ${Y(.73)} ${X(.47)} ${Y(.62)}C${X(1.02)} ${Y(.42)} ${X(1.17)} ${Y(.2)} ${X(.9)} ${y}Z`;
  return rett(x-a*.72,y-2,w*.72,14,0,PIOMBO[1])+tr(`M${x} ${f(t+3)}V${f(t-18)}`,T.oro[1],2.4)+smusso(`M${f(x+1)} ${f(t-16)}h11.5l-3.5 3.5l3.5 3.5h-11.5z`,T.oro[0],1.8)+
    vol(D,PIOMBO,{luce:[w*.2,h*.05],lampo:[x-a*.6,y-h*.36,w*.065,h*.12,28]})+fino(tr(`M${X(-.28)} ${f(y-1)}C${X(-.46)} ${Y(.26)} ${X(-.34)} ${Y(.5)} ${X(-.07)} ${Y(.74)}M${X(.32)} ${f(y-1)}C${X(.5)} ${Y(.26)} ${X(.38)} ${Y(.5)} ${X(.09)} ${Y(.74)}`,PIOMBO[3],1.5,.6))+
    palla(x,t-1,3.1)};
// il corvo della Torre: origine a terra, guarda a sinistra, morde la moneta
export const corvo=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  tr('M-6 -10V-3M10 -11V-3',CORVO[3],4)+tr('M-6 -3L-14 .4M-6 -3L-7.5 .8M-6 -3L-.8 .4M10 -3L3.4 .4M10 -3L8.5 .8M10 -3L15 .4',CORVO[3],3)+
  vol('M10 -26L36 -4C38 0 34 3 29 1L4 -9Z',CORVO,{luce:[2,3]})+
  vol('M-19 -42C-24 -28 -20 -12 -6 -7C6 -4 20 -8 26 -20C31 -34 22 -52 8 -58C-4 -61 -15 -56 -19 -42Z',CORVO,{luce:[4.5,4]})+
  vol('M0 -47C12 -53 25 -43 28 -29C30 -20 33 -13 36 -7C26 -4 13 -8 6 -18C-1 -28 -5 -41 0 -47Z',ALA,{luce:[3,3]})+fino(tr('M8 -35q8 7 16 6.5M11 -26q8 7 16.5 6.5M17 -16.5q6 5 13 5',ALA[1],2))+
  // la testa con le piume del collo
  vol('M-25 -62C-26 -76 -14 -83 -3 -81C10 -79 15 -68 13 -56C11 -46 4 -42 -6 -42L-9.5 -35.5L-13 -40.6L-17.6 -36.4L-20.5 -45C-23.5 -49 -25 -55 -25 -62Z',CORVO,{luce:[3.5,3.5]})+
  // la moneta tra i due becchi
  moneta(-43,-54,9.5)+
  vol('M-18 -55C-26 -55 -36 -53 -41 -48C-35 -44 -25 -45 -17 -49Z',BECCO,{luce:[0,1.8]})+vol('M-17 -72C-29 -76 -43 -71 -48 -59C-41 -60 -31 -59 -17 -56Z',BECCO,{luce:[0,2.8]})+
  // gli occhiali da orefice: la lente tonda, la stanghetta, la lentina alzata
  tr('M0 -65L11 -62.4',T.oro[1],2.6)+tr('M-7 -74L-3 -85',T.oro[1],2.4)+vol(el(-2,-88,5.4),'oro',{luce:[1.2,1.2]})+p(el(-2,-88,3),'#BFE4FF')+
  vol(el(-10,-65,10),'oro',{luce:[1.6,1.6]})+p(el(-10,-65,7.4),'#E9F6FF')+p(el(-11.5,-64.5,4,4.7),'#2A1812')+ell([-10,-67,1.5],'#FFFFFF'));
// la bilancina: il piatto con la moneta falsa sta più su, perché pesa meno di quella buona
const bilancina=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  cassa(-17,-6,34,7,3,'legno',[2.4,2.2])+cassa(-8,-11,16,7,3,'legno',[2,2])+tr('M0 -10V-48',T.oro[1],4.8)+tr('M-.7 -10V-48',T.oro[0],2.6)+
  tr('M-24 -42L-33 -18M-24 -42L-15 -18M24 -52L15 -28M24 -52L33 -28',T.oro[3],1.5)+tr('M-24 -42Q0 -50 24 -52',T.oro[1],4.8)+tr('M-24 -42.7Q0 -50.7 24 -52.7',T.oro[0],2.6)+palla(0,-50,4.3)+
  cassa(-26,-33,4,6,1.8,'notte',[1.6,1])+cassa(-29,-29,10,11,2.5,'notte',[2,2])+vol('M-36 -19H-12C-13 -10 -35 -10 -36 -19Z','acciaio',{luce:[2,2]})+
  moneta(24,-33.5,6)+vol('M12 -29H36C35 -20 13 -20 12 -29Z','acciaio',{luce:[2,2]}));
// il melo di Newton
const melo=(x,y)=>{const M=[[-20,-48],[-6,-60],[9,-68],[4,-44],[22,-47],[-9,-36]];return vol(`M${x-5} ${y}C${x-3} ${y-14} ${x-5} ${y-26} ${x-3} ${y-40}H${x+5}C${x+4} ${y-26} ${x+3} ${y-14} ${x+7} ${y}Z`,'legno',{luce:[4,0]})+
  vol(el(x,y-62,20)+el(x-17,y-46,15)+el(x+18,y-46,15)+el(x+1,y-42,15),'verde',{luce:[5,5],lampo:[x-9,y-73,7,3.2,-28]})+vol(M.map(([a,b])=>el(x+a,y+b,4.6)).join(''),'corallo',{luce:[1.3,1.3]})+fino(p(M.map(([a,b])=>el(x+a-1.7,y+b-1.8,1.3,1)).join(''),T.corallo[2]))};
S.londra=()=>{
  const // i cantonali: blocchi lunghi e corti lungo uno spigolo; verso 1 = verso destra
    spigolo=(x,y0,y1,verso,l=11)=>{let d='';for(let y=y0,i=0;y<y1-4;y+=12.4,i++){const w=(i%2?l*.6:l)*verso,h=Math.min(9.6,y1-y);d+=`M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`}return d},
    // le finestre ad arco: tutte insieme, una tinta per volta
    archi=(L,k,muro=CAEN)=>{const A=(a,b,c,e)=>L.map(([x,y,w,h])=>arco(x+a,y+b,w+c,h+e)).join('');
      return fino(`<path d="${A(-.5,-.5,7,3.5)}" fill="${muro[3]}" opacity=".42"/>`)+p(A(-3,-3,6,4),'#FFFFFF')+p(A(0,0,0,0),k[1])+p(A(0,2,-2.4,-2),k[0])+fino(tr(L.map(([x,y,w,h])=>`M${f(x+w/2)} ${y}v${h}M${x} ${f(y+h*.56)}h${w}`).join(''),'#FFFFFF',1.8))+
        smusso(L.map(([x,y,w,h])=>`M${f(x-4)} ${f(y+h+1)}h${f(w+8)}v3h${f(-w-8)}z`).join(''),T.bianco[1],2)+smusso(L.map(([x,y,w,h])=>`M${f(x-4)} ${f(y+h+1)}h${f(w+6.2)}v1.2h${f(-w-6.2)}z`).join(''),'#FFFFFF',2)},
    // una torretta quadrata: il muro, i cantonali, la cupoletta che spunta dai merli, il cordone bianco
    quadra=(x,y,w,h,cw,ch,k=CAEN,fine=y+h)=>cassa(x,y,w,h,0,k,[w*.15,0])+fino(p(spigolo(x,y+9,y+h,1,w*.24),k[2])+p(spigolo(x+w,y+9,fine,-1,w*.24),k===CAEN?'#EFE3D8':'#E3D3C2'))+cupola(x+w/2,y-7,cw,ch)+
      vol(merli(x-2,3,(w+4)*.22,(w+4)*.17,y-10,7),k,{luce:[2.4,1.4]})+cassa(x-3.5,y,w+7,6,2.4,'bianco',[w*.14,2.4]),
    TONDO=[...CAEN.slice(0,4),'#EEDCC0'],TONDOD=[...DIETRO.slice(0,4),'#DFCBAE'],
    // la scala di legno: ogni gradino avanza di 10 e scende di 7,6
    RAMPA=`M100 231${R(7,()=>'h10.2v7.6')}V292H156L100 246Z`;
  return{box:[-38,-25,382,329],terra:[153,300,186,8.5],d:
    // la bandiera, dietro
    tr('M140.8 120V-14',T.legno[1],4)+tr('M140 120V-14',T.legno[0],2.2)+vol('M142 -16C152 -22 164 -10 184 -16V12C164 18 152 6 142 12Z','corallo',{luce:[3,3.5],lampo:[154,-11.5,6.5,2.3,-8]})+palla(140,-16,4.4)+
    // le due torrette dietro: quadrata a sinistra, tonda a destra
    quadra(92,89,34,42,31,31,DIETRO)+archi([[104.5,99,9,13]],VETRO,DIETRO)+
    cupola(181,79,37,35)+tonda(`M158 88H204V130H158Z`+corona(181,24.5,78,8,4,[-68,-23,23,68],13),181,24.5,TONDOD)+archi([[176,100,10,13]],VETRO,DIETRO)+
      fascia(181,25,91,6,5)+
    // il muro di facciata con i merli
    vol(merli(66,7,13,9.17,117,12),CAEN,{luce:[2.8,2.5]})+rett(64,130,150,156,0,CAEN[0])+fino(rett(66,135,146,5,0,CAEN[3],.4)+rett(66,140,5,146,0,CAEN[3],.4)+tr('M154 243h9M159 249h9M26 262h8M31 268h8',CAEN[1],2.2))+
    // i contrafforti piatti, le finestre
    p(file([94.2,133.5,172.7].map(x=>[x,135]),11,151),'#E3D1B9')+p(file([94.2,133.5,172.7].map(x=>[x,135]),8.2,151),CAEN[2])+
    archi([[71.5,148,17,32],[150.2,148,17,32],[111,198,17,32],[189.5,198,17,32]],ORO)+archi([[111,148,17,32],[189.5,148,17,32],[150.2,198,17,32]],VETRO)+
    // le due torri d'angolo davanti
    quadra(22,86,44,200,40,38)+quadra(212,86,44,200,40,38,CAEN,130)+archi([[38,100,12,19],[228,100,12,19],[39,152,10,22],[39,202,10,22],[226,152,10,22],[226,202,10,22]],VETRO)+
    cassa(18,129,232,6,2,'bianco',[0,2.5])+cassa(16,274,240,14,3,CAEN,[6,4])+
    // l'abside: mezza torre tonda, alta fino ai merli
    tonda(`M247 128H309V288H247Z`+corona(278,33,117,10,6,[-74,-37,0,37,74],10.5),278,33,TONDO,`<path d="M247 137Q278 125 309 137V143Q278 131 247 143Z" fill="${CAEN[3]}" opacity=".4"/>`+tr('M247 196Q278 188 309 196M247 268Q278 276 309 268',CAEN[3],2.4,.45))+
    archi([[253.5,152,7,25],[273,150,10,27],[295.5,152,6.5,25]],VETRO)+fascia(278,34,132,6,6)+
    // la porta al primo piano e la scala di legno
    vol(arco(69,191,23,38),'bianco',{luce:[2.4,0]})+vol(arco(72.5,194.5,16,34),'notte',{luce:[3,0]})+ell([84.5,219,1.8],T.oro[0])+
    fino(`<path d="M103 244V250.5L159 296.5V285ZM68 232H97V244.5H68Z" fill="${CAEN[3]}" opacity=".4"/>`)+tr('M68 232V288M99 232V288M129 262V288',T.legno[1],5)+vol(RAMPA,'legno',{luce:[0,4]})+casse([0,1,2,3,4,5,6].map(i=>[99+i*10.2,229.5+i*7.6,13,4.4]),1.4,ASSE,[1.2,1.5])+cassa(60,228,44,7,2.5,ASSE,[2,2.5])+
    tr('M64 228V211M101 228V211M135 252V236M169 279V261',T.legno[1],3.4)+tr('M63 211H102L170 261',T.legno[0],3.8)+
    // il prato, il melo, le mele cadute
    vol('M-33 300C-33 289 0 286 40 285C120 281 220 281 280 284.5C316 287 340 291 340 300Q340 304 332 304H-25Q-33 304 -33 300Z','verde',{luce:[3,4]})+
    fino(ciuffo(50,294,.5)+ciuffo(148,297,.55)+p(el(76,297,2.6),'#FFCF3F')+p(el(40,300,2.6)+el(126,300,2.6)+el(238,301,2.6),'#FFFFFF')+p(el(100,299.5,2.6)+el(185,300,2.6),'#FF9DC0')+p([[76,297],[40,300],[126,300],[238,301],[100,299.5],[185,300]].map(([a,b])=>el(a,b,1)).join(''),'#E09A1E'))+
    p(el(1,291.5,14,2.6)+el(214,297.5,23,2.8)+el(306,299,21,2.6)+el(263,300,14,2),T.verde[1],.65)+su(el(17,245,15),rr(22,80,44,206,0),CAEN[3],3.4,2,.4)+melo(-1,291)+fino(tr('M22 293l1.5 -4M-22 294l-1.5 -4',T.legno[3],1.6))+vol(el(22,296,4.6)+el(-22,297,4.6),'corallo',{luce:[1.3,1.3]})+fino(p(el(20.3,294.2,1.3,1)+el(-23.7,295.2,1.3,1),T.corallo[2]))+
    // le monete ancora da controllare
    casse([[250,293.5,17,5.4],[268,295.5,17,5.4]],1.7,'oro',[2.6,1.8])+casse([[251.5,289,17,5.4]],1.7,'oro',[2.6,1.8])+casse([[249.5,284.5,17,5.4]],1.7,'oro',[2.6,1.8])+fino(tr('M254 286.3h5M256 290.8h5M254.5 295.3h5M272.5 297.3h5',T.oro[2],1.6))+
    bilancina(214,297,.95)+corvo(304,298,.98)}};
export default S;
