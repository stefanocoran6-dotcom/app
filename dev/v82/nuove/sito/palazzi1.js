// I palazzi, prima parte. Terra a y=300, centro a x=150. c = i colori del capitolo, già in tre tinte: muro, tetto, altro, oro.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,terra,tinta,moneta,disco,finestra,porta,gradini,colonna,tendina,tegole,bandierina,comignolo,fumo,vaso,cespuglio,albero,cipresso,fiore,foglia,lampione} from './mano.js';
export const P={};

P.palazzo=c=>{const M=rr(58,112,184,188,8),Z=rr(58,232,184,68,6);
  return{box:[22,-2,256,314],terra:[150,300,122,10],insegna:[150,46,38],d:
    // i due pali e l'insegna sul tetto
    vol(rr(116,70,9,40,3),'notte',{luce:[3,0]})+vol(rr(175,70,9,40,3),'notte',{luce:[3,0]})+disco(150,46,38,c.oro)+
    vol(rr(204,78,26,34,5),'mattone',{luce:[7,0]})+vol(rr(199,70,36,13,5),'crema',{luce:[5,4]})+
    vol(M,c.muro,{luce:[13,0]})+vol(Z,'pietra',{luce:[13,0]})+su(M,Z,'pietra',0,-62,.4)+
    [0,1,2].map(i=>finestra(76+i*56,132,36,44,{chi:[M,c.muro],fiori:i===1})+finestra(76+i*56,186,36,40,{chi:[M,c.muro],spenta:i===2})).join('')+
    su(rr(50,96,200,24,8),M,c.muro,2,10,.55)+vol(rr(50,96,200,20,8),'avorio',{luce:[5,6]})+vol(rr(62,86,176,16,7),'avorio',{luce:[5,5]})+
    vol(rr(52,224,196,14,6),'avorio',{luce:[4,5]})+
    porta(128,246,44,54,'viola',{chi:[Z,'pietra'],oblo:true})+finestra(76,252,32,34,{chi:[Z,'pietra']})+finestra(192,252,32,34,{chi:[Z,'pietra']})+
    tendina(120,236,60,22,5,c.tetto,{chi:[Z,'pietra']})+vol(rr(112,292,76,10,5),'avorio',{luce:[4,4]})+vaso(46,300,.92)+vaso(254,300,.92)}};

P.mercato=c=>{const B=rr(34,206,232,94,8),F='M20 158L62 88H238L280 158Z',S=tondo([[62,84],[238,84],[284,160],[16,160]],[14,14,12,12]);
  const cassa=(x,t,k,n)=>{const C=rr(x,232,62,34,5);return R(n,i=>vol(el(x+11+i*(40/(n-1)),229-(i%2)*7,10.5),k,{luce:[3,3],lampo:[x+8+i*(40/(n-1)),224-(i%2)*7,3,1.8,-30]}))+vol(C,'legno',{luce:[6,5]})+fino(tr(`M${x+6} 249H${x+54}`,T.legno[1],3))};
  return{box:[2,-6,296,318],terra:[150,300,140,10],insegna:[150,50,37],d:
    vol(rr(36,150,13,140,4),'legno',{luce:[4,0]})+vol(rr(251,150,13,140,4),'legno',{luce:[4,0]})+
    vol(rr(46,160,208,60,4),c.muro.map((_,i)=>c.muro[[1,3,1,3][i]]),{luce:[0,-14]})+
    // lanterne e trecce appese
    fino([[92,14],[150,20],[208,14]].map(([x,h])=>tr(`M${x} 158V${168+h}`,'#6E3518',3)+vol(el(x,178+h,10,12),'luce',{luce:[3,3],lampo:[x-3,173+h,3,2,-30]})).join(''))+
    vol(B,c.muro,{luce:[10,0]})+fino(R(5,i=>tr(`M${72+i*39} 272V294`,c.muro[1],3)))+
    cassa(44,'legno',T.arancio,4)+cassa(119,'legno',T.corallo,4)+cassa(194,'legno',T.verde,4)+vol(rr(28,262,244,14,6),'legno',{luce:[5,5]})+
    su(S,B,c.muro,0,6,.4)+
    // il tetto a strisce, con la frangia
    R(7,i=>{const a=62+i*(176/7),b=62+(i+1)*(176/7),x=16+i*(268/7),y=16+(i+1)*(268/7),d=`M${a} 84H${b}L${y} 152V160A${134/7} ${134/7} 0 0 1 ${x} 160V152Z`;return vol(d,i%2?'bianco':c.tetto,{luce:[5,6]})})+
    vol(rr(54,76,192,16,8),'legno',{luce:[5,5]})+disco(150,50,37,c.oro)+
    // cassette per terra
    vol(rr(4,270,40,30,5),'legno',{luce:[6,5]})+fino(tr('M12 285H36',T.legno[1],3))+cespuglio(272,300,13)}};

// la banca di Ba1: è quella del modello scelto. I colori sono i suoi, non quelli del capitolo
P.banca=()=>{const TT=tondo([[150,46],[286,118],[280,142],[20,142],[14,118]],[22,18,9,9,18]),TR=rr(24,140,252,24,8),CO=rr(48,160,204,98,4),chi=[CO,'lilla'];
  return{box:[-14,-20,328,332],terra:[150,300,152,11],d:
    bandierina(150,50,58,'menta')+
    vol(CO,'lilla',{luce:[7,0]})+su(TR,CO,'lilla',0,12,.6)+
    vol(arco(124,186,52,74),'bianco',{luce:[4,4]})+vol(arco(130,192,40,68),'notte',{luce:[7,5]})+vol('M134 214V212A16 16 0 0 1 166 212V214Z','luce',{luce:[4,4]})+fino(tr('M150 196V214M132 215H168',T.notte[1],3))+tr('M150 216V260',T.notte[1],3)+fino([144,156].map(x=>ell([x,238,3.4],T.oro[1])+ell([x-.6,237.4,2.6],T.oro[0])).join(''))+
    [59,95,181,217].map(x=>colonna(x,163,24,98,{chi})).join('')+
    vol(TR,'avorio',{luce:[5,6]})+su(TT,TR,'avorio',2,7,.6)+
    vol(TT,'viola',{luce:[6,9],lampo:[92,83,30,5.5,-28]})+vol(tondo([[150,70],[234,118],[230,128],[70,128],[66,118]],[14,8,6,6,8]),['#B79CFB','#8E6CE2','#fff'],{luce:[-4,-5]})+moneta(150,104,20)+
    gradini(150,258,232,3,16)+
    vol('M126 258H174L178 274H122Z','corallo',{luce:[5,0]})+vol('M122 272H178L182 288H118Z','corallo',{luce:[6,0]})+vol('M118 286H182L186 303H114Z','corallo',{luce:[7,0]})+fino(tr('M123.500 273H176.500M119.500 287H180.500',T.corallo[1],2.6))+
    vaso(26,300)+vaso(274,300)}};
