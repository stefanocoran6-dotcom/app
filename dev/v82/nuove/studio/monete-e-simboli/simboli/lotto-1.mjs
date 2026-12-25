// Lotto 1: la Rocca Salimbeni di Siena e la facciata dei Torricini di Urbino.
import {T,R,rr,el,arco,tondo,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo,cipresso,cespuglio,moneta} from '../../../sito/mano.js';
export const S={};

/* ---- i ferri di questo lotto ---- */
// l'arco a punta: due archi di cerchio che si incontrano in cima. a = quanto sale la punta sopra l'imposta
const alza=(w,k=.8)=>w*Math.sqrt(k-.25),
  ogiva=(x,y,w,h,a=alza(w))=>{const r=f((a*a+w*w/4)/w),m=f(w/2),q=f(a);return`M${f(x)} ${f(y+h)}v${f(a-h)}a${r} ${r} 0 0 1 ${m} ${-q}a${r} ${r} 0 0 1 ${m} ${q}v${f(h-a)}z`},
  // un blocco con gli angoli tondi solo in alto
  blocco=(x,y,w,h,r=2.6)=>`M${f(x)} ${f(y+h)}v${f(r-h)}q0 ${-r} ${r} ${-r}h${f(w-2*r)}q${r} 0 ${r} ${r}v${f(h-r)}z`;
// un tratto con le punte dritte, senza tondi: riquadri e cassettoni
const dritto=(d,k,w)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
// le pietre a vista del muro: rettangolini con gli angoli tondi, tutti in un tracciato
const pietre=(L,k,w=11,h=3.5)=>`<path d="${L.map(([x,y])=>`M${x+2} ${y+2}h${w}v${h}h${-w}z`).join('')}" fill="${k}" stroke="${k}" stroke-width="4" stroke-linejoin="round"/>`;
// tante forme uguali in due soli tracciati: tutte le ombre, poi tutte le luci
const fila=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),unite=(L,fn)=>L.map(a=>fn(...a)).join(''),
  due=(L,t,dx,dy,fn,r)=>p(unite(L,(x,y,w,h)=>fn(x,y,w,h,r)),t[1])+p(unite(L,(x,y,w,h)=>fn(x,y,w-dx,h-dy,r)),t[0]),
  // per gli archi la luce è più stretta ma alta uguale: l'ombra spunta solo a destra
  ogive=(L,t,dx,k=.8)=>p(unite(L,(x,y,w,h)=>ogiva(x,y,w,h,alza(w,k))),t[1])+p(unite(L,(x,y,w,h)=>ogiva(x,y,w-dx,h,alza(w,k))),t[0]),
  // davanzali, mensole e cornici tonde: due tratti grossi. L = [x, y, larga], a = quanto sono alti
  assi=(L,a,t,dx=2,dy=a*.36)=>{const b=a-dy,riga=(s,d)=>unite(L,(x,y,w)=>`M${f(x+s/2)} ${f(y+s/2)}h${f(Math.max(.01,w-s-d))}`);return tr(riga(a,0),t[1],f(a))+tr(riga(b,dx),t[0],f(b))};

/* ---- Rocca Salimbeni, Siena ---- */
// la pietra della facciata, quella del piano terra (un tono più scura) e il fondo degli archetti: è muro in ombra, non cielo
const SASSO=['#EBE1D0','#C9B697','#FBF7EE','#A08A68'],BASSO=['#DDCEB4','#B9A27E','#EFE5D2','#8F7853'],CIECO=['#CFB288','#A3835A'],
  MARMO=['#FFFFFF','#D6CDEE','#FFFFFF','#A99CCF'],BLU=['#6F80CB','#4C5AA0'],ASINO=['#BDAEC1','#917E9D','#DACFE0','#5B4A68'],CRINE=['#6A5876','#4B3C56'];
