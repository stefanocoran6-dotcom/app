// La zecca: come si batte una moneta da collezione con la mano di Rally.
// Una moneta = una forma (un tracciato qualsiasi), una materia, una figura in rilievo, uno stato di conservazione.
// Faccia: orlo rialzato → campo incavato (metallo, o smalto quando è «fior di conio») → figura in rilievo con la sua ombra.
import {f,R,T,rr,el,p,tr,ell,g,dentro,vol,terra,svg,mesci,ombra,lampo,tinta} from '../../../sito/mano.js';
import {LETTERE} from '../../come-rally/lettere.mjs';
export * from '../../../sito/mano.js';

/* ---- le materie. orlo: [luce, ombra, lampo, segno] · campo: [luce, ombra (il lato all'ombra dell'orlo), striscia di luce] · ril: il rilievo [luce, ombra, lampo, segno] · taglio: [luce, ombra] lo spessore ---- */
export const MATERIE={
  oro:       {orlo:['#FFCF3F','#DF971C','#FFF3B8','#A86E0E'],campo:['#F6B62E','#CF8716','#FFCB52'],ril:['#FFDC63','#DD951B','#FFF6C8','#9C630B'],taglio:['#D58E18','#A9680C']},
  elettro:   {orlo:['#F5DF92','#CDA94C','#FFF8D6','#8E6F22'],campo:['#E6C869','#B99339','#F1DA8B'],ril:['#FFEDB0','#CBA548','#FFFBE6','#7E611A'],taglio:['#C49E42','#97762A']},
  argento:   {orlo:['#D9E1F1','#98A6C8','#FFFFFF','#5E6D97'],campo:['#B9C5DD','#8492B7','#CBD5E8'],ril:['#F1F5FD','#A0AED0','#FFFFFF','#56658F'],taglio:['#8A98BC','#626F98']},
  bronzo:    {orlo:['#E29A5E','#A9612F','#FFD0A4','#6E3A17'],campo:['#CB7F45','#965326','#DA9257'],ril:['#F4B27C','#A9602D','#FFDDBD','#65340F'],taglio:['#9A5628','#6F3A17']},
  rame:      {orlo:['#F5936C','#C25B3A','#FFCDB4','#84341D'],campo:['#E07C55','#AF4C2E','#EE9270'],ril:['#FFAE8C','#C0583A','#FFDCCB','#7A2E18'],taglio:['#AE4F31','#7E321C']},
  pietra:    {orlo:['#E4DEEA','#ACA2C2','#FBF9FE','#776C98'],campo:['#CDC5DA','#998FB3','#DAD3E4'],ril:['#F2EEF6','#ABA0C1','#FFFFFF','#6F6490'],taglio:['#978CB0','#6F6489']},
  porcellana:{orlo:['#B5654A','#7E3D2A','#DF9A80','#4F2117'],campo:['#9C5039','#6C3121','#B0634A'],ril:['#D98A6C','#87432E','#F6BDA3','#4A1D13'],taglio:['#74372600'.slice(0,7),'#4F2117']},
  ottone:    {orlo:['#EBC062','#B98630','#FFE9B4','#7A5312'],campo:['#D6A546','#A37224','#E4B75C'],ril:['#FBD98A','#B8842D','#FFF2CF','#70490D'],taglio:['#A97726','#7A5312']}};
// lo smalto del «fior di conio»: un colore dell'app che riempie il campo e fa staccare il metallo
export const SMALTI={notte:['#3B4283','#262B5C','#4A529A'],mare:['#3C93DC','#2468AE','#55A6E9'],corallo:['#F56D58','#C44736','#FF8773'],bosco:['#2FA57C','#1C755A','#43B98F'],viola:['#7D5FD6','#5638A8','#9277E4'],rosa:['#F0789A','#C14C72','#FA93AF'],notteverde:['#1F6F6B','#124B49','#2B8580'],sole:['#FFC43A','#DD8F17','#FFD566'],vino:['#97344F','#691F35','#AC4863'],cielo:['#79BDF7','#4B8ED6','#93CCFB'],menta:['#5AD3A8','#33A47F','#76DFBA'],pesca:['#FF9F78','#DB7350','#FFB796'],crema:['#F7E3BC','#D8B981','#FDEFD3']};

/* ---- gli stati di conservazione, come li scrivono i collezionisti ---- */
export const STATI=['MB','SPL','FDC'];
const consuma=m=>{const v=(a,b,q)=>mesci(a,b,q),fango='#8B7A66';return{orlo:[v(m.orlo[0],fango,.34),v(m.orlo[1],fango,.4),v(m.orlo[0],fango,.12),v(m.orlo[3],fango,.25)],campo:[v(m.campo[0],fango,.42),v(m.campo[1],fango,.42),v(m.campo[0],fango,.36)],ril:[v(m.ril[0],fango,.36),v(m.campo[1],fango,.3),v(m.ril[0],fango,.2),v(m.ril[3],fango,.35)],taglio:[v(m.taglio[0],fango,.4),v(m.taglio[1],fango,.35)]}};

