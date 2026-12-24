// Disegna un'isola in tre dimensioni. È un motore piccolo, scritto per questo: mare, luci che si accendono, contorni neri, ombre, fiamme e Rally.
// Non sa niente di lezioni e capitoli: riceve quanto è acceso ogni gruppo e da dove guardare.
const PI=Math.PI,GR=PI/180;
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255].map(x=>Math.pow(x/255,2.2))};
export const mescola=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
/* ---- matrici, per colonne ---- */
const per=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const mix1=(a,b,k)=>a+(b-a)*k;const UNO=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const dota=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],croce=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norma=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const guarda=(e,c,su=[0,1,0])=>{const z=norma([e[0]-c[0],e[1]-c[1],e[2]-c[2]]),x=norma(croce(su,z)),y=croce(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dota(x,e),-dota(y,e),-dota(z,e),1])};
const inversa=m=>{const o=new Float32Array(16),[a,b,c,d,e,f,g,h,i,j,k,l,n,p,q,r]=m,A=a*f-b*e,B=a*g-c*e,C=a*h-d*e,E=b*g-c*f,F=b*h-d*f,G=c*h-d*g,H=i*p-j*n,I=i*q-k*n,J=i*r-l*n,K=j*q-k*p,L=j*r-l*p,M=k*r-l*q,D=1/(A*M-B*L+C*K+E*J-F*I+G*H);
  return o.set([(f*M-g*L+h*K)*D,(c*L-b*M-d*K)*D,(p*G-q*F+r*E)*D,(k*F-j*G-l*E)*D,(g*J-e*M-h*I)*D,(a*M-c*J+d*I)*D,(q*C-n*G-r*B)*D,(i*G-k*C+l*B)*D,(e*L-f*J+h*H)*D,(b*J-a*L-d*H)*D,(n*F-p*C+r*A)*D,(j*C-i*F-l*A)*D,(f*I-e*K-g*H)*D,(a*K-b*I+c*H)*D,(p*B-n*E-q*A)*D,(i*E-j*B+k*A)*D]),o};
export const sposta=(x,y,z,ry=0,s=1,rx=0,rz=0)=>{const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(rz),sz=Math.sin(rz),[a,b,c]=Array.isArray(s)?s:[s,s,s];
  return new Float32Array([(cy*cz+sy*sx*sz)*a,cx*sz*a,(-sy*cz+cy*sx*sz)*a,0,(-cy*sz+sy*sx*cz)*b,cx*cz*b,(sy*sz+cy*sx*cz)*b,0,sy*cx*c,-sx*c,cy*cx*c,0,x,y,z,1])};

/* ---- i colori delle ore: da notte fonda a giorno pieno ---- */
const ORE=[
 {g:0,  cielo:['#2d3a8c','#4152ab','#5f70c8','#8793e2'],mare:['#33449f','#5566c2'],spuma:'#a9b6f4',spento:['#26357f','#7c8cdd','#18225a'],sole:'#ffe9c4',terra:'#aab8f4',caldo:'#ffdca6',notte:1,sf:.50,ss:.60},
 {g:.28,cielo:['#3f489e','#5d64bf','#8a86d8','#b9a8ea'],mare:['#4450ab','#7e80d2'],spuma:'#bfc4f6',spento:['#313d8c','#8e97e2','#1f2963'],sole:'#ffe9c4',terra:'#b7c0f6',caldo:'#ffe0b0',notte:.92,sf:.52,ss:.58},
 {g:.5, cielo:['#7d7fd6','#b093e0','#f0abd0','#ffd2b4'],mare:['#6f78cf','#d7a5dc'],spuma:'#ffe6f0',spento:['#4b52a8','#b2adec','#2f337d'],sole:'#ffe3c0',terra:'#d9ccf6',caldo:'#fff0da',notte:.55,sf:.56,ss:.56},
 {g:.75,cielo:['#7db8f6','#a5cffc','#d3e2ff','#ffe9cb'],mare:['#58a5ea','#b2d6fb'],spuma:'#f4faff',spento:['#6a80c4','#c2d0f5','#45558f'],sole:'#fff0d4',terra:'#d6e2ff',caldo:'#fffaf2',notte:.2,sf:.557,ss:.557},
 {g:1,  cielo:['#62b9ff','#86ccff','#b0e0ff','#d9f1ff'],mare:['#33a9ec','#8ad3ff'],spuma:'#ffffff',spento:['#8fa6d6','#dfe8fb','#4a6199'],sole:'#fff4dc',terra:'#d6e2ff',caldo:'#ffffff',notte:0,sf:.557,ss:.557}];