// una spiga: tre coppie di chicchi e uno in punta. Nasce in 0,0 e sale
const SPIGA=[0,-4.2,-8.4].map(y=>`M.5 ${y}q4.6 -.8 4 -6.2q-4.4 1 -4 6.2zM-.5 ${y}q-4.6 -.8 -4 -6.2q4.4 1 4 6.2z`).join('')+'M0 -11.5q3 -3.4 0 -7.5q-3 4.1 0 7.5z';
// l'asinello: guarda a destra, le zampe a y=0
const asinello=(x,y,s=1)=>{
  const ORECCHIO='M-4.8 2C-8.5 -10 -5 -25 0 -29C5 -25 8.5 -10 4.8 2Z',DENTRO='M-2.2 -2C-4.4 -10 -2.2 -19 0 -23C2.2 -19 4.4 -10 2.2 -2Z',
    CORPO='M-29 -32C-30 -43 -21 -46.5 -10 -45.5C0 -45 6 -45 11 -48C13 -57 18 -64 25 -69L42 -57C39 -48 33.5 -41 29 -33.5C26.5 -29 24.5 -25 24.5 -19V-4Q24.5 0 20.5 0H18.5Q14.5 0 14.5 -4V-16C6 -13.5 -8 -13.5 -17 -16V-4Q-17 0 -21 0H-23Q-27 0 -27 -4V-21C-29 -25 -29 -28 -29 -32Z',
    TESTA='M19 -67C18 -78 29 -83 38 -79C46 -75 53 -68 59 -62C66 -55 63 -45 55 -44C47 -43 39 -46 32 -49C24 -52 20 -58 19 -67Z';
  return g(`translate(${x} ${y}) scale(${s})`,
    tr('M-26 -39C-34 -37 -36 -28 -35 -20',ASINO[1],3.6)+vol(el(-35.5,-15,3.8,6.8),CRINE,{luce:[1.2,1]})+
    // le zampe lontane, il corpo tutto d'un pezzo con le zampe vicine, la riga scura e le zebrature dell'asino dell'Amiata
    p('M-14 -3V-20H-5.5V-3ZM7 -3V-20H15.5V-3Z','#7F6D8D')+assi([[-14.5,-6,9.5],[6.5,-6,9.5]],5.5,[CRINE[1],'#382B42'])+
    g('translate(34 -78) rotate(28)',vol(ORECCHIO,[ASINO[1],'#786787'],{luce:[1.6,1]})+p(DENTRO,T.rosino[1]))+
    vol(CORPO,ASINO,{luce:[3,3.2],poi:fino(tr('M-28 -15h12M-28 -10.5h12M13.5 -15h12M13.5 -10.5h12M12 -50C15 -42 16 -36 15.5 -29',ASINO[3],2.2,.7))})+
    due([[-27.7,-6.5,11.4,6.7],[13.8,-6.5,11.4,6.7]],CRINE,2.4,1.3,rr,2.6)+
    vol('M24 -75C14 -68 8 -58 6 -46C8.5 -45.5 11 -46 12.5 -47C14.5 -56 20 -63 28 -68Z',CRINE,{luce:[1.6,1.6]})+
    su(TESTA,CORPO,ASINO[3],0,3.5,.4)+
    vol(TESTA,ASINO,{luce:[3,3],poi:p(el(60.5,-49,12.5,11),'#FFF1DE')+p('M44 -40C52 -43 61 -46 67 -56V-36H44Z','#E3CDBB')})+
    ell([39.7,-65.7,5.7,5.5],'#D3C6D9')+ell([40,-66,2.9,3.5],'#40291F')+ell([41.1,-67.3,1.1],'#fff')+ell([59.5,-56,1.6,2.2],ASINO[3])+tr('M49 -48q5.5 2.4 10.5 -1.2',ASINO[3],1.9)+
    // la gualdrappa e i due sacchi di grano
    vol('M-22 -47C-14 -49 2 -48 9 -49L9.5 -27C2 -24.5 -14 -24.5 -22 -27Z','mare',{luce:[3,2],poi:p('M-24 -32.5H12V-28.5H-24Z',T.oro[0])})+
    g('translate(1 -45) rotate(9)',vol('M-9 2C-13 -6 -12 -17 -4 -20.5L-6.5 -27C-2 -28.5 3 -28.5 7 -26.5L4 -20.5C12 -17 13 -6 9 2C5 4 -5 4 -9 2Z','iuta',{luce:[3,2.6]})+tr('M-4.2 -20.8H4.2',T.corallo[1],2.8))+
    g('translate(-15 -44) rotate(-10)',fino([-36,34,0].map(a=>g(`translate(0 -25) rotate(${a})`,tr('M0 0V-22',T.oro[1],2)+g('translate(0 -8)',p(SPIGA,T.oro[0])))).join(''))+vol('M-10 1C-14.5 -8 -12.5 -20 -4.5 -23.5L-7 -30C-2 -32 3 -32 7 -30L4.5 -23.5C12.5 -20 14.5 -8 10 1C5 3.5 -5 3.5 -10 1Z','iuta',{luce:[3.4,3]})+tr('M-4.7 -23.8H4.7',T.corallo[1],2.8)+fino(tr('M-6 -8h5M-6 -4.5h5',T.iuta[1],1.6)))+
    // il cappello di paglia fra le orecchie
    g('rotate(9 28 -80)',vol(el(28,-79,20.5,5.4),'sabbia',{luce:[1.8,1.8]})+vol('M17 -80C17 -97 39 -97 39 -80C33 -77.5 23 -77.5 17 -80Z','sabbia',{luce:[3,2]})+tr('M17.5 -82.5C23 -80 33 -80 38.5 -82.5',T.corallo[1],3.4))+
    g('translate(18 -74) rotate(-27)',vol(ORECCHIO,ASINO,{luce:[1.8,1]})+p(DENTRO,T.rosino[0])))};