/* ---- le forme: fk(k) = la stessa forma, un po' più piccola. Il raggio di riferimento è 100, il centro 0,0 ---- */
const polare=(fn,n=64)=>k=>{const P=R(1,()=>'')||Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=fn(a)*100*k;return[Math.sin(a)*r,-Math.cos(a)*r]});let d=`M${f((P[0][0]+P[n-1][0])/2)} ${f((P[0][1]+P[n-1][1])/2)}`;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];d+=`Q${f(a[0])} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`}return d+'Z'};
export const FORME={
  tonda:k=>el(0,0,100*k),
  // battuta a mano: quasi tonda, con due o tre gobbe. s = il seme, quanto = quanto è storta
  aMano:(s=1,quanto=.035)=>polare(a=>.965+quanto*Math.sin(a*2+s)+quanto*.7*Math.sin(a*3+s*2.7)+quanto*.35*Math.sin(a*5+s*1.3)),
  ovale:(w,h)=>k=>el(0,0,w-(1-k)*100,h-(1-k)*100),
  lastra:(w,h,r=12)=>k=>{const i=(1-k)*100;return rr(-w+i,-h+i,2*(w-i),2*(h-i),Math.max(3,r-i*.4))},
  smerlata:(n=12,alto=.05)=>polare(a=>.965+alto*Math.cos(a*n),n*8),
  poli:(n,giro=0,tondo=.5)=>polare(a=>{const u=2*Math.PI/n,b=((a+giro)%u+u)%u-u/2,r=Math.cos(u/2)/Math.cos(b);return r*(1-tondo)+tondo*Math.min(1,r*1.02)},n*12),
  polare};

/* ---- le lettere in giro lungo l'orlo. da: il centro della scritta in gradi (0 = in alto, 90 = a destra); dentro: true se si leggono in basso, coi piedi verso l'orlo ---- */
export const giro=(t,raggio,corpo,da=0,k='#000',{sotto=false,aria=1.17}={})=>{const w=c=>((LETTERE[c]??LETTERE['?'])[0])*corpo/1000*aria,tot=[...t].reduce((s,c)=>s+w(c),0);let a=da-(sotto?-1:1)*tot/2/raggio*180/Math.PI;
  return[...t].map(c=>{const m=w(c)/raggio*180/Math.PI*(sotto?-1:1),q=a+m/2;a+=m;const d=(LETTERE[c]??LETTERE['?'])[1];if(!d)return'';const x=Math.sin(q*Math.PI/180)*raggio,y=-Math.cos(q*Math.PI/180)*raggio;return`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(q+(sotto?180:0))}) scale(${f(corpo/1000)}) translate(${-(LETTERE[c][0]/2)} ${sotto?330:330})" fill="${k}"><path d="${d}"/></g>`}).join('')};
// una scritta in rilievo: prima l'ombra, poi la luce. fn(colore) restituisce la scritta
export const incisa=(m,fn,dx=1.6,dy=1.6)=>`<g transform="translate(${dx} ${dy})">${fn(m.ombraCampo)}</g>`+fn(m.ril[0]);
// le lettere dritte, per le facce che le vogliono in riga
export const riga=(x,y,t,corpo,k)=>{let a=0;const q=corpo/1000,L=[...t].reduce((s,c)=>s+(LETTERE[c]??LETTERE['?'])[0],0)*q;return`<g transform="translate(${f(x-L/2)} ${f(y)}) scale(${f(q)})" fill="${k}">${[...t].map(c=>{const[w,d]=LETTERE[c]??LETTERE['?'],s=d?`<path${a?` transform="translate(${a} 0)"`:''} d="${d}"/>`:'';a+=w;return s}).join('')}</g>`};

/* ---- il rilievo: un volume di metallo con l'ombra che cade sul campo ---- */
export const ril=(m,d,o={})=>`<path d="${d}" transform="translate(${o.dx??3.4} ${o.dy??3.4})" fill="${m.ombraCampo}"/>`+vol(d,o.t??m.ril,{luce:o.luce??[3.2,3.2],lampo:o.lampo,poi:o.poi??''});
// un segno inciso nel rilievo (una piega, una penna): scuro con il filo di luce sotto
export const solco=(m,d,w=2.2)=>`<path d="${d}" transform="translate(.9 1.1)" fill="none" stroke="${m.ril[2]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`+tr(d,m.ril[1],w);

/* ---- la moneta intera ----
   forma: fk · materia: nome · figura: m=>svg (dentro un raggio di circa 74 se c'è una scritta, 84 senza) · orlo: quanto è largo (in centesimi)
   perline: quante (0 = niente) · foro: tracciato bucato (il quadrato delle cinesi) · smalto: nome · stato: MB, SPL, FDC · taglio: «zigrinato» | «liscio» */
