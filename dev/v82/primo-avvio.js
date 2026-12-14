// Primo ingresso. Un solo gesto lega la moneta alla C. Tempi reali in ms.
const FIRST_END = 3000;
function prepareFirst(s){
 for(const q of ['.table','.sky','.ringfront','.ringback','.beams','.ripple',
   '.confetti','.trail','.lightburst']) alpha(s.g(q),0);
 alpha(s.shadow,0);
 attr(s.g('.cut'),'height',550);
 for(const star of s.stars) alpha(star,0);
}
function firstFrame(s,t){
 const [axis]=s.target, logoScale=s.target[2]/288, baseline=530;
 const landX=axis+s.letters[0].x*logoScale, landY=baseline+6*logoScale;
 const wind=pulse(t,225,600), lift=shutter(t,440,670,700,1100);
 const follow=shutter(t,255,515,1450,1900);
 const settle=ease(t,850,1710), wave=shutter(t,1600,1980,2550,2920);
 const nod=pulse(t,1410,1760), wink=shutter(t,2050,2170,2320,2460);
 const sway=sinWave(t,3200);
 const cx=axis+15*(1-settle)+5*wind, feet=478, k=1.58;
 const bounce=6*wind-5*lift+3*nod+1.2*sway;
 const arm=61-17*wind+21*lift-58*ease(t,790,1350);
 const angle=arm*PI/180;
 const throwAt=650, touch=1480;
 const u=step(t,throwAt,touch), rebound=arc(t,touch,1710);
 const halo=s.g('.halo'), shadow=s.g('.earth');
 place(halo,axis,362,.97);alpha(halo,.40+.09*nod);
 transform(shadow,shift(axis,477)+' '+size(.55,.65)+' translate(-196.5 -646)');
 alpha(shadow,.15);

 // Rally segue la moneta con lo sguardo e poi guarda chi apre l’app.
 transform(s.actor,shift(cx,feet)+' '+size(k)+' translate(-80 -163)');
 transform(s.upper,shift(0,bounce));
 turnAt(s.armL,arm,55,98);
 turnAt(s.arm,-17-81*wave-5*lift,105,98);
 turnAt(s.fore,-12-13*wave+wave*16*sinWave(t-1900,510),118.4,112.5);
 turnAt(s.head,-4-6*wind+7*lift-10*nod+7*wink+2*sway,80,92);
 turnAt(s.earL,8*nod-7*lift,38,47);turnAt(s.earR,-8*nod+7*lift-9*wink,122,47);
 turnAt(s.tail,10*sinWave(t,1270),117,131);turnAt(s.tip,16*sinWave(t-100,1270),137.5,110);
 const gazeY=2.2-6*ease(t,480,905)+8*ease(t,955,1390);
 for(let i=0;i<2;i++){
  const c=i?wink:0;
  alpha(s.whites[i],1-ease(c,.56,.78));alpha(s.fills[i],1-ease(c,.63,.79));
  transform(s.eyes[i],shift(-3.7*follow,gazeY*follow));
  transform(s.masks[i],shift(0,27.5*c));alpha(s.lids[i],ease(c,.57,.72));
 }

 // La moneta parte dallo zoccolo. Una parabola e un solo rimbalzo.
 const handX=cx+k*(-25-19*Math.cos(angle)-28*Math.sin(angle))-17;
 const handY=feet+k*(-65-19*Math.sin(angle)+28*Math.cos(angle)+bounce)-26;
 const x=t<throwAt?handX:mix(107,landX,u)-21*arc(u,0,1);
 const y=t<throwAt?handY:mix(320,landY,u)-164*arc(u,0,1)-12*rebound;
 const stamp=ease(t,1570,1800);
 const radius=.83+.07*wind+.10*arc(u,0,.68)-.28*ease(u,.47,1)+.04*rebound+.16*stamp;
 const shine=pulse(t,80,475)+pulse(t,1170,1490);
 spinCoin(s,x,y,radius,-26-10*wind-8*u,PI*ease(u,.05,.79),shine);
 alpha(s.heroCoin,1-stamp);
 const glint=s.g('.sheen');
 place(glint,x-23*radius,y-38*radius,.50*shine,18*shine);attr(glint,'color','#fff');
 alpha(glint,shine);

 // La C incisa resta ferma mentre il bordo dorato si dissolve.
 transform(s.word,shift(axis,baseline)+' '+size(logoScale));
 alpha(s.word,t>=touch?1:0);
 s.letters.forEach(({node,x},i)=>{
   const start=1670+i*32, appear=ease(t,start,start+260);
   alpha(node,i?appear:stamp);
   transform(node,shift(x,i?14*(1-appear):0));
 });
 const sparks=[[110,224],[302,226],[329,385],[63,422],[316,456],[160,178]];
 sparks.forEach(([px,py],i)=>{
  const star=s.stars[i], z=.28+.13*sinWave(t+i*403,2100);
  place(star,px,py+5*sinWave(t+i*270,3000),z,12*sinWave(t,2900));
  attr(star,'color',i%3?'#fffef0':'#ffdf55');alpha(star,.83);
 });
 for(let i=0;i<6;i++){
  const star=s.stars[6+i], f=step(t,touch+i*9,1990+i*9);
  const a=PI*(.29+i*.28), dist=26+31*(1-(1-f)**2);
  place(star,landX+dist*Math.cos(a),landY+dist*Math.sin(a),.34*pulse(f,0,1),30*f);
  attr(star,'color',i%2?'#fff':'#ffce24');alpha(star,pulse(f,0,1));
 }
}
function sinWave(t,period){return Math.sin(2*PI*t/period)}