// la statua di marmo sul piedistallo: un prete del Settecento con la tonaca abbottonata, il mantello e un libro. Origine a terra
const statua=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  due([[-25,-6,50,7],[-20.5,-12,41,7.5]],MARMO,4,2.6,rr,3)+due([[-14.5,-30,29,19]],MARMO,6,0,rr,1.5)+p(rr(-9.5,-26,14.5,11.5,2),'#E4DCF4')+assi([[-19,-35.5,38]],7.5,MARMO,4)+
  g('translate(0 -35)',
    // il mantello dietro, la tonaca coi bottoni, il lembo del mantello davanti
    vol('M-6 -39C-14.5 -35.5 -17 -16 -15.5 0H15.5C17 -16 14.5 -35.5 6 -39Z',['#D3C9EC','#AFA2D6'],{luce:[4,0]})+
    vol('M-9.5 0L-8 -26C-7.8 -32 -6.5 -37 -5 -39H5C7 -37 8.3 -32 8.5 -26L10 0Z',MARMO,{luce:[2.6,0]})+tr('M-1 -15.5h.01M-1 -10.5h.01M-1 -5.5h.01',MARMO[3],2)+
    vol('M4.5 -39C13 -37 17 -17 15.5 0H9C10 -14 9.5 -28 4.5 -39Z',MARMO,{luce:[2.4,0]})+
    // il libro stretto al petto e il braccio che lo tiene
    g('rotate(-12 1 -27)',due([[-4,-35,10.5,14]],['#EAE3F7','#AFA2D6'],1.8,1.6,rr,1.6)+fino(tr('M-1.2 -31h4.5',MARMO[3],1.4)))+
    vol('M-6 -38.5C-13 -36 -16.5 -26 -13.5 -19.5C-12 -16.5 -8 -16 -4.5 -17L3.5 -19.5C6 -20.5 5.5 -24.5 2.5 -24.2L-6.5 -23.5C-7 -28 -6 -33 -4 -36.5Z',MARMO,{luce:[.8,2.2]})+
    // la testa di profilo verso il portone: il collo, il viso, i capelli lunghi sulla nuca
    p('M-3 -44H4.5V-37H-3Z',MARMO[1])+vol('M-5.8 -38.5C-4 -41 5 -41 6.8 -38.5C5 -35.8 -4 -35.8 -5.8 -38.5Z',MARMO,{luce:[1.2,1.2]})+
    vol('M-5 -54C-6.3 -52 -6.7 -50.5 -6.5 -49L-8.3 -46.6Q-8.5 -45.5 -6.9 -45.4C-7.2 -43.5 -6.8 -41.5 -5.2 -40.8C-3 -40 1 -40.5 5 -44V-54Z',MARMO,{luce:[.8,1.6]})+
    vol('M-6 -52.5C-7.8 -57 -4 -61.5 1.5 -61.5C7.5 -61.5 11 -57 10 -51.5C11.5 -47 10.5 -41.5 7 -40.5C4 -40 2.4 -41.8 2.6 -44.5C2.8 -47 2.8 -48.5 1.8 -50.2C.2 -52.5 -3 -53 -6 -52.5Z',['#EFEAFA','#BDB2DE'],{luce:[2,1.2]})+
    fino(tr('M4.8 -49.5q2.6 -1 4.2 .4M4.8 -45.5q2.2 -.9 3.6 .2M-1.5 -57.5q3 -1.7 6 -.3',MARMO[3],1.3))));

