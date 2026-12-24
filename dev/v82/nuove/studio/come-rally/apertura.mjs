// L'apertura dell'app nello stile di Rally: il disegno del primo avvio e i pezzi della sigla (moneta, libro, le quattro tappe).
//   node apertura.mjs   → riscrive dev/v82/lettura.svg (Rally resta identico, movimenti compresi) e dev/v82/nuove/sigla-disegni.json, che index.mjs mette nella sigla
import {readFileSync,writeFileSync} from 'node:fs';
import {occhiali} from '../../sito/costumi1.js';
import {T,R,f,el,rr,p,tr,ell,g,vol,su,terra,moneta,occhio,tinta,fresco} from '../../sito/mano.js';
const V=new URL('../../../',import.meta.url).pathname,F=V+'lettura.svg';
const BLU=['#6378DE','#4153B8','#97A6F5','#2F3E96'],BLU2=['#5569D0','#384AA8','#8393EC','#2A3786'],CARTA='#FFFBEA',OMBRA='#E8D2A2';
const specchio=x=>g('scale(-1 1)',x),STELLA='M0 -12Q2 -2 10 0Q2 2 0 12Q-2 2 -10 0Q-2 -2 0 -12Z';

/* ---- il primo avvio: Rally legge, una pagina gira, l'idea si accende ---- */
const vecchio=readFileSync(F,'utf8');
const da=vecchio.indexOf('<g transform="translate(196.5 506.601)'),a=vecchio.search(/<g [^>]*class="libro82"/);if(da<0||a<0)throw Error('Non trovo Rally in lettura.svg');
let rally=vecchio.slice(da,a);
// gli occhiali: quelli di prima (con il contorno nero) o quelli già rifatti
const OCC=/<g>\s*<g>\s*<path d="M32 43L46 46[\s\S]*?<ellipse cx="116" cy="45"[^>]*\/>\s*<\/g>\s*<\/g>|<g class="occhiali82">[\s\S]*?<!--\/occhiali--><\/g>/;if(!OCC.test(rally))throw Error('Non trovo gli occhiali');
rally=rally.replace(OCC,()=>'<g class="occhiali82">'+occhiali('notte',15.4)+'<!--/occhiali--></g>');
const pagina=vecchio.match(/<animate [^>]*\/>/)[0],euro=vecchio.match(/<path d="M909 -30Q696[^"]*"/)[0];
const scintille=[[86,200.2,12,.634,1,1],[335,211.1,-12,.547,0,0],[39,358.5,12,.801,1,1],[355,337.8,-12,1.096,0,0],[57,484.5,12,.52,1,0],[291,180.8,-12,.378,0,1],[103,162.9,12,.253,1,0]]
  .map(([x,y,r,k,oro,viva])=>g(`translate(${x} ${y}) rotate(${r}) scale(${k*1.15})`,`<path d="${STELLA}" fill="${oro?'#FFCF3F':'#fff'}"${viva?' class="scintilla82"':''}/>`)).join('');
const fogli=p('M0 1C-15 -27 -69 -38 -99 -37Q-105 -37 -105 -31V-20Q-47 -19 0 4Z',OMBRA)+p('M0 -1Q-23 -35 -93 -43Q-99 -43 -100 -38L-102 -28Q-45 -28 0 -1Z','#F6E7C4')+p('M0 -2Q-34 -42 -91 -46Q-96 -46 -97 -42L-99 -34Q-49 -34 0 -2Z',CARTA);
const piatto='M-103 -27Q-46 -25 0 -2V79Q-46 55 -102 59Q-110 59 -110 51V-20Q-110 -27 -103 -27Z',destro='M103 -27Q46 -25 0 -2V79Q46 55 102 59Q110 59 110 51V-20Q110 -27 103 -27Z',segna='M67 -24Q75 -25 84 -26V19Q84 23 81 20L75.500 14L70 21Q67 23 67 19Z';
const zoccolo=a=>g(`translate(${a<0?-107:107} 17) rotate(${a})`,vol('M-12.500 -2Q-12.500 -11 0 -11Q12.500 -11 12.500 -2V2Q12 10.500 0 10.500Q-12 10.500 -12.500 2Z',['#563C2F','#33231B','#7B5A48'],{luce:[2.2,2.4],lampo:[-4.500,-6.500,4,1.500,-20]}),tr('M.5 3V8.500','#33231B',2.4));
const libro=`<g transform="translate(196.5 419.371)" class="libro82">${fogli}${specchio(fogli)}<path d="M0 -3Q27 -36 91 -44.0l8 13.0Q50 -31 0 2Z" fill="#fff" class="pagina82">${pagina}</path>`+
  vol(destro,BLU2,{luce:[4,4]})+vol(piatto,BLU,{luce:[4,4],lampo:[-84,-15,13,2.6,3]})+vol(rr(-7,-5,14,86,7),BLU2,{luce:[4,2]})+
  tr('M-97 45Q-52 43 -15 58M97 45Q52 43 15 58',BLU[2],2.4,.75)+su(segna,destro,BLU2[3],2,2.4,.5)+vol(segna,'corallo',{luce:[4,1]})+
  su(el(-56,16,20),piatto,BLU[3],3,3,.45)+moneta(-56,16,20,-6)+g('translate(43 14) rotate(-6) scale(.9)',tr('M-21 14L-7 -2L3 5L21 -14M9 -15L22 -16L21 -3','#C98311',6),g('translate(-1 -1.600)',tr('M-21 14L-7 -2L3 5L21 -14M9 -15L22 -16L21 -3','#FFCF3F',5)))+zoccolo(-22)+zoccolo(22)+'</g>';
