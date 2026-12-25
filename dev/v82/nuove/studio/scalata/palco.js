// Il palco: strati a profondità diverse, una telecamera, gli scalatori. Tutto è calcolato dal tempo della pagina, così il film lo può girare fotogramma per fotogramma.
const $=(s,r=document)=>r.querySelector(s),nodo=(c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;return e};
const ora=()=>performance.now()/1000,attendi=ms=>{const e=EPOCA;return new Promise(ok=>setTimeout(()=>{if(e===EPOCA)ok()},ms*VELOCE))},lerp=(a,b,k)=>a+(b-a)*k,stringi=(x,a,b)=>x<a?a:x>b?b:x;
// EPOCA cambia quando si esce da una partita: quello che stava aspettando non riprende più
let VELOCE=1,EPOCA=0,CRESCE=-1e4;
// chi chiede meno movimento vede le posizioni finali, una dopo l'altra, senza salite né scivolate
const CALMA=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOTO={molle:x=>1-(1-x)**3,dolce:x=>x*x*(3-2*x),lin:x=>x,cade:x=>x*x,rimbalza:x=>{const c=1.45;return 1+(c+1)*(x-1)**3+c*(x-1)**2},su:x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2};
const corse=new Set();
// anima(ms, fn(k), moto): fn riceve k da 0 a 1. Torna una promessa.
const anima=(ms,fn,moto='molle')=>new Promise(ok=>{if(CALMA){const e=EPOCA;fn(1,1);setTimeout(()=>{if(e===EPOCA)ok()},Math.min(ms,520)*VELOCE);return}const c={da:ora(),ms:Math.max(1,ms*VELOCE),fn,moto:MOTO[moto]??moto,ok};corse.add(c);fn(c.moto(0),0)});
const giraCorse=t=>{for(const c of[...corse]){const x=stringi((t-c.da)*1000/c.ms,0,1);c.fn(c.moto(x),x);if(x>=1){corse.delete(c);c.ok()}}};
// un orologio solo per tutte le scene: si muove soltanto quella che si vede
const PALCHI=[];let ACCESO=false,disegnato=0,lenti=0,tPrima=0;const QUIETE=new Set(['attesa','rifletti','dispiace','trema']);
const giraTutto=()=>{const t=ora(),muove=corse.size>0;giraCorse(t);
  // mentre si legge basta ridisegnare venti volte al secondo: la batteria ringrazia
  const calmi=PALCHI.every(P=>P.spento||P.scal.every(S=>QUIETE.has(S.mossa))),riposo=!muove&&calmi&&!window.__regia?.film&&t-disegnato<.064;if(!riposo){disegnato=t;for(const P of PALCHI)if(!P.spento)P.quadro(t)}
  // se il telefono non ce la fa, si fermano nuvole e stelle: contano i due che salgono
  if(muove){lenti=t-tPrima>.05?lenti+1:0;if(lenti>5)document.documentElement.classList.add('leggera')}tPrima=t;requestAnimationFrame(giraTutto)};
let FR=0;
const fresca=s=>{const k='z'+(++FR).toString(36);return s.replace(/c_(\d+)_[0-9a-z]*/g,(_,n)=>`c_${n}_${k}`)};
const incarta=(d,[x,y,w,h],px,py)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${px}" height="${py}">${d}</svg>`;