S.rocca=()=>{
  const CX=[54,102,150,198,246],FAC=rr(22,56,256,226,2),
    // la fascia: tredici archetti a punta, ciechi, e fra uno e l'altro la mensolina che li regge
    N=13,W=13,P=(266+W)/(N+1),q=P-W,ha=f(alza(W,.78)),ra=f((ha*ha+W*W/4)/W),MENS=`l-1.1 6.5q-.4 2.5 -2.2 2.5h${f(6.6-q)}q-1.8 0 -2.2 -2.5l-1.1 -6.5`,
    FASCIA=`M17 54H283V${f(63+ha)}`+R(N,()=>MENS+`a${ra} ${ra} 0 0 0 ${-W/2} ${-ha}a${ra} ${ra} 0 0 0 ${-W/2} ${ha}`)+MENS+'Z',DIETRO='M22 54H278V86H22Z',
    TRI=CX.map(x=>[x-18.5,140,37,52]),luci=(k,y,h)=>CX.map(x=>[x-15.3+k*11,140+y,8.6,h]),dentroTri=CX.map(x=>[x-15.3,144,30.6,48]),
    ALTE=CX.map(x=>[x-10.5,94,21,31]),vetri=k=>CX.filter((_,i)=>i%2===k).map(x=>[x-7.8,98,15.6,27]),
    DRAPPO='M196 214H240V263L218 254L196 263Z',PORTA=ogiva(124,212,52,68,alza(52,.82)),BATTENTI=ogiva(130.5,220,39,60,alza(39,.82)),
    // i palazzi di lato, in prospettiva: u va da fuori a dentro, v dall'alto al basso
    ala=s=>{const sin=s>0,x=u=>sin?-36+u*66:336-u*66,Q=(u,v)=>{const a=84+u*24;return[x(u),a+(208-u*35)*v]},
      // un riquadro visto di sbieco, coi fianchi dritti; lastre = gli stessi con gli angoli tondi, che li fa il tratto; doppia = l'ombra e sopra la luce
      quadro=(u0,v0,u1,v1,r=0)=>{const[a,b]=Q(u0,v0),[c,d]=Q(u1,v0),k=sin?r:-r;return`M${f(a+k)} ${f(b+r)}L${f(c-k)} ${f(d+r)}V${f(Q(u1,v1)[1]-r)}L${f(a+k)} ${f(Q(u0,v1)[1]-r)}z`},
      lastre=(L,k,r=1)=>`<path d="${L.map(q=>quadro(...q,r)).join('')}" fill="${k}" stroke="${k}" stroke-width="${2*r}" stroke-linejoin="round"/>`,
      doppia=(u0,v0,u1,v1,t,r,du=.045,dv=.018)=>lastre([[u0,v0,u1,v1]],t[1],r)+lastre([[sin?u0:u0+du,v0,sin?u1-du:u1,v1-dv]],t[0],r),
      riga=(u0,v0,u1,v1)=>{const[a,b]=Q(u0,v0),[c,d]=Q(u1,v1);return`M${f(a)} ${f(b)}l${f(c-a)} ${f(d-b)}`},
      MURO=sin?['#D27F4D','#A85A32','#F0A878','#8A4524']:['#EE9C66','#BE683B','#FFC79E','#9A4D29'],M=quadro(0,0,1,1),VE=sin?['#4FA868','#2F7D4C']:['#74CE7E','#439E5E'],PO=sin?T.mare:T.verde,FV=[.135,.4],
      falda=(a,b,h)=>tondo([[a,0],[b,0],[b,h],[a,h]].map(([u,k])=>[x(u),71+(u+.045)*24.45+k]),3),G=falda(-.045,1.1,11.5),tegole=(dx,dy)=>R(8,i=>{const u=-.045+(i+.5)/8*1.145;return`M${f(x(u)+dx)} ${f(83+(u+.045)*23.6+dy)}h.01`}),[fa,fb]=Q(.5,.567),D=[-9,-3,3,9];
      return[sin?su(M,FAC,SASSO,7,0,.5):'',
        p(M,MURO[0])+p(quadro(sin?.88:0,0,sin?1:.1,1),MURO[1])+fino(tr((sin?[[.1,.334],[.62,.336],[.05,.602],[.66,.612],[.04,.75],[.04,.9]]:[[.13,.334],[.62,.336],[.13,.602],[.7,.612],[.79,.77],[.12,.9]]).map(([a,b])=>riga(a,b,a+.13,b)+riga(a+.06,b+.028,a+.19,b+.028)).join(''),MURO[1],2.3,.75))+
        // due finestre con le persiane verdi, la cassetta dei fiori
        su(FV.map(v=>quadro(.16,v-.012,.84,v+.167)).join(''),M,MURO,2.6,3.5,.45)+lastre(FV.map(v=>[.33,v-.012,.67,v+.167]),T.bianco[1])+
        FV.map((v,i)=>doppia(.355,v,.645,v+.155,(i===0)===sin?T.vetro:T.luce,.8,.045,.02)).join('')+tr(FV.map(v=>riga(.5,v,.5,v+.155)).join(''),'#fff',2.4)+
        lastre(FV.flatMap(v=>[[.15,v-.012,.33,v+.167],[.67,v-.012,.85,v+.167]]),VE[0])+fino(tr(FV.flatMap(v=>[.18,.7].flatMap(a=>[0,1,2,3].map(i=>riga(a,v+.02+i*.037,a+.12,v+.02+i*.037)))).join(''),VE[1],1.6))+
        fino(tr(D.map(d=>`M${f(fa+d)} ${f(fb-1.5)}h.01`).join(''),T.verde[1],8))+assi([[fa-13,fb,26]],7,T.legno)+fino(D.map((d,i)=>ell([fa+d,fb-2-(i%2)*2,3.1],['#FF7F68','#FFCF3F','#FF9DC0','#fff'][i])).join('')+tr(D.map((d,i)=>`M${f(fa+d)} ${f(fb-2-(i%2)*2)}h.01`).join(''),'#E09A1E',2))+
        // il portoncino
        doppia(.25,.665,.75,1,SASSO,1.4)+doppia(.33,.705,.67,1,PO,1)+fino(dritto(quadro(.4,.735,.6,.825)+quadro(.4,.87,.6,.965),PO[1],1.7))+ell([...Q(sin?.375:.625,.848),1.9],T.oro[0])+
        // la gronda: la falda e l'orlo di coppi
        su(G+tegole(0,0),M,MURO,0,8,.45)+tr(tegole(.6,1.6),'#A93F27',10.4)+p(G,'#A93F27')+tr(tegole(-.6,-.4),'#DE6845',9.4)+p(falda(sin?-.045:-.02,sin?1.075:1.1,8.5),'#DE6845')]},[ombraS,alaS]=ala(1),alaD=ala(-1)[1];
  return{box:[-44,-2,388,306],terra:[150,300,192,8],d:
    // la piazza di pietra
    vol(rr(-42,278,384,24,9),'pietra',{luce:[4,4]})+fino(tr('M-38 288.5H338'+fila(12,i=>`M${f(150+(i-5.5)*30)} 281L${f(150+(i-5.5)*33.5)} 297`).join(''),T.pietra[1],1.8,.6))+
    // lo stendardo in cima, i merli squadrati
    vol('M151.5 5.5C164 -1.5 174 11.5 200 3L190.5 14L200 24C174 31 164 17 151.5 24Z','corallo',{luce:[3,3]})+tr('M150 40V6',T.legno[1],3.6)+vol(el(150,4,4),'oro',{luce:[1.2,1.2]})+
    due(fila(9,i=>[17+i*30.75,30,20,24]),SASSO,5,0,blocco,3)+
    // il muro, il piano terra un tono più scuro, qualche pietra, l'ombra dei palazzi di lato
    p(FAC,SASSO[0])+p('M22 204H278V282H22Z',BASSO[0])+ombraS+fino(pietre([[70,99],[74,108.5],[122,112],[167,98],[171,107.5],[217,112]],'#DBCEB7')+pietre([[46,216],[54,225.5],[98,216],[178,232],[182,241.5],[246,240],[178,264],[248,218]],'#CBB999',13))+
    // la fascia di archetti: dietro il muro in ombra, davanti gli archi sulle mensoline
    p(DIETRO,CIECO[0])+su(FASCIA,DIETRO,CIECO[1],3,3.4,.8)+p(FASCIA,SASSO[0])+p('M278.5 54H283V72H278.5ZM273.5 86H278V108H273.5Z',SASSO[1])+fino(tr(fila(N+1,i=>`M${f(17.8+i*P)} 73.8h${f(q-1.6)}`).join(''),SASSO[1],2.6)+tr(fila(N+1,i=>`M${f(17.3+i*P)} 72.3h${f(q-.6)}`).join(''),SASSO[2],2.6))+assi([[14,50,272]],8,T.bianco,6)+
    // il piano alto
    su(unite(ALTE,ogiva),FAC,SASSO,4,3,.5)+ogive(ALTE,T.bianco,2.8)+ogive(vetri(1),BLU,4)+ogive(vetri(0),T.luce,4)+tr(CX.map(x=>`M${x} 101V124`).join(''),'#fff',2.2)+assi(CX.map(x=>[x-13.5,123,27]),5.5,T.bianco)+
    // le cinque trifore: un arco grande a punta, dentro tre luci strette su due colonnine, sopra un occhio a quadrifoglio
    assi([[22,132,256]],4.5,[SASSO[2],SASSO[1]],0)+su(unite(TRI,ogiva),FAC,SASSO,5,4,.5)+ogive(TRI,T.bianco,3.4)+p(unite(dentroTri,ogiva),'#E6CDA3')+
      ogive([...luci(0,23,29),...luci(2,23,29)],BLU,2.4)+ogive(luci(1,19,33),T.luce,2.4)+tr(CX.map(x=>`M${x-2.3} 153.3h4.6M${x} 151v4.6`).join(''),BLU[1],4)+tr(CX.map(x=>`M${f(x-5.45)} 172V190M${f(x+5.45)} 172V190`).join(''),'#fff',2.8)+fino(tr(CX.map(x=>`M${f(x-6.2)} 171.5h1.5M${f(x+4.7)} 171.5h1.5`).join(''),'#fff',3.4))+assi(CX.map(x=>[x-21.5,189,43]),7,T.bianco,2.6)+
    // il piano terra: la cornice, il drappo, il portone di legno
    su(rr(18,199,264,8,4),FAC,BASSO,0,5,.45)+assi([[18,199,264]],8,T.bianco,5)+
    su(DRAPPO,FAC,BASSO,4,3,.5)+vol(DRAPPO,'corallo',{luce:[4,0]})+assi([[192,209.5,52]],5,T.oro)+
    su(PORTA,FAC,BASSO,5,3,.5)+ogive([[124,212,52,68]],T.bianco,3,.82)+fino(dentro(PORTA,tr(R(9,i=>{const a=(-80+i*20)*Math.PI/180;return`M150 246L${f(150+Math.sin(a)*48)} ${f(246-Math.cos(a)*48)}`}),'#D6CDEE',2)))+
      // un battente è chiuso, l'altro è aperto e dentro c'è luce: la banca è ancora aperta
      p(BATTENTI,T.luce[1])+dentro(BATTENTI,p('M130 232L148 228V282H130Z',T.luce[0])+p('M130 282L139 268H150V282Z','#FFF6C8')+p('M150 214H172V282H150Z',T.legno[1])+p('M150 217H165V282H150Z',T.legno[0])+p('M128 214H138.5V279L128 282Z',T.legno[1])+tr('M150 218V282',T.legno[3],2.6)+tr('M138.5 226V276',T.legno[2],1.6)+fino(tr(R(3,r=>`M155 ${242+r*12}h.01M162.5 ${242+r*12}h.01`),T.legno[3],2.8)))+tr('M154.5 261h.01',T.oro[0],4.6)+
    assi([[117,277,66]],7,T.bianco,4)+assi([[109,282,82]],8,T.bianco,4)+
    // i due palazzi ai lati della piazzetta, la statua, l'asinello
    fino(p('M139 277.5H150L146 290H129Z','#FFE27A',.55))+alaS+alaD+p(el(220,296,25,2.6)+el(84,296.5,31,2.6),T.pietra[1])+statua(218,296.5,.82)+asinello(80,297,.82)}};