const vetro='M-13 25C-13 12 -30 8 -30 -10A30 30 0 1 1 30 -10C30 8 13 12 13 25Z';
// la luce sta dietro a Rally, la lampadina davanti: si muovono insieme perché hanno lo stesso nome
const luce=`<g transform="translate(196.5 162.363)" class="lampada82"><g class="luce82">${ell([0,-8,98],'#FFF7B8',.34)}${ell([0,-8,66],'#FFF7B8',.55)}</g></g>`;
const lampada=`<g transform="translate(196.5 162.363)" class="lampada82"><g class="raggi82">`+
  [-110,-73.500,-36.750,0,36.750,73.500,110].map(r=>g(`translate(0 -10) rotate(${r})`,tr('M0 -40v-10','#FFC01E',6))).join('')+'</g>'+
  p(rr(-7,34,14,8,4),T.acciaio[3])+vol(rr(-14,19,28,18,6.500),'acciaio',{luce:[4,3]})+tr('M-10 28.500H10',T.acciaio[3],2.4)+vol(vetro,'luce',{luce:[6,4.500],lampo:[-14,-25,8,4,-42]})+
  g('translate(-.5 6) scale(.0172 -.0172) translate(-682.5 0)',euro+` fill="${T.luce[3]}" stroke="${T.luce[3]}" stroke-width="80" stroke-linejoin="round"/>`)+'</g>';
const coda=vecchio.slice(vecchio.search(/<g transform="translate\(196\.5 641\)">/));
writeFileSync(F,'<svg xmlns="http://www.w3.org/2000/svg" class="lettura82" viewBox="0 0 393 750" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">\n  <circle cx="196.5" cy="332" r="186" fill="#9DEDCF"/>'+
  terra(196.5,515,96,9)+luce+scintille+'\n  '+rally.trimEnd()+'\n  '+fresco(libro)+'\n  '+fresco(lampada)+'\n  '+coda);

/* ---- la sigla: gli stessi gruppi e le stesse misure di prima, perché i movimenti li cercano per nome ---- */
const nome=(c,x)=>`<g class="${c}">${x}</g>`,BORDO=['#EFA92B','#C97F14','#FFD55A','#B96F0F'];
const S={};
S.moneta=g('translate(60 60) scale(1.14) translate(-49.5 -51)',g('rotate(-14 50 50)',vol(el(54,54,38,42),BORDO,{luce:[2,2]}),
  R(9,i=>{const r=(-38+i*20)*Math.PI/180;return tr(`M${f(54+33*Math.cos(r))} ${f(54+38*Math.sin(r))}L${f(54+38*Math.cos(r))} ${f(54+42*Math.sin(r))}`,BORDO[3],2.4)}),
  vol(el(46,48,37,41),'oro',{luce:[4,4],lampo:[29,24,9,3.4,-42]}),tr(el(46,48,29,33),'#F0B429',3),tr('M58 36C50 27 32 33 32 48C32 63 50 69 58 60','#C98311',9),tr('M57 35C49 26.500 31 32 31 47C31 61.500 49 68 57 59','#8A4F06',7)));
S.taglio=vol(rr(-9.500,-47,19,96,8),BORDO,{luce:[6,1]})+tr('M-6 -31h12M-6 -15h12M-6 1h12M-6 17h12M-6 33h12',BORDO[3],2.8);
S.segnalibro=vol('M-11 0H11V46Q11 50 8 47L0 40L-8 47Q-11 50 -11 46Z','corallo',{luce:[4,1]});
{const corpo='M-45 -41C-45 -100 47 -96 47 -42Q47 -14 25 -11V-3Q25 3 14 3Q4 3 3 -3L2 -8H-15L-17 -2Q-18 4 -27 4Q-36 4 -36 -2V-14Q-46 -24 -45 -41Z',or='M-13 0Q-17 -14 -8 -25Q-5 -28 -1 -26Q10 -18 12 -4Z',muso=el(47,-34,14.500,13.500),piede=vol('M-10 -22H10V-3Q10 3 0 3Q-10 3 -10 -3Z',[T.rosa[1],T.rosa[3],T.rosa[0]],{luce:[3,1]});
S.maialino=nome('bank-pig',g('translate(-13 -1)',piede)+g('translate(35 -1)',piede)+nome('curl',tr('M-43 -43C-74 -38 -57 -74 -53 -58Q-51 -49 -67 -52',T.rosa[1],6)+g('translate(-.8 -1)',tr('M-43 -43C-74 -38 -57 -74 -53 -58Q-51 -49 -67 -52',T.rosa[0],3.8)))+
  g('translate(31 -66) rotate(23) scale(1.02)',vol(or,[T.rosa[1],T.rosa[3],T.rosa[0]],{luce:[3,1]}))+vol(corpo,'rosa',{luce:[6,6],lampo:[-24,-66,10,4.500,-38]})+tr('M-13 -76Q3 -80 19 -75',T.rosa[3],6)+nome('penny',moneta(0,0,17,-11))+tr('M-15 -74Q3 -77 21 -73',T.rosa[0],3.2)+
  nome('flop',g('translate(3 -59) rotate(-7)',vol(or,'rosa',{luce:[2.6,2]}),p('M-7 -5Q-9 -14 -4 -19Q3 -15 5 -7Z',T.rosa[1])))+nome('pig-eye',occhio(25,-51,.46))+ell([12,-36,7.500,4.500],'#FF7F68',.35)+vol(muso,'rosino',{luce:[2.6,2.6]})+ell([42.500,-34,2.300,4],T.rosa[3])+ell([51.500,-34,2.300,4],T.rosa[3])+tr('M13 -26Q17 -21 23 -24',T.rosa[3],2.800))}
