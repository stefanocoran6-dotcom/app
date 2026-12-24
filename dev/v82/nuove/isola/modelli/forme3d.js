// Le forme con cui si costruiscono i luoghi: scatole tonde, cilindri, sfere, tubi, archi, tende, persone.
// Ogni pezzo ha un colore pieno (c) e poche note (o): k = spessore del contorno, no = senza contorno,
// e = che cosa è (0 cosa, 1 fa luce, 2 terreno, 3 la moneta che fa da isola, 4 acqua).
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
const add0=T.Object3D.prototype.add;T.Object3D.prototype.add=function(...a){a.flat(9).forEach(x=>x&&add0.call(this,x));return this};
export const INK='#191b21',D=Math.PI/180,PI=Math.PI,ORO='#ffc93a',ORO2='#ffdb5e',PIETRA='#fff1d6',PIETRA2='#ecd3a8',LEGNO='#c98a4a',SCURO='#8a5230',NERO='#23252f',COTTO='#ff8d59',CANNA='#edc168';
export const M=(geo,c,o={})=>{const m=new T.Mesh(geo);m.userData={c,o};return m};
export const at=(m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
export const G=(...a)=>{const g=new T.Group();a.flat(9).forEach(x=>x&&g.add(x));return g};
export const R=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const S=(g,s)=>{const q=G(g);q.scale.setScalar(s);return q};
// note su tutto un gruppo: Z(n) = quando si accende dentro il suo posto; P(nome) = pezzo che si muove
export const Z=(n,...o)=>{const g=G(...o);g.userData.z=n;return g};
export const P=(nome,...o)=>{const g=G(...o);g.userData.parte=nome;return g};
export const nota=(g,f)=>{g.traverse(m=>{if(m.userData?.c)m.userData.o={...m.userData.o,...f}});return g};
export const terra=(...o)=>o.flat(9).filter(Boolean).map(m=>nota(m,{e:2}));
export const caso=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const mescola=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();

export const box=(w,h,d,c,x=0,y=0,z=0,o={})=>{const r=Math.min(o.r??.05,w/2.05,h/2.05,d/2.05);return at(M(r<.03?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,1,r),c,o),x,y+h/2,z)};
export const cyl=(a,b,h,c,x=0,y=0,z=0,o={})=>at(M(new T.CylinderGeometry(a,b,h,o.n??16,1),c,o),x,y+h/2,z,0,o.ry??0);
export const sfe=(r,c,x=0,y=0,z=0,o={})=>{const n=o.n??14,g=new T.SphereGeometry(r,n,Math.max(4,Math.round(n*.66)),0,PI*2,0,o.mezza?PI/2:PI);if(o.s)g.scale(...o.s);return at(M(g,c,o),x,y,z)};
export const cono=(r,h,c,x=0,y=0,z=0,o={})=>at(M(new T.ConeGeometry(r,h,o.n??14),c,o),x,y+h/2,z,0,o.ry??0);
export const toro=(r,t,c,x=0,y=0,z=0,o={})=>{const g=new T.TorusGeometry(r,t,o.rs??6,o.n??20,(o.arco??360)*D);if(o.da!=null)g.rotateZ(o.da*D);return at(M(g,c,o),x,y,z)};
export const estr=(s,d,c,x=0,y=0,z=0,o={})=>{const b=o.b??.03,g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:o.cs??8});g.translate(0,0,-d/2);return at(M(g,c,o),x,y,z)};
export const poligono=p=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
export const prisma=(w,h,d,c,x,y,z,o={})=>estr(poligono([[-w/2,0],[w/2,0],[0,h]]),d,c,x,y,z,o);
export const lathe=(p,c,x=0,y=0,z=0,o={})=>{const q=p[0][1]>p[p.length-1][1]?[...p].reverse():p;return at(M(new T.LatheGeometry(q.map(v=>new T.Vector2(...v)),o.n??18),c,o),x,y,z)};
export function griglia(ni,nj,f,o={}){const p=[],ix=[];for(let i=0;i<=ni;i++)for(let j=0;j<=nj;j++)p.push(...f(i,j));
  const w=nj+1;for(let i=0;i<ni;i++)for(let j=0;j<nj;j++){const a=i*w+j,b=a+1,d=a+w,e=d+1;o.gira?ix.push(a,d,b,b,d,e):ix.push(a,b,d,b,e,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
// tubo che si assottiglia lungo una curva
export function tubo(punti,raggi,col,o={}){const cu=new T.CatmullRomCurve3(punti.map(p=>new T.Vector3(...p)),false,'centripetal'),n=o.seg??8,q=o.rad??7,fr=cu.computeFrenetFrames(n,false);
  const rag=u=>{const x=u*(raggi.length-1),i=Math.min(raggi.length-2,Math.floor(x)),f=x-i;return raggi[i]+(raggi[i+1]-raggi[i])*f};
  return M(griglia(n+2,q,(i,j)=>{const ii=Math.max(0,Math.min(n,i-1)),u=ii/n,p=cu.getPointAt(u),a=j/q*PI*2,r=(i===0||i===n+2)?.0001:rag(u),N=fr.normals[ii],B=fr.binormals[ii];
    return[p.x+(N.x*Math.cos(a)+B.x*Math.sin(a))*r,p.y+(N.y*Math.cos(a)+B.y*Math.sin(a))*r,p.z+(N.z*Math.cos(a)+B.z*Math.sin(a))*r]}),col,o)}
const piatta=g=>{const q=g.toNonIndexed();q.computeVertexNormals();return q};
export const tronco=(a,b,h,c,x=0,y=0,z=0,n=4,ry=PI/4,o={})=>at(M(piatta(new T.CylinderGeometry(a,b,h,n)),c,o),x,y+h/2,z,0,ry,0);
export const pir=(r,h,c,x=0,y=0,z=0,n=4,ry=PI/4,o={})=>at(M(piatta(new T.ConeGeometry(r,h,n)),c,o),x,y+h/2,z,0,ry,0);
export const roccia=(r,c,x,y,z,s=[1,1,1],seme=1,o={})=>{const g=new T.IcosahedronGeometry(r,1),q=caso(seme*77+3),p=g.attributes.position,m={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const f=m[k]??=.84+q()*.3;p.setXYZ(i,p.getX(i)*f*s[0],p.getY(i)*f*s[1],p.getZ(i)*f*s[2])}g.computeVertexNormals();return at(M(piatta(g),c,o),x,y,z)};
export const arco=(w,h,x,y,z,c='#5b3a24',o={})=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,PI,false);s.closePath();return estr(s,o.d??.07,c,x,y,z,{b:0,k:.5,cs:7,...o})};
export const cupola=(r,h,c,x,y,z,o={})=>lathe(R(8,i=>{const a=i/7*PI/2;return[Math.max(.001,r*Math.cos(a)),h*Math.sin(a)]}),c,x,y,z,{n:20,...o});
export const colonna=(h,x,y,z,c='#fff6e4',r=.12)=>G(cyl(r,r*1.12,h,c,x,y,z,{n:10,k:.6}),box(r*2.9,.09,r*2.9,c,x,y+h,z,{k:.5,r:0}),box(r*2.9,.07,r*2.9,c,x,y-.01,z,{k:.5,r:0}));
export const gradini=(w,d,n,h,c=PIETRA,q=.26)=>R(n,i=>box(w-i*q,h,d-i*q*.8,c,0,i*h,0,{r:0,k:.55}));
export const fiamma=(x,y,z,s=1)=>G(sfe(.12*s,'#ff9a2e',x,y,z,{s:[1,1.5,1],n:8,k:.4,e:1}),sfe(.07*s,'#ffe98a',x,y+.0,z+.06*s,{s:[1,1.3,1],n:6,no:1,e:1}));

/* ---------- piante ---------- */
export const cipresso=(s=1,c='#2c9c78')=>S(G(cyl(.07,.09,.3,SCURO,0,-.03,0,{n:7,k:.6}),lathe([[0,0],[.26,.1],[.32,.42],[.24,.95],[.1,1.45],[.001,1.7]],c,0,.2,0,{n:12,k:.85})),s);
export const ulivo=(s=1,c='#8fb865')=>S(G(tubo([[0,-.05,0],[.06,.3,0],[-.05,.6,.03]],[.13,.1,.08],'#a5784c',{seg:5,rad:6,k:.7}),sfe(.42,c,-.05,.92,0,{n:12,k:.85}),sfe(.3,mescola(c,'#ffffff',.14),.3,.78,.12,{n:10,k:.75}),sfe(.28,c,-.36,.76,.1,{n:10,k:.75})),s);
export const pino=(s=1)=>S(G(cyl(.09,.12,.4,'#a5642f',0,-.05,0,{n:8,k:.7}),cono(.6,.85,'#1a8f6c',0,.27,0,{n:12,k:.9}),cono(.48,.75,'#23a37d',0,.72,0,{n:12,k:.9}),cono(.33,.66,'#37b78f',0,1.17,0,{n:12,k:.9})),s);
export const palma=(s=1)=>S(G(tubo([[0,-.1,0],[.1,.6,0],[.3,1.3,0],[.34,1.8,0]],[.14,.11,.1,.08],'#c68a4a',{seg:8,rad:7,k:.8}),R(7,i=>{const a=i/7*PI*2+.3,f=tubo([[0,0,0],[.4,.2,0],[.8,.04,0],[1.05,-.36,0]],[.05,.17,.14,.02],i%2?'#2fb489':'#46c79b',{seg:7,rad:5,k:.75});return at(f,.34,1.78,0,0,a)}),sfe(.1,'#8a4a24',.44,1.68,.1,{n:7,k:.6})),s);
export const cespuglio=(s=1,c='#9fc45a')=>S(G(sfe(.36,c,0,.18,0,{n:10,k:.75}),sfe(.27,c,.31,.12,.07,{n:8,k:.7}),sfe(.25,c,-.3,.11,.05,{n:8,k:.7})),s);
export const ciuffo=(x,z,n=5,h=.6,c='#a9c25a')=>R(n,i=>{const a=i/n*PI*2+x*3,q=.10+(i%3)*.05;return tubo([[x+Math.cos(a)*q*.4,.02,z+Math.sin(a)*q*.4],[x+Math.cos(a)*q,.02+h*(.75+(i%2)*.3),z+Math.sin(a)*q]],[.03,.018],i%2?c:'#86a83f',{seg:2,rad:4,k:.35})});

/* ---------- cose e persone ---------- */
const PELLE=['#ffcfa3','#e8a878','#b9784a','#ffdcb8'];
export const omino=(c='#e23b4e',o={})=>{const p=PELLE[o.p??0];return G(lathe([[0,0],[.2,0],[.17,.32],[.1,.5],[0,.52]],c,0,0,0,{n:10,k:.5}),o.fascia?at(toro(.165,.03,o.fascia,0,0,0,{n:12,rs:4,no:1}),0,.3,0,PI/2):null,
  sfe(.145,p,0,.62,0,{n:10,k:.5}),o.braccia==='su'?R(2,i=>tubo([[i?.11:-.11,.4,.02],[i?.28:-.28,.7,.05]],[.045,.04],c,{seg:3,rad:5,k:.4})):o.braccia==='avanti'?R(2,i=>tubo([[i?.12:-.12,.4,.04],[i?.12:-.12,.34,.3]],[.045,.04],c,{seg:3,rad:5,k:.4})):null,
  o.capo==='elmo'?[cupola(.17,.17,'#c9803c',0,.63,0,{n:12,k:.45}),box(.05,.17,.34,'#ff5a4e',0,.72,0,{k:.35,r:0})]:o.capo==='fascia'?at(toro(.142,.026,o.cc??'#fff6e4',0,0,0,{n:12,rs:4,no:1}),0,.67,0,PI/2):o.capo==='velo'?cupola(.175,.2,o.cc??'#fff6e4',0,.6,-.01,{n:12,k:.45}):sfe(.15,o.cc??'#5b3420',0,.67,-.02,{s:[1,.72,1],n:10,k:.45}))};
export const soldato=(c='#d9483b')=>G(omino(c,{capo:'elmo'}),at(cyl(.23,.23,.05,'#ffd95a',0,0,0,{n:16,k:.5}),-.14,.32,.24,PI/2),at(cyl(.13,.13,.03,'#d9483b',0,0,0,{n:12,no:1}),-.14,.32,.27,PI/2),cyl(.018,.018,1.15,SCURO,.25,0,.05,{n:5,k:.4}),cono(.05,.16,'#dfe5ef',.25,1.15,.05,{n:6,k:.4}));
export const pila=(n,x,z,o={})=>R(n,i=>cyl(o.r??.17,o.r??.17,.075,i%2?ORO2:o.c??ORO,x+((i*7)%5-2)*.01,(o.y??.0)+i*.078,z+((i*3)%5-2)*.01,{n:14,k:.45}));
export const lingotti=(x,z,c,c2,liv=2,s=1)=>at(S(G(R(liv,k=>R(liv-k,i=>R(liv-k+1,j=>{const q=G(tronco(.19,.25,.15,(i+j+k)%2?c2:c,0,0,0,4,PI/4,{k:.5}));q.scale.set(1.15,1,.62);return at(q,(i-(liv-k-1)/2)*.45,k*.155,(j-(liv-k)/2)*.26)})))),s),x,.04,z);
export const sacco=(m='#ffcf3f',c='#f0dcb0',s=.7)=>S(G(sfe(1,c,0,.27,0,{s:[.33,.32,.3],n:10,k:.6}),cyl(.24,.27,.14,c,0,.42,0,{n:10,k:.5}),sfe(1,m,0,.56,0,{s:[.22,.13,.22],n:10,k:.4})),s);
export const cassa=(s=.42,c=LEGNO)=>G(box(s,s*.85,s,c,0,0,0,{r:0,k:.65}),R(2,i=>box(s*1.05,s*.13,s*1.05,'#a5642f',0,i*s*.68+s*.02,0,{k:.3,r:0})));
export const cesta=(s=1,m='#b98a52')=>S(G(lathe([[0,0],[.18,0],[.25,.24],[.22,.25],[0,.2]],'#d9a45c',0,0,0,{n:12,k:.55}),at(toro(.245,.022,'#a8692c',0,0,0,{n:14,rs:4,no:1}),0,.24,0,PI/2),sfe(1,m,0,.22,0,{s:[.2,.1,.2],n:10,k:.4})),s);
// l'anfora e il vasetto da profumo di Sardi (il «lydion»)
export const anfora=(s=1,c='#d0703c',f='#5b2a16')=>S(G(lathe([[0,0],[.1,0],[.13,.05],[.27,.34],[.24,.56],[.1,.68],[.1,.8],[.16,.86],[0,.86]],c,0,0,0,{n:14,k:.6}),at(toro(.262,.022,f,0,0,0,{n:16,rs:4,no:1}),0,.42,0,PI/2),R(2,i=>at(toro(.12,.022,c,0,0,0,{n:10,rs:5,arco:190,da:-95,k:.4}),i?.13:-.13,.68,0,0,i?0:PI))),s);
export const lydion=(s=1,c='#8d6bd6',f='#fff1d6')=>S(G(lathe([[0,0],[.17,0],[.15,.07],[.06,.13],[.07,.18],[.27,.38],[.29,.55],[.15,.7],[.12,.82],[.24,.92],[.22,.96],[0,.93]],c,0,0,0,{n:16,k:.65}),R(2,i=>at(toro([.285,.262][i],.026,f,0,0,0,{n:18,rs:4,no:1}),0,.5+i*.09,0,PI/2))),s);
export const bilancia=(s=1,c=ORO)=>S(G(cyl(.3,.36,.1,c,0,0,0,{n:16,k:.5}),cyl(.045,.055,1.15,c,0,.08,0,{n:8,k:.5}),sfe(.09,c,0,1.28,0,{n:9,k:.45}),at(box(1.4,.065,.065,c,0,-.03,0,{k:.45,r:0}),0,1.18,0,0,0,.11),R(2,i=>{const x=i?.67:-.67,y=1.18+(i?.075:-.075);return[R(2,j=>tubo([[x,y,0],[x+(j?.2:-.2),y-.5,0]],[.013,.013],INK,{seg:1,rad:4,no:1})),lathe([[0,0],[.18,.02],[.28,.12],[.26,.13],[0,.06]],c,x,y-.6,0,{n:16,k:.5}),i?null:pila(2,x,0,{r:.11,y:y-.54})]})),s);
export const tenda=(w,d,c1,c2,n=5)=>G(R(n,i=>box(w/n,.05,d,i%2?c1:c2,-w/2+(i+.5)*w/n,0,0,{k:.35,r:0})),R(n,i=>at(cyl(w/n/2,w/n/2,.045,i%2?c1:c2,0,0,0,{n:10,k:.35}),-w/2+(i+.5)*w/n,.01,d/2+.01,PI/2)));
export const bancarella=(c1,c2,merce=[],o={})=>{const w=o.w??1.05;return G(R(4,i=>cyl(.03,.03,i<2?.98:1.18,SCURO,(i%2?1:-1)*(w/2-.05),0,i<2?.3:-.3,{n:6,k:.4})),box(w,.36,.46,o.legno??LEGNO,0,0,.06,{k:.6,r:0}),box(w+.05,.05,.54,'#e9b878',0,.36,.06,{k:.4,r:0}),at(tenda(w+.14,.78,c1,c2,o.n??5),0,1.10,.0,.26),merce)};
export const bandiera=(h,c,c2=ORO,s=1)=>S(G(cyl(.03,.035,h,SCURO,0,0,0,{n:6,k:.45}),sfe(.06,ORO,0,h+.03,0,{n:8,k:.4}),box(.62,.36,.03,c,.33,h-.42,0,{k:.4,r:0}),at(cyl(.1,.1,.02,c2,0,0,0,{n:12,k:.3}),.33,h-.24,.02,PI/2)),s);
// un dado: un cubo dal bordo tondo con i suoi punti
const PUNTI={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
export const dado=(s=.6,c='#fffaf0',facce=[5,3,6])=>{const h=s/2,q=(n,f)=>PUNTI[n].map(([a,b])=>f(a*s*.25,b*s*.25)),t=()=>cyl(s*.085,s*.085,.02,'#d9483b',0,-.01,0,{n:8,no:1});return G(at(M(new RoundedBoxGeometry(s,s,s,2,s*.14),c,{k:.75}),0,h,0),q(facce[0],(a,b)=>at(t(),a,s+.004,b)),q(facce[1],(a,b)=>at(t(),a,h+b,h+.004,PI/2)),q(facce[2],(a,b)=>at(t(),h+.004,h+b,a,0,0,PI/2)),q(7-facce[2],(a,b)=>at(t(),-h-.004,h+b,a,0,0,PI/2)))};
export const cammello=(c='#dca45e',s=1)=>S(G(sfe(1,c,0,.78,0,{s:[.5,.3,.27],n:14,k:.75}),sfe(.21,c,-.05,1.02,0,{n:10,k:.7}),R(4,i=>cyl(.05,.045,.62,c,i<2?.3:-.32,0,i%2?.13:-.13,{n:6,k:.6})),tubo([[.4,.82,0],[.66,.86,0],[.74,1.22,0]],[.12,.08,.075],c,{seg:6,rad:7,k:.65}),sfe(1,c,.84,1.26,0,{s:[.18,.11,.1],n:10,k:.6}),R(2,i=>sfe(.03,INK,.86,1.31,i?.085:-.085,{n:5,no:1})),R(2,i=>cono(.035,.09,c,.72,1.33,i?.06:-.06,{n:5,k:.4})),box(.5,.05,.6,'#d9483b',-.05,.98,0,{k:.4,r:0}),R(2,i=>at(sacco(i?'#ffcf3f':'#8bd450','#f0dcb0',.55),-.05,.62,i?.38:-.38))),s);
export const cavallo=(c='#9a5a2f',s=1)=>S(G(sfe(1,c,0,.72,0,{s:[.46,.25,.22],n:14,k:.75}),R(4,i=>cyl(.05,.042,.56,c,i<2?.3:-.3,0,i%2?.11:-.11,{n:6,k:.6})),tubo([[.34,.8,0],[.52,1.02,0],[.58,1.22,0]],[.16,.11,.09],c,{seg:5,rad:7,k:.65}),at(sfe(1,c,0,0,0,{s:[.2,.105,.095],n:10,k:.6}),.69,1.2,0,0,0,-.42),R(2,i=>cono(.035,.1,c,.56,1.28,i?.05:-.05,{n:5,k:.4})),tubo([[.26,1.0,0],[.42,1.2,0],[.5,1.34,0]],[.05,.06,.03],'#4a2a18',{seg:4,rad:5,k:.4}),tubo([[-.44,.78,0],[-.62,.66,0],[-.66,.36,0]],[.05,.07,.02],'#4a2a18',{seg:5,rad:5,k:.4}),R(2,i=>sfe(.026,INK,.7,1.25,i?.09:-.09,{n:5,no:1}))),s);
// il leone e il toro delle monete di Creso, d'oro
export const leone=(s=1,o1=ORO,o2='#e89a1c')=>S(G(sfe(1,o1,-.06,.46,0,{s:[.5,.3,.27],n:14,k:.75}),R(2,i=>cyl(.085,.09,.42,o1,.27,0,i?.15:-.15,{n:7,k:.55})),R(2,i=>sfe(1,o1,-.34,.2,i?.19:-.19,{s:[.24,.2,.13],n:9,k:.5})),sfe(.36,o2,.4,.78,0,{n:12,k:.75}),sfe(.255,o1,.55,.8,0,{n:12,k:.65}),sfe(.12,'#ffe6a0',.77,.72,0,{n:8,k:.5}),R(2,i=>[sfe(.036,INK,.755,.87,i?.1:-.1,{n:5,no:1}),sfe(.08,o2,.42,1.1,i?.19:-.19,{n:7,k:.45})]),tubo([[-.52,.5,0],[-.8,.62,0],[-.82,.95,0]],[.05,.045,.06],o1,{seg:5,rad:6,k:.45})),s);
export const toroOro=(s=1,o1=ORO,o2='#e89a1c')=>S(G(sfe(1,o1,-.08,.5,0,{s:[.52,.31,.28],n:14,k:.75}),R(4,i=>cyl(.08,.075,.4,o1,i<2?.24:-.36,0,i%2?.14:-.14,{n:7,k:.55})),sfe(.2,o1,.24,.74,0,{n:9,k:.6}),sfe(1,o1,.5,.72,0,{s:[.25,.21,.2],n:12,k:.65}),sfe(1,'#ffe6a0',.68,.63,0,{s:[.12,.11,.14],n:9,k:.5}),R(2,i=>[tubo([[.46,.88,i?.13:-.13],[.52,1.0,i?.3:-.3],[.62,1.16,i?.3:-.3]],[.055,.045,.01],'#fff4c8',{seg:5,rad:5,k:.45}),sfe(.033,INK,.68,.8,i?.12:-.12,{n:5,no:1}),sfe(1,o2,.42,.84,i?.24:-.24,{s:[.06,.05,.1],n:6,k:.4})]),sfe(1,o2,.42,.93,0,{s:[.12,.08,.12],n:8,k:.4}),tubo([[-.58,.6,0],[-.76,.44,0],[-.74,.2,0]],[.035,.03,.05],o1,{seg:4,rad:5,k:.4})),s);
export const barca=(c='#c9683a',v='#fffaf0')=>{const w=u=>.40*Math.pow(1-Math.pow(Math.abs(u),2.6),.6),bordo=u=>.34+(Math.abs(u)**3)*.32,vela=(i,j,s)=>{const u=i/6,q=j/4*2-1;return[.05+s*.035+Math.sin(u*PI)*.26*(1-q*q*.35),.62+u*.92,q*.62*(1-.1*Math.sin(u*PI))]};
  // scafo pieno, chiuso sopra dal ponte: così il contorno resta pulito
  return G(M(griglia(10,6,(i,j)=>{const u=i/10*2-1,a=-PI/2+j/6*PI;return[u*1.05,bordo(u)-Math.cos(a)*.42*(1-u*u*.5),Math.sin(a)*w(u)]},{gira:1}),c,{k:.7}),M(griglia(10,2,(i,j)=>{const u=i/10*2-1;return[u*1.05,bordo(u)-(j===1?.05:0),(j-1)*w(u)]}),'#e9b878',{no:1}),cyl(.035,.045,1.5,SCURO,0,.2,0,{n:6,k:.5}),
    M(griglia(6,4,(i,j)=>vela(i,j,1),{gira:1}),v,{k:.6}),M(griglia(6,4,(i,j)=>vela(i,j,-1)),v,{k:.6}),box(.05,.05,1.4,SCURO,.02,1.55,0,{k:.4,r:0}),at(cyl(.17,.17,.02,'#ffc93a',0,0,0,{n:14,k:.3}),.39,1.08,0,0,0,PI/2),at(cyl(.17,.17,.02,'#ffc93a',0,0,0,{n:14,k:.3}),.24,1.08,0,0,0,PI/2))};
