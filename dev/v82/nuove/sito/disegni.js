// I disegni e le leve fatti a mano per le prime sette lezioni. Le lezioni nuove usano le figure di motore.js.
export const num=(n,d=0,m=d)=>n.toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:m,useGrouping:true});
export const eur=(n,d=2)=>num(n,d)+'\u00a0€';
export const N=x=>{const t=1/(1+.2316419*Math.abs(x)),p=.3989422804014327*Math.exp(-x*x/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>0?1-p:p};
export const bs=(S,K,r,s,T)=>{const a=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),b=a-s*Math.sqrt(T);return S*N(a)-K*Math.exp(-r*T)*N(b)};
const crr=(S,K,r,s,T,n)=>{const dt=T/n,u=Math.exp(s*Math.sqrt(dt)),d=1/u,R=Math.exp(r*dt),q=(R-d)/(u-d);
  let v=Array.from({length:n+1},(_,j)=>Math.max(S*u**j*d**(n-j)-K,0));
  for(let i=n;i>0;i--)v=Array.from({length:i},(_,j)=>(q*v[j+1]+(1-q)*v[j])/R);return v[0]};
const CALL=bs(100,100,.05,.2,1);

// disegni: sempre su fondo chiaro, con i colori dell'app e la materia delle altre figure
import {sfuma,url,tono,blocco,barra as lingotto,palla,tubo,piano,nodo} from './materia.js';
const G='#ffda48',M='#85eabe',A='#8fc5ff',L='#cebcff',C='#ffab8a',B='#191b21';
const sv=(w,h,b,lab)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}"><g stroke="${B}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">${sfuma(b)}</g></svg>`;
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" stroke="none" ${o}>${t}</text>`;
const fine='text-anchor="end"',mezzo='text-anchor="middle"',tenue='style="font-weight:560;fill:#4b5670"';

const tazzine=n=>{let b='';
  for(let i=0;i<100;i++){const on=i<n;b+=`<g transform="translate(${5+(i%10)*30} ${5+Math.floor(i/10)*24})" stroke="${on?B:'#b0c1d6'}" stroke-width="1.8" ${on?'':'stroke-dasharray="2.4 3"'}>${on?`<ellipse cx="9.500" cy="18.500" rx="11" ry="2.600" fill="#dbe6f5" stroke-width="1.400"/><path d="M18 5.500c7-2 7 8 0 8" stroke-width="4.400"/><path d="M18 5.500c7-2 7 8 0 8" stroke="#fff" stroke-width="1.600"/><path d="M1 4v7q0 7 8 7h2q7 0 7-7V4z" fill="${url('v','#ffffff')}"/><path d="M1.500 9.500h16.200l-.4 3.200H1.800z" fill="${M}" stroke="none"/><ellipse cx="9.500" cy="4" rx="8.500" ry="3" fill="#fff"/><ellipse cx="9.500" cy="4.300" rx="6.600" ry="2" fill="#a65c29" stroke="none"/><path d="M5.500 3.900q3-1.300 6-.7" stroke="#e0a36c" stroke-width="1"/>`:'<path d="M18 5c7-2 7 8 0 8"/><path d="M1 4v7q0 7 8 7h2q7 0 7-7V4z" fill="#fff"/><path d="M1 4h17"/>'}</g>`}
  return sv(302,244,b,`${n} tazzine piene su 100`)};
const cartellino=()=>{const r=(y,p,v,lab)=>{const w=p*2.5,t=v*2.5;return`<g data-r="${y>100?3:y>50?2:1}">`+tx(5,y,lab,tenue)+(v?`<path d="M${11+w} ${y+8.700}h${t-7}v27h${7-t}" fill="#fff4ef" stroke="#c98a72" stroke-width="1.800" stroke-dasharray="4 4.500"/>`:'')+lingotto(4,y+13,w,27,M,{d:8})+tx(16,y+32,p+' €')+(v?tx(4+w+t+9,y+28,'−'+v+' €'):'')+'</g>'};
  return sv(310,196,r(16,100,0,'prezzo pieno')+r(80,80,20,'dopo il primo sconto')+r(144,72,8,'alla cassa'),'Il prezzo passa da 100 a 80 e poi a 72 euro')};
