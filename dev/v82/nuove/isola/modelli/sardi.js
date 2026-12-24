// La zecca di Sardi. L'isola è una moneta appoggiata sul mare: davanti la zecca (Ba1), dietro il mercato (Ba2), al centro il maglio.
// Un posto ogni 24 gradi. Dentro un posto: x va a destra di chi guarda, z va verso chi guarda, y in alto.
// Z(n) dice in che ordine si accendono i pezzi del posto, P(nome) quali si muovono.
import {T,INK,D,PI,ORO,ORO2,PIETRA,PIETRA2,LEGNO,SCURO,NERO,COTTO,CANNA,M,at,G,R,S,Z,P,nota,terra,caso,mescola,box,cyl,sfe,cono,toro,estr,poligono,prisma,lathe,griglia,tubo,tronco,pir,roccia,arco,cupola,colonna,gradini,fiamma,
 cipresso,ulivo,pino,palma,cespuglio,ciuffo,omino,soldato,pila,lingotti,sacco,cassa,cesta,anfora,lydion,bilancia,tenda,bancarella,bandiera,dado,cammello,cavallo,leone,toroOro,barca} from './forme3d.js';

export const RAGGIO=8.4,POSTO=5.25,LUCERNE=6.52,STRADA=7.04,PASSO=24*D;
export const bordo=a=>RAGGIO*(.972+.030*Math.sin(a*2+.6)+.022*Math.sin(a*3+1.9));   // la moneta battuta a mano non è mai tonda
export const MURO='#f2cf9a',ARGILLA='#dd8f60',ARGILLA2='#b9683f',ERBA='#c9d884',ERBA2='#b3cc72',SABBIA='#ffe2a6';

/* ---------- il terreno ---------- */
function isola(){
  const N=120,sag=k=>poligono(R(N,i=>{const a=i/N*PI*2,r=bordo(a)*k;return[Math.sin(a)*r,-Math.cos(a)*r]})),piano=(k,h,c,y,o={})=>at(estr(sag(k),h,c,0,0,0,{b:0,...o}),0,y,0,-PI/2);
  let giro=0;const tacche=[];for(let i=0;i<360;i++)giro+=bordo(i*D)*D;const n=Math.round(giro/.44);for(let i=0;i<n;i++){const a=i/n*PI*2;tacche.push(at(box(.15,.62,.1,'#d99a1c',0,0,0,{no:1,r:0}),Math.sin(a)*bordo(a)*1.006,-.86,Math.cos(a)*bordo(a)*1.006,0,a))}
  const g=G(nota(G(at(estr(sag(1),1.0,'#ffd95a',0,0,0,{b:.07}),0,-.53,0,-PI/2),tacche),{e:3}));
  g.add(terra(piano(.945,.10,SABBIA,.03)));
  // la strada delle lucerne
  g.add(terra(R(96,i=>{const a=(i+.5)/96*PI*2,d=Math.abs(((a/D+180)%360)-180);return d<5.2?null:at(box(.445,.05,.62,i%2?'#f6cf9b':'#ecbd84',0,0,0,{r:0,k:.28}),Math.sin(a)*STRADA,.06,Math.cos(a)*STRADA,0,a)})));
  // macchie d'erba
  const q=caso(11);g.add(terra(R(26,i=>{const a=q()*PI*2,r=3.7+q()*3.6,s=.5+q()*.75;return Math.abs(r-STRADA)<.75+s*.4?null:at(cyl(s,s,.035,i%3?ERBA:ERBA2,0,0,0,{n:14,k:.3}),Math.sin(a)*r,.065+i*.0012,Math.cos(a)*r)})));
  return g}

/* ---------- le lucerne: una per lezione, davanti al loro posto ---------- */
const lucerna=()=>G(cyl(.032,.055,.36,'#7a4a2a',0,.03,0,{n:7,k:.5}),cyl(.10,.12,.05,'#7a4a2a',0,.05,0,{n:8,k:.4}),lathe([[0,0],[.07,0],[.155,.07],[.165,.12],[.13,.135],[0,.11]],'#d9743f',0,.39,0,{n:12,k:.55}),at(cono(.05,.13,'#d9743f',0,-.02,0,{n:6,k:.4}),.0,.46,.15,1.2));
export const angoliLucerne=(n,p)=>p===0?[-9.7,-6.5,6.5,9.7]:R(n,i=>(i-(n-1)/2)*Math.min(5.6,18.6/(n-1)));