/* ---- Palazzo Ducale di Urbino, la facciata dei Torricini ---- */
const MIELE=['#F0B679','#C8834E','#FAD6A6','#A5663A'],BUIO=['#5C67B4','#3F4584'],COTTO=['#D2694A','#A0442D','#EE9676','#7C301E'],CIPRE=['#4FA868','#2F7D4C','#8CD39A'],
  CARTA=['#FFF8E6','#E8D2A4','#FFFFFF','#C9A970'],PIUMA=['#E9E3F6','#BDB2DE'];
// il piccione bianco: guarda a destra (giro -1 = a sinistra), le zampe a y=0. Tiene la moneta per l'orlo, e la moneta non si specchia mai
const piccione=(x,y,s=1,giro=1)=>moneta(x+giro*23*s,y-15*s,5.4*s)+g(`translate(${x} ${y}) scale(${s*giro} ${s})`,
  tr('M0 -4V-.5h2.5M5.5 -4V-.5h2.5',T.corallo[1],1.8)+
  vol('M-9 -11.5L-24 -9.5Q-26 -9 -24.5 -7.5L-25 -5.5Q-26 -3.5 -23.5 -3.3L-6 -3Z',PIUMA,{luce:[giro,1.3]})+
  vol('M-15 -6.5C-11 -9 -8 -14 -2 -17C1.8 -18.8 3.8 -19.8 4.6 -22.3C5.5 -25.8 8 -28 11.2 -28C15 -28 17.6 -25.2 17.1 -21.8C16.9 -19.8 17.8 -18.2 18 -15.5C18.5 -7.5 11 -2.2 2.5 -2.2C-5 -2.2 -11 -3.5 -15 -6.5Z','bianco',{luce:[2*giro,2.2]})+
  vol('M-13 -7.5C-10 -14.5 1 -16 6.8 -12.5C6.8 -6.5 -3.5 -3.8 -13 -7.5Z',PIUMA,{luce:[1.2*giro,1.6]})+fino(tr('M-5 -6.6l1.6 -5.2M-.8 -6.8l1.6 -5.6','#A99CCF',1.7))+
  p('M16.4 -24.8L21.6 -21.8Q22.4 -20.6 21 -20.3L16.6 -19.8Z',T.corallo[1])+p('M16.4 -24.8L21.6 -21.8L16.8 -22Z',T.corallo[0])+ell([12.6,-23,1.7,2],'#40291F')+ell([13.2,-23.8,.7],'#fff'));