// la sera di un'isola finita: cielo scuro, tutte le luci accese
const SERA={cielo:['#222e78','#36469a','#5563bd','#8790e0'],mare:['#2b3b93','#4b5cba'],spuma:'#a9b6f4',spento:['#26357f','#7c8cdd','#18225a'],sole:'#ffd9a8',terra:'#a9b4f2',caldo:'#ffdca6',notte:1,sf:.50,ss:.58};
const tinta=(a,b,k)=>{const o={};for(const n in a)o[n]=n==='g'?0:typeof a[n]==='number'?a[n]+(b[n]-a[n])*k:Array.isArray(a[n])&&typeof a[n][0]!=='number'?a[n].map((x,i)=>mescola(typeof x==='string'?hex(x):x,typeof b[n][i]==='string'?hex(b[n][i]):b[n][i],k)):mescola(typeof a[n]==='string'?hex(a[n]):a[n],typeof b[n]==='string'?hex(b[n]):b[n],k);return o};
export function ora(g,sera=0){let i=0;while(i<ORE.length-2&&g>ORE[i+1].g)i++;const a=ORE[i],b=ORE[i+1],o=tinta(a,b,Math.max(0,Math.min(1,(g-a.g)/(b.g-a.g))));return sera?tinta(o,tinta(SERA,SERA,0),sera):o}
export const css=c=>'#'+c.map(x=>Math.round(255*Math.pow(Math.max(0,Math.min(1,x)),1/2.2)).toString(16).padStart(2,'0')).join('');