/* ---------- il centro: l'altura, il maglio, il leone e il toro ---------- */
const mesa=(r,h,c,c2,y,seme,n=13)=>{const q=caso(seme),p=R(n,i=>{const a=i/n*PI*2,k=r*(.90+q()*.17);return[Math.sin(a)*k,Math.cos(a)*k]}),su=p.map(([x,z])=>[x*.93,z*.93]);return[at(estr(poligono(p),h,c,0,0,0,{b:.05}),0,y+h/2,0,-PI/2),at(estr(poligono(su),.05,c2,0,0,0,{b:0,k:.5}),0,y+h+.055,0,-PI/2)]};
function centro(){
  const g=G(),py=1.62;
  g.add(Z(2,mesa(3.25,.60,'#dcae74','#d3dd92',.04,7)),Z(3,mesa(2.62,.55,'#d3a166','#c4d47e',.66,23)),Z(4,mesa(2.05,.36,'#e2b981','#eadfb0',1.22,41)));
  g.add(Z(4,[72,252].map(d=>at(G(R(9,i=>box(.92-i*.02,.19,.30,i%2?PIETRA2:'#f6e2bd',0,i*.175,3.42-i*.235,{r:0,k:.4}))),0,.02,0,0,d*D))));
  g.add(Z(5,R(5,i=>{const a=[40,104,170,232,310][i]*D,r=[2.7,2.85,2.72,2.86,2.8][i];return at(cipresso([.62,.7,.6,.74,.64][i],i%2?'#2c9c78':'#3bab84'),Math.sin(a)*r,.66,Math.cos(a)*r)})),
    Z(6,R(6,i=>{const a=[8,72,136,200,262,338][i]*D,r=[2.25,2.18,2.22,2.2,2.26,2.18][i];return at(cespuglio([.5,.42,.55,.46,.5,.44][i],i%2?'#9fc45a':'#86b84a'),Math.sin(a)*r,1.24,Math.cos(a)*r)})));
  // la zecca: un castello di legno su quattro pali, il maglio che scende e l'incudine
  g.add(Z(1,cyl(1.42,1.55,.20,PIETRA,0,py,0,{n:26,k:.7}),cyl(1.12,1.2,.13,PIETRA2,0,py+.2,0,{n:24,k:.6}),
    cyl(.52,.60,.42,'#cbb08c',0,py+.33,0,{n:18,k:.7}),cyl(.47,.50,.13,'#8a93a8',0,py+.75,0,{n:18,k:.6}),
    R(4,i=>{const x=i%2?1:-1,z=i<2?1:-1;return[box(.17,2.05,.17,SCURO,x*.92,py+.2,z*.92,{r:0,k:.65}),box(.26,.12,.26,PIETRA2,x*.92,py+.2,z*.92,{r:0,k:.5})]}),
    R(4,i=>at(box(2.12,.19,.21,LEGNO,0,0,0,{r:0,k:.65}),i<2?0:(i%2?.92:-.92),py+2.2,i<2?(i%2?.92:-.92):0,0,i<2?0:PI/2)),
    box(2.05,.17,.24,'#b87a3e',0,py+2.36,0,{r:0,k:.6}),at(box(2.05,.17,.24,'#b87a3e',0,0,0,{r:0,k:.6}),0,py+2.36,0,0,PI/2),
    R(4,l=>at(G([-1,1].map(q=>at(box(.09,.62,.10,LEGNO,0,0,0,{r:0,k:.4}),q*.66,0,.92,0,0,q*.75))),0,py+1.98,0,0,l*PI/2))));
  g.add(P('maglio',Z(1,box(.66,.60,.66,'#6f7b96',0,.16,0,{r:.06,k:.8}),box(.72,.10,.72,'#58637d',0,.50,0,{r:0,k:.5}),cyl(.36,.30,.17,'#9aa4ba',0,0,0,{n:16,k:.6}),cyl(.045,.045,.52,NERO,0,.7,0,{n:7,k:.4}))));
  g.add(P('tondello',Z(1,cyl(.36,.36,.08,ORO,0,0,0,{n:20,k:.6}),cyl(.27,.27,.02,'#ffe98a',0,.075,0,{n:16,no:1}))));
  // in cima, il leone e il toro faccia a faccia, come sulla prima moneta d'oro
  g.add(Z(7,box(2.0,.15,.74,PIETRA,0,py+2.52,0,{r:0,k:.6}),at(leone(.82),-.60,py+2.66,0,0,0),at(toroOro(.82),.62,py+2.66,0,0,PI),at(cyl(.20,.20,.05,'#ffe98a',0,-.02,0,{n:16,k:.45}),0,py+2.98,0,PI/2)));
  // per il mercato: ghirlande e stendardi, uno per moneta
  g.add(R(4,i=>{const a=(45+i*90)*D;return Z(9+i*2,at(bandiera(1.15,['#27b5b0','#ff5a4e','#2f7fe0','#a35bd6'][i],ORO,.92),Math.sin(a)*1.62,py+.02,Math.cos(a)*1.62,0,a-PI/2+.4))}));
  return g}