const barre=()=>{const k=184/55.125;return sv(316,136,[[50,0,'50 €'],[50,2.5,'52,50 €'],[50,5.125,'55,13 €']].map(([a,b,v],i)=>{const y=6+i*44;
  return`<g data-r="${i+1}">`+tx(2,y+22,'Anno '+(i+1))+lingotto(60,y+5,a*k,28,A,{d:8,fine:!b})+(b?lingotto(60+a*k,y+5,b*k,28,G,{d:8}):'')+tx(60+(a+b)*k+15,y+23,v)+'</g>'}).join(''),'Interessi dei primi tre anni: 50, 52,50 e 55,13 euro')};
const cubo=(x,y,c)=>blocco(x,y,18,17,c,6);
const carro=(x,fuori)=>`<g transform="translate(${x} 34)">${[[36,38],[56,38],[76,38],[41,11],[61,11]].map(([a,b],i)=>cubo(a,b,[M,G,A,L,C][i])).join('')}${fuori?cubo(116,69,C):cubo(81,11,C)}<path d="M4 6h15l15 62h70M22 20h96l-11 40H32M50 20l5 40M79 20l1 40M106 20l-4 40M27 40h85" stroke-width="5.600"/><path d="M4 6h15l15 62h70M22 20h96l-11 40H32M50 20l5 40M79 20l1 40M106 20l-4 40M27 40h85" stroke="#c9d6ea" stroke-width="2.200"/>${palla(46,79,7.500,'#5a6a86')}${palla(93,79,7.500,'#5a6a86')}</g>`;
const carrelli=()=>sv(330,214,'<g data-r="1">'+tx(8,20,'Conto A')+carro(0,false)+tx(8,148,'hai 102 €')+tx(8,168,'il carrello costa 101 €',tenue)+tx(8,194,'avanza 1 €')+'</g>'
  +'<path d="M165 8v198" stroke-width="1.4" stroke-dasharray="4 5"/><g data-r="2">'+tx(180,20,'Conto B')+carro(172,true)+tx(180,148,'hai 105 €')+tx(180,168,'il carrello costa 106 €',tenue)+tx(180,194,'manca 1 €')+'</g>','Con il conto A il carrello si riempie e avanza un euro. Con il conto B manca un euro e un pacco resta fuori');
const strade=()=>sv(340,186,`<path d="M62 92 164 40M62 92l102 52" stroke-width="8"/><path d="M62 92 164 40M62 92l102 52" stroke="#dfe5ef" stroke-width="4"/>`+[[40,92,'100 €',G],[186,38,'120 €',M],[186,146,'80 €',C]].map(([x,y,t,c])=>nodo(x-30,y-17,60,34,c,17)+tx(x,y+5,t,mezzo)).join('')
  +tx(228,34,'la compri a 100 €')+tx(228,53,'risparmi 20 €',tenue)+tx(228,142,'non la compri')+tx(228,161,'0 €',tenue),'La bici parte da 100 euro e può salire a 120 o scendere a 80');
const curva=S=>{const X=s=>30+(s-60)/80*286,Y=v=>178-v/45*160;let d='';for(let s=60;s<=140;s+=2)d+=(d?'L':'M')+X(s).toFixed(1)+' '+Y(bs(s,100,.05,.2,1)).toFixed(1);const v=bs(S,100,.05,.2,1);
  return sv(330,214,`<path d="${d}L${X(140)} ${Y(0)}L${X(60)} ${Y(0)}z" fill="${url('a',L)}" stroke="none"/>${piano(28,322,178)}${tubo(d,L)}<path d="M${X(S)} 178V${Y(v)}" stroke-dasharray="4 5" stroke-width="1.6"/>${palla(X(S),Y(v),9,G)}`
   +[80,100,120].map(s=>tx(X(s),196,s+' €',mezzo+' '+tenue)).join('')+tx(X(S)-13,Y(v)-9,eur(v),fine)+tx(30,18,'quanto vale il diritto',tenue)+tx(320,211,'prezzo della bici',fine+' '+tenue),`Con la bici a ${num(S)} euro il diritto vale ${num(v,2)} euro`)};