/* ---- programmi ---- */
const NP=24,TESTA='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
const VERT=`layout(location=0) in vec3 aP;layout(location=1) in uvec2 aS;layout(location=2) in vec3 aN;layout(location=3) in vec3 aL;layout(location=4) in vec4 aC;layout(location=5) in float aE;layout(location=6) in float aK;
uniform mat4 uVP;uniform mat4 uM[${NP}];uniform sampler2D uStato;uniform float uPiatto;
vec4 stato(){return texelFetch(uStato,ivec2(int(aS.x),0),0);}
vec3 posto(){vec4 p=uM[aS.y]*vec4(aP*16.,1.);p.y*=uPiatto;return p.xyz;}
vec3 giro(vec3 n){n=mat3(uM[aS.y])*n;n.y/=mix(1.,uPiatto,step(.6,uPiatto));return normalize(n);}
float acceso(vec4 s){return aS.x==16u?1.:smoothstep(aC.a-.035,aC.a+.035,s.r*1.04)*(1.-.52*s.g);}`;
const ACQUA='float acqua(vec2 p){return uMare.x-dot(p,p)/(2.*uMare.y);}';
const PIENO_V=TESTA+VERT+`
uniform mat4 uSoleM;out vec3 vC,vN,vW,vO;flat out float vE;out float vA,vF;
void main(){vec3 p=posto();vec4 s=stato();vC=pow(aC.rgb,vec3(2.2));vN=giro(aN);vW=p;vE=aE;vA=acceso(s);vF=s.b*vA*(1.-smoothstep(.0,.30,s.r*1.04-aC.a));vec4 o=uSoleM*vec4(p+vN*.03,1.);vO=o.xyz*.5+.5;gl_Position=uVP*vec4(p,1.);}`;
const PIENO_F=TESTA+`in vec3 vC,vN,vW,vO;flat in float vE;in float vA,vF;out vec4 o;
uniform sampler2DShadow uOmbra;uniform sampler2D uTerra;uniform vec3 uLuce,uS0,uS1,uCaldo,uSoleC,uEmiS,uEmiT,uMetD,uMetL;uniform float uNotte,uF,uS,uT,uMet,uNeve,uTexel,uSet[15],uPia,uLampo;uniform vec2 uMare;
${ACQUA}
float ombra(){vec3 q=vO;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;float s=0.;for(int i=0;i<4;i++)s+=texture(uOmbra,q+vec3((float(i&1)-.5)*uTexel,(float(i>>1)-.5)*uTexel,0.));return s*.25;}
void main(){
  if(vW.y<acqua(vW.xz))discard;
  vec3 N=normalize(vN);vec4 T4=texture(uTerra,vW.xz/24.+.5);float a=vA;
  bool terra=vE>1.5&&vE<3.5;if(terra){float sp=atan(vW.x,vW.z)*2.3873241;int k=int(floor(sp+.5));k=(k%15+15)%15;float q=max(vE>2.5?T4.r*.0:T4.r,uSet[k]);a=floor(q*3.+.5)/3.;}
  vec3 c=vC;
  if(vE>3.5){vec2 k=vec2(vW.x*3.1,vW.z*1.25-uT*.55);vec2 ce=floor(k),l=fract(k)-.5;float h=fract(sin(dot(ce,vec2(12.9,78.2)))*43758.5);
    c=mix(c,vec3(.62,.90,1.),step(.45,h)*(1.-smoothstep(.05,.09,abs(l.y+.10*cos(l.x*5.))))*(1.-smoothstep(.30,.38,abs(l.x))));
    vec2 k2=vec2(vW.x*6.5,vW.z*4.2-uT*1.5),e2=floor(k2),q2=fract(k2)-.5;float h2=fract(sin(dot(e2,vec2(39.3,11.1)))*24634.6);c=mix(c,vec3(1.,.74,.10),step(.80,h2)*(1.-smoothstep(.22,.32,length(q2+vec2(h2-.9,.0)*1.2))));}
  float l=dot(c,vec3(.3,.59,.11));vec3 sp=mix(uS0,uS1,smoothstep(.01,.80,l));sp+=vec3(1.,.55,.20)*T4.g*.30*uNotte;
  vec3 b=mix(sp,c*uCaldo,a);
  b=mix(b,vec3(.90,.95,1.)*mix(vec3(.55,.62,.95),vec3(1.),a),uNeve*smoothstep(.55,.72,N.y+.10*sin(vW.x*3.1)*sin(vW.z*2.7))*(vE>3.5?0.:.92));
  if(uMet>0.){float y=pow(l,.795),al=clamp(vW.y/uPia,0.,3.4),su=smoothstep(.05,1.9,al),fa=dot(vW.xz,vec2(.62,-.78))/8.4,li=(1.-smoothstep(.0,.16,abs(fa-uLampo)))*.55+(1.-smoothstep(.0,.05,abs(fa-uLampo-.27)))*.4;float k=vE>2.5&&vE<3.5?.80:vE>1.5&&vE<2.5?.27+.16*y:.36+.40*su+.34*(y-.5);vec3 m=mix(uMetD,uMetL,clamp(k,0.,1.));m=mix(m,uMetL*1.25,li*.7);b=mix(b,m,uMet);}
  float d=dot(N,uLuce),g=d<-.35?.54:d<.02?.776:1.,om=ombra();
  float bl=terra?T4.b:0.;
  vec3 x=b*(uF*(1.-.30*uMet)*mix(uEmiT,uEmiS,N.y*.5+.5)+uS*(1.+.34*uMet)*mix(uSoleC,vec3(1.),uMet)*g*om)*(1.-.42*bl);
  if(vE>.5&&vE<1.5&&uMet<.5)x=mix(x,vec3(1.,.72,.26)*1.1,max(uNotte,.35)*a);
  x+=vec3(1.,.82,.5)*vF*.55;
  o=vec4(pow(clamp(x,0.,1.),vec3(1./2.2)),1.);}`;
const CONT_V=TESTA+VERT+`uniform vec2 uRis;uniform float uTr;uniform mat4 uV;flat out float vA;out vec3 vW;
void main(){vec3 p=posto();vW=p;vA=acceso(stato());vec4 q=uVP*vec4(p,1.);vec2 n=(mat3(uV)*giro(aL)).xy;float l=length(n);if(aK<.01){gl_Position=vec4(2.,2.,2.,1.);return;}
  if(l>.001)q.xy+=n/l*min(1.,l*1.6)*uTr*aK*2./uRis*q.w;q.z+=.00016*q.w;gl_Position=q;}`;