function creaPalco(casa,{K=.7}={}){
  const P={casa,K,cam:{x:0,y:0,z:.6},fuoco:.5,strati:[],vivi:[],scal:[],segui:null};
  // uno strato: par = quanto si muove rispetto al mondo (1 = come gli scalatori, 0 = fermo). zoom: quanto risente dell'avvicinarsi
  P.strato=(nome,par,{zoom=par,zr=.6}={})=>{const el=nodo('strato '+nome);casa.append(el);const s={el,par,zoom,zr,pezzi:[]};P.strati.push(s);
    s.metti=(z,x=0,y=0,k=1,{vivo=false,classe='',giro=0,riflesso=false}={})=>{const[bx,by,bw,bh]=z.box,w=bw*k*K,h=bh*k*K,e=vivo?nodo('pz '+classe,incarta(fresca(z.d),z.box,w,h)):new Image();if(!vivo){e.className='pz '+classe;e.alt='';e.decoding='sync';e.src=URL.createObjectURL(new Blob([incarta(z.d,z.box,w,h)],{type:'image/svg+xml'}));s.attesa=(s.attesa??[]).concat(e.decode?.().catch(()=>{}))}
      e.style.cssText+=`left:${(x+(riflesso?-(bx+bw):bx)*k)*K}px;top:${(y+by*k)*K}px;width:${w}px;height:${h}px;${giro||riflesso?`transform:${riflesso?'scaleX(-1) ':''}rotate(${giro}deg);`:''}`;el.append(e);const q={el:e,x0:x+Math.min(bx,-(bx+bw))*k,x1:x+Math.max(bx+bw,-bx)*k,y0:y+by*k,y1:y+(by+bh)*k,su:true,vivo};s.pezzi.push(q);return q};
    return s};
  P.pronto=()=>Promise.all(P.strati.flatMap(s=>s.attesa??[]));
  P.misura=()=>{P.W=casa.clientWidth;P.H=casa.clientHeight};P.misura();
  P.schermo=(x,y)=>[P.W/2+(x-P.cam.x)*P.cam.z,P.H*P.fuoco+(y-P.cam.y)*P.cam.z];
  P.quadro=t=>{P.prima?.(t);const{x,y,z}=P.cam,fy=P.H*P.fuoco;for(const s of P.strati){const zz=s.zr+(z-s.zr)*s.zoom,k=zz/K,ox=P.W/2-x*s.par*zz,oy=fy-y*s.par*zz;s.el.style.transform=`translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0) scale(${k.toFixed(4)})`;
      // si accendono solo i pezzi vicini a quello che si vede
      const a=(-90-oy)/zz,b=(P.H+90-oy)/zz;for(const q of s.pezzi){const su=!q.spento&&q.y1>a&&q.y0<b;if(su!==q.su){q.su=su;q.el.style.display=su?'':'none'}}}
    // chi segue qualcosa che non c'è più risponde false, e si toglie da solo
    let morti=null;for(const v of P.vivi)if(v(t)===false)(morti??=new Set).add(v);if(morti)P.vivi=P.vivi.filter(v=>!morti.has(v))};
  // un pezzo che si muove: sta appeso al suo punto (0,0), gira, si allunga, sparisce
  P.mobile=(s,z,{k=1}={})=>{const[bx,by,bw,bh]=z.box,K=P.K,e=nodo('mob',incarta(fresca(z.d),z.box,bw*k*K,bh*k*K));e.style.cssText=`width:${bw*k*K}px;height:${bh*k*K}px;transform-origin:${-bx*k*K}px ${-by*k*K}px`;s.el.append(e);
    const M={e,x:0,y:0,s:1,sx:1,rot:0,op:0,verso:1},f=()=>{if(!e.isConnected)return false;e.style.transform=`translate3d(${((M.x+bx*k)*K).toFixed(2)}px,${((M.y+by*k)*K).toFixed(2)}px,0) rotate(${M.rot.toFixed(2)}deg) scale(${(M.verso*M.s*M.sx).toFixed(3)},${M.s.toFixed(3)})`;e.style.opacity=M.op;e.style.visibility=M.op>0?'visible':'hidden'};P.vivi.push(f);M.via=()=>{e.remove();P.vivi=P.vivi.filter(x=>x!==f)};return M};
  P.sbuffo=(s,x,y,k=1)=>{if(!Z.polvere)return;const m=P.mobile(s,Z.polvere,{k});m.e.classList.add('tmp');m.x=x;m.y=y;anima(620,q=>{m.s=.5+.8*q;m.op=1-q*q},'molle').then(m.via)};
  // la telecamera va dove le si dice, morbida
  P.passoFoglio=ms=>performance.now()-CRESCE<90?[Math.min(ms,360),'molle']:null;
  P.vai=(a,ms=700,moto='su')=>{const da={...P.cam};return anima(ms,k=>{for(const i in a)P.cam[i]=lerp(da[i],a[i],k)},moto)};
  // si esce a metà: via polvere, monetine, buste e fumetti rimasti per aria
  P.pulisci=()=>(P.prima=null,casa).querySelectorAll('.tmp,.scint,.fumetto,.busta').forEach(e=>e.remove());
  P.accendi=()=>{PALCHI.push(P);if(!ACCESO){ACCESO=true;requestAnimationFrame(giraTutto)}};
  return P}

/* ---- uno scalatore sul palco: posizione dei piedi, mossa, verso ---- */
function creaScalatore(P,strato,chi,{x=0,y=0,k=1}={}){
  const S={chi,x,y,k,rot:0,sx:1,sy:1,mossa:'attesa',da:0,verso:1,opz:{},vis:1,sopra:'',sotto:'',ombra:true},M=60,el=nodo('scal '+chi);el.style.cssText=`width:${(160+2*M)*P.K*k}px;height:${(170+2*M)*P.K*k}px`;strato.el.append(el);S.el=el;P.scal.push(S);let ult='',tq=-1;
  S.fa=(mossa,opz={})=>{if(S.mossa!==mossa||JSON.stringify(opz)!==JSON.stringify(S.opz)){S.mossa=mossa;S.opz=opz;S.da=ora();tq=-1}return S};
  P.vivi.push(t=>{el.style.transform=`translate3d(${((S.x-80*k-M*k)*P.K).toFixed(2)}px,${((S.y-163*k-M*k)*P.K).toFixed(2)}px,0) rotate(${S.rot.toFixed(2)}deg) scale(${S.sx.toFixed(3)},${S.sy.toFixed(3)})`;el.style.opacity=S.vis;
    if(S.vis<=0||t-tq<1/31&&tq>=0)return;tq=t;const s=scalatore(chi,S.mossa,CALMA?.34:Math.max(0,t-S.da),{larga:160,uid:chi+S.mossa.length,verso:S.verso,zaino:S.zaino??true,coppa:S.coppa??'',...S.opz,facing:S.verso<0?'left':'right'}),i=s.indexOf('>')+1;
    const v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-M} ${-M} ${160+2*M} ${170+2*M}" width="100%" height="100%">${S.sotto}<g>${s.slice(i,s.lastIndexOf('</svg>'))}</g>${S.sopra}</svg>`;if(v!==ult){el.innerHTML=v;ult=v}});
  return S}