const albero=()=>{let b='';[[1,58,'un bivio','12,16 €'],[2,166,'due bivi','9,54 €'],[4,274,'quattro bivi','9,97 €']].forEach(([n,cx,t,v])=>{const w=84/n,q=[0,34,28,0,17][n],x0=cx-42,P=(i,j)=>[x0+i*w,80-(i-2*j)*q];
   for(let i=0;i<n;i++)for(let j=0;j<=i;j++){const p=P(i,j);for(const e of[P(i+1,j),P(i+1,j+1)])b+=`<path d="M${p}L${e}" stroke-width="${n>2?3.600:5}"/><path d="M${p}L${e}" stroke="#dfe5ef" stroke-width="${n>2?1.400:2.200}"/>`}
   for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){const p=P(i,j);b+=palla(p[0],p[1],n===4?5:7,i===n?M:i?'#ffffff':G,1.700)}
   b+=tx(cx,184,t,mezzo+' '+tenue)+tx(cx,203,v,mezzo)});return sv(332,210,b,'Con un bivio il diritto vale 12,16 euro, con due 9,54, con quattro 9,97')};
const pacco=g=>{const q=g/500,h=118*q;return sv(300,196,`<path d="M52 34h84l8 14v132a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8V48z" fill="${url('v','#ffffff')}"/><path d="M46 ${186-h}h96v${h-6}a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6z" fill="${url('v','#a9714b')}"/>${Array.from({length:Math.floor(h/15)},(_,r)=>Array.from({length:6},(_,i)=>`<ellipse cx="${55+i*15.600+(r%2?5:0)}" cy="${179-r*15}" rx="5.200" ry="3.600" fill="#7c4a2b" stroke="none" transform="rotate(${(i*47+r*31)%70-35} ${55+i*15.600+(r%2?5:0)} ${179-r*15})"/>`).join('')).join('')}<path d="M44 48h100M52 34v-9h84v9" /><path d="M52 34v-9h84v9z" fill="${G}"/><path d="M56 60v112" stroke="#fff" stroke-opacity=".65" stroke-width="5"/>`+tx(94,16,num(g)+' g',mezzo)
   +`<path d="M176 67h84l16 18-16 18h-84z" fill="${tono(G,-.35)}"/><path d="M176 62h84l16 18-16 18h-84z" fill="${url('o',G)}"/><circle cx="262" cy="80" r="3.600" fill="#fff" stroke-width="1.600"/>`+tx(217,85,'6 €',mezzo)+tx(176,130,'al chilo',tenue)+`<text x="176" y="156" stroke="none" style="font-size:22px">${eur(6000/g)}</text>`,`Pacco da ${g} grammi a 6 euro, cioè ${num(6000/g,2)} euro al chilo`)};
const composto=n=>{let b=piano(2,314,186);for(let i=1;i<=30;i++){const k=172/4322,x=6+(i-1)*10.2,y1=1000*k,y2=50*i*k,y3=(1000*1.05**i-1000-50*i)*k,o=i<=n?1:.14;
   b+=`<g opacity="${o}" stroke-width="1">${blocco(x,186-y1,7.600,y1,M,2,false)+blocco(x,186-y1-y2,7.600,y2,A,2,i<2)+(i>1?blocco(x,186-y1-y2-y3,7.600,y3,G,2):'')}</g>`}
   return sv(316,206,b+tx(6,203,'anno 1',tenue)+tx(312,203,'anno 30',fine+' '+tenue),`Dopo ${n} anni il conto arriva a ${num(1000*1.05**n)} euro`)};