const CONT_F=TESTA+`flat in float vA;in vec3 vW;out vec4 o;uniform vec3 uSC;uniform vec2 uMare;uniform float uMet;uniform vec3 uMetD;${ACQUA}
void main(){if(vW.y<acqua(vW.xz))discard;vec3 c=mix(uSC,vec3(.0097,.0110,.0152),step(.5,vA));o=vec4(pow(mix(c,uMetD*.42,uMet),vec3(1./2.2)),1.);}`;
const OMBRA_V=TESTA+VERT+'void main(){gl_Position=uVP*vec4(posto(),1.);}',OMBRA_F=TESTA+'void main(){}';
// cerchi di luce visti dall'alto: r = quanto è illuminato il terreno, g = alone caldo, b = ombra sotto a chi cammina
const POZZA_V=TESTA+`layout(location=0) in vec2 aQ;layout(location=1) in vec4 aI;layout(location=2) in vec2 aJ;out vec2 vQ;flat out vec3 vI;void main(){vQ=aQ;vI=vec3(aI.w,aJ);gl_Position=vec4((aI.xy+aQ*aI.z)/12.,0.,1.);}`;
const POZZA_F=TESTA+`in vec2 vQ;flat in vec3 vI;out vec4 o;void main(){float d=length(vQ);if(d>1.)discard;o=vec4((1.-smoothstep(.62,1.,d))*vI.x,(1.-d)*(1.-d)*vI.y,(1.-smoothstep(.15,1.,d))*vI.z,1.);}`;
const MARE_V=TESTA+'out vec2 vQ;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vQ=p*2.-1.;gl_Position=vec4(vQ,.99999,1.);}';
const MARE_F=TESTA+`in vec2 vQ;out vec4 o;uniform mat4 uInv;uniform vec3 uOcchio,uM0,uM1,uMS,uDx,uDz,uSC,uAstroC;uniform vec2 uMare,uAstro;uniform float uT,uNotte,uTr,uMet;uniform sampler2D uTerra;
float bordo(float a){return 8.4*(.972+.030*sin(a*2.+.6)+.022*sin(a*3.+1.9));}
float caso(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec4 a=uInv*vec4(vQ,1.,1.);vec3 d=normalize(a.xyz/a.w-uOcchio);vec3 q=uOcchio-vec3(0.,uMare.x-uMare.y,0.);float b=dot(q,d),h=b*b-dot(q,q)+uMare.y*uMare.y,px=h/max(fwidth(h),1e-6);
  if(px<0.){o=vec4(0.);return;}
  float t=-b-sqrt(max(h,0.));vec3 p=uOcchio+d*t;float r=length(p.xz),an=atan(p.x,p.z),ed=r-bordo(an);
  vec3 c=mix(uM0,uM1,clamp(pow(clamp(1.-h/900.,0.,1.),3.),0.,1.));
  // tratti d'onda: stanno fermi nel mare ma si girano sempre verso chi guarda
  vec2 g=p.xz/2.3,ce=floor(g);float s=caso(ce);vec2 cc=(ce+.5+vec2(s-.5,caso(ce+7.)-.5)*.42)*2.3;vec2 l=p.xz-cc;float u=dot(l,uDx.xz),v=dot(l,uDz.xz);
  float vivo=.5+.5*sin(uT*.8+s*40.),lg=.24+.40*s,on=(1.-smoothstep(.030,.062,abs(v+.07*cos(u*7.))))*(1.-smoothstep(lg*.8,lg,abs(u)))*step(.38,caso(ce+3.))*vivo*step(1.,ed);
  c=mix(c,uMS,on*.55);
  // la spuma attorno alla moneta
  float w=.10+.05*sin(an*23.+uT*1.3)+.03*sin(an*41.-uT*1.9),f1=1.-smoothstep(w,w+.05,ed),x2=.46+.10*sin(uT*.7)+.05*sin(an*17.+uT),f2=(1.-smoothstep(.03,.07,abs(ed-x2)))*step(.30,fract(an*5.7+.2*sin(an*3.)));
  c=mix(c,uMS,max(f1*.95,f2*.50));
  // le luci accese si specchiano nell'acqua
  float al=texture(uTerra,p.xz/24.+.5).g;c+=vec3(1.,.56,.20)*al*(.55+.45*sin(p.x*9.+p.z*7.+uT*2.))*.9*uNotte*step(r,12.);
  // la scia della luna o del sole
  float sc=(vQ.x-uAstro.x)*uAstro.y,sx=1.-smoothstep(.06,.20,abs(sc)+.03*sin(p.z*3.+p.x*2.+uT));float br=step(.46,fract(h*.085+.5*sin(sc*30.+floor(h*.085)*2.+uT*.6)));c=mix(c,uAstroC,sx*br*.62*(1.-smoothstep(20.,260.,h)));
  float ink=1.-smoothstep(uTr*1.1,uTr*1.9,px);c=mix(c,uSC,ink);
  float al2=clamp(px,0.,1.)*(1.-uMet);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*al2,al2);}`;