/* ---------- i quindici posti ---------- */
const POSTI=[
/* 0 · Il Pattolo: il fiume che portava l'oro */
()=>{const q=caso(5),riva=(s,w)=>griglia(16,1,(i,j)=>{const z=-2.05+i/16*5.0,l=(.40+.10*Math.sin(z*1.7)+(z>1.9?(z-1.9)*.16:0))+j*w;return[s*l+.07*Math.sin(z*1.3),.105+(z<-1.62?(-1.62-z)*1.1:0),z]},{gira:s>0?1:0});
 const acqua=M(griglia(26,4,(i,j)=>{const u=i/26,z=-2.35+u*5.45,l=.42+.10*Math.sin(z*1.7)+(z>1.9?(z-1.9)*.16:0),x=(j/4*2-1)*l+.07*Math.sin(z*1.3);let y=.115;if(z<-1.62)y+=(-1.62-z)*1.15;if(z>2.86)y-=(z-2.86)*5.2;return[x,y,Math.min(z,2.98+(z-2.98)*.35)]},{gira:1}),'#49b8ee',{e:4,no:1,doppia:1});
 return[
 [acqua,[-1,1].map(s=>M(riva(s,.17),'#ffcf4a',{no:1,doppia:1})),R(9,i=>sfe(.05+q()*.05,'#ffe98a',(i%2?1:-1)*(.5+q()*.14),.14,-1.3+i*.42,{n:6,k:.4}))],
 // il setaccio
 [at(G(R(3,i=>{const a=i/3*PI*2;return tubo([[Math.cos(a)*.10,.62,Math.sin(a)*.10],[Math.cos(a)*.36,0,Math.sin(a)*.36]],[.035,.035],SCURO,{seg:1,rad:5,k:.4})}),lathe([[0,0],[.34,.02],[.46,.16],[.42,.17],[.3,.07],[0,.05]],LEGNO,0,.56,0,{n:18,k:.6}),sfe(1,'#ffcf3f',0,.66,0,{s:[.32,.12,.32],n:12,k:.45}),R(5,i=>sfe(.06,'#fff0a0',Math.cos(i*1.3)*.18,.76,Math.sin(i*1.3)*.17,{n:6,k:.35}))),1.02,.07,-.05)],
 // chi cerca l'oro
 [at(omino('#27a3a0',{braccia:'avanti',capo:'velo',cc:'#fff6e4'}),-.88,.07,.18,0,.9),at(lathe([[0,0],[.16,.01],[.23,.09],[.2,.09],[0,.04]],'#a8692c',0,0,0,{n:14,k:.5}),-.62,.36,.36),sfe(1,'#ffcf3f',-.62,.42,.36,{s:[.14,.05,.14],n:8,no:1}),at(cesta(.85,'#ffcf3f'),-1.12,.07,.62)],
 // il ponte, le canne, i sassi
 [R(7,i=>{const u=(i-3)/3;return at(box(.20,.07,.74,i%2?LEGNO:'#d9a45c',0,0,0,{r:0,k:.4}),u*.66,.12+.17*(1-u*u),STRADA-POSTO,0,0,-u*.42)}),R(2,i=>tubo([[-.72,.42,STRADA-POSTO+(i?.36:-.36)],[0,.62,STRADA-POSTO+(i?.36:-.36)],[.72,.42,STRADA-POSTO+(i?.36:-.36)]],[.03,.03],SCURO,{seg:6,rad:5,k:.45})),ciuffo(-.72,-.95,6,.72),ciuffo(.70,-1.15,5,.62),roccia(.26,'#d8b184',-.66,.16,-1.42,[1.1,.8,1],2),roccia(.20,'#c9a075',.72,.14,-1.55,[1,.9,1],4)]]},

/* 1 · La raffineria: entra una lega, escono oro e argento */
()=>[
 [at(cesta(1.15,'#e9e2a8'),-.95,.07,.62),at(cesta(.9,'#e9e2a8'),-.56,.07,.80),at(omino('#e2703a',{braccia:'avanti',capo:'fascia',p:1}),-.98,.07,.16,0,.5)],
 [at(G(cyl(.70,.80,.62,ARGILLA,0,0,0,{n:20}),R(7,i=>{const a=(-60+i*20)*D;return at(box(.2,.10,.04,ARGILLA2,0,0,0,{no:1,r:0}),Math.sin(a)*.77,.14+(i%2)*.24,Math.cos(a)*.77,0,a)}),cupola(.70,.62,ARGILLA,0,.62,0)),-.22,.05,-.42)],
 [at(G(cyl(.18,.22,.95,ARGILLA2,0,1.08,-.06,{n:12,k:.7}),cyl(.25,.25,.10,ARGILLA,0,2.0,-.06,{n:12,k:.5}),arco(.52,.56,0,.05,.80,'#5a2a16'),arco(.36,.40,0,.05,.86,'#ffb02e',{e:1,no:1})),-.22,.05,-.42),R(3,i=>P('fumoA'+i,sfe(.16,'#ffffff',0,0,0,{n:10,k:.6})))],
 [lingotti(.58,.52,ORO,ORO2,2,.92),lingotti(1.12,.16,'#e4ebf5','#c3cede',2,.86),box(.50,.34,.36,LEGNO,.72,.06,-.42,{r:0,k:.6}),R(2,i=>[lathe([[0,0],[.09,0],[.12,.13],[.10,.14],[0,.08]],'#8a93a8',.60+i*.25,.40,-.42,{n:12,k:.45}),sfe(1,i?'#eaf1fb':'#ffcf3f',.60+i*.25,.51,-.42,{s:[.09,.03,.09],n:8,no:1})])]],

/* 2 · La paga dei soldati */
()=>[
 [box(1.10,.09,.52,'#e9b878',-.42,.48,.10,{r:0,k:.55}),R(4,i=>box(.08,.44,.08,SCURO,-.42+(i%2?.46:-.46),.05,.10+(i<2?.18:-.18),{r:0,k:.4})),pila(5,-.74,.12,{y:.57}),pila(3,-.40,.20,{y:.57}),pila(7,-.14,.04,{y:.57})],
 [at(omino('#2f7fe0',{capo:'velo',cc:'#fff6e4',braccia:'avanti'}),-.44,.07,-.42),at(bandiera(1.75,'#d9483b',ORO,1),-1.16,.05,-.50,0,.1)],
 [at(soldato('#d9483b'),.52,.07,.36,0,-1.1),at(soldato('#c23c30'),.92,.07,-.06,0,-1.0)],
 [at(soldato('#e2584a'),1.12,.07,-.62,0,-.9),at(cassa(.46),-.98,.05,.44,0,.2),pila(3,-.98,.44,{y:.46,r:.13}),at(cassa(.38),.12,.05,-.72,0,.4)]],

/* 3 · Il tempio: qui si lasciavano i soldi in custodia */
()=>[
 [gradini(2.35,1.78,3,.14,PIETRA,.24).map(m=>at(m,0,m.position.y+.04,-.32)),box(1.45,1.02,.74,MURO,0,.46,-.58,{r:0,k:.6}),arco(.42,.80,0,.46,-.20,'#7a4a2a')],
 [R(4,i=>colonna(1.02,-.72+i*.48,.50,.20,'#fff8ea',.095)),R(2,i=>colonna(1.02,i?.72:-.72,.50,-.34,'#fff8ea',.095))],
 [box(1.86,.20,1.42,PIETRA,0,1.60,-.34,{r:0,k:.6}),prisma(1.84,.46,1.30,'#fff8ea',0,1.80,-.34,{b:0,k:.5}),R(2,i=>{const q=i?1:-1;return at(G(box(1.10,.09,1.58,COTTO,0,-.045,0,{r:0,k:.6}),R(5,j=>box(1.10,.05,.06,'#e8733f',0,.035,-.62+j*.31,{no:1,r:0}))),q*.49,2.09,-.34,0,0,-q*.465)}),box(.12,.10,1.62,'#e8733f',0,2.30,-.34,{r:0,k:.45}),at(cyl(.12,.12,.05,ORO,0,0,0,{n:14,k:.45}),0,1.96,.33,PI/2),sfe(.08,ORO,0,2.46,.42,{n:8,k:.45})],
 [at(G(box(.50,.28,.34,SCURO,0,0,0,{r:0,k:.6}),at(box(.52,.08,.36,LEGNO,0,-.02,0,{r:0,k:.5}),0,.42,-.20,-1.05),sfe(1,ORO,0,.28,0,{s:[.21,.10,.13],n:10,k:.45}),R(4,i=>cyl(.07,.07,.03,ORO2,-.13+i*.09,.33+(i%2)*.03,.02,{n:10,k:.35}))),-.96,.05,.82,0,.25),at(G(cyl(.05,.11,.44,'#b87a3e',0,0,0,{n:8,k:.5}),lathe([[0,0],[.12,.03],[.19,.12],[0,.09]],'#c9803c',0,.42,0,{n:12,k:.5}),fiamma(0,.62,0,1.15)),1.02,.05,.78)]],

/* 4 · Il muro del debito */
()=>{const riga=(x,y,w,c=ARGILLA2)=>box(w,.036,.03,c,x+w/2-.60,y,-.115,{no:1,r:0});return[
 [box(1.66,.20,.56,PIETRA2,-.18,.04,-.44,{r:0,k:.6}),R(2,j=>R(3,i=>box(.50,.40,.42,(i+j)%2?PIETRA:'#f6e2bd',-.69+i*.51,.24+j*.41,-.44,{r:0,k:.55})))],
 [R(2,j=>R(3-j,i=>box(.50,.40,.42,(i+j)%2?'#f6e2bd':PIETRA,-.69+i*.51,1.06+j*.41,-.44,{r:0,k:.55}))),box(1.34,1.24,.02,'#fffaf0',-.18,.34,-.23,{no:1,r:0}),box(.66,.09,.6,PIETRA2,-.44,1.88,-.44,{r:0,k:.5})],
 [G(R(8,i=>riga(-.10,1.42-i*.135,[1.06,.92,1.02,.78,.98,1.04,.60,.44][i],i===3?'#d9483b':ARGILLA2))).translateZ(-.09),at(omino('#7a55c9',{braccia:'su',p:3}),-.86,.05,.34,0,.5)],
 [P('bilancia',at(bilancia(.92),0,0,0))],
 [at(G(cyl(.20,.21,.42,'#fff8ea',0,0,0,{n:12,k:.6}),box(.5,.09,.5,PIETRA,0,-.04,0,{r:0,k:.5})),-1.18,.08,-.10),at(cyl(.20,.20,.55,'#fff8ea',0,-.27,0,{n:12,k:.6}),-.35,.26,.74,PI/2,0,.9),pila(4,1.12,.72,{y:.06}),pila(2,.82,.88,{y:.06})]]},

/* 5 · Le case di canne */
()=>{const capanna=(r,h)=>G(cyl(r,r*1.03,h,'#e6bd72',0,0,0,{n:16}),R(13,i=>{const a=i/13*PI*2;return cyl(.022,.022,h*.96,'#c18f44',Math.sin(a)*r*1.02,.01,Math.cos(a)*r*1.02,{n:4,no:1})}),arco(r*.72,h*.78,0,.02,r*.99,'#7a4a2a')),paglia=(r,h)=>G(R(3,i=>cono(r*(1-i*.24),h*(.62-i*.06),i%2?'#d9a94e':CANNA,0,i*h*.26,0,{n:14,k:.75})),sfe(.07,'#c18f44',0,h*1.07,0,{n:7,k:.4}));return[
 [at(capanna(.54,.72),-.52,.05,-.26)],
 [at(paglia(.80,.86),-.52,.74,-.26)],
 [at(G(box(.92,.66,.80,'#ea9566',0,0,0,{r:0,k:.65}),R(7,i=>box(.17,.08,.03,ARGILLA2,-.30+(i%3)*.27+(i>2&&i<5?.12:0),.10+Math.floor(i/3)*.2,.405,{no:1,r:0})),arco(.26,.46,.20,.0,.41,'#7a4a2a'),at(prisma(1.02,.44,1.14,CANNA,0,0,0,{b:.02}),0,.66,0,0,PI/2)),.66,.05,-.56,0,-.12)],
 [R(3,i=>at(G(R(5,j=>cyl(.03,.03,.72+(j%3)*.08,j%2?CANNA:'#d9a94e',Math.cos(j*1.26)*.07,0,Math.sin(j*1.26)*.07,{n:5,k:.35})),at(toro(.10,.024,'#a8692c',0,0,0,{n:10,rs:4,no:1}),0,.34,0,PI/2)),[1.12,1.02,.34][i],.05,[.36,.66,.18][i],[-.0,.0,.0][i],i,[.10,-.14,.12][i])),at(omino('#ff9f1c',{capo:'capelli',p:1}),-.92,.05,.64,0,.3),at(G(cyl(.16,.13,.24,LEGNO,0,0,0,{n:12,k:.55}),cyl(.13,.13,.02,'#49b8ee',0,.21,0,{n:10,no:1}),at(toro(.15,.014,NERO,0,0,0,{n:10,rs:4,arco:180,no:1}),0,.23,0)),-.42,.05,.78)]]},

/* 6 · Le mura e il leone */
()=>{const muro=(w,h,x,z,ry)=>at(G(box(w,h,.36,'#f3cd95',0,0,0,{r:0,k:.65}),box(w+.04,.08,.44,PIETRA2,0,h,0,{r:0,k:.45}),R(Math.round(w/.27),i=>box(.16,.19,.36,'#f3cd95',-w/2+.12+i*(w-.24)/(Math.round(w/.27)-1),h+.08,0,{r:0,k:.45})),R(4,i=>box(.2,.07,.02,'#d9a86c',-w*.3+(i%2)*w*.5+(i>1?.1:0),.22+Math.floor(i/2)*.34,.19,{no:1,r:0}))),x,.05,z,0,ry);return[
 [box(.82,.30,.56,PIETRA,.12,.05,.52,{r:0,k:.6}),box(.90,.09,.64,PIETRA2,.12,.05,.52,{r:0,k:.5})],
 [at(leone(.86),.10,.35,.52,0,-.55)],
 [muro(1.02,.98,-.28,-.52,.08)],
 [at(G(cyl(.42,.47,1.42,'#f3cd95',0,0,0,{n:18,k:.75}),cyl(.52,.46,.16,PIETRA2,0,1.42,0,{n:18,k:.55}),R(8,i=>{const a=i/8*PI*2;return at(box(.17,.19,.12,'#f3cd95',0,0,0,{r:0,k:.4}),Math.sin(a)*.44,1.58,Math.cos(a)*.44,0,a)}),arco(.16,.36,0,.72,.42,'#7a4a2a')),-1.04,.05,-.42)],
 // il punto troppo ripido
 [roccia(.52,'#d3a166',.78,.42,-.62,[.9,1.55,.9],5,{k:.75}),roccia(.36,'#c08d58',1.12,.26,-.28,[.9,1.2,1],8,{k:.7}),roccia(.24,'#dcb27c',.52,.16,-.18,[1,.9,1],6,{k:.6})],
 [at(bandiera(.82,'#2f7fe0',ORO,1),-1.04,1.58,-.42),at(G(cupola(.13,.13,'#c9803c',0,0,0,{n:12,k:.45}),box(.04,.13,.26,'#ff5a4e',0,.06,0,{k:.35,r:0})),.84,1.10,-.54,.3,0,-.3),at(soldato('#2f7fe0'),1.10,.05,.62,0,-.3)]]},

/* 7 · Il mercato: quattro banchi, come i quattro strumenti */
()=>[
 [at(bancarella('#ff5a4e','#fff6e4',R(4,i=>cono(.10,.18,['#ff9f1c','#e23b4e','#ffda48','#9b5a2a'][i],-.33+i*.22,.41,.10,{n:9,k:.4}))),-.66,.05,.30,0,.16),at(sacco('#ff9f1c',undefined,.5),-1.20,.05,.62)],
 [at(bancarella('#27b5b0','#fff6e4',R(3,i=>at(anfora(.42,['#d0703c','#8d6bd6','#2f7fe0'][i]),-.28+i*.28,.41,.08))),.64,.05,.34,0,-.16),at(cassa(.34),1.22,.05,.66,0,.3)],
 [box(2.1,.24,.86,PIETRA2,0,.03,-.72,{r:0,k:.55}),at(bancarella('#2f7fe0','#fff6e4',R(3,i=>at(cyl(.10,.10,.52,['#c0392b','#2456e6','#f2a62c'][i],0,-.26,0,{n:10,k:.45}),-.26+i*.27,.52,.08,PI/2)),{w:.96}),-.56,.27,-.70,0,.1)],
 [at(bancarella('#f2a62c','#fff6e4',R(8,i=>sfe(.075,['#ff8a2b','#ff5a5f','#8bd450','#ffda48'][i%4],-.30+(i%4)*.2,.48+(i>3?.11:0),.14-(i>3?.09:0),{n:7,k:.38})),{w:.96}),.56,.27,-.70,0,-.1),at(omino('#22a883',{capo:'velo',cc:'#ffe28a'}),0,.05,.78,0,-.4),at(omino('#e8663d',{p:2}),1.02,.05,-.04,0,-1)]],

/* 8 · Il tavolo dei dadi */
()=>[
 [P('dadi',at(dado(.66,'#fffaf0',[5,3,6]),0,0,0,0,.42)),cyl(.98,1.02,.10,'#d9483b',.02,.04,.10,{n:24,k:.6}),at(toro(.90,.03,ORO,0,0,0,{n:28,rs:4,no:1}),.02,.145,.10,PI/2)],
 [at(dado(.50,'#8fd6ff',[2,1,4]),.52,.14,.40,0,-.3)],
 [at(omino('#22a883',{braccia:'su',p:0}),-.98,.07,.52,0,.9),at(omino('#7a55c9',{braccia:'avanti',p:2,capo:'velo',cc:'#ffe28a'}),1.12,.07,.0,0,-1.1),R(3,i=>sfe(1,'#fff1d6',[-.62,-.44,-.54][i],.17,[.58,.68,.80][i],{s:[.07,.045,.045],n:6,k:.35}))],
 [R(2,i=>cyl(.045,.045,1.62,SCURO,i?1.0:-1.0,.05,-.62,{n:6,k:.45})),at(tenda(2.24,.86,'#a35bd6','#fff6e4',7),0,1.66,-.48,.30),R(2,i=>at(sfe(.07,ORO,0,0,0,{n:7,k:.4}),i?1.0:-1.0,1.74,-.62))]],

/* 9 · La collina di Aliatte, alzata una cesta alla volta */
()=>[
 [cyl(1.24,1.30,.24,PIETRA2,0,.04,-.36,{n:26,k:.65}),R(22,i=>{const a=i/22*PI*2;return at(box(.30,.13,.06,i%2?PIETRA:'#f6e2bd',0,0,0,{r:0,k:.35}),Math.sin(a)*1.255,.08,-.36+Math.cos(a)*1.255,0,a)}),at(cesta(.9),-1.05,.05,.86)],
 [lathe([[0,1.32],[.24,1.28],[.55,1.08],[.86,.70],[1.08,.30],[1.14,0],[0,0]],'#b9cf74',0,.26,-.36,{n:26,k:.8})],
 [R(19,i=>{const u=i/18,a=(-38+u*205)*D,y=.08+u*1.14,P=[[1.14,0],[1.08,.30],[.86,.70],[.55,1.08],[.24,1.28]];let j=0;while(j<3&&P[j+1][1]<y)j++;const r=P[j][0]+(P[j+1][0]-P[j][0])*(y-P[j][1])/(P[j+1][1]-P[j][1])+.035;return at(box(.25,.09,.19,i%2?'#ffe7ba':'#f2cf9a',0,0,0,{r:0,k:.35}),Math.sin(a)*r,.27+y,-.36+Math.cos(a)*r,0,a)}),at(omino('#ff9f1c',{braccia:'su',p:1}),.98,.05,.80,0,-.5),at(cesta(.8),.98,.82,.80)],
 [R(5,i=>{const a=i/4*PI*2;return at(G(box(.13,i<4?.36:.52,.11,PIETRA,0,0,0,{r:0,k:.5}),R(2,j=>box(.08,.02,.01,ARGILLA2,0,.14+j*.09,.06,{no:1,r:0}))),i<4?Math.sin(a)*.22:0,1.52,-.36+(i<4?Math.cos(a)*.22:0))}),at(G(tubo([[0,0,0],[.03,.2,0],[-.02,.38,0]],[.03,.02],'#7a5134',{seg:4,rad:5,k:.4}),R(5,i=>{const a=i*1.26;return sfe(1,i%2?'#46c79b':'#2fb489',Math.cos(a)*.11,.38+(i%2)*.07,Math.sin(a)*.11,{s:[.11,.07,.11],n:7,k:.45})})),.52,1.12,.12)]],

/* 10 · L'oracolo */
()=>[
 [R(3,i=>cyl(1.16-i*.14,1.18-i*.14,.13,i%2?PIETRA2:PIETRA,0,.04+i*.13,-.42,{n:26,k:.6}))],
 [R(8,i=>{const a=(i+.5)/8*PI*2;return colonna(.98,Math.sin(a)*.74,.45,-.42+Math.cos(a)*.74,'#fff8ea',.085)}),cyl(.42,.42,.98,'#cfe0ff',0,.43,-.42,{n:16,k:.5})],
 [cyl(.96,.94,.17,PIETRA,0,1.50,-.42,{n:24,k:.6}),cono(1.02,.62,'#6f9bf0',0,1.67,-.42,{n:24,k:.75}),R(8,i=>{const a=i/8*PI*2;return tubo([[Math.sin(a)*1.0,1.70,-.42+Math.cos(a)*1.0],[0,2.30,-.42]],[.03,.02],'#4f7fe0',{seg:1,rad:4,no:1})}),sfe(.11,ORO,0,2.36,-.42,{n:9,k:.45})],
 [at(G(R(3,i=>{const a=i/3*PI*2+.5;return tubo([[Math.cos(a)*.12,.56,Math.sin(a)*.12],[Math.cos(a)*.24,0,Math.sin(a)*.24]],[.028,.028],'#c9803c',{seg:1,rad:5,k:.45})}),lathe([[0,0],[.14,.02],[.23,.13],[.2,.14],[0,.09]],ORO,0,.52,0,{n:14,k:.55})),0,.05,.78),R(3,i=>P('vapore'+i,sfe(.15,'#e6dcff',0,0,0,{n:10,k:.55}))),at(omino('#fff6e4',{braccia:'su',capo:'velo',cc:'#a35bd6'}),-.72,.05,.76,0,.6),R(2,i=>at(cespuglio(.5,'#5fae62'),i?1.12:-1.18,.05,i?.42:.10))]],

/* 11 · Il platano di Serse */
()=>[
 [tubo([[0,-.05,0],[.06,.55,.0],[-.04,1.20,-.02]],[.25,.18,.15],'#b8895c',{seg:7,rad:10,k:.8}),R(4,i=>{const a=i*1.57+.6;return tubo([[0,.08,0],[Math.cos(a)*.26,.03,Math.sin(a)*.26],[Math.cos(a)*.42,-.04,Math.sin(a)*.42]],[.12,.08,.03],'#b8895c',{seg:4,rad:6,k:.6})}),R(3,i=>{const a=i*2.1+.4;return tubo([[-.02,1.02,0],[Math.cos(a)*.34,1.40,Math.sin(a)*.24],[Math.cos(a)*.56,1.64,Math.sin(a)*.34]],[.10,.075,.05],'#b8895c',{seg:4,rad:6,k:.6})})],
 [sfe(.54,'#5fae62',-.56,1.80,-.10,{n:14,k:.85}),sfe(.42,'#79c06a',-.86,1.56,.16,{n:12,k:.8}),sfe(.40,'#6db866',-.30,1.60,.36,{n:12,k:.8})],
 [sfe(.62,'#6db866',.10,2.22,-.16,{n:14,k:.85}),sfe(.52,'#5fae62',.60,1.80,-.10,{n:14,k:.85}),sfe(.40,'#8bcf74',.82,1.54,.18,{n:12,k:.8}),sfe(.40,'#79c06a',.26,1.70,.42,{n:12,k:.8})],
 [R(9,i=>{const p=[[-.96,1.32,.48],[-.55,1.22,.62],[-.14,1.30,.74],[.28,1.26,.78],[.64,1.24,.54],[1.0,1.28,.44],[-.46,1.96,.42],[.12,2.18,.46],[.62,1.96,.42]][i];return at(G(cyl(.09,.09,.03,ORO,0,-.015,0,{n:12,k:.45}),cyl(.045,.045,.01,'#fff0a0',0,.012,0,{n:8,no:1})),...p,PI/2)}),at(toro(.205,.045,ORO,0,0,0,{n:16,rs:6,k:.45}),.05,.62,0,PI/2),at(toro(.225,.04,ORO,0,0,0,{n:16,rs:6,k:.45}),.04,.44,0,PI/2),at(soldato('#2f7fe0'),.86,.05,.70,0,-.3),R(5,i=>at(box(.07,.30,.07,LEGNO,0,0,0,{r:0,k:.4}),-1.16+i*.30,.05,.80)),box(1.34,.05,.05,LEGNO,-.56,.24,.80,{r:0,k:.4})]],

/* 12 · La bottega del profumo */
()=>[
 [at(G(box(1.62,1.02,.92,'#f6dcae',0,0,0,{r:0,k:.65}),box(1.74,.10,1.04,PIETRA2,0,1.02,0,{r:0,k:.5}),box(1.16,.62,.03,'#7a4a2a',.0,.26,.46,{r:0,k:.4}),box(1.16,.06,.18,'#e9b878',0,.32,.53,{r:0,k:.4})),-.06,.05,-.50)],
 [at(lydion(.98),-.06,1.16,-.50),at(tenda(1.50,.52,'#8d6bd6','#fff6e4',6),-.06,1.06,.16,.30)],
 [R(4,i=>at(lydion(.30,['#8d6bd6','#ff6f91','#27b5b0','#f2a62c'][i]),-.46+i*.27,.43,.05)),at(G(cyl(.26,.30,.09,'#8a93a8',0,0,0,{n:14,k:.5}),cyl(.06,.06,.26,SCURO,0,.0,0,{n:7,k:.4}),P('ruota',cyl(.29,.29,.06,LEGNO,0,0,0,{n:16,k:.5}),lathe([[0,0],[.10,0],[.17,.13],[.14,.24],[.11,.25],[0,.2]],'#d9743f',0,.06,0,{n:12,k:.5}),box(.06,.10,.02,'#fff1d6',0,.14,.155,{no:1,r:0}))),.98,.05,.54),at(omino('#ff6f91',{braccia:'avanti',capo:'velo',cc:'#fff6e4',p:3}),1.20,.05,.02,0,-.6),at(lydion(.62,'#ff6f91'),-1.12,.05,.44),at(lydion(.46,'#27b5b0'),-.82,.05,.76)]],

/* 13 · La Strada Reale: da qui a Susa, 111 stazioni */
()=>[
 [at(G(R(2,i=>[box(.52,1.50,.52,'#f3cd95',i?.72:-.72,0,0,{r:0,k:.7}),box(.60,.12,.60,PIETRA2,i?.72:-.72,1.50,0,{r:0,k:.5}),R(4,j=>box(.16,.18,.16,'#f3cd95',(i?.72:-.72)+(j%2?.18:-.18),1.62,j<2?.18:-.18,{r:0,k:.4}))]),estr((()=>{const s=new T.Shape();s.moveTo(-.48,0);s.lineTo(-.48,.62);s.lineTo(.48,.62);s.lineTo(.48,0);s.absarc(0,-.02,.46,0,PI,false);s.closePath();return s})(),.42,'#fff1d6',0,.86,0,{b:0,k:.6,cs:10}),box(.70,.12,.03,'#2f7fe0',0,1.32,.22,{no:1,r:0})),0,.05,-.62)],
 [at(G(cyl(.17,.20,.72,PIETRA,0,0,0,{n:12,k:.6}),cupola(.17,.12,PIETRA,0,.72,0,{n:12,k:.5}),R(3,i=>box(.035,.18,.02,ARGILLA2,-.08+i*.08,.38,.185,{no:1,r:0}))),-1.12,.05,.44),at(palma(.92),1.26,.03,-.12,0,.4),at(palma(.7),-1.28,.03,-.52,0,2)],
 [P('carovana',at(G(at(cammello('#dca45e',.88),0,0,0),at(omino('#22a883',{capo:'velo',cc:'#fff6e4',p:1}),.98,0,.08,0,PI/2)),0,0,0)),at(sacco('#e23b4e','#f0dcb0',.6),.62,.05,.40),at(cassa(.36),.98,.05,.64,0,.3),at(sacco('#8bd450','#e8cf9a',.5),.72,.05,.78)]],

/* 14 · La posta a cavallo */
()=>[
 [at(G(R(2,i=>box(.07,1.0,.07,SCURO,i?.40:-.40,0,0,{r:0,k:.45})),box(1.0,.62,.07,LEGNO,0,.38,0,{r:0,k:.55}),R(4,i=>at(box(.19,.25,.02,['#fffaf0','#ffe28a','#fffaf0','#cfe9ff'][i],0,0,0,{r:0,k:.35}),-.33+i*.22,.52+(i%2)*.08,.05,0,0,[.08,-.06,.04,-.1][i])),R(4,i=>R(3,j=>box(.11,.012,.01,ARGILLA2,-.33+i*.22,.60+(i%2)*.08+j*.045,.066,{no:1,r:0})))),-.98,.05,.52,0,.28)],
 [at(G(R(4,i=>cyl(.05,.05,i<2?.86:1.02,SCURO,(i%2?1:-1)*.62,0,i<2?.42:-.42,{n:6,k:.45})),box(1.30,.62,.07,LEGNO,0,.03,-.42,{r:0,k:.55}),at(box(1.56,.12,1.22,CANNA,0,0,0,{r:0,k:.65}),0,.98,0,.17),R(6,i=>at(box(.03,.04,1.2,'#c18f44',-.65+i*.26,.115,0,{no:1,r:0}),0,.98,0,.17)),box(.44,.22,.26,'#a5784c',.32,.0,.10,{r:0,k:.5}),sfe(1,'#e6bd72',.32,.24,.10,{s:[.19,.08,.11],n:8,no:1})),-.18,.05,-.62)],
 [at(cavallo('#c98d5c',.78),-.34,.05,-.42,0,.5)],
 [P('corriere',at(G(cavallo('#8a4f2a',.9),at(omino('#2f7fe0',{braccia:'avanti',capo:'elmo'}),-.04,.62,0,0,PI/2),at(box(.20,.16,.30,'#ffda48',0,0,0,{r:0,k:.4}),-.28,.86,0)),0,0,0))],
 [at(G(cyl(.30,.40,1.52,'#f3cd95',0,0,0,{n:14,k:.7}),cyl(.42,.36,.14,PIETRA2,0,1.52,0,{n:14,k:.5}),lathe([[0,0],[.2,.02],[.3,.17],[.26,.18],[0,.1]],'#8a4a2a',0,1.66,0,{n:14,k:.5}),fiamma(0,1.98,0,2.0),arco(.16,.34,0,.62,.37,'#7a4a2a')),.98,.05,-.40),at(cesta(.7,'#fffaf0'),.52,.05,.78)]]];