let N=0;
export function conia({forma=FORME.tonda,materia='oro',figura=()=>'',orlo=10,perline=0,rPerline,foro,smalto='notte',stato='FDC',taglio='zigrinato',spesso=[11,8],senzaTerra,campoLibero,lucido,ombraTerra=[4,112,84,8]}={}){
  const base=MATERIE[materia],M=stato==='MB'?consuma(base):base,s=stato==='FDC'&&smalto?SMALTI[smalto]:null,campo=s??M.campo,m={...M,campo,ombraCampo:campo[1],stato,smaltata:!!s};
  const D=forma(1),I=forma(1-orlo/100),[sx,sy]=spesso,k='z'+(++N)+'_',buco=foro?`<mask id="${k}m" maskUnits="userSpaceOnUse" x="-220" y="-220" width="440" height="440"><rect x="-220" y="-220" width="440" height="440" fill="#fff"/><path d="${foro}" fill="#000"/></mask>`:'',passi=Math.max(sx,sy);
  // lo spessore: la stessa forma ripetuta in diagonale, dal fondo alla faccia
  const corpo=Array.from({length:passi},(_,i)=>{const q=1-i/passi;return`<path d="${D}" transform="translate(${f(sx*q)} ${f(sy*q)})" fill="${i<2?M.taglio[1]:M.taglio[0]}"/>`}).join('');
  const zig=taglio==='zigrinato'?R(46,i=>{const a=(28+i*3.6)*Math.PI/180;return`M${f(Math.sin(a)*100)} ${f(-Math.cos(a)*100)}l${sx} ${sy}`}):'';
  const faccia=vol(D,M.orlo,{luce:[2.8,2.8]})+
    // il labbro interno in basso a destra prende luce, quello in alto a sinistra fa ombra
    `<path d="${I}" transform="translate(1.9 1.9)" fill="${stato==='MB'?M.orlo[0]:M.orlo[2]}"/>`+p(I,campo[1])+dentro(I,`<path d="${I}" transform="translate(4.6 4.6)" fill="${campo[0]}"/>`,
      stato==='MB'||campoLibero?'':`<path d="M-150 40L40 -150H92L-150 92ZM-150 108L108 -150H122L-150 122Z" fill="${campo[2]}"/>`)+
    (perline?R(perline,i=>{const a=i/perline*Math.PI*2,r=rPerline??(100-orlo-6.5),x=Math.sin(a)*r,y=-Math.cos(a)*r;return`<circle cx="${f(x+1.1)}" cy="${f(y+1.1)}" r="2.7" fill="${campo[1]}"/><circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="${M.ril[0]}"/>`}):'')+
    figura(m)+
    // il lampo sull'orlo
    (stato==='MB'||lucido===false?'':dentro(D,tr(lucido??R(1,()=>`M${f(-Math.sin(1.05)*(100-orlo/2))} ${f(-Math.cos(1.05)*(100-orlo/2))}A${100-orlo/2} ${100-orlo/2} 0 0 1 ${f(-Math.sin(.42)*(100-orlo/2))} ${f(-Math.cos(.42)*(100-orlo/2))}`),M.orlo[2],Math.min(4.4,orlo*.42))));
  const vecchia=stato==='MB'?dentro(D,ell([-46,58,26,15,-30],M.campo[1],.35),ell([52,-44,20,12,30],M.campo[1],.3),ell([60,40,9,6],M.campo[1],.4),tr('M-60 -22l26 9M22 66l20 -8M-8 -78l10 5',M.orlo[2],1.6,.7)):'';
  return{m,D,foro,faccia:faccia+vecchia,taglio:M.taglio,d:(senzaTerra?'':terra(...ombraTerra))+buco+`<g${foro?` mask="url(#${k}m)"`:''}>${corpo}${zig?tr(zig,M.taglio[1],1.7,.8):''}${faccia}${vecchia}</g>`+(foro?dentro(foro,`<path d="M-300 -300H300V300H-300Z${foro}" fill-rule="evenodd" transform="translate(${f(sx*.9)} ${f(sy*.9)})" fill="${M.taglio[1]}"/>`):'')}}
// la stellina di luce: solo sulle più belle
export const brillio=(x,y,r=13,k='#fff')=>`<path d="M${x} ${y-r}Q${f(x+r*.14)} ${f(y-r*.14)} ${x+r} ${y}Q${f(x+r*.14)} ${f(y+r*.14)} ${x} ${y+r}Q${f(x-r*.14)} ${f(y+r*.14)} ${x-r} ${y}Q${f(x-r*.14)} ${f(y-r*.14)} ${x} ${y-r}Z" fill="${k}"/>`;
export const BOX=[-122,-122,248,246];
export const monetaSvg=(o,{brilla=o.stato!=='MB'&&o.stato!=='SPL',box=BOX}={})=>{const c=conia(o);return svg(box.join(' '),c.d+(brilla?(o.stelle??[[-66,-70,16],[74,-88,8]]).map(x=>brillio(...x)).join(''):''))};
