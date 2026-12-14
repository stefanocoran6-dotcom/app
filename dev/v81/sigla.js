const ORIGINAL_RALLY = FIGURE_HERE;
const END=5720,QUICK=4240;
const clamp=n=>Math.min(1,Math.max(0,n)), mix=(a,b,u)=>a+(b-a)*u;
const step=(t,l,r)=>clamp((t-l)/(r-l)),curve=u=>u*u*(3-2*u);
const ease=(t,l,r)=>curve(step(t,l,r)), pulse=(t,l,r)=>Math.sin(Math.PI*step(t,l,r));
const arc=(t,l,r)=>{const a=step(t,l,r);return 4*a*(1-a)};
const shift=(x,y)=>'translate('+x+' '+y+')',size=(x,y=x)=>'scale('+x+' '+y+')';

const shutter=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const PI=Math.PI,attr=(n,k,v)=>n.setAttribute(k,v);
const turnAt=(n,a,x,y)=>attr(n,'transform','rotate('+a+' '+x+' '+y+')');
const transform=(n,s)=>attr(n,'transform',s),alpha=(n,k)=>attr(n,'opacity',clamp(k));

function spinCoin(s,cx,cy,scale,tilt,phase,shine){
 const base=s.heroCoin, [edge,face,flash]=base.children;
 transform(base,shift(cx,cy)+' rotate('+tilt+') '+size(scale));
 const cf=Math.abs(Math.cos(phase)),sn=Math.abs(Math.sin(phase));
 transform(face,size(Math.max(.003,cf),1));
 transform(edge,'translate('+(Math.sin(phase*2)*8)+' 0) '+size(.8+.2*sn,1));
 alpha(edge,1-ease(cf,.05,.29));alpha(face,ease(cf,.01,.14));
 alpha(flash,shine*cf);attr(flash,'stroke-dasharray','16 40');attr(flash,'stroke-dashoffset',16-42*shine);
}
const ink='#152640', ochre='#ff9817', fresh='#27cb94';
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(children,props='')=>'<g '+props+'>'+children+'</g>';
const at=(x,y,n,s=1,a=0)=>group(n,'transform="'+shift(x,y)+' rotate('+a+') '+size(s)+'"');
const shape=(d,c='none',w=1.6,line=ink,extra='')=>'<path d="'+d+'" stroke="'+(w?line:'none')+'" fill="'+c+'" stroke-width="'+w+'" '+extra+'/>';
const box=(x,y,w,h,r,c,st=1.6,line=ink,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+(st?line:'none')+'" stroke-width="'+st+'" '+extra+'/>';
const el=(x,y,r,v,c,w=0,line=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+v+'" fill="'+c+'" stroke="'+(w?line:'none')+'" stroke-width="'+w+'"/>';
const gleam=shape('M0 -23Q3 -3 20 0Q2 3 0 23Q-3 3 -20 0Q-2 -3 0 -23Z','currentColor',0);
const scatter=(n,cl,g)=>group(g.repeat(n),'class="'+cl+'"');
const tinyC=shape('M3.3 -4Q-4 -9 -5 0Q-4 9 3.3 4','none',2.55);
const flatToken=el(0,0,9.3,9.3,'#ffb121',1.45)+el(0,-1.4,9.1,8.35,'#ffdf40',1.45)+at(0,-1.4,tinyC);
const line=(d,hex,w=1)=>shape(d,'none',w,hex);
const urlColor=(n,u)=>'url(#'+n+'-'+u+')';
function paintSet(u){
 const lin=(n,col,h=0)=>'<linearGradient id="'+n+'-'+u+'" x1="0%" y1="0%" x2="'+(h?'100%':'12%')+'" y2="'+(h?'36%':'100%')+'">'+col.map((v,i)=>'<stop offset="'+(i/(col.length-1))+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
 const rad=(n,col)=>'<radialGradient id="'+n+'-'+u+'" cx="35%" cy="28%" r="74%">'+col.map((v,i)=>'<stop offset="'+(i/(col.length-1))+'" stop-color="'+v+'"/>').join('')+'</radialGradient>';
 return rad('cheek',['#ffe1d2','#ffad9e','#ff8e88','#f76b70','#d94c61'])
 +lin('ear',['#ffbd9f','#fc8b7b','#f76460'])
 +lin('disk',['#fff193','#ffc937','#ffac19'],1)
 +lin('mint',['#95f8c7','#43d2a4','#14b990'])
 +lin('blue',['#bdeaff','#83beff','#4f98ef'])
 +lin('fold',['#ead0a9','#fff9ec','#ffffff','#fffef8'],1)
 +lin('paper',['#ffffed','#fae5c4','#e7ba8a'])
 +lin('leather',['#326596','#174573','#16305d'])
 +lin('casing',['#69f4c4','#28d69f','#129882'])
 +lin('glass',['#e8ffff','#bbf5ff','#85d6ff'],1)
 +lin('lip',['#ffe2bc','#ffb18d'])
 +lin('sunset',['#61dfc3','#a0f4ca','#83e1b9']);
}
function bookArt(u){
 const side=()=>'<g class="leaf">'+seq(9,i=>shape('M0 0',[ink,urlColor('casing',u),urlColor('paper',u),'none','none','none','#fffcf1','#fff9ec',urlColor('fold',u)][i],[3,2.4,2.25,1.1,1.15,1.05,1.55,1.25,1.75][i],i>=3&&i<=5?'#b99066':ink))+'</g>';
 return '<g class="volume">'+side()+side()
 +'<g class="flaps">'+seq(3,i=>shape('M0 0',i%2?'#fff5df':'#fffff8',1.8))+'</g>'
 +'<g class="wrap">'+shape('M0 0',urlColor('leather',u),2.6)+shape('M0 0','none',1.4,'#7ae7be')
 +'</g>'
 +'<g class="leatheredge">'+shape('M0 0','#15375c',2.35)+line('M0 0','#4dd4ac',2.5)+'</g>'
 +'<g class="binding">'+shape('M0 0','#10a783',1.9)+line('M0 0',ink,1.35)+'</g>'
 +'<g class="bookmark">'+shape('M-11 0H11V48L0 39L-11 48Z','#f56559',2.15)+shape('M-10 1H10V11L-10 7Z','#bc353e',0)+'</g></g>';
}
function piggy(u){
 const heel=shape('M-10 -25H10L8 -2Q1 2 -7 -2Z','#da4e57',2.55);
 const ear=shape('M-14 -1Q-16 -9 -6 -25Q-4 -28 0 -25Q9 -19 12 -5',urlColor('ear',u),2.6)
 +shape('M-8 -7Q-8 -13 -4 -18Q2 -16 6 -8Q-4 -9 -8 -7Z','#d45768',0);
 const brass=group(at(0,0,flatToken,1.89,-11),'class="penny"');
 return '<g class="bank-pig">'
 +at(-22,-1,heel)+at(32,-1,heel)+group(line('M-43 -43C-74 -38 -57 -74 -53 -58Q-51 -49 -67 -52',ink,7.1)+line('M-43 -43C-74 -38 -57 -74 -53 -58Q-51 -49 -67 -52','#ff9690',3.3),'class="curl"')
 +at(30,-68,ear,1.04,23)
 +shape('M-44 -41C-44 -100 46 -95 46 -42Q46 -12 23 -10L19 0Q11 4 5 0L1 -8H-16L-20 1Q-29 5 -34 0L-35 -14Q-48 -25 -44 -41Z',urlColor('cheek',u),2.85)
 +shape('M-39 -27C-12 -4 27 -12 42 -39Q41 -18 21 -12L17 -2H7L3 -10L-17 -10L-21 -1H-32L-34 -15Z','#e96065',0)
 +line('M-35 -51Q-30 -66 -21 -68','#fff3e4',5)
 +line('M-16 -72L-14 -73','#fff4e8',3)
 +line('M-12 -76Q2 -80 18 -75',ink,6)
 +brass
 +line('M-13 -75Q3 -78 19 -74','#d8525f',2.9)
 +group(at(3,-60,ear,.98,-7),'class="flop"')
 +group(el(25,-51,4,5,ink)+el(26,-52.7,1.25,1.45,'#fff'),'class="pig-eye"')
 +el(8,-37,8.3,4.7,'#f37170')
 +shape('M36 -48Q59 -54 59 -34Q59 -15 34 -20Q24 -21 24 -34Q24 -45 36 -48Z','#e7646b',2.5)
 +el(45,-34,14,14.4,urlColor('lip',u),2.4)+el(40,-33,2.25,4,ink)+el(50,-34,2.25,4,ink)
 +line('M37 -41L40 -43','#fffcdb',2.65)
 +shape('M10 -27Q13 -21 20 -25','none',2.7)
 +'</g>';
}

// I quattro livelli del piano. Le figure condividono la stessa prospettiva del libro.
function titolo(u) {
 const stock=box(-53,-72,106,65,8,'#fff9e2',3)+box(-46,-65,92,51,5,'#bee9ff',2.4)
 +line('M-34 -51H4M-34 -40H-9M-34 -29H-17',ink,4)
 +line('M16 -54H33','#28709e',3.8);
 const seal=shape('M-11 0L-17 30L0 22L15 30L10 -1Z','#fa716b',2.6)
 +el(0,0,18,18,urlColor('disk',u),2.6)+at(0,0,tinyC,1.82);
 return at(0,0,stock+at(22,-26,group(seal,'class="seal"')),1,6);
}
function bilancio(u) {
 const report=box(-45,-91,70,89,6,'#fffae8',3)+box(-36,-80,52,15,3,urlColor('mint',u),2.1)
 +line('M-34 -53H13M-34 -42H13M-34 -31H13M-34 -20H13','#5796b6',3.4)
 +line('M-12 -57V-16',ink,2.4);
 const lens=line('M11 12L33 33',ink,14)+line('M15 16L32 33','#ff8745',8)+line('M14 15L17 18','#fff193',7)
 +el(0,0,24,24,'#ffc635',2.8)+el(0,0,18,18,urlColor('glass',u),2.5)
 +line('M-9 7L-3 -1L1 3L9 -7','#1b769c',3)+line('M-13 -4Q-10 -12 -3 -13','white',2.65);
 return at(0,0,report,1,-7)+group(lens,'class="inspect"');
}
function portafoglio(u){
 const bag=box(-21,-85,42,27,7,'#ffbf35',3)+box(-12,-77,24,17,3,'#fff7dd',2.8)
 +box(-52,-66,104,65,9,'#4095df',3.1)+box(-52,-68,104,33,8,urlColor('blue',u),3)
 +box(-40,-43,12,17,3,'#ffd64b',2.3)+box(28,-43,12,17,3,'#ffd64b',2.3);
 const pie=el(0,0,24,24,urlColor('mint',u),2.8)+shape('M0 0V-24A24 24 0 0 1 24 0Z','#ffe053',2.6)
 +shape('M0 0H24A24 24 0 0 1 -12 20.785Z','#ff8e78',2.6)+el(0,0,7,7,'#fff',2.4);
 return bag+at(0,-29,group(pie,'class="asset-mix"'));
}
const stops=[[-86,234,1550],[83,202,1980],[-66,93,2410],[68,64,2840]];
const linesData=[
 [0,286,-14,263,-86,284,-86,234],
 [-86,234,-29,234,83,275,83,202],
 [83,202,0,202,16,93,-66,93],
 [-66,93,-16,93,68,124,68,64]
];
function roadArt(uid){
 const pathLayer=(stroke,thickness,dashed=false)=>seq(stops.length,i=>shape('M0 0','none',thickness,stroke,'class="step-path p'+i+'"'+(dashed?' stroke-dasharray="1 9"':'')));
 const marker=i=>el(0,3.8,16,15,ink,1.5)+el(0,0,16,15,'#ffde48',2.4)+line('M-11 -5Q-8 -11 -3 -12','#fff8b6',1.85)+
   '<text fill="#142436" x="0" y="6.1" font-family="Bricolage Grotesque,sans-serif" font-weight="830" font-size="18" text-anchor="middle">'+(i+1)+'</text>';
 const sculptures=[piggy(uid),titolo(uid),bilancio(uid),portafoglio(uid)];
 return '<g class="lesson-route">'+pathLayer('#fffdf5',14)+pathLayer(ink,10.4)+pathLayer('#32d098',6.2)+pathLayer('#fffadf',2.15,true)
 +group(el(0,0,15,4,'#644826'),'class="coin-contact"')+group(el(0,0,9,7,'#fff',2.5)+el(0,0,5.1,4.5,'#ffbb15'),'class="start-dot"')
 +stops.map((_,i)=>group(group(el(1,0,51,9,'#d7c6a9')+el(3,-1,37,5.5,'#b29d7c'),'opacity=".67" class="under"')
 +group(sculptures[i],'class="sculpt"')+group(marker(i),'class="numbered"')
 +group(el(0,0,23,23,'none',2.2,'#ffbe29'),'class="ringlet"')
 +group(seq(7,j=>group(gleam)),'class="sparkles"'),'class="step-'+i+'"')).join('')+'</g>';
}
function ambient(uid){
 const halo=urlColor('aura',uid),light=urlColor('glow',uid);
 return group(box(-2,-2,397,856,0,urlColor('sunset',uid),0),'class="sky"')
 +'<g class="halo">'+el(0,0,300,330,halo)+group(seq(16,i=>at(0,0,shape('M0 0L-44 -365H44Z',light,0),1,i*22.5)),'class="beams"')+'</g>';
}
function makeSplash(root,unique){

  const local=ORIGINAL_RALLY.replace(/id="([\w-]+)"/g,'id="$1-'+unique+'"').replace(/url\(#([\w-]+)\)/g,'url(#$1-'+unique+')');
  const target=[196.5,512,300];
  const stuff=document.createElement('div');stuff.className='cc-scene';stuff.setAttribute('aria-hidden','true');
  stuff.innerHTML=`<svg class="cc-rally" width="393" height="852" viewBox="0 0 393 852" xmlns="http://www.w3.org/2000/svg">
  <defs>${paintSet(unique)}COIN_HERE
   <radialGradient id="aura-${unique}"><stop stop-color="#fffcb4"/><stop offset=".39" stop-color="#fff0a2" stop-opacity=".95"/><stop offset=".88" stop-color="#ffffca" stop-opacity=".12"/><stop offset="1" stop-color="#fffed5" stop-opacity="0"/></radialGradient>
   <linearGradient id="glow-${unique}" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#fff9cd" stop-opacity="0"/><stop offset="1" stop-color="#fffefa" stop-opacity=".67"/></linearGradient>
   <clipPath id="curtain-${unique}"><rect class="cut" x="-4" y="-12" width="402" height="492"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
   ${ambient(unique)}
   <ellipse class="earth" cx="196.5" cy="646" rx="138" ry="12" fill="#087558"/>
   <g class="ringback">${el(0,0,96,12,'#148b70',3.3,'#fff797')}${el(0,1.3,87,8,'#156452')}</g>
   <g clip-path="url(#curtain-${unique})"><g class="actor">${local}</g></g>
   <g class="ringfront">${shape('M-96 0H96C96 16 -96 16 -96 0Z','#28be8d',0)}${line('M-96 0C-96 16 96 16 96 0','#fffcc9',3.2)}${line('M-72 13Q-41 19 -8 19','#f9ffec',2.45)}</g>
   <g class="table">${bookArt(unique)}${roadArt(unique)}</g>
   <g class="lightburst">${el(0,0,107,132,'url(#aura-'+unique+')')}${el(0,0,33,33,'#fffed9')}</g>
   <g class="ripple">${el(0,0,80,21,'none',2.6,'#fffdf2')}${el(0,0,61,15,'none',1.6,'#ffe355')}</g>
   ${scatter(26,'specks',group(gleam))}
   ${scatter(28,'confetti',box(-2,-5,4,10,1.5,'currentColor',0))}
   <g class="trail">${line('M0 0','#fffdef',4.5)}${line('M0 0','#ffe273',2.8)}</g>
  <g class="flying"><g class="coin-art">
    <g class="edge3d" stroke="#191b21" stroke-width="3.3" stroke-linecap="round">
    <rect x="-9" y="-46" width="18" height="96" rx="7.5" fill="#ff9d1c"/>
    <path d="M-8 -31h16M-8 -15h16M-8 1h16M-8 17h16M-8 33h16" stroke-width="2.9"/></g>
    <use href="#coin" x="-60" y="-60" width="120" height="120"/>
    <path class="flash" d="M-25 -14Q-23 -29 -9 -36" stroke="#fffae2" fill="none" stroke-width="3.8" stroke-linecap="round"/>
  </g></g>
   <g class="sheen">${gleam}</g>
  </g>
  </svg>
  <div class="cc-word">${Array.from('centcraft',x=>'<span>'+x+'</span>').join('')}</div>`;
  root.classList.add('isLaunching');root.append(stuff);
  const cache={},batch={};
  const g=q=>cache[q]||(cache[q]=stuff.querySelector(q)),all=q=>batch[q]||(batch[q]=Array.from(stuff.querySelectorAll(q)));
  const tag=p=>g('.r3-'+p);
  const eyes=tag('eyes');
  const whites=Array.from(eyes.children).filter(el=>el.tagName==='ellipse');
  const fills=Array.from(eyes.children).filter(el=>el.tagName==='g');
  for(const x of [63,97]){
    const edge=document.createElementNS('http://www.w3.org/2000/svg','path');
    edge.setAttribute('class','cc-lid');edge.setAttribute('fill','none');edge.setAttribute('stroke','#301a13');edge.setAttribute('stroke-linecap','round');edge.setAttribute('stroke-width',3.3);
    edge.setAttribute('d','M'+(x-9)+' 48 Q'+x+' 39 '+(x+9)+' 48');eyes.append(edge);
  }
  const word=g('.cc-word');

  return {root,stuff,g,all,heroCoin:g(".coin-art"),actor:g(".actor"),target,word,letters:all('.cc-word span'),stars:all(".specks>g"),bits:all(".confetti>rect"),w:word.offsetWidth,h:word.offsetHeight,
          arm:tag('armR'),armL:tag('armL'),fore:tag('foreR'),legL:tag('legL'),legR:tag('legR'),earL:tag('earL'),earR:tag('earR'),head:tag('head'),upper:tag('upper'),tail:tag('tail'),tip:tag('tailTip'),tuft:g('[clip-path*="tfrsaluta"]'),
          whites,fills,eyes:all('.r3-look'),masks:all('.r3-blink'),lids:all('.cc-lid'),shadow:tag('shadow'),
          endX:196.5,endY:439,endS:1.39}
}
const travel=(t)=>{
 const dip=pulse(t,0,320),lift=shutter(t,140,347,380,653);
 const tuck=ease(t,613,960);
 const x=220+12*dip-8*lift-22*tuck,scale=1.77+.06*lift;
 const y=518+16*dip-15*lift+242*tuck;
 const a=53-17*dip+29*lift,r=a*PI/180;
 return {x,y,a,scale,cx:x+scale*(-25-19*Math.cos(r)-29*Math.sin(r))-9,
 cy:y+scale*(-65-19*Math.sin(r)+29*Math.cos(r))-46,dip,lift,tuck};
};
const hand=travel(343);
function onArc(u){return [mix(hand.cx,196.5,u)-27*pulse(u,.01,.64),mix(hand.cy,485,u)-218*4*u*(1-u)]}
function rallyFrame(s,t,p) {
 const g=s.g;
 const rise=ease(t,3380,3775),jump=arc(t,3545,3910),down=pulse(t,3908,4078),go=ease(t,4120,4540);
 const bend=shutter(t,205,340,414,602),peek=pulse(t,3400,3775),wave= Math.sin(4*PI*step(t,3560,4200))*pulse(t,3560,4200);
 const fly=arc(t,4100,4630),settle=ease(t,4130,4608);
 const early=t<2000;
 const x=early?p.x:mix(197+38*peek,s.endX,go);
 const y=early?p.y:mix(690-226*rise-48*jump+8*down,s.endY,settle)-27*fly;
 const k=early?p.scale:mix(1.37,s.endS,go);
 attr(g('.cut'),'height',early?497:503);
 const hoop=shutter(t,3340,3450,3645,3785);
 for(const ring of [g('.ringfront'),g('.ringback')]) {
  transform(ring,shift(x,491)+' '+size(hoop,hoop));alpha(ring,hoop);
 }
 alpha(s.actor,early?1-ease(t,807,933):ease(t,3425,3525));alpha(s.shadow,0);
 transform(s.actor,shift(x,y)+' rotate('+(early?3*p.dip-5*p.lift:-7*jump+3*down-3.5*fly)+') '+size(k)+' translate(-80 -163)');
 transform(s.upper,shift(0,7*down));
 turnAt(s.legL,22*jump+7*fly,64,131);turnAt(s.legR,-21*jump-8*fly,96,131);
 turnAt(s.arm,early?-13-22*bend-17*p.tuck:-95+12*wave-2*jump,105,98);
 turnAt(s.fore,early?-13-21*bend:-24+15*wave,118.4,112.5);
 turnAt(s.armL,early?p.a:65*jump+20*(1-go)+14*fly,55,98);
 turnAt(s.head,-4+(early?-4-8*p.dip+11*p.lift-7*p.tuck:6*peek-4*down+4.3*fly),80,92);
 const twitch=early?21*bend-10*p.dip:19*jump-14*down+9*wave;
 turnAt(s.earL,twitch,38,47);turnAt(s.earR,-twitch*.88,122,47);
 const tail=22*Math.sin(t*.015)*(1-go)+12*fly;
 turnAt(s.tail,tail,117,131);turnAt(s.tip,tail*1.35,137.5,110);
 const close=shutter(t,120,168,190,258),wink=shutter(t,3820,3890,4010,4090);
 const focus=early?-4.6+3*ease(t,461,720):-3.6*(1-ease(t,3670,3820));
 const up=early?3.8-8*ease(t,214,476)+7.9*ease(t,536,789):3.2*(1-ease(t,3730,3835));
 for(let j=0;j<2;j++){
   let c=Math.max(close,j?wink:0);
   alpha(s.whites[j],1-ease(c,.56,.78));alpha(s.fills[j],1-ease(c,.63,.79));
   transform(s.eyes[j],shift(focus,up));transform(s.masks[j],shift(0,27.5*c));alpha(s.lids[j],ease(c,.57,.72));
 }
}
const place=(n,v,w,z=1,a=0)=>transform(n,shift(v,w)+' rotate('+a+') '+size(z));
const bookShape=(s,ms,h,z)=>{
 const g=s.g;
 const widthOpen=ease(ms,0,395);
 const far=112+16*z,near=153+9*z,back=-16-15*widthOpen+8*z,front=h-21-22*widthOpen+3*z;
 const offset=30*(1-widthOpen);
 const trace=(d=0,extra=0,pad=0)=>{
   const y=back+d+pad, f=front+d-pad;
   return 'M0 '+(d+pad)+' Q'+(.4*far)+' '+(y-3+10*(1-widthOpen))+' '+(far+extra-pad-5)+' '+y+
    'Q'+(far+extra-pad)+' '+y+' '+(far+extra-pad+1)+' '+(y+5)+'L'+(near+extra-pad)+' '+(f-5)
    +'Q'+(near+extra-pad+2)+' '+f+' '+(near+extra-pad-4)+' '+f+' Q'+(.46*near)+' '+(f-1+10*(1-widthOpen))+' 0 '+(h+d-pad)+'Z'
 };
 const opening=ease(ms,49,393);
 const travelLeaf=(u,sgn)=>'matrix('+[Math.cos(PI*u)*sgn,-Math.sin(PI*u)*.962,0,1,0,0].join(' ')+')';
 const sides=s.all('.leaf'),depth=29-z*7;
 const paths=[trace(depth+12,14),trace(depth+6,14),trace(depth,9),...seqList(3,i=>('M10 '+(h+10+i*5-5*z)+'Q78 '+(front+9+i*5-4*z)+' '+(near+7)+' '+(front+12+i*5-3*z))),trace(6,7),trace(3,3),trace()];
 for(let i=0;i<2;i++){
   let side=sides[i];
   transform(side,travelLeaf(i?opening:0,1));
   for(let j=0;j<paths.length;j++)attr(side.children[j],'d',paths[j]);
 }
 const top=g('.wrap');
 transform(top,travelLeaf(opening,1));
 attr(top.children[0],'d',trace(0,7));attr(top.children[1],'d',trace(0,0,6));

 alpha(top,1-ease(ms,135,182));
 s.all('.flaps path').forEach((leaf,j)=>{
   const u=step(ms,78+53*j,409+48*j);
   const v=Math.sin(PI*u);alpha(leaf,shutter(u,0,.08,.91,1));
   attr(leaf,'d',trace());transform(leaf,travelLeaf(u,1));
 });
 const edge=g('.leatheredge');
 attr(edge.children[0],'d','M1 0Q-7 -1 -7 8V'+(h+depth+6)+'Q-5 '+(h+depth+14)+' 4 '+(h+depth+10)+'L5 '+(h-2)+'Z');
 attr(edge.children[1],'d','M-3 6V'+(h+depth+4));
 alpha(edge,1-ease(ms,105,192));
 const seam=g('.binding');
 attr(seam.children[0],'d','M-12 '+(h+depth-2)+' Q0 '+(h+depth+7)+' 12 '+(h+depth-2)+'V'+(h+depth+11)+' Q0 '+(h+depth+20)+' -12 '+(h+depth+11)+'Z');
 attr(seam.children[1],'d','M0 0V'+h);
 alpha(seam,ease(ms,133,259));place(g('.bookmark'),-63,h-18,1,-1.7+6*pulse(ms,350,642));
 alpha(g('.bookmark'),ease(ms,340,442));
};
const seqList=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function bez(pts,t) {
 const u=1-t;
 const v=k=>u*u*u*pts[k]+3*u*u*t*pts[k+2]+3*u*t*t*pts[k+4]+t*t*t*pts[k+6];
 return [v(0),v(1)]
}
function pathPiece(pts,t,h) {
 const W=bez(pts,t),p=[pts[0],pts[1]*h];
 for(let i=0;i<2;i++)p.push(mix(pts[i],pts[i+2],t)*(i?h:1));
 for(let i=0;i<2;i++)p.push(mix(mix(pts[i],pts[i+2],t),mix(pts[i+2],pts[i+4],t),t)*(i?h:1));
 return 'M'+p[0]+' '+p[1]+'C'+p.slice(2).join(' ')+' '+W[0]+' '+W[1]*h;
}
function drawPiggy(s,t){
 const g=s.g;
 const u=step(t,1764,2082);
 const y=-78-57*arc(u,0,1);
 transform(g('.penny'),shift(0,y)+' rotate('+(-12+13*pulse(u,.11,.84))+') '+size((.24+.76*Math.abs(Math.cos(u*2*PI)))*pulse(u,0,1),pulse(u,0,1)));
 turnAt(g('.flop'),22*pulse(t,2060,2185)-10*pulse(t,2185,2315),0,-62);
 turnAt(g('.curl'),15*Math.sin(t*.023),-44,-42);
 const blink=shutter(t,2004,2047,2091,2148);
 transform(g('.pig-eye'),'translate(25 -51) '+size(1,1-.94*blink)+' translate(-25 51)');
 const thud=pulse(t,2052,2209);
 transform(g('.bank-pig'),size(1+.09*thud,1-.1*thud));
}
const launchTimes=[1244,1704,2134,2564];
function details(s,t) {
 drawPiggy(s,t);
 const stamp=ease(t,2090,2230);
 place(s.g('.seal'),0,-18*(1-stamp),stamp+.22*pulse(t,2160,2280),36*(1-stamp));
 const move=ease(t,2510,2940);
 place(s.g('.inspect'),-18+40*move,-40-11*pulse(move,0,1),ease(t,2460,2600),-19*pulse(move,0,1));
 turnAt(s.g('.asset-mix'),-155*(1-ease(t,2850,3180)),0,0);
}
function drawPath(s,t,b) {
 const g=s.g,fh=b.h/310;
 const start=g('.start-dot');place(start,0,286*fh,ease(t,1113,1240));
 alpha(g(".coin-contact"),0);
 for(let i=0;i<stops.length;i++){
    const [x,y,tick]=stops[i];
    const u=ease(t,launchTimes[i],tick);
    const d=pathPiece(linesData[i],u,fh);
    for(const n of s.all('.p'+i)){attr(n,'d',d);alpha(n,ease(u,0,.035))}
    const knot=g('.step-'+i);
    transform(knot,shift(x,y));
    const turn=ease(t,tick-18,tick+82)+.159*pulse(t,tick+21,tick+145);
    const v=ease(t,tick,tick+206),a=Math.sin(v*PI);
    const scale=[.76,.86,.78,.85][i];
    const socket=knot.children[0],statue=knot.children[1],number=knot.children[2],ripple=knot.children[3];
    place(socket,1,-26,scale*turn);
    transform(statue,shift(0,-26)+' skewX('+((i===0?1:-1)*24*a)+') '+size(scale*(v+.07*a),scale*(v+.09*pulse(t,tick+67,tick+263))));
    alpha(statue,v);
    place(number,0,0,turn);
    place(ripple,0,0,.45+1.4*ease(t,tick,tick+338));alpha(ripple,pulse(t,tick,tick+338));
    Array.from(knot.children[4].children).forEach((star,j)=>{
      const theta=(j/6-.5)*3.45;
      const p=step(t,tick+61+9*j,tick+539+36*(j%3)),rr=(i===2?128:92)*(.1+1.07*p);
      const twinge=pulse(p,0,1)*(.21+.13*Math.cos(j*11));
      attr(star,'color',j%3?'#ffc735':'#fffef1');
      place(star,Math.sin(theta)*rr,-24-rr*Math.cos(theta),twinge,52*p+9*j);
    });
 }
 details(s,t);
}
function bookFrame(s,t){
 const g=s.g;
 const open=ease(t,45,387),rise=ease(t,1111,1540),hit=pulse(t,1107,1269),zoom=ease(t,3545,4005),drift=step(t,1450,3500);
 const x=196.5-67*(1-open)+2*pulse(t,0,537)+3*Math.sin(drift*2*PI);
 const y=452+10*hit-169*rise+4*Math.sin(t*.006)+331*zoom;
 const k=(.976+.049*pulse(t,297,511)-.067*hit+.043*rise+.036*drift)*(1+.83*zoom);
 const rotation=-4+4*ease(t,140,1100)-3*rise+4*drift+4*zoom;
 const h=85+225*rise;
 const transformAll=shift(x,y)+' rotate('+rotation+') '+size(k);
 transform(g('.table'),transformAll);alpha(g('.table'),1-ease(t,3793,3990));
 transform(g('.earth'),shift(x+65*(1-open),y+(h+67)*k)+' '+size(k*(.87+.09*open))+' translate(-196.5 -646)');
 alpha(g('.earth'),(.17-.04*hit)*(1-zoom));
 const b={x,y,k,rotation,h,zoom};
 if(t<4005){
   bookShape(s,t,h,rise);
   drawPath(s,t,b);
 }
 const burst=pulse(t,1099,1335);
 alpha(g('.lightburst'),burst*.85);transform(g('.lightburst'),shift(196.5,y+h-30)+' '+size(.15+burst*.985));
 const ripple=step(t,1110,1399);
 alpha(g('.ripple'),pulse(t,1110,1399));transform(g('.ripple'),shift(196,y+h-20)+' '+size(1.88*ripple));
 return b;
}
function ride(s,t,b) {
 let x=0,y=286*b.h/310;
 let spin=0,k=.62-.319*ease(t,1111,1259),r=-21+6*pulse(t,1111,1250);
 let bounce=11*arc(t,1111,1250);
 for(let i=0;i<stops.length;i++) {
   let start=launchTimes[i],end=stops[i][2];
   if(t<start)break;
   let u=ease(t,start,end);
   [x,y]=bez(linesData[i],u);y*=b.h/310;
   k=.325+.097*arc(u,0,1)-.127*ease(u,.83,1)+.127*ease(t,end,end+148);
   spin=PI*ease(u,.16,.78);
   bounce=15*pulse(u,0,1)+5.4*arc(t,end,end+120);
   r=-16-12*Math.sin(PI*u)+8*pulse(t,end,end+142);
 }
 const shadows=s.g('.coin-contact');
 const hit=stops.reduce((a,[cx,cy,time])=>a+shutter(t,time-95,time+11,time+75,time+178),0);
 const off=stops.reduce((a,[cx,cy,time])=>a+shutter(t,time-42,time+29,time+144,time+235),0);
 const ground=shutter(t,1111,1185,2725,2845);
 const rad=b.rotation*PI/180,py=y-(1-hit)*(14+bounce);
 place(shadows,x,y,1-.28*bounce/16);alpha(shadows,.26*ground*(1-hit));
 k*=(1-off);
 let worldX=b.x+(x*Math.cos(rad)-py*Math.sin(rad))*b.k,worldY=b.y+(py*Math.cos(rad)+x*Math.sin(rad))*b.k;
 if(t>=2840){
   const u=ease(t,2840,3320);
   const takeoff=step(t,2840,3320);
   worldX=mix(worldX,298,u)+37*arc(takeoff,0,.95);
   worldY=mix(worldY,175,u)-23*arc(takeoff,0,1);
   spin=2*PI*ease(t,2840,3250);
   r=-15+9*arc(takeoff,0,1);
   k=(mix(.205,.96,u)+.08*pulse(t,3050,3430))*(1-off);
 }
 if(t>=3320){
   const z=ease(t,3455,4005);
   worldX=mix(298,196.5,z)-7*pulse(t,3360,3950);
   worldY=mix(175,385,z)-8*pulse(t,3320,3760);
   k=.96+.08*pulse(t,3050,3430)+.17*ease(t,3320,3690)+13.61*z**3;
   r=mix(-15,-9,z);
 }
 return {x:worldX,y:worldY,k,r,spin};
}
function coinFrame(s,t,p,ms,book){
 const g=s.g,u=step(t,343,911);
 let x=p.cx,y=p.cy,k=.91+0.07*pulse(t,0,324),r=-10+7*p.dip-12*p.lift,spin=0;
 const zoom=ease(t,2510,3005);
 const slide=ease(t,3355,3715),bop=arc(t,3720,3870);
 const left=(393-s.w)/2+s.letters[0].offsetWidth/2-13*(1-ease(t,3830,3980));
 if(t>=343&&t<911){
   [x,y]=onArc(u);
   k=1.01+.29*pulse(u,.035,.814)-.39*ease(u,.655,1);r=-20+20*pulse(u,.05,.79);spin=PI*2*ease(u,.03,.77)+PI*ease(u,.751,1);
 }

 if(ms>=1111&&ms<4005) {
    ({x,y,k,r,spin}=ride(s,ms,book));
 }
 if(t>=3005){
   const approach=1-ease(t,3005,3320);
   x=mix(196.5,left,slide);
   y=385-55*ease(t,3005,3310)+196*slide-43*pulse(t,3310,3630)-14*bop;
   k=1.53+13.21*approach**2-.89*slide+.04*bop-.17*ease(t,3830,3980);
   r=-9+6*pulse(t,3005,3419)-22*slide;
   spin=PI*2*ease(t,3330,3696);
 }
 const shine=pulse(t,19,286)+pulse(ms,3225,3540)+pulse(t,3185,3443)+pulse(t,3690,3920);
 spinCoin(s,x,y,k,r,spin,shine);
 alpha(s.heroCoin,1-ease(t,3830,3990));
 transform(g('.sheen'),shift(x-22*k,y-34*k)+' rotate('+(shine*46)+') '+size(.69*shine));
 attr(g('.sheen'),'color','#fff');
 s.all('.trail path').forEach((e,i)=>{
   const early=t<2100;
   const pts=seq(18,j=>{
     const h=t-21-i*26-(i?111:155)*(1-j/17);
     let xx,yy;
     if(early)[xx,yy]=onArc(step(h,343,911));
     else{
       let c=ease(h,3355,3715);
       xx=mix(196.5,left,c);yy=330+196*c-43*pulse(h,3310,3630)
     }
     return (j?'L':'M')+(xx+(i?10:1))+' '+yy;
   });
   attr(e,'d',pts);alpha(e,shutter(t,361,484,825,946)+shutter(t,3410,3500,3685,3805))
 });
 return {x,y,r,k,zoom};
}
function atmosphere(s,t,coin){
 const g=s.g;
 const grow=ease(t,960,1430),unfurl=ease(t,1270,1840),flight=step(t,1145,2760),hide=1-ease(t,2850,3030);
 const burst=shutter(t,3020,3280,3440,3760),dawn=1-ease(t,650,994);

 alpha(g('.sky'),grow*hide);
 const focus=shutter(t,940,1380,2370,3000);
 transform(g('.halo'),shift(196.5,405-21*focus-99*burst)+' '+size(.82+.26*grow+coin.zoom));
 alpha(g('.halo'),.63*dawn+.78*grow*hide+.6*burst);
 alpha(g('.beams'),.34+.42*grow);turnAt(g('.beams'),t*.018,0,0);
 const twinkles = [[66,242],[331,202],[33,388],[324,382],[95,591],[282,640],[292,149],[63,677],[110,174],[355,614],[34,290],[298,304],[231,159],[81,424]];
 const tint=['#fffdf3','#ffda3a','#fffce7','#ffffb6','#f97957'];
 s.stars.forEach((star,i)=>{
   const pre=t<945, inBook=t>945&&t<3000;
   
   const theta=(i%2===0?-1:1)*(.46+(i*79%83)*.011);
   const v=step(t,937+(i%7)*24,2020+(i%6)*97);
   let x,y,b,d;
   if(pre||(!inBook&&i<14)){
     [x,y]=twinkles[i%14];if(!pre)y+=i%2?-44:42;
     d=pre?1-ease(t,580,907):shutter(t,3160,3590,3960,4330);
     if(i>13)d=0;
     b=(.15+.39*(.5+.5*Math.cos(t*.009+i*51)))*d;
     x+=Math.sin(t*.005+i)*7;y+=Math.cos(t*.004+i)*8;
   } else if(inBook) {
     const dist=51+v*(190+(i*47)%119);
     x=196+dist*Math.sin(theta)*1.25;y=489-(v*302+dist*Math.cos(theta))+56*v*v;
     d=pulse(v,0,1);b=d*(.11+.28*(.5+.5*Math.cos(t*.016+i)));
   } else {
     const h=step(t,3680,4245),a=2*PI*i/12;
     x=68+(42+h*98)*Math.sin(a);y=521+(42+h*142)*Math.cos(a);
     b=pulse(h,0,1)*.49;
   }
   transform(star,shift(x,y)+' rotate('+(i*16+t*.041)+') '+size(Math.max(.001,b)));
   attr(star,'color',tint[i%4]);alpha(star,b<.01?0:1);
 });
 s.bits.forEach((bit,i)=>{
   const start=t<2300?958:3660;
   const u=step(t,start+(i%4)*19,start+657+(i*67%345));
   const a=(i/27-0.5)*2.97,dist=(start===958?465:304)+i*111%136;
   const x=(start===958?196:97)+Math.sin(a)*dist*u*.94+26*u;
   const y=(start===958?491:510)-dist*1.52*Math.cos(a)*u+u*u*387;
   attr(bit,'color',tint[(i*3)%5]);alpha(bit,shutter(u,0,.14,.53,.9)*(start===958?.76:1));
   transform(bit,shift(x,y)+' rotate('+(i*27+u*482)+') '+size(.82,.87+.38*Math.sin(17*u+i)));
 });
}
function homeTransition(s,t){
 const a=ease(t,4154,4564),v=ease(t,4224,4620),sc=mix(1,s.target[2]/s.w,ease(t,4160,4590));
 const wordX=mix(196.5,s.target[0],a)-9*pulse(t,4188,4520), wordY=mix(523,s.target[1],v)+5*pulse(t,4100,4260);
 s.word.style.transform='translate('+(wordX-s.w*.5)+'px,'+(wordY-s.h*.5)+'px) scale('+sc+')';
 s.letters.forEach((letter,i)=>{
  const arrive=3520+(i-1)*39,land=ease(t,arrive,arrive+207);
  const hop=pulse(t,arrive+107,arrive+320);
  const c=ease(t,3830,3980);
  letter.style.opacity=i?land:c;
  letter.style.transform=i?'translate('+(10*(1-c))+'px,'+(42*(1-land)-hop*9)+'px) rotate('+((1-land)*16)+'deg) scale('+(land+.027*hop)+')':'scale('+(.84+.16*c)+')';
 });
}
function splashFrame(s,ms) {
 const t=ms<200?0:(ms<1111?ms-200:(ms<3400?911+(ms-1111)*(1489/2289):ms-1000));
 const p=travel(t);
 rallyFrame(s,t,p);
 if(ms<500){
    const gesture=pulse(ms,0,490);
    turnAt(s.arm,3-16*ease(ms,0,278)-36*gesture,105,98);turnAt(s.fore,18-31*ease(ms,0,280)-26*gesture,118.4,112.5);
    turnAt(s.head,-8+9*gesture,80,92);
    for(let i=0;i<2;i++)transform(s.eyes[i],shift(mix(2.6,-4.6,ease(ms,0,381)),3));
 }
 const book=bookFrame(s,ms);
 let coin=coinFrame(s,t,p,ms,book);
 atmosphere(s,t,coin);
 homeTransition(s,t);
}

// Il tempo è assoluto. Un frame lento non allunga l'attesa.
export function play81(root, quick, onDone) {
 const stage=root.querySelector('.stage81');
 const skip=root.querySelector('.skip81');
 const audio=root.querySelector('audio');
 const sound=root.querySelector('.audio81');
 let id, start, now=quick?QUICK:0, closed=false, scene;
 const resize=()=>{
   const factor=Math.min(root.clientWidth/393,root.clientHeight/852);
   stage.style.transform='translate(-50%,-50%) scale('+factor+')';
 };
 const dispose=()=>{
   closed=true;
   cancelAnimationFrame(id);
   window.removeEventListener('resize',resize);
   window.removeEventListener('keydown',key);
   skip.onclick=null;
   sound.onclick=null;
   audio.pause();
   stage.replaceChildren();
 };
 const finish=()=>{if(!closed){dispose();onDone();}};
 const key=e=>{if(e.key==='Escape')finish();};
 const soundState=on=>{
   sound.setAttribute('aria-pressed',String(on));
   sound.textContent=(document.documentElement.lang==='en'?'Sound ':'Audio ')+(on?'on':'off');
 };
 sound.onclick=async()=>{
   if(!audio.paused){audio.pause();soundState(false);return;}
   try{audio.currentTime=now/1000; await audio.play(); soundState(true);}
   catch{soundState(false);}
 };
 function frame(time){
   if(closed)return;
   if(start==null)start=time-now;
   now=time-start;
   if(now>=END){finish();return;}
   try{
     if(!scene.w||now<3550){
       scene.w=scene.word.offsetWidth;
       scene.h=scene.word.offsetHeight;
     }
     splashFrame(scene,now);
     root.style.opacity=1-ease(now,5470,5720);
     id=requestAnimationFrame(frame);
   }catch(error){console.warn('Sigla Centcraft',error);finish();}
 }
 try{
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return dispose;}
   scene=makeSplash(stage,'avvio');
   resize();
   skip.onclick=finish;
   window.addEventListener('resize',resize);
   window.addEventListener('keydown',key);
   id=requestAnimationFrame(frame);
 }catch(error){console.warn('Sigla Centcraft',error);finish();}
 return dispose;
}
