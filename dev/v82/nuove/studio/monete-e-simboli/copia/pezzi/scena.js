// La zecca in movimento. Vive nel browser. pezziTorchio = {quadro, palla, braccio[]} già disegnati; M = la moneta (giro, nome, riga, …)
const mor=x=>1-(1-x)**3,ent=x=>x*x*x,ee=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,tra=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
export const gira=(e,gradi,{T=34,fi=36}={})=>{const a=gradi*Math.PI/180,c=Math.cos(a),s=Math.sin(a),u=[Math.cos(fi*Math.PI/180),Math.sin(fi*Math.PI/180)],k=Math.max(.012,Math.abs(c)),davanti=c>=0,q=T*s*(davanti?1:-1),
  M='rotate('+fi+') scale('+k.toFixed(4)+' 1) rotate('+-fi+')',L=e.querySelectorAll('.strati path'),n=L.length;L.forEach((p,i)=>{const z=q*(1-i/n)-q/2;p.setAttribute('transform','translate('+(u[0]*z).toFixed(2)+' '+(u[1]*z).toFixed(2)+') '+M)});
  const d=e.querySelector('.dritto'),r=e.querySelector('.rovescio'),t='translate('+(-u[0]*q/2).toFixed(2)+' '+(-u[1]*q/2).toFixed(2)+') '+M;for(const[g,si]of[[d,davanti],[r,!davanti]]){g.setAttribute('visibility',si?'visible':'hidden');if(si)g.setAttribute('transform',t)}};
// una moneta che si gira col dito: trascina, o un tocco per l'altra faccia. riposo = l'angolo a cui torna
export function giocosa(e,{su=()=>{}}={}){
  const g=e.querySelector('svg.giro');let a=-14,meta=-14,v=0,giu=null,vivo=true,t0=0,fermo=false;
  const passo=t=>{if(!vivo||!e.isConnected)return;if(!giu){const d=meta-a;v=v*.8+d*.045;a+=v;if(Math.abs(d)<.4&&Math.abs(v)<.2)a=meta+Math.sin((t-t0)/900)*4;else t0=t}gira(g,a);requestAnimationFrame(passo)};
  e.style.touchAction='pan-y';e.style.cursor='grab';
  e.addEventListener('pointerdown',x=>{giu={x:x.clientX,a,m:0,t:performance.now()};e.setPointerCapture?.(x.pointerId)});
  e.addEventListener('pointermove',x=>{if(!giu)return;const d=x.clientX-giu.x;giu.m=Math.max(giu.m,Math.abs(d));a=giu.a+d*1.1;v=0});
  const lascia=()=>{if(!giu)return;const giri=Math.round((a+14)/180);meta=giu.m<6?meta+180:giri*180-14;t0=performance.now();giu=null;su(Math.abs(Math.round((meta+14)/180))%2)};
  e.addEventListener('pointerup',lascia);e.addEventListener('pointercancel',lascia);requestAnimationFrame(passo);
  return{volta(){meta+=180;su(Math.abs(Math.round((meta+14)/180))%2)},chiudi(){vivo=false}}}