const ventaglio=s=>{const Y=p=>100-Math.log(p/100)*150,su=100*Math.exp(s),giu=100*Math.exp(-s);
   return sv(330,206,`<path d="M34 100 262 ${Y(su)}V100z" fill="${url('o',M)}"/><path d="M34 100h228V${Y(giu)}z" fill="${url('o','#dfe5ef')}"/><path d="M20 100h242" stroke-dasharray="4 5" stroke-width="1.6"/>${tubo(`M34 100 262 ${Y(su)}`,M,3.600)}${tubo(`M34 100 262 ${Y(giu)}`,'#c3cddd',3.600)}${palla(34,100,9,G)}`+tx(4,84,'100 €')+tx(270,Y(su)+5,num(su)+' €')+tx(270,Y(giu)+5,num(giu)+' €')+tx(4,196,'oggi',tenue)+tx(262,196,'tra un anno',fine+' '+tenue),`Il prezzo tra un anno sta quasi sempre tra ${num(giu)} e ${num(su)} euro`)};
const bivi=(ix,V)=>{const X=i=>34+i*34.5,Y=v=>174-(v-9.2)/3.3*156;let l='',b=`<path d="M22 ${Y(CALL)}h292" stroke="#46a37f" stroke-width="2.4" stroke-dasharray="6 5"/>`+tx(314,Y(CALL)-8,'10,45',fine);
   for(let i=0;i<=ix;i++)l+=(l?'L':'M')+X(i)+' '+Y(crr(100,100,.05,.2,1,V[i]));b+=tubo(l,A,4);
   for(let i=0;i<=ix;i++)b+=palla(X(i),Y(crr(100,100,.05,.2,1,V[i])),i===ix?9:6,i===ix?G:'#ffffff');
   return sv(330,204,b+V.map((n,i)=>tx(X(i),198,n,mezzo+(i===ix?'':' '+tenue))).join(''),`Con ${V[ix]} bivi il diritto vale ${num(crr(100,100,.05,.2,1,V[ix]),2)} euro`)};

export const LEG={barre:[[A,'dai 1.000 €'],[G,'dagli interessi di prima']]};
export const FIG={tazzine:f=>tazzine(f.restano,true),cartellino,barre,carrelli,strade,curva:()=>curva(100),albero};

// le leve: che cosa si vede e quando l'obiettivo è raggiunto
export const LEVE={
  caffe:n=>({f:tazzine(Math.floor(100/1.03**n)),v:[['Un caffè costa',eur(1.03**n)],['Ne compri',num(Math.floor(100/1.03**n))]],ok:Math.floor(100/1.03**n)<50,o:n===1?'1 anno':n+' anni'}),
  pacco:g=>({f:pacco(g),v:[['Paghi',eur(6,0)],['Al chilo',eur(6000/g)]],ok:g===400,o:g+' g'}),
  composto:n=>{const a=50*n,b=1000*1.05**n-1000-a;return{f:composto(n),v:[['I soldi messi',eur(1000,0)],['Interessi su quelli',eur(a,0)],['Interessi sugli interessi',eur(b,0)]],ok:b>a,o:n===1?'1 anno':n+' anni',leg:[[M,'i soldi messi'],[A,'interessi su quelli'],[G,'interessi sugli interessi']]}},
  balla:s=>{const c=bs(100,100,.05,s/100,1);return{f:ventaglio(s/100),v:[['Il diritto vale',eur(c)]],ok:c>14,o:s+'%',nota:'Circa due volte su tre la bici finisce dentro il ventaglio. La parte verde la sfrutti, quella grigia la ignori.'}},
  bici:s=>{const c=bs(s,100,.05,.2,1),d=c-CALL;return{f:curva(s),v:[['Il diritto vale',eur(c)],['Rispetto a prima',(d>.004?'+':d<-.004?'−':'')+eur(Math.abs(d))]],ok:c<CALL/2,o:s+' €'}},
  bivi:(n,ix,V)=>{const c=crr(100,100,.05,.2,1,n),e=Math.abs(c-CALL);return{f:bivi(ix,V),v:[['Il diritto vale',eur(c)],['Differenza da 10,45',num(e*100)+' cent']],ok:e<.05,o:n===1?'1 bivio':n+' bivi'}}
};
