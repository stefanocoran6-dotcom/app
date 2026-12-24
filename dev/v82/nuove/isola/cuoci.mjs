// Prende il modello di un'isola e lo riduce a un file solo, già pronto da disegnare: ../sito/isola/<nome>.json
// Uso: node cuoci.mjs   (serve three: npm install in questa cartella). L'app non usa three, legge solo il file che esce da qui.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import * as T from 'three';
import {sardi,FERMI,RAGGIO,POSTO,LUCERNE,STRADA} from './modelli/sardi.js';
const qui=f=>new URL(f,import.meta.url),P0=JSON.parse(readFileSync(qui('../sito/palazzi.json'))),lezioni=['Ba1','Ba2'].flatMap(k=>P0.find(c=>c.k===k).cap.map(x=>x.lez.length));
const {g,info}=sardi(lezioni);g.updateMatrixWorld(true);
const SC=16,parti=[{nome:'ferma'}],V={px:[],py:[],pz:[],nx:[],ny:[],nz:[],lx:[],ly:[],lz:[],s:[],pa:[],k:[],e:[],r:[],g:[],b:[],t:[]},con=[],senza=[],tri=new T.Vector3(),pozze=[],alto={};
const c=new T.Color(),a=new T.Vector3(),b=new T.Vector3(),q=new T.Vector3(),n=new T.Vector3(),NM=new T.Matrix3();
const conta={};let salto=0;
(function visita(m,st){st={...st};const u=m.userData;if(u.posto!=null){st.posto=u.posto;st.K=u.K;st.z=null}if(u.z!=null)st.z=u.z;
  if(u.parte){if(!FERMI[u.parte])throw Error('Manca la posizione di partenza di '+u.parte);st.parte=parti.length;st.base=new T.Matrix4().copy(m.matrixWorld).multiply(new T.Matrix4().makeTranslation(...FERMI[u.parte]));st.inv=new T.Matrix4().copy(m.matrixWorld).invert();parti.push({nome:u.parte,m:st.base.toArray().map(x=>+x.toFixed(5)),posto:st.posto,z:0})}
  if(m.isMesh&&u.c)pezzo(m,st);m.children.forEach(x=>visita(x,st))})(g,{posto:16,K:1,z:1,parte:0});
function pezzo(m,st){const o=u0(m),geo=m.geometry,pos=geo.attributes.position,nor=geo.attributes.normal,ix=geo.index?[...geo.index.array]:R(pos.count),X=st.parte?new T.Matrix4().multiplyMatrices(st.inv,m.matrixWorld):m.matrixWorld;NM.getNormalMatrix(X);
  const gira=X.determinant()<0,PP=[],NN=[];for(let i=0;i<pos.count;i++){PP.push(a.fromBufferAttribute(pos,i).applyMatrix4(X).toArray());NN.push(n.fromBufferAttribute(nor,i).applyMatrix3(NM).normalize().toArray())}
  // normali lisce per il contorno: i vertici nello stesso punto si allargano nella stessa direzione
  const chi={},id=PP.map(p=>{const k=p.map(x=>Math.round(x*1e3)).join();return chi[k]??=Object.keys(chi).length}),L=Object.keys(chi).map(()=>[0,0,0]);
  for(let i=0;i<ix.length;i+=3){const[A,B,C]=[ix[i],ix[i+1],ix[i+2]];if(id[A]===id[B]||id[B]===id[C]||id[A]===id[C])continue;a.fromArray(PP[B]).sub(b.fromArray(PP[A]));q.fromArray(PP[C]).sub(b);a.cross(q);if(gira)a.negate();for(const v of[A,B,C]){const l=L[id[v]];l[0]+=a.x;l[1]+=a.y;l[2]+=a.z}}
  c.set(m.userData.c).convertLinearToSRGB();const rgb=[c.r,c.g,c.b].map(x=>Math.round(x*255)),k=o.no?0:Math.round(Math.min(1,(o.k??1))*255),t=st.posto===16?0:Math.round((((st.z??1)-.5)/st.K)*255),mondo=st.parte?st.base:null;
  if(st.posto<15&&!(o.e===2)){const y=Math.max(...PP.map(p=>p[1]));if(!st.parte)alto[st.posto]=Math.max(alto[st.posto]??0,y)}
  const facce=v=>{const nuovi={},da=V.px.length,out=[];for(const i of ix){let w=nuovi[i];if(w==null){w=nuovi[i]=V.px.length;const p=PP[i],nn=NN[i],l=L[id[i]],d=Math.hypot(...l)||1;V.px.push(p[0]);V.py.push(p[1]);V.pz.push(p[2]);V.nx.push(nn[0]*v);V.ny.push(nn[1]*v);V.nz.push(nn[2]*v);V.lx.push(l[0]/d);V.ly.push(l[1]/d);V.lz.push(l[2]/d);V.s.push(st.posto);V.pa.push(st.parte);V.k.push(k);V.e.push(o.e??0);V.r.push(rgb[0]);V.g.push(rgb[1]);V.b.push(rgb[2]);V.t.push(t)}out.push(w)}
    for(let i=0;i<out.length;i+=3){const f=(v<0)!==gira?[out[i],out[i+2],out[i+1]]:[out[i],out[i+1],out[i+2]],A=f.map(w=>[V.px[w],V.py[w],V.pz[w]].map(x=>Math.round(x*2e3)).join());if(A[0]===A[1]||A[1]===A[2]||A[0]===A[2]){salto++;continue}(k?con:senza).push(...f)}};
  facce(1);if(o.doppia)facce(-1);conta[st.posto]=(conta[st.posto]??0)+ix.length/3}