export function zecca(ospite,{M,T,rally,tinta='#d6c6ff',notte='#262b68',su='La zecca',titolo='Si batte la tua moneta',poi='È tua, per sempre',righe=[],tasto='Mettila nella collezione',fine=()=>{},rapida=false}){
  ospite.innerHTML=`<div class="zc" style="--zt:${tinta};--zn:${notte}"><div class="zc-notte"></div><div class="zc-raggi"></div><div class="zc-pav"></div>
    <div class="zc-su"><small>${su}</small><b class="prima">${titolo}</b><b class="poi">${poi}</b></div>
    <div class="zc-scena"><svg class="zc-torchio" viewBox="0 -34 400 464"><ellipse cx="200" cy="412" rx="172" ry="11" fill="#000" opacity=".18"/>${T.quadro}</svg><div class="zc-rally">${rally('indica')}</div></div>
    <div class="zc-lampo"></div><div class="zc-tum">TUM!</div><div class="zc-schegge"></div><div class="zc-moneta">${M.giro}</div>
    <div class="zc-testo"><b>${M.nome}</b><span>${M.riga}</span></div><div class="zc-tasti"><button type="button" class="cta">${tasto}</button></div></div>`;
  const z=ospite.querySelector('.zc'),q=s=>z.querySelector(s),svg=q('.zc-torchio'),P=n=>svg.querySelector(`[data-p=${n}]`),vite=P('vite'),braccio=P('braccio'),dietro=P('dietro'),davanti=P('davanti'),tondo=P('moneta'),mon=q('.zc-moneta'),g=mon.querySelector('svg.giro'),scena=q('.zc-scena');
  tondo.innerHTML=T.tondello;const palla=(v,c,s,y)=>`<g transform="translate(${(200+v*150*c).toFixed(1)} ${(14.5+v*9*s+y).toFixed(1)}) scale(${(1+v*s*.14).toFixed(3)})">${T.palla}</g>`;
  const posa=(gradi,y)=>{const a=gradi*Math.PI/180,c=Math.cos(a),s=Math.sin(a),l=Math.max(6,Math.abs(150*c));vite.setAttribute('transform',`translate(0 ${y.toFixed(1)})`);braccio.innerHTML=T.braccio.replace(/LL/g,(200-l).toFixed(1)).replace(/WW/g,(2*l).toFixed(1));const A=palla(1,c,s,y),B=palla(-1,c,s,y);dietro.innerHTML=s>0?B:A;davanti.innerHTML=s>0?A:B};
  const sch=q('.zc-schegge');sch.innerHTML=Array.from({length:26},(_,i)=>{const a=-Math.PI*(.04+.92*((i*7)%26)/25),v=90+(i*37)%130;return`<i style="--x:${(Math.cos(a)*v).toFixed(0)}px;--y:${(Math.sin(a)*v).toFixed(0)}px;--g:${6+(i*5)%10}px;--k:${['#ffcf3f','#fff','#ff7f68','#ffe58e','#62dbaf'][i%5]};--r:${(i*71)%360}deg"></i>`}).join('');
  const COLPO=1.75,VOLA=2.35,FERMA=3.55,DIETRO=[5,5.9],TORNA=[7.5,8.4];let t0,colpito=false,volata=false,scritta=false,vivo=true,gioco;
  const passo=ms=>{if(!vivo||!z.isConnected)return;t0??=ms;const t=(ms-t0)/1000;
    // il tondello arriva scivolando sull'incudine
    const en=mor(tra(t,.1,.5));if(t<COLPO)tondo.setAttribute('transform',`translate(${(-130*(1-en)).toFixed(1)} ${(-26*Math.sin(Math.PI*en)).toFixed(1)})`),tondo.setAttribute('opacity',en>0?1:0);
    if(t<COLPO){const u=tra(t,.55,COLPO);posa(20+1010*ent(u)*.72+300*u,u<.86?30*u/.86:30+20*((u-.86)/.14)**2)}
    else if(!volata||t<VOLA+.3){const u=mor(tra(t,COLPO+.16,COLPO+.95));posa(20+20-400*u,50-50*u)}
    if(t>=COLPO&&!colpito){colpito=true;z.classList.add('colpo');q('.zc-rally').innerHTML=rally('festeggia');tondo.innerHTML=T.battuta}
    if(colpito&&t<COLPO+.42){const w=1-(t-COLPO)/.42;scena.style.transform=`translate(${(Math.sin(t*95)*9*w).toFixed(1)}px,${(Math.cos(t*120)*7*w).toFixed(1)}px)`}else if(colpito)scena.style.transform='';
    if(t>=VOLA&&!volata){volata=true;z.classList.add('vola');tondo.innerHTML=''}
    if(volata){const u=mor(tra(t,VOLA,FERMA)),d=tra(t,VOLA,FERMA);let ang=(1-u)*990-14;
      if(t>FERMA)ang=-14+Math.sin((t-FERMA)*1.6)*3+180*ee(tra(t,...DIETRO))+180*ee(tra(t,...TORNA));
      const alto=z.clientHeight,k=.16+(1.22-.16)*u,y0=T.y0(z),y1=alto*.415,y=y0+(y1-y0)*mor(d)-Math.sin(Math.PI*d)*alto*.05;
      if(!gioco){mon.style.transform=`translate(-50%,-50%) translate(0,${(y-alto/2).toFixed(1)}px) scale(${k.toFixed(3)})`;gira(g,ang)}}
    if(t>=FERMA-.15&&!scritta){scritta=true;z.classList.add('scritta');q('.zc-rally').innerHTML=rally('festeggia')}
    if(t>TORNA[1]+.1&&!gioco){gioco=giocosa(mon)}
    requestAnimationFrame(passo)};
  posa(20,0);requestAnimationFrame(passo);q('.cta').onclick=()=>{vivo=false;gioco?.chiudi();fine()};
  return{chiudi(){vivo=false;gioco?.chiudi()}}}

// la moneta nell'anello (argento o oro): a = {dietro, davanti}. Vale per la moneta ferma e per quella che gira
const lunghi=(dietro,n)=>dietro.replace(/@(\d)([ab])@/g,(_,i,k)=>{const A=126*Math.PI/180,v=i==='0'?1:-1,m=k==='b'?1:0;return(Math.cos(A)*v*n[i]-m).toFixed(1)+' '+(Math.sin(A)*v*n[i]-m).toFixed(1)});
export const nellAnello=(svg,a,scala=.92,perni=[88,88])=>{const i=svg.indexOf('>')+1;return svg.slice(0,i).replace(/viewBox="[^"]*"/,'viewBox="-137 -137 280 280"')+lunghi(a.dietro,perni)+'<g transform="scale('+scala+')">'+svg.slice(i,svg.lastIndexOf('</svg>')).replace(/<ellipse class="terra"[^>]*>/,'')+'</g>'+a.davanti+'</svg>'};