// il libro di Pacioli aperto: a sinistra il dare, a destra l'avere. Righe di trattini, in fondo lo stesso totale. Origine al centro, in basso
const libro=(x,y,s=1)=>{
  const COP='M0 3C-14 -4 -40 -3 -56 2L-50 -51C-36 -56 -12 -55 0 -49C12 -55 36 -56 50 -51L56 2C40 -3 14 -4 0 3Z',
    pag=k=>`M0 -1C${-14*k} -8 ${-38*k} -8 ${-51.5*k} -3L${-46.5*k} -51C${-34*k} -55 ${-12*k} -54 0 -48Z`,
    // le righe seguono la pagina: si alzano al centro e si allargano verso il basso
    X=(a,y)=>a*(1+(y+45)*.0024),Y=(a,y)=>y-3*Math.sin(Math.min(1,Math.abs(a)/50)*Math.PI)+2*(1-Math.min(1,Math.abs(a)/40)),
    riga=(a,b,y)=>{const m=(a+b)/2;return`M${f(X(a,y))} ${f(Y(a,y))}Q${f(X(m,y))} ${f(2*Y(m,y)-(Y(a,y)+Y(b,y))/2)} ${f(X(b,y))} ${f(Y(b,y))}`},
    conto=(a,b)=>tr([[15,-40],[16.5,-33],[12.5,-26],[15.5,-19]].map(([l,q])=>riga(a,a+l,q)).join(''),'#7A6FB0',2.6)+tr([[6.5,-40],[5,-33],[7.5,-26],[6,-19]].map(([l,q])=>riga(b-l,b,q)).join(''),BUIO[0],2.6)+
      tr(`M${f(X(b-10.5,-43))} ${f(Y(b-10.5,-43))}L${f(X(b-10.5,-8))} ${f(Y(b-10.5,-8))}`+riga(a,b,-14),T.corallo[0],1.3)+tr(riga(b-7.5,b,-9),T.menta[1],3.6);
  return g(`translate(${x} ${y}) scale(${s})`,vol(COP,'vino',{luce:[3,3],poi:p('M-57 2.5V-9C-49 -9 -45 -5 -44.5 2.5ZM57 2.5V-9C49 -9 45 -5 44.5 2.5Z'+el(-49,-51,8)+el(49,-51,8),T.oro[0])})+p(pag(1)+pag(-1),CARTA[1])+g('translate(0 -3)',p(pag(1)+pag(-1),CARTA[0])+dentro(pag(1),p('M0 0H-8.7L-7.5 -54H0Z','#EFDDB6'))+tr('M0 -47V-2',CARTA[3],1.8)+conto(-42,-11)+conto(8,41)))};
