// Rally • recitazione facciale per il rig R4. Nessuna risorsa esterna.
// Ogni posa deriva da tempo e battute. Le due palpebre, lo sguardo e le orecchie
// hanno tempi diversi. Le parole della voce hanno precedenza sulla mimica della bocca.
window.RallyVolti = (function () {
  'use strict';
  const C=R3, pi=Math.PI, sin=Math.sin, f=x=>Math.round(x*100)/100;
  const limit=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,q)=>a+(b-a)*q, ease=q=>.5-.5*Math.cos(pi*limit(q));
  const pulse=(t,a,b)=>sin(pi*limit((t-a)/(b-a)))**2;
  const vec=(a,b,q)=>a.map((v,i)=>mix(v,b[i],q));
  // Dall'esterno verso il naso. Taglio superiore, inclinazione, guancia,
  // estremi e curvatura del sopracciglio, spessore, grandezza, chiusura e arco.
  const eyes={
    luce:   [-15,0,10,30,27,-7,3.8,1,0,0],
    pieno:  [-16,0,14,28,27,-5,3.7,1,0,0],
    su:     [-16,-1,14,26,24,-8,4.6,1.04,0,0],
    attivo: [-10,2,12,28,30,-5,4.1,1,0,0],
    fermo:  [-6,4,10,27,34,-1,4.6,1,0,0],
    sfida:  [-4,6,9,25,36,1,5,1.01,0,0],
    strizza:[0,2,7,30,35,0,4.6,1,0,0],
    basso:  [-2,1,11,34,35,-1,4,1,0,0],
    dubbio: [-5,-4,12,36,27,2,4.3,1,0,0],
    peso:   [-8,-4,12,34,25,2,4,1.01,0,0],
    triste: [-3,-5,13,38,26,3,4.3,.99,0,0],
    tondo:  [-18,0,16,25,24,-7,4.1,1.12,0,0],
    vivo:   [-12,-3,14,33,24,3,4.2,1.08,0,0],
    riso:   [-9,0,7,29,25,-7,3.9,1,1,-11],
    chiuso: [-8,0,8,29,30,-4,3.7,1,1,6],
    occhiolino:[-6,1,8,32,31,-6,4.1,1,1,-8],
    stretto:[-6,3,8,29,37,0,4.4,1,1,0],
    fiero:  [-8,2,8,27,30,-6,4.1,1,0,0],
    sogno:  [1,0,8,32,30,-3,3.8,1,0,0],
    timido: [-10,-3,8,32,26,3,3.9,1,0,0],
    dolce:  [-15,0,10,29,27,-6,0,1.03,0,0],
    sorride:[-10,0,5,28,29,-5,3.9,1,0,0]
  };
  // Bocca a riposo: spostamento, semilarghezza, angoli, due controlli,
  // spessore del sorriso a denti stretti, onda, fossette e spessore del tratto.
  const lips={
    sereno:[0,11,88,88,94,94,0,0,0,2.7],
    sorriso:[0,14,86.9,87,95,95,0,0,1,3.2],
    luce:[0,15,87,87,89,89,6.8,0,.7,1.8],
    festa:[0,16,86,86,89,89,7.9,0,.85,1.8],
    furbo:[1,11,91,85.8,94,92,0,0,.8,3.3],
    gioco:[1,14,89,85,91,89,5,0,.8,2.1],
    piano:[0,9,90,90,90,90,0,0,0,3],
    piu:[-2,8,91.7,90,93,92,0,0,0,2.7],
    imbronciato:[-1,8,93,93,87,87,0,0,0,3.3],
    oh:[0,3.2,90,90,90,90,0,0,0,5.3],
    stretto:[4,6,90,91,90,91,0,2.4,0,3.2],
    storto:[-3,10,88,92,92,88,0,2,0,3],
    sforzo:[0,12,90,90,85,85,5.5,0,0,2.4],
    teso:[0,11,89,89,87,88,5.3,.28,0,2.2],
    tremito:[0,12,91,91,91,91,0,3.7,0,3],
    scontro:[0,10,93,93,87,87,0,0,0,3.6],
    smorfia:[2,10,92,88,89,89,3.4,.48,0,2.3],
    sussulto:[0,1.9,90,90,90,90,0,0,0,7],
    complice:[-1,12,86,91,94,94,0,0,.6,3.2]
  };
  // sinistro, destro, bocca, iride, orecchie, testa, rossore, sguardo, energia
  const roles={
    benvenuto:['dolce','dolce','luce',1.09,6,8,-2,.42,0,0,.4],
    curioso:['su','attivo','piu',1.06,22,-7,-7,.38,3,-3,.72],
    ascolto:['pieno','luce','sereno',1.12,-6,23,6,.35,-3,0,.45],
    intuito:['tondo','tondo','gioco',.96,21,20,2,.56,0,-2,1],
    divertito:['sorride','sorride','festa',1.08,4,14,-4,.64,0,1,.76],
    occhiolino:['luce','occhiolino','gioco',1.11,9,-14,5,.62,0,0,.8],
    scettico:['su','basso','storto',.94,15,-18,-8,.24,-3,1,.6],
    sospetto:['strizza','fermo','piano',.86,-6,13,4,.16,-4,1,.47],
    dubbioso:['dubbio','pieno','stretto',1,-25,8,8,.33,4,-2,.55],
    pensieroso:['attivo','dubbio','piu',.95,6,-5,-5,.34,4,-4,.27],
    perplesso:['tondo','triste','smorfia',.85,19,-22,-5,.27,0,2,.85],
    impassibile:['basso','basso','piano',.96,-8,-8,0,.17,0,2,.12],
    stupito:['tondo','tondo','sussulto',.66,22,22,0,.25,0,0,1],
    incredulo:['basso','tondo','oh',.81,-21,23,7,.21,2,0,.87],
    allarme:['vivo','vivo','teso',.72,16,16,-3,.29,-2,-1,.91],
    panico:['tondo','tondo','tremito',.57,-26,-26,1,.2,0,-1,1],
    preoccupato:['peso','peso','scontro',1,-23,-18,2,.28,2,1,.45],
    imbarazzo:['timido','timido','smorfia',1.06,-21,-28,6,.82,-3,3,.54],
    complice:['fiero','su','furbo',.99,-5,17,5,.46,-3,0,.64],
    ironico:['basso','fiero','complice',.97,16,-11,-5,.47,4,1,.47],
    sfida:['sfida','sfida','gioco',.92,16,16,2,.32,0,0,.94],
    deciso:['fermo','fermo','piano',1.04,9,11,0,.2,0,-1,.68],
    grinta:['sfida','sfida','sforzo',.94,-14,-13,-4,.44,2,0,1],
    sforzo:['stretto','stretto','teso',1,-13,-16,4,.6,0,0,1],
    fiero:['fiero','fiero','sorriso',1.08,15,13,0,.53,0,-2,.74],
    gioia:['riso','riso','festa',1.1,15,18,-5,.73,0,0,.96],
    sollievo:['chiuso','chiuso','sereno',1,-14,-10,3,.45,0,0,.24],
    tenerezza:['vivo','vivo','sereno',1.29,-10,-15,-6,.62,0,1,.21],
    timido:['timido','timido','sereno',1.19,-17,-9,7,.71,-3,3,.34],
    meraviglia:['tondo','tondo','oh',1.28,19,21,3,.57,1,-2,.74],
    deluso:['triste','triste','imbronciato',1,-32,-33,-3,.26,0,4,.17],
    stanco:['sogno','sogno','imbronciato',.89,-25,-22,4,.25,1,2,.1],
    sbircia:['occhiolino','pieno','stretto',.89,-22,8,7,.47,4,-1,.63],
    pazienza:['chiuso','chiuso','storto',.92,3,-17,5,.27,1,0,.33],
    eureka:['occhiolino','su','luce',1.13,-13,22,-7,.68,0,0,.97],
    trionfo:['riso','riso','sorriso',1.14,19,18,3,.69,0,0,.89]
  };
  const ellipse=(x,y,a,b,color)=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(a)+'" ry="'+f(b)+'" fill="'+color+'"/>';
  const stroke=(d,w,c=C.ink)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+f(w)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  function eye(u,side,o){
    const v=o.volto,L=side==='L',z=L?1:-1;
    const [top,slant,bottom,outer,inner,arch,weight,size,closed,arc]=L?v.left:v.right;
    const [tx,sx]=o.eyeT||[0,1], x=(L?63:97)+tx;
    if(sx<.045)return '';
    const X=d=>f(x+z*sx*d), h=13.4*size,rx=12*size*sx;
    const blink=Math.max(closed,r4Blink(o,side));
    const a=46+top, b=46+bottom, y=48;
    const r=mix(a,y,blink),s=mix(b,y,blink),slope=slant*(1-blink);
    const anch=mix(4,arc,closed), curve=anch*blink;
    let art='',id='rv'+side+u;
    if(blink<.966){
      const shape='M'+X(-16)+' '+f(r-1.26*slope)+' Q'+X(0)+' '+f(r+curve-.6*(1-blink))+' '+X(16)+' '+f(r+1.26*slope)+
        ' L'+X(16)+' '+f(s)+' Q'+X(0)+' '+f(s+curve-3.2*(1-blink))+' '+X(-16)+' '+f(s)+'Z';
      const k=v.iris, ax=7.85*k*(.47+.53*sx),ay=7.85*k;
      const dx=limit(v.look[0]*sx+.49*z+3.1*(1-sx),-Math.max(.5,rx-ax*.68),Math.max(.5,rx-ax*.68));
      const px=x+dx, py=46+limit(v.look[1],top+3.4,bottom-2.6);
      art+='<clipPath id="'+id+'">'+ellipse(x,46,rx,h,'#fff')+'</clipPath><clipPath id="'+id+'l"><path d="'+shape+'"/></clipPath>';
      art+='<g clip-path="url(#'+id+')"><g clip-path="url(#'+id+'l)">'+ellipse(x,46,rx+.3,h+.25,'#fff')+
        ellipse(x,Math.max(31,a-2.65),17*sx,5.4,C.eyeShade)+
        ellipse(px,py,ax,ay,C.iris)+ellipse(px+.2,py+.12,ax*.706,ay*.72,C.ink)+
        ellipse(px+ax*.34,py-.4*ay,2.77*k,2.77*k,'#fff')+ellipse(px-.36*ax,py+ay*.33,1.3*k,1.3*k,'#fff')+'</g></g>';
    }
    const lid=limit((blink-.65)/.3);
    if(lid>0){
      const squint=closed>.7&&Math.abs(arc)<1;
      const d=squint?'M'+X(-9)+' 42L'+X(6)+' 48L'+X(-9)+' 54':'M'+X(-9.7)+' 48Q'+X(0)+' '+f(y+anch)+' '+X(9.7)+' 48';
      art+='<g opacity="'+f(lid)+'">'+stroke(d,4.1)+'</g>';
    }
    let lift=L?v.bL:v.bR;
    if(weight>.05){
      const by=f((outer+inner)*.5+arch-lift),yo=f(outer-lift),yi=f(inner-lift);
      const brow='M'+X(-9.6)+' '+yo+' Q'+X(0)+' '+by+' '+X(8.7)+' '+yi;
      art+=stroke(brow,weight*(.57+.43*sx),'#964509');
    }
    return art;
  }
  function lip(v){
    const [d,w,l,r,a,b,h,wave,dimples,ink]=v.lips;
    const x=80+d, p=f(x-w),q=f(x+w),left=f(l),right=f(r);
    const mid=f((l+r+3*(a+b))/8);
    const top='M'+p+' '+left+(Math.abs(wave)<.02?
      ' C'+f(x-w*.5)+' '+f(a)+' '+f(x+w*.5)+' '+f(b)+' '+q+' '+right:
      ' C'+f(x-w*.63)+' '+f(a-wave)+' '+f(x-w*.38)+' '+f(a-wave)+' '+f(x)+' '+mid+
      ' C'+f(x+w*.38)+' '+f(b+wave)+' '+f(x+w*.63)+' '+f(b+wave)+' '+q+' '+right);
    const lower=' C'+f(x+w*.55)+' '+f(b+1.23*h)+' '+f(x-w*.55)+' '+f(a+1.23*h)+' '+p+' '+left;
    let out=h>.14?'<path d="'+top+lower+'Z" fill="#FFFDF8" stroke="'+C.mouth+'" stroke-width="'+f(ink)+'" stroke-linejoin="round"/>':stroke(top,ink,C.mouth);
    if(dimples>.04)out+='<g opacity="'+f(dimples)+'">'+stroke('M'+f(p-1.4)+' '+f(l+2)+'l2 -3.4 M'+f(q-.4)+' '+f(r-1.5)+'l2 3.2',2,C.mouth)+'</g>';
    return out;
  }
  // [secondo, nome, X, Y, durata del passaggio, tipo di cambio].
  // X e Y sono scarti in unità del muso, positivi verso destra e in basso.
  function track(keys) {
    if(!Array.isArray(keys)||!keys.length)throw Error('Manca una posa di Rally');
    return keys.map(([at,id,x,y,d=.31,blink=true],i)=>{
      if(!Object.prototype.hasOwnProperty.call(roles,id))throw Error('Espressione sconosciuta: '+id);
      if(!Number.isFinite(at)||(i&&at<=keys[i-1][0])||!(d>0))throw Error('Controlla i tempi delle espressioni');
      const [l,r,m,...a]=roles[id];
      if(Number.isFinite(x))a[5]=limit(x,-4.65,4.65);
      if(Number.isFinite(y))a[6]=limit(y,-4.8,4.8);
      return {at,id,d,blink,a,left:eyes[l],right:eyes[r],lips:lips[m]};
    });
  }
  const solo=Object.fromEntries(Object.keys(roles).map(id=>[id,track([[0,id]])]));
  function sample(seq,t){
    const rows=typeof seq==='string'?solo[seq]:seq;
    if(!rows||!rows.length)throw Error('Sequenza delle espressioni non valida');
    let i=0;
    while(i+1<rows.length && t>=rows[i+1].at-rows[i+1].d*.43)i++;
    const q=rows[i],p=rows[Math.max(0,i-1)],e=t-q.at,d=q.d;
    const phase=u=>i?ease((e+d*.43-u)/d):1;
    const [iris,EL,ER,rot,blush,x,y,power]=vec(p.a,q.a,phase(0));
    const delay=phase(.088),l=phase(-.012),r=phase(.014);
    const spot=i?ease((e+d*.43)/.114):1;
    const look=[mix(p.a[5],q.a[5],spot),mix(p.a[6],q.a[6],spot)];
    const peak=pulse(e,.01,.46)*power, wave=pulse(e,.08,.51)-.4*pulse(e,.5,.75);
    const inspect=pulse(e,.61,.715)-pulse(e,1.19,1.28);
    // Un secondo punto di attenzione. Prima partono gli occhi, poi il capo.
    const gaze=ease((e-.67)/.092)*(1-ease((e-1.46)/.14));
    look[0]+=((Math.abs(x)>2?-x*.75:.62)*gaze+.16*inspect);
    look[1]+=(Math.abs(y)>2?-y*.64:.41)*gaze;
    const start=i&&q.blink&&p.id!==q.id?pulse(e,-.084,.109):0;
    const single=(e+.27)%3.23;
    const blink=Math.max(start,pulse(single,2.36,2.56));
    const angle=mix(p.a[3],q.a[3],phase(.044));
    return {
      id:q.id,look,blink,blush,iris:iris*(1-.055*peak+.015*sin(2.6*t)),
      left:vec(p.left,q.left,l),right:vec(p.right,q.right,r),lips:vec(p.lips,q.lips,phase(.025)),
      bL:1.75*peak+.51*sin(3.21*t)+.96*pulse(e,.7,1.23),
      bR:1.36*peak+.48*sin(3.21*t-.56)-.33*pulse(e,.64,1.17),
      turn:angle+.85*sin(2.58*t)+.35*look[0]+1.5*power*wave,
      dy:1.52*pulse(e,-.14,.015)-peak*2+power*.4*sin(t*3.4)+.25*look[1],
      earL:mix(p.a[1],q.a[1],delay)+4.4*wave+4.8*pulse(e,.55,.81),
      earR:mix(p.a[2],q.a[2],phase(.119))+4.1*wave-3.9*pulse(e,1.11,1.32),
      tail:9*wave+6*sin(3.8*t)*power
    };
  }
  // Una recitazione di base per gli umori comuni. Le scene stilizzate del kit
  // (cuori, lacrime, sonno…) conservano la loro animazione se non dirette.
  const defaults={
    happy:['benvenuto','ascolto','fiero','divertito'],
    neutral:['ascolto','pensieroso','curioso','benvenuto'],
    thinking:['pensieroso','dubbioso','sospetto','intuito'],
    smug:['complice','ironico','scettico'],
    determined:['deciso','grinta','sfida'],
    surprised:['stupito','incredulo','meraviglia'],
    nervous:['preoccupato','allarme','imbarazzo'],
    proud:['fiero','sfida','occhiolino'],
    celebrating:['gioia','trionfo','divertito'],
    correct:['intuito','fiero','benvenuto'],
    laugh:['divertito','gioia','sollievo'],
    wink:['occhiolino','complice','eureka']
  };
  function automatic(m,t){
    const choices=defaults[m];
    if(!choices)return null;
    const every=2.57,k=Math.floor(Math.max(0,t+.13)/every);
    const v=choices[k%choices.length];
    if(!k)return solo[v];
    return track([[0,choices[(k-1)%choices.length]],[k*every,v]]);
  }
  function direct(ps,seq,t,opt={}){
    const v=sample(seq,t),o=ps.o,css=ps.css,P=ps.raw;
    if(o.view==='back')return ps;
    if(opt.muto||!o.mouth||o.mouth==='X')delete o.mouth;
    const dir=o.facing==='left'?-1:1;
    if(opt.sguardo && o.look){
      v.look=v.look.map((x,j)=>limit(.35*x+.8*o.look[j],-4.8,4.8));
    }else v.look[0]*=dir;
    o.volto=v;
    if(!opt.battitiOriginali)o.blink=v.blink;
    else o.blink={L:Math.max(v.blink,r4Blink(o,'L')),R:Math.max(v.blink,r4Blink(o,'R'))};
    o.fx=false;
    const gain=o.view==='side'?.34:o.turn>.8?.55:1;
    const tilt=f(v.turn*dir*gain),dy=f(v.dy*gain);
    o.head=Object.assign({},o.head,{rot:f((o.head?.rot||0)+tilt),dy:f((o.head?.dy||0)+dy)});
    css['.r3-head']='translate(0px,'+dy+'px) rotate('+tilt+'deg) '+css['.r3-head'];
    for(const k of ['L','R']){
      const el='.r3-ear'+k,old=parseFloat(css[el].slice(7))||0;
      const add=k==='L'?v.earL:-v.earR;
      css[el]='rotate('+f(limit(old*.62+add,-38,30))+'deg)';
    }
    css['.r3-tail']+=' rotate('+f(v.tail)+'deg)';
    return ps;
  }
  const original=R4M.pose;
  R4M.pose=function(name,t,p={}){
    const ps=original(name,t,p);
    if(p.volto===false || p.volto==null)return ps;
    const clock=p.tempoVolto??t;
    const auto=p.volto==='auto',seq=auto?automatic(ps.mood,clock):p.volto;
    return seq?direct(ps,seq,clock,{muto:p.muto,sguardo:auto,battitiOriginali:auto}):ps;
  };
  return {nomi:Object.keys(roles),track,sample,direct,eye,lip};
})();