// fiamme, aloni, scintille
const FUOCO_V=TESTA+`layout(location=0) in vec2 aQ;layout(location=1) in vec4 aI;layout(location=2) in vec4 aJ;uniform mat4 uV,uPr;out vec2 vQ;flat out vec4 vJ;void main(){vQ=aQ;vJ=aJ;vec4 p=uV*vec4(aI.xyz,1.);p.xy+=aQ*aI.w*vec2(1.,aJ.x<.5?1.:1.35);p.z+=aJ.x<.5?.35:.12;gl_Position=uPr*p;}`;
const FUOCO_F=TESTA+`in vec2 vQ;flat in vec4 vJ;out vec4 o;uniform float uT,uNotte;void main(){float k=vJ.x,z=vJ.y;vec3 A=mix(vec3(1.,.55,.14),vec3(.62,.36,1.),vJ.z),B=mix(vec3(1.,.93,.60),vec3(.93,.86,1.),vJ.z);
  if(k<.5){float d=length(vQ);if(d>1.)discard;float a=(1.-d)*(1.-d);o=vec4(mix(A,B,.35)*a*z*.62*(.25+.75*uNotte),0.);return;}
  if(k>1.5){float d=abs(vQ.x)+abs(vQ.y);float a=1.-smoothstep(.55,.75,d);if(a<.01)discard;o=vec4(B*a,a)*z;return;}
  float y=(vQ.y+1.)*.5,x=vQ.x+sin(y*4.-uT*9.+vJ.w)*.13*y,w=sqrt(max(y,0.))*(1.-y)*1.62,e=abs(x)/max(w,.001),f=fwidth(e)*1.2+.02,a=(1.-smoothstep(1.-f,1.,e))*step(.02,y)*step(y,.98);
  float y2=y*1.45,w2=sqrt(max(y2,0.))*max(0.,1.-y2)*.86,i=1.-smoothstep(.85,1.,abs(x)/max(w2,.001));if(a<.01)discard;o=vec4(mix(A,B,i*step(y2,1.)),1.)*a;}`;
const FIG_V=TESTA+'layout(location=0) in vec2 aQ;uniform mat4 uV,uPr;uniform vec4 uDove,uPezzo;uniform vec4 uForma;out vec2 vU;void main(){vec2 q=aQ*.5+.5;vU=uPezzo.xy+vec2(uForma.w<0.?1.-q.x:q.x,1.-q.y)*uPezzo.zw;vec4 p=uV*vec4(uDove.xyz,1.);vec2 k=vec2((q.x-(uForma.w<0.?1.-uForma.x:uForma.x))*uForma.z,q.y-uForma.y)*uDove.w;p.xy+=k;p.z+=.55+k.y*.25;gl_Position=uPr*p;}';
const FIG_F=TESTA+'in vec2 vU;out vec4 o;uniform sampler2D uTex;uniform vec4 uTinta;void main(){vec4 c=texture(uTex,vU);if(c.a<.01)discard;o=vec4(mix(c.rgb,uTinta.rgb*c.a,uTinta.a),c.a);}';

export async function apri(dati){
  const g=atob(dati.dati),b=new Uint8Array(g.length);for(let i=0;i<g.length;i++)b[i]=g.charCodeAt(i);
  const c=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),n=dati.vertici,m=dati.indici;let q=0;
  const V=new ArrayBuffer(n*20),S=new Int16Array(V),B=new Uint8Array(V);
  for(let k=0;k<3;k++){let p=0;for(let i=0;i<n;i++){p=(p+((c[q+i]<<8)|c[q+n+i]))&0xffff;S[i*10+k]=p}q+=2*n}
  // ordine nel file: normale, normale liscia, posto, parte, contorno, tipo, rosso, verde, blu, soglia
  for(const d of[8,9,10,12,13,14,6,7,15,11,16,17,18,19]){let p=0;for(let i=0;i<n;i++){p=(p+c[q+i])&255;B[i*20+d]=p}q+=n}
  const I=new Uint32Array(m);let p=0;for(let i=0;i<m;i++){const z=c[q+i]|c[q+m+i]<<8|c[q+2*m+i]<<16;p+=z&1?-(z+1)/2:z/2;I[i]=p}
  return{...dati,dati:null,V,I}}