S.urbino=()=>{
  const TX=[106,194],due2=fn=>TX.map(fn).join(''),Y0=78,H=44,
    // un giro intorno alla torre: angoli in gradi, a = mezza larghezza, b = quanto scende davanti
    giro=(x,y,a,b,L)=>L.map(k=>{const q=k*Math.PI/180;return[f(x+Math.sin(q)*a),f(y+Math.cos(q)*b)]}),
    // un orlo di coppi tondi, più stretti ai lati perché il tetto è tondo
    orlo=(x,y,a,b,n,h)=>{const L=giro(x,y,a,b,fila(n+1,i=>-90+i*180/n));return L.slice(1).map((q,i)=>`Q${f((L[i][0]+q[0])/2)} ${f((L[i][1]+q[1])/2+h*(.35+.65*Math.sin((i+.5)*Math.PI/n)))} ${q[0]} ${q[1]}`).join('')},
    FUSTO=due2(x=>`M${x-12} 42H${x+12}L${x+13.6} 211H${x-13.6}Z`),
    PAR=due2(x=>`M${x-18} 24Q${x} 30 ${x+18} 24V34Q${x} 41 ${x-18} 34Z`),TAM=due2(x=>`M${x-9.5} 4H${x+9.5}V27H${x-9.5}Z`),
    CONO=due2(x=>`M${x-1.3} -31L${x-13.8} 8${orlo(x,8,13.8,3.4,5,3.6)}L${x+1.3} -31Z`),FI=[90,134,178],
    FIN=FI.flatMap(y=>TX.map(x=>[x-5.3,y,10.6,17])),
    // una loggia: come un piccolo arco di trionfo. st = di pietra (le due più alte) o di mattoni (la più bassa)
    loggia=(y,st)=>{const C=st?['#FFFFFF','#CDC2E4']:[MIELE[2],'#B97444'],W=st?['#F4ECDE','#D8C8B1']:['#DE9F65','#BC7845'],V=st?['#E9DDCB','#B7A48C']:['#D9985E','#9C5E33'],
        c=y+28,A=(r,d,b=34)=>`M${150-r} ${y+b}V${c+d}A${r} ${r} 0 0 1 ${150+r} ${c+d}V${y+b}Z`,BORDO=(d)=>`M${132.4-d} ${y+35}V${c-d}A17.6 17.6 0 0 1 ${167.6-d} ${c-d}V${y+35}`,
        raggi=R(7,i=>{const a=(i*27-81)*Math.PI/180,q=Math.sin(a),k=Math.cos(a);return`M${f(150+q*14.9)} ${f(c+.4-k*14.9)}L${f(150+q*11.6)} ${f(c+1.2-k*11.6)}`});
      return p(`M117 ${y}H183V${y+H}H117Z`,W[0])+p(`M117 ${y+5}H183V${y+10}H123.5V${y+34}H117Z`,W[1])+
        // la volta a cassettoni, il fondo scuro con la porta accesa
        p(A(16.5,0),V[0])+fino(dritto(raggi,V[1],4))+
        p(A(10.2,1.6),BUIO[1])+p(`M139.8 ${y+34}V${c+1.6}A10.2 10.2 0 0 1 157 ${f(c-5.8)}V${y+34}Z`,BUIO[0])+p(`M146 ${y+34}V${y+23}H154V${y+34}Z`,T.luce[1])+p(`M146 ${y+34}V${y+23}H151.8V${y+34}Z`,T.luce[0])+
        tr(BORDO(0),C[1],4.6)+tr(BORDO(.7),C[0],3)+
        // le due colonne, la balaustra, la cornice
        due([[122,y+8,6,26],[172,y+8,6,26]],C,1.9,0,rr,.5)+assi([[120.6,y+6.6,8.8],[170.6,y+6.6,8.8]],3.8,C,1.4)+
        p(`M117 ${y+34}H183V${y+H+1}H117Z`,st?'#8F82C2':'#B97444')+(st?fino(tr(R(10,i=>`M${123+i*6} ${y+38}V${y+H}`),'#fff',3)):fino(tr(`M124 ${y+39.4}h9M145 ${y+39.4}h10M167 ${y+39.4}h9`,MIELE[3],2.2)))+
        assi([[113,y+32.5,76]],4.4,C,2)+assi([[111,y-1,78]],7,C,3)},
    ROCCIA=tondo([[87,211],[213,211],[238,284],[62,284]],[2,2,4,4]),
    // un orlo di coppi dritto: tondi grossi uno accanto all'altro, prima l'ombra e poi la luce. L = [x, y, quanti, passo]
    coppi=L=>[[.6,1.7,COTTO[1],1],[0,0,COTTO[0],.93]].map(([dx,dy,k,q])=>L.map(([x,y,n,P])=>tr(R(n,i=>`M${f(x+dx+i*P)} ${f(y+dy)}h.01`),k,f(P*.92*q))).join('')).join(''),
    ALI=[[42,160,60,124],[198,148,62,136]],FIA=[[53,175,11,16],[74,175,11,16],[221,163,11,16],[241,163,11,16],[221,195,11,16],[241,195,11,16]];
  return{box:[-2,-38,304,340],terra:[150,300,150,8.5],d:
    // le due ali del palazzo, più basse e più indietro
    due(ALI,['#DF9F66','#B87646'],5,0,rr,1)+p('M42 160H102V166.5H42ZM198 148H260V154.5H198ZM207 148H214V212H207Z','#B87646')+p('M49 147.5H100V161H42L39.2 157.5L44.5 149.5Q46 147.5 49 147.5ZM200 135.5H254Q257 135.5 258.5 137.5L263.4 145.5L260 149H200Z',COTTO[0])+coppi([[43,159.5,6,10.8],[205.5,147.5,6,10.8]])+due(FIA,T.bianco,1.5,1.5,rr,2)+due(FIA.map(([x,y])=>[x+2.4,y+2.4,6.2,11.2]),BUIO,2,0,rr,1)+fino(tr('M50 200h9M55 206h9M224 186.5h9M234 220h9M240 226h9',MIELE[3],2.2,.7))+
    // il tetto fra le torri coi coppi, le logge dall'alto in basso
    p('M117 66H183V79H117Z',COTTO[0])+loggia(Y0,true)+loggia(Y0+H,true)+loggia(Y0+2*H,false)+coppi([[116.4,75.8,7,11]])+
    // il basamento a scarpata, con le finestre
    vol(ROCCIA,MIELE,{luce:[8,0]})+fino(tr('M88 228h9M85 234h9M126 246h9M130 252h9M164 224h9M167 230h9M150 256h9',MIELE[1],2.4))+
    // le due torri: il fusto tondo coi marcapiani, le finestrelle con la cornice di pietra
    p(FUSTO,MIELE[0])+dentro(FUSTO,p(due2(x=>`M${x-9.4} 40H${x-4.4}V213H${x-10.4}Z`),MIELE[2])+p(due2(x=>`M${x+4.6} 40H${x+18}V213H${x+5}Z`),MIELE[1])+p(due2(x=>`M${x+9.2} 40H${x+18}V213H${x+10.2}Z`),'#B06F40')+
      p(due2(x=>`M${x-18} 40H${x+18}V50Q${x} 57 ${x-18} 50Z`),'#B06F40',.6)+tr(due2(x=>[78,122,166].map(y=>`M${x-16} ${y}q16 4.5 32 0`).join('')),MIELE[1],3.4)+tr(due2(x=>[78,122,166].map(y=>`M${x-16} ${y-1.3}q16 4.5 32 0`).join('')),MIELE[2],2)+
      fino(tr(due2(x=>[[-2,64],[-10,86],[-9.5,113],[-1,129],[-10,131],[-10.5,157],[-1,173],[-11,175],[-2,203]].map(([a,y])=>`M${x+a} ${y}h4.5`).join('')),MIELE[1],1.7,.8)))+
    due(FIN,T.bianco,1.5,1,rr,2)+due(FIN.filter((_,i)=>i<2||i>3).map(([x,y])=>[x+2.4,y+2.4,5.8,12.4]),BUIO,2,0,rr,1)+due(FIN.slice(2,4).map(([x,y])=>[x+2.4,y+2.4,5.8,12.4]),T.luce,2,0,rr,1)+assi(FIN.map(([x,y])=>[x-1.4,y+15.6,13.4]),3.6,T.bianco,1.5)+
    // il cordolo di mattoni, le finestre della scarpata
    assi([[84,207,132]],7,[MIELE[2],MIELE[1]],3)+su(unite([108,150,192].map(x=>[x-7,219,14,19]),(x,y,w,h)=>rr(x,y,w,h,2)),ROCCIA,MIELE,3,2.5,.5)+due([108,150,192].map(x=>[x-7,219,14,19]),T.bianco,1.8,1.8,rr,2)+due([[104,222,8,14],[188,222,8,14]],BUIO,2.4,0,rr,1)+due([[146,222,8,14]],T.luce,2.4,0,rr,1)+assi([108,150,192].map(x=>[x-9,236,18]),4.4,T.bianco)+
    // in cima: le mensoline, il camminamento tondo, il tamburo, il tetto a cono con la palla dorata
    p(due2(x=>`M${x-17} 34Q${x} 41 ${x+17} 34L${x+12} 47.5Q${x} 53 ${x-12} 47.5Z`),MIELE[3])+[[[0],4.4],[[-31,31],4],[[-63,63],3.2]].map(([A,w])=>tr(due2(x=>{const S=giro(x,35.5,16.2,3.6,A),I=giro(x,43,13,3.6,A);return S.map((q,i)=>`M${q.join(' ')}L${I[i].join(' ')}`).join('')}),MIELE[2],w)).join('')+
    p(due2(x=>el(x,24,18,4.6)),MIELE[3])+p(TAM,MIELE[0])+p(due2(x=>`M${x+3.4} 4H${x+9.5}V27H${x+3.4}Z`),MIELE[1])+su(CONO,TAM,MIELE,0,3.5,.55)+
    p(PAR,MIELE[1])+p(due2(x=>`M${x-18} 24Q${x-4.5} 28.5 ${x+9} 26.25V36.63Q${x-4.5} 39.25 ${x-18} 34Z`),MIELE[0])+tr(due2(x=>`M${x-18} 24.6Q${x} 30.6 ${x+18} 24.6`),MIELE[1],4.6)+tr(due2(x=>`M${x-18} 23.8Q${x} 29.8 ${x+17} 24.1`),MIELE[2],3)+
    p(CONO,COTTO[0])+dentro(CONO,p(due2(x=>`M${x-1} -34L${x-10.5} 14H${x-3.5}L${x-.4} -34Z`),COTTO[2])+p(due2(x=>`M${x} -34L${x+4.6} 16H${x+18}V-34Z`),COTTO[1])+fino(tr(due2(x=>[[-13,7],[-3,10.2]].map(([y,a])=>{const L=giro(x,y,a,a*.24,[-90]);return`M${L[0].join(' ')}${orlo(x,y,a,a*.24,4,2.8)}`}).join('')),COTTO[3],1.5,.6)))+
    vol(due2(x=>el(x,-33.5,3.6)),'oro',{luce:[1,1]})+
    // i piccioni
    piccione(115,27,.9)+piccione(185,27,.9,-1)+
    // il colle, la strada bianca, i cipressi, i cespugli
    cipresso(30,280,96,CIPRE)+
    vol('M0 300C-2 280 30 268 66 264C120 258 190 258 234 264C272 268 302 282 300 300Q299 302 292 302H8Q1 302 0 300Z','verde',{luce:[3,5]})+
    p('M98 302C110 291 144 291 140 282C136 274 98 276 76 263.5H86C108 272 152 268 160 280C168 293 140 294 132 302Z','#F6E3B8')+p('M122 302C132 294 156 294 156 284C156 276 140 273 118 270.5C142 271 156 273 160 280C168 293 140 294 132 302Z','#DDBE82')+p(el(60,289.5,11,2.6),T.verde[1])+cipresso(58,290,74,CIPRE)+
    fino(ciuffo(16,294,.6)+ciuffo(84,292,.5)+ciuffo(172,290,.5)+[[36,296,'#FFCF3F'],[78,299,'#fff'],[112,284,'#FF9DC0'],[170,272,'#FFCF3F'],[152,298,'#fff']].map(([x,y,k])=>ell([x,y,2.8],k)+ell([x,y,1.1],'#E09A1E')).join(''))+
    libro(234,299,.95)}};

export default S;