function u0(m){return m.userData.o??{}}function R(n){return Array.from({length:n},(_,i)=>i)}
// dove arriva la luce per terra: un cerchio per ogni gruppo di pezzi
(function giro(m,st){st={...st};const u=m.userData;if(u.posto!=null){st.posto=u.posto;st.K=u.K}if(u.z!=null&&st.posto<16){const B=new T.Box3().setFromObject(m);if(!B.isEmpty()){const o=B.getCenter(new T.Vector3()),d=B.getSize(new T.Vector3());pozze.push([o.x,o.z,Math.min(2.3,.52*Math.hypot(d.x,d.z)+.55),st.posto,(u.z-.5)/st.K].map(x=>+x.toFixed(3)))}}m.children.forEach(x=>giro(x,st))})(g,{posto:16,K:1});
// le quote alte vengono dal modello: servono alle monete che ci stanno sopra
info.posti.forEach((p,i)=>p.y=+(alto[i]).toFixed(2));
const nv=V.px.length,indici=[...con,...senza],B=[];
const s16=x=>{const v=Math.round(x/SC*32767);if(v>32767||v<-32767)throw Error('Troppo lontano dal centro: '+x);return v},s8=x=>Math.round(Math.max(-1,Math.min(1,x))*127);
const filo16=l=>{let p=0;const hi=Buffer.alloc(nv),lo=Buffer.alloc(nv);l.forEach((x,i)=>{const v=s16(x),d=(v-p)&0xffff;p=v;hi[i]=d>>8;lo[i]=d&255});B.push(hi,lo)},filo8=l=>{let p=0;const o=Buffer.alloc(nv);l.forEach((v,i)=>{o[i]=(v-p)&255;p=v});B.push(o)};
filo16(V.px);filo16(V.py);filo16(V.pz);for(const k of['nx','ny','nz','lx','ly','lz'])filo8(V[k].map(s8));for(const k of['s','pa','k','e','r','g','b','t'])filo8(V[k]);
{let p=0;const h=[0,1,2].map(()=>Buffer.alloc(indici.length));indici.forEach((v,i)=>{const d=v-p;p=v;const z=d<0?-d*2-1:d*2;h[0][i]=z&255;h[1][i]=(z>>8)&255;h[2][i]=(z>>16)&255});B.push(...h)}
const crudo=Buffer.concat(B),gz=gzipSync(crudo,{level:9});
const out={v:1,nome:'sardi',scala:SC,vertici:nv,contorno:con.length,indici:indici.length,parti,posti:info.posti,lucerne:info.lucerne.map(l=>({p:l.p,i:l.i,x:+l.x.toFixed(3),y:l.y,z:+l.z.toFixed(3),a:+l.a.toFixed(4)})),pozze,misure:{raggio:RAGGIO,posto:POSTO,lucerne:LUCERNE,strada:STRADA},dati:gz.toString('base64')};
mkdirSync(qui('../sito/isola/'),{recursive:true});writeFileSync(qui('../sito/isola/sardi.json'),JSON.stringify(out));
console.log('vertici',nv,'triangoli',indici.length/3,'di cui con contorno',con.length/3,'· scartati',salto,'· gz',(gz.length/1024).toFixed(0)+' KB','· file',(JSON.stringify(out).length/1024).toFixed(0)+' KB');
console.log('per posto',JSON.stringify(conta),'pozze',pozze.length,'parti',parti.length,'quote',info.posti.map(p=>p.y).join(' '));