/* ---------- tutto insieme ---------- */
// numeri dei gruppi: 0-14 i posti, 15 il centro, 16 sempre acceso, 32 e oltre le lucerne
export function sardi(lezioni){
  const g=G(),gruppo=(n,k,...o)=>{const q=G(...o);q.userData.posto=n;q.userData.K=k;return q},info={posti:[],lucerne:[]};
  g.add(isola(),gruppo(15,15,centro()));
  POSTI.forEach((f,i)=>{const a=i*PASSO,q=f(),n=lezioni[i];
    g.add(at(gruppo(i,q.length,q.map((t,j)=>Z(j+1,t))),Math.sin(a)*POSTO,0,Math.cos(a)*POSTO,0,a));
    angoliLucerne(n,i).forEach((b,j)=>{const c=a+b*D,x=Math.sin(c)*LUCERNE,z=Math.cos(c)*LUCERNE,l=gruppo(32+info.lucerne.length,1,Z(1,lucerna()));info.lucerne.push({p:i,i:j,x,y:.58,z,a:c});g.add(at(l,x,.03,z,0,c))})});
  // alberi tra un posto e l'altro: si accendono con il posto vicino
  const v=[[12,4.15,cipresso(.8)],[36,4.1,ulivo(.95)],[60,4.2,cipresso(.92,'#3bab84')],[84,4.1,ulivo(.9,'#a3c46e')],[108,4.2,cipresso(.85)],[132,4.15,pino(.85)],[156,4.2,cipresso(.95)],[180,4.15,ulivo(1)],[204,4.15,pino(.8)],[228,4.2,cipresso(.9)],[252,4.1,ulivo(.9)],[276,4.2,cespuglio(.9)],[300,4.15,palma(.85)],[324,4.2,cipresso(.88,'#3bab84')],[348,4.1,pino(.9)],
    [12,5.95,cespuglio(.55)],[60,5.95,cespuglio(.5,'#86b84a')],[108,5.9,cespuglio(.52)],[180,5.95,cespuglio(.55,'#86b84a')],[228,5.95,cespuglio(.5)],[276,5.95,cespuglio(.55)],[324,5.95,cespuglio(.5,'#86b84a')]];
  v.forEach(([d,r,m])=>{const a=d*D,i=Math.floor(d/24)%15;g.add(at(gruppo(i,4,Z(d%48===12?2:3,m)),Math.sin(a)*r,.03,Math.cos(a)*r,0,d))});
  // due barche e la lanterna di Rally: sempre accese
  g.add(gruppo(16,1,P('barcaA',barca()),P('barcaB',barca('#2f7fe0','#ffe0a0')),P('lanterna',cyl(.13,.16,.06,NERO,0,0,0,{n:10,k:.4}),cyl(.105,.105,.24,'#ffe08a',0,.06,0,{n:10,k:.45,e:1}),cono(.15,.13,NERO,0,.30,0,{n:10,k:.4}),toro(.07,.015,NERO,0,.48,0,{n:10,rs:4,no:1}))));
  info.posti=POSTI.map((_,i)=>({a:i*PASSO}));
  return{g,info}}
// dove stanno i pezzi che si muovono, dentro il loro gruppo (posizione di partenza)
export const FERMI={maglio:[0,2.86,0],tondello:[0,2.50,0],bilancia:[.66,.06,.36],dadi:[-.30,.14,.02],ruota:[0,.26,0],carovana:[0,0,0],corriere:[0,0,0],
  fumoA0:[-.22,2.2,-.48],fumoA1:[-.22,2.2,-.48],fumoA2:[-.22,2.2,-.48],vapore0:[0,.72,.78],vapore1:[0,.72,.78],vapore2:[0,.72,.78],barcaA:[0,0,0],barcaB:[0,0,0],lanterna:[0,0,0]};