export function scena(tela,M,{fine=1}={}){
  const gl=tela.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,depth:true,stencil:false,powerPreference:'default'});if(!gl)throw Error('Questo telefono non disegna in tre dimensioni');
  const O={az:0,el:31*GR,dist:46,centro:[0,1,0],fov:22*GR,sx:0,sy:0,giorno:0,sera:0,met:0,metD:hex('#8a4218'),metL:hex('#ffd9b8'),piatto:1,neve:0,t:0,buioFiamme:1,astro:[.55,1],settori:new Float32Array(15),lampo:-2};
  const NG=160,stato=new Uint8Array(NG*4),parti=M.parti.map(()=>UNO()),base=M.parti.map(p=>p.m?new Float32Array(p.m):UNO()),NOME=Object.fromEntries(M.parti.map((p,i)=>[p.nome,i]));
  parti.forEach((_,i)=>parti[i]=base[i]);stato[16*4]=255;
  let G,L=1,H=1,W=1,A=1,px=1,VP,Vi,Pr,occhio=[0,0,1],col=ora(0),ombre=true,luciVive=[],pozzeVive=[],sporco=true;const figure={};
  const prog=(v,f)=>{const s=(t,c)=>{const q=gl.createShader(t);gl.shaderSource(q,c);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(q)+c.split('\n').slice(0,3).join('\n'));return q},p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,v));gl.attachShader(p,s(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(p));
    const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');u[k]=gl.getUniformLocation(p,a.name)}return{p,u}};
  function prepara(){
    G={pieno:prog(PIENO_V,PIENO_F),cont:prog(CONT_V,CONT_F),ombra:prog(OMBRA_V,OMBRA_F),pozza:prog(POZZA_V,POZZA_F),mare:prog(MARE_V,MARE_F),fuoco:prog(FUOCO_V,FUOCO_F),fig:prog(FIG_V,FIG_F)};
    G.va=gl.createVertexArray();gl.bindVertexArray(G.va);const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,M.V,gl.STATIC_DRAW);
    const at=(l,n,t,no,o)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,t,no,20,o)};at(0,3,gl.SHORT,true,0);gl.enableVertexAttribArray(1);gl.vertexAttribIPointer(1,2,gl.UNSIGNED_BYTE,20,6);
    at(2,3,gl.BYTE,true,8);at(3,3,gl.BYTE,true,12);at(4,4,gl.UNSIGNED_BYTE,true,16);at(5,1,gl.UNSIGNED_BYTE,false,11);at(6,1,gl.UNSIGNED_BYTE,true,15);
    const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,M.I,gl.STATIC_DRAW);gl.bindVertexArray(null);
    const tex=(w,h,fi,fo,ty,f,d=null)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,fi,w,h,0,fo,ty,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
    G.stato=tex(NG,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.NEAREST,stato);
    G.nt=256;G.terra=tex(G.nt,G.nt,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR);G.fTerra=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,G.fTerra);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,G.terra,0);
    G.no=fine>1?2048:1024;G.om=tex(G.no,G.no,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
    G.fOm=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,G.fOm);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,G.om,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    // quadratini ripetuti: pozze di luce e fiamme
    const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const lista=(n2)=>{const a=gl.createVertexArray(),b=gl.createBuffer(),pa=(4+n2)*4;gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,pa,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,n2,gl.FLOAT,false,pa,16);gl.vertexAttribDivisor(2,1);gl.bindVertexArray(null);return{a,b}};
    G.pz=lista(2);G.fu=lista(4);G.qv=gl.createVertexArray();gl.bindVertexArray(G.qv);gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);G.vuoto=gl.createVertexArray();
    for(const n in figure)figure[n].tex=null;ombre=sporco=true}
  function carica(f){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,f.im);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);f.tex=t}
  prepara();let perso=false;
  tela.addEventListener('webglcontextlost',e=>{e.preventDefault();perso=true});tela.addEventListener('webglcontextrestored',()=>{perso=false;prepara();tela.dispatchEvent(new Event('tornata'))});

  function misura(w,h,r){L=w;H=h;px=r;W=Math.max(1,Math.round(w*r));A=Math.max(1,Math.round(h*r));if(tela.width!==W||tela.height!==A){tela.width=W;tela.height=A}}
  function camera(){const c=Math.cos(O.el),d=[Math.sin(O.az)*c,Math.sin(O.el),Math.cos(O.az)*c];occhio=[0,1,2].map(i=>O.centro[i]+d[i]*O.dist);Vi=guarda(occhio,O.centro,O.el>1.5?[-Math.sin(O.az),0,-Math.cos(O.az)]:[0,1,0]);
    const f=1/Math.tan(O.fov/2),n=Math.max(1,O.dist-24),k=O.dist+70;Pr=new Float32Array([f*A/W,0,0,0,0,f,0,0,-O.sx,-O.sy,(k+n)/(n-k),-1,0,0,2*k*n/(n-k),0]);VP=per(Pr,Vi)}
  const proietta=(x,y,z)=>{y*=O.piatto;const w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];return[(((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w)+1)/2*L,(1-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w)/2*H,w]};
  const mUni=new Float32Array(NP*16);
  const comuni=(p,vp)=>{gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniformMatrix4fv(p.u.uM,false,mUni);gl.uniform1f(p.u.uPiatto,O.piatto);gl.uniform1i(p.u.uStato,0)};
  const MARE=[-.80,78];
  function disegna(){
    if(perso||gl.isContextLost())return;camera();parti.forEach((m,i)=>mUni.set(m,i*16));gl.disable(gl.SCISSOR_TEST);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,G.stato);if(sporco)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,NG,1,gl.RGBA,gl.UNSIGNED_BYTE,stato);
    // 1. le luci per terra
    if(sporco){const d=new Float32Array(pozzeVive.length*6);pozzeVive.forEach((p,i)=>d.set(p,i*6));gl.bindFramebuffer(gl.FRAMEBUFFER,G.fTerra);gl.viewport(0,0,G.nt,G.nt);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.blendFunc(gl.ONE,gl.ONE);
      gl.useProgram(G.pozza.p);gl.bindVertexArray(G.pz.a);gl.bindBuffer(gl.ARRAY_BUFFER,G.pz.b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);if(d.length)gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,d.length/6);gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND);sporco=false}
    // 2. le ombre: il sole sta sempre alla sinistra di chi guarda
    const sa=O.az-38*GR,se=mix1(47,40,O.met)*GR,luce=[Math.sin(sa)*Math.cos(se),Math.sin(se),Math.cos(sa)*Math.cos(se)],Vs=guarda(luce.map(x=>x*30),[0,1,0]),q=10.4,Ps=new Float32Array([1/q,0,0,0,0,1/q,0,0,0,0,-2/44,0,0,0,-52/44-.0,1]),SM=per(Ps,Vs);
    if(ombre){gl.bindFramebuffer(gl.FRAMEBUFFER,G.fOm);gl.viewport(0,0,G.no,G.no);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2.2,6);comuni(G.ombra,SM);gl.bindVertexArray(G.va);gl.drawElements(gl.TRIANGLES,M.indici,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);ombre=false}
    // 3. il mare, poi l'isola
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,A);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.CULL_FACE);gl.disable(gl.DEPTH_TEST);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,G.terra);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,G.om);
    if(O.met<1){const p=G.mare,u=p.u;gl.useProgram(p.p);gl.uniformMatrix4fv(u.uInv,false,inversa(VP));gl.uniform3fv(u.uOcchio,occhio);gl.uniform3fv(u.uM0,col.mare[0]);gl.uniform3fv(u.uM1,col.mare[1]);gl.uniform3fv(u.uMS,col.spuma);gl.uniform3fv(u.uSC,mescola(col.spento[2],[.0097,.011,.0152],1-col.notte));gl.uniform3f(u.uDx,Math.cos(O.az),0,-Math.sin(O.az));gl.uniform3f(u.uDz,Math.sin(O.az),0,Math.cos(O.az));gl.uniform2fv(u.uMare,MARE);gl.uniform1f(u.uT,O.t);gl.uniform1f(u.uNotte,col.notte);gl.uniform1f(u.uTr,px*1.05);gl.uniform1f(u.uMet,O.met);gl.uniform1i(u.uTerra,1);gl.uniform2f(u.uAstro,O.astro[0],W/A*2.2);gl.uniform3fv(u.uAstroC,O.astro[2]??[1,.94,.72]);gl.bindVertexArray(G.vuoto);gl.drawArrays(gl.TRIANGLES,0,3)}
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.bindVertexArray(G.va);
    {const p=G.pieno,u=p.u;comuni(p,VP);gl.uniformMatrix4fv(u.uSoleM,false,SM);gl.uniform1i(u.uOmbra,2);gl.uniform1i(u.uTerra,1);gl.uniform3fv(u.uLuce,luce);gl.uniform3fv(u.uS0,col.spento[0]);gl.uniform3fv(u.uS1,col.spento[1]);gl.uniform3fv(u.uCaldo,col.caldo);gl.uniform3fv(u.uSoleC,col.sole);gl.uniform3f(u.uEmiS,1,1,1);gl.uniform3fv(u.uEmiT,col.terra);gl.uniform3fv(u.uMetD,O.metD);gl.uniform3fv(u.uMetL,O.metL);
     gl.uniform1f(u.uNotte,col.notte);gl.uniform1f(u.uF,col.sf);gl.uniform1f(u.uS,col.ss);gl.uniform1f(u.uT,O.t);gl.uniform1f(u.uMet,O.met);gl.uniform1f(u.uNeve,O.neve*(1-O.met));gl.uniform1f(u.uTexel,1.3/G.no);gl.uniform1fv(u.uSet,O.settori);gl.uniform1f(u.uPia,O.piatto);gl.uniform1f(u.uLampo,O.lampo);gl.uniform2fv(u.uMare,O.met>.5?[-99,1e6]:MARE);gl.drawElements(gl.TRIANGLES,M.indici,gl.UNSIGNED_INT,0)}
    gl.cullFace(gl.FRONT);{const p=G.cont,u=p.u;comuni(p,VP);gl.uniformMatrix4fv(u.uV,false,Vi);gl.uniform2f(u.uRis,W,A);gl.uniform1f(u.uTr,O.tratto*px);gl.uniform3fv(u.uSC,col.spento[2]);gl.uniform1f(u.uMet,O.met);gl.uniform3fv(u.uMetD,O.metD);gl.uniform2fv(u.uMare,O.met>.5?[-99,1e6]:MARE);gl.drawElements(gl.TRIANGLES,M.contorno,gl.UNSIGNED_INT,0)}
    gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    // 4. le figure (Rally) e le fiamme
    for(const f of Object.values(figure)){if(!f.si||!f.im)continue;if(!f.tex)carica(f);const p=G.fig,u=p.u;gl.useProgram(p.p);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,f.tex);gl.uniform1i(u.uTex,3);gl.uniformMatrix4fv(u.uV,false,Vi);gl.uniformMatrix4fv(u.uPr,false,Pr);gl.uniform4f(u.uDove,f.x,f.y,f.z,f.h);gl.uniform4fv(u.uPezzo,f.pezzo);gl.uniform4f(u.uForma,f.fx,f.fy,f.asp,f.verso);gl.uniform4fv(u.uTinta,f.tinta??[0,0,0,0]);gl.bindVertexArray(G.qv);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    if(luciVive.length&&O.met<.5){const d=new Float32Array(luciVive.length*8);luciVive.forEach((p,i)=>d.set(p,i*8));const p=G.fuoco,u=p.u;gl.useProgram(p.p);gl.uniformMatrix4fv(u.uV,false,Vi);gl.uniformMatrix4fv(u.uPr,false,Pr);gl.uniform1f(u.uT,O.t);gl.uniform1f(u.uNotte,col.notte);gl.bindVertexArray(G.fu.a);gl.bindBuffer(gl.ARRAY_BUFFER,G.fu.b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,luciVive.length)}
    gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null)}
  O.tratto=1.25;
  return{O,gl,misura,disegna,proietta,camera,stato,parti,base,NOME,per,figure,M,
    gruppo(i,v,fioco=0,lampo=0){const o=i*4;stato[o]=Math.round(Math.max(0,Math.min(1,v))*245);stato[o+1]=Math.round(fioco*255);stato[o+2]=Math.round(lampo*255);sporco=true},
    pozze(l){pozzeVive=l;sporco=true},luci(l){luciVive=l},ora(g,sera=0){O.giorno=g;col=ora(g,sera);return col},ombre(){ombre=true},
    muovi(nome,m){const i=NOME[nome];if(i!=null)parti[i]=per(base[i],m)},colori:()=>col,persa:()=>perso,
    libera(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}