S.titolo=g('rotate(6)',vol(rr(-54,-73,108,67,10),'avorio',{luce:[4,4]}),vol(rr(-46,-65,92,51,6),'vetro',{luce:[3,3]}),tr('M-34 -51H4M-34 -40H-9M-34 -29H-17',T.azzurro[1],5),tr('M17 -53H33',T.azzurro[0],5),
  g('translate(22 -26)',nome('seal',vol('M-11 0L-17 28Q-17 32 -13 30L0 23L12 30Q16 31 15 27L10 -1Z','corallo',{luce:[3,1]})+moneta(0,0,18,-6))));
S.bilancio=g('rotate(-7)',vol(rr(-46,-92,72,90,9),'bianco',{luce:[4,4]}),vol(rr(-37,-82,54,15,5),'menta',{luce:[2.4,2.4]}),tr('M-33 -54H-18M-33 -42H-18M-33 -30H-18M-33 -18H-18',T.azzurro[0],4.6),tr('M-6 -54H13M-6 -42H8M-6 -30H13M-6 -18H4',T.azzurro[1],4.6))+
  nome('inspect',tr('M13 14L33 34',T.arancio[1],12)+g('translate(-1.200 -1.500)',tr('M14 15L33 34',T.arancio[0],8))+vol(el(0,0,25),'oro',{luce:[3,3]})+vol(el(0,0,18),'vetro',{luce:[-2.400,-2.400]})+tr('M-9 7L-3 -1L1 3L9 -7',T.mare[1],4)+tr('M-13 -4Q-10 -11 -4 -13','#fff',3.200));
S.portafoglio=tr(rr(-17,-85,34,30,9),T.oro[1],9)+g('translate(-1.200 -1.500)',tr(rr(-17,-85,34,30,9),T.oro[0],6))+vol(rr(-54,-68,108,68,12),'azzurro',{luce:[4,4]})+vol(rr(-54,-68,108,33,12),['#A9D3FF','#7DBBFB','#D6EAFF'],{luce:[3,3],lampo:[-36,-59,9,2.600,-6]})+
  [-34,34].map(x=>vol(rr(x-6.500,-44,13,18,4.500),'oro',{luce:[2.400,2.400]})).join('')+g('translate(0 -29)',ell([1,2.500,25],T.azzurro[3],.35),nome('asset-mix',p(el(0,0,24.500),T.menta[0])+p('M0 0V-24.500A24.500 24.500 0 0 1 24.500 0Z',T.oro[0])+p('M0 0H24.500A24.500 24.500 0 0 1 -12.250 21.218Z',T.corallo[0])+tr('M0 0V-24.500M0 0H24.500M0 0L-12.250 21.218','#fff',2.200)+p(el(0,0,7.500),'#fff')));
S.numero=vol(el(0,1,17.500,17),'oro',{luce:[2.800,3],lampo:[-6.500,-7,4.500,2,-34]});
S.partenza=vol(el(0,0,10,8),'bianco',{luce:[1.600,1.800]})+p(el(0,-.3,5.600,4.600),'#FFC01E');
S.anelloDietro=p(el(0,0,99,14),T.menta[1])+p(el(0,1,88,9),'#17664C');
S.anelloDavanti=vol('M-99 -1H99C99 21 -99 21 -99 -1Z','menta',{luce:[3,3.600]})+tr('M-80 9Q-50 14.500 -14 15',T.menta[2],3);
for(const k in S)S[k]=fresco(S[k]).replace(/(\d)\.?0+(?=[^\d.])/g,(m,d)=>m.includes('.')?d:m);
writeFileSync(V+'nuove/sigla-disegni.json',JSON.stringify(S,null,1)+'\n');
console.log('lettura.svg',(readFileSync(F).length/1024).toFixed(1)+' KB · sigla',(JSON.stringify(S).length/1024).toFixed(1)+' KB');
