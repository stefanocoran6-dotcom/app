// I palazzi, prima parte. Terra a y=300, centro a x=150. c = i colori del capitolo, già in tre tinte: muro, tetto, altro, oro.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,terra,tinta,moneta,disco,finestra,porta,gradini,colonna,tendina,tegole,bandierina,comignolo,fumo,vaso,cespuglio,albero,cipresso,fiore,foglia,lampione,occhio,ciuffo,onde} from './mano.js';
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

/* ---- i ferri di questi palazzi ---- */
const VETRO=['#C6EAFF','#8CC4F0','#F1FBFF','#4F8FC8'];
// una cornice di pietra chiara, larga e tonda
const cornice=(x,y,w,h=14,t='avorio')=>vol(rr(x,y,w,h,h*.45),t,{luce:[h*.3,h*.36]});
// una scatola di cartone con il nastro
const scatola=(x,y,w,h=w*.86)=>vol(rr(x,y,w,h,w*.13),'iuta',{luce:[w*.17,h*.12]})+p(rr(x+w*.36,y,w*.22,h*.42,w*.05),T.iuta[3],.75);

P.grattacielo=c=>{const B=rr(84,250,132,50,7),M=rr(96,112,108,144,7),A=rr(111,60,78,60,7),K=arco(125,20,50,42),chi=[M,c.muro];
  return{box:[38,-14,224,326],terra:[150,300,104,10],insegna:[150,160,34],d:
    // l'antenna con la lucina, la corona, i tre rientri
    vol(rr(145.5,-2,9,28,4),'acciaio',{luce:[4,0]})+vol(el(150,-5,8),'corallo',{luce:[2.5,2.5],lampo:[147.5,-8,2.6,1.6,-30]})+
    vol(K,c.tetto,{luce:[10,3],lampo:[137,36,7,3.4,-42]})+
    vol(A,c.muro,{luce:[12,0]})+su(rr(105,54,90,12,6),A,c.muro,2,8,.5)+finestra(120,75,25,36,{chi:[A,c.muro],croce:false})+finestra(155,75,25,36,{chi:[A,c.muro],croce:false})+cornice(103,52,94)+
    vol(M,c.muro,{luce:[14,0]})+su(rr(88,112,124,12,6),M,c.muro,2,9,.5)+cornice(87,108,126)+su(el(150,160,40),M,c.muro,4,5,.5)+disco(150,160,34,c.oro)+
    finestra(106,207,38,36,{chi})+finestra(156,207,38,36,{chi,spenta:true})+
    // il ponteggio del lavavetri: corde, asse, secchio e schiuma
    tr('M206 116V230M242 230L206 190M170 230L206 190',T.legno[3],3)+fino([[165,218,5.5],[173,223,7],[182,219,4.5]].map(([x,y,r])=>ell([x,y,r],'#fff')).join(''))+
    su(rr(158,229,92,10,5),M,c.muro,3,6,.5)+vol('M194 208H222L217 232H199Z','corallo',{luce:[6,0]})+vol(rr(191,203,34,9,4.5),'corallo',{luce:[3,2.5]})+fino(ell([201,202,5.5],'#fff')+ell([210,198,7],'#fff')+ell([217,203,4.5],'#fff'))+
    vol(rr(158,229,92,12,5),'legno',{luce:[4,4]})+
    vol(B,c.altro,{luce:[13,0]})+su(rr(76,246,148,12,6),B,c.altro,2,9,.5)+cornice(75,244,150)+
    porta(130,260,40,40,'viola',{chi:[B,c.altro],due:true})+finestra(93,266,28,24,{chi:[B,c.altro],croce:false})+finestra(179,266,28,24,{chi:[B,c.altro],croce:false})+
    cornice(118,292,64,10)+vaso(62,300,.88)+vaso(238,300,.88)}};

P.fabbrica=c=>{const D=[0,1,2].map(i=>12+i*68),W=tondo([[12,300],[12,104],[80,158],[80,104],[148,158],[148,104],[216,158],[216,300]],[7,4,2,4,2,4,8,7]),chi=[W,c.muro];
  return{box:[-2,-18,320,330],terra:[158,300,152,11],insegna:[114,240,35],d:
    fumo(246,62,1.55)+vol(tondo([[226,78],[266,78],[276,300],[216,300]],4),'mattone',{luce:[13,0]})+vol('M224.7 112H267.7L269.2 146H223.2Z','bianco',{luce:[13,0]})+vol(rr(218,64,56,20,8),'crema',{luce:[6,6]})+
    vol(W,c.muro,{luce:[11,0]})+
    // i denti di sega: vetri accesi e falde colorate
    D.map(x=>{const V=tondo([[x+11,186],[x+11,133],[x+57,169],[x+57,186]],[6,8,6,6]);return su(V,W,c.muro,4,4,.5)+vol(V,'bianco',{luce:[4,4]})+vol(tondo([[x+17,180],[x+17,144],[x+51,171],[x+51,180]],[3,4,3,3]),'luce',{luce:[4,5]})+fino(tr(`M${x+34} 160V181`,'#fff',4))}).join('')+
    D.map(x=>{const F=tondo([[x-7,86],[x+71,148],[x+71,168],[x-7,107]],[9,8,5,7]);return su(F,W,c.muro,2,8,.45)+vol(F,c.tetto,{luce:[2,7],lampo:[x+14,108,12,3,38]})}).join('')+
    cornice(4,192,220,12)+
    porta(24,232,42,68,'viola',{chi,arcata:false,oblo:true})+cornice(16,292,58,10)+su(el(114,240,41),W,c.muro,4,5,.5)+disco(114,240,35,c.oro)+
    // il nastro con le casse
    vol(rr(226,274,12,26,4),'notte',{luce:[4,0]})+vol(rr(290,274,12,26,4),'notte',{luce:[4,0]})+
    scatola(226,231,36,34)+vol(rr(272,223,40,42,5),'iuta',{luce:[7,5]})+moneta(290,245,11.5)+
    vol(rr(196,262,120,22,11),'notte',{luce:[4,5]})+[224,246,268,290,304].slice(0,4).map(x=>ell([x+8,273,5.5],T.acciaio[0])).join('')+
    vol(tondo([[172,216],[216,208],[232,214],[232,290],[172,290]],[8,8,6,5,5]),c.altro,{luce:[11,0]})+p('M218 226H232V262H218Z',T.notte[1])+vol(rr(166,206,72,14,7),c.tetto,{luce:[4,5]})}};

P.serra=c=>{const V='M32 292V206A118 118 0 0 1 268 206V292Z',riga=(d,w=9)=>tr(d,T.bianco[1],w)+g('translate(-2 -2)',tr(d,'#fff',w-3)),
  pomo=(x,y,r=13)=>vol(el(x,y,r,r*.94),'corallo',{luce:[r*.28,r*.28],lampo:[x-r*.36,y-r*.4,r*.26,r*.16,-30]})+fino(tr(`M${x-4} ${y-r*.9}L${x} ${y-r*.6}L${x+4} ${y-r*.9}`,T.verde[3],3)),
  pianta=(x,s)=>tr(`M${x} 270V150`,T.verde[3],6)+[[-54,262,46],[56,254,46],[-62,232,52],[60,222,50],[-46,196,50],[48,186,48],[-6,166,50]].map(([a,y,l],i)=>foglia(x,y,l,a*s,i%2?'verde':'menta')).join('');
  return{box:[4,4,308,308],terra:[152,300,144,11],insegna:[150,50,37],d:
    vol(V,VETRO,{luce:[8,0],poi:p('M60 150L120 90H146L60 176Z','#E4F6FF')+pianta(72,1)+pianta(226,-1)+fino(foglia(150,216,54,-34,'verde')+foglia(150,216,54,32,'menta'))+pomo(52,216)+pomo(76,176,12)+pomo(248,212)+pomo(228,168,12)})+
    riga('M91 288V106M209 288V106M34 196H266')+
    // l'arcone colorato e la base di mattoni
    tr('M32 290V206A118 118 0 0 1 268 206V290',c.tetto[1],17)+g('translate(-2 -2.5)',tr('M32 290V206A118 118 0 0 1 268 206V290',c.tetto[0],11))+
    [18,182].map(x=>{const B=rr(x,252,100,48,7);return vol(B,c.muro,{luce:[9,0]})+fino(tr(`M${x+18} 276H${x+34}M${x+50} 288H${x+66}M${x+62} 272H${x+78}`,c.muro[1],4))+cornice(x-6,244,112,14)}).join('')+
    vol(arco(114,196,72,104),c.tetto,{luce:[6,5]})+vol(arco(124,206,52,94),VETRO,{luce:[6,6],lampo:[138,224,9,4,-42]})+vol(rr(124,262,52,38,3),c.tetto,{luce:[0,-4]})+riga('M150 208V260',7)+fino(ell([168,252,4.5],T.oro[1])+ell([167.3,251.3,3.5],T.oro[0]))+cornice(106,292,88,10)+
    vol(rr(112,78,76,20,9),c.tetto,{luce:[5,6]})+disco(150,50,37,c.oro)+
    // l'annaffiatoio
    tr('M292 262C312 256 314 288 296 288',c.oro[1],7)+vol('M262 280L240 254L247 249L270 268Z',c.oro,{luce:[2,3]})+vol(tondo([[232,252],[246,240],[252,247],[238,260]],3),c.oro,{luce:[2,2]})+vol(tondo([[262,258],[294,258],[298,300],[258,300]],[6,6,8,8]),c.oro,{luce:[8,0],lampo:[270,270,3,7,4]})+vol(rr(258,252,40,10,5),c.oro,{luce:[4,3]})}};

P.stazione=c=>{const S='M44 300V122A74 74 0 0 1 192 122V300Z',W=rr(180,200,120,96,5),A=arco(80,176,76,124),C='M192 188H300Q307 188 309 196L313 214H188Z';
  return{box:[-6,-4,324,316],terra:[152,300,152,11],insegna:[118,112,38],d:
    bandierina(118,50,46,c.oro)+
    vol(W,c.muro,{luce:[8,0]})+su('M188 188H312V214H188Z',W,c.muro,0,14,.5)+
    vol(S,c.muro,{luce:[14,0]})+
    // il tettuccio curvo e il finestrone
    tr('M38 126A80 80 0 0 1 198 126',c.tetto[1],21)+g('translate(-2 -3)',tr('M38 126A80 80 0 0 1 198 126',c.tetto[0],14))+vol(rr(22,119,34,19,8),'avorio',{luce:[4,5]})+vol(rr(180,119,34,19,8),'avorio',{luce:[4,5]})+
    su(el(118,112,44),S,c.muro,4,5,.5)+disco(118,112,38,c.oro)+
    su(A,S,c.muro,5,4,.5)+vol(A,'avorio',{luce:[6,6]})+vol(arco(90,186,56,114),'notte',{luce:[8,6]})+vol('M94 222V214A24 24 0 0 1 142 214V222Z','luce',{luce:[5,5]})+fino(tr('M118 190V222M104 194L110 222M132 194L126 222',T.notte[1],4))+tr('M118 224V298',T.notte[1],4)+ell([110,264,4],T.oro[0])+ell([126,264,4],T.oro[0])+
    [52,162].map(x=>finestra(x,222,22,46,{chi:[S,c.muro],croce:false})).join('')+
    // la pensilina con la panchina e la valigia
    vol(rr(286,206,11,92,5),'notte',{luce:[4,0]})+vol(C,c.tetto,{luce:[3,8]})+R(5,i=>vol(`M${189+i*24.6} 210H${213.6+i*24.6}V219A12.3 12.3 0 0 1 ${189+i*24.6} 219Z`,i%2?c.tetto:'bianco',{luce:[4,4]}))+
    vol(rr(206,270,8,28,3),'legno',{luce:[3,0]})+vol(rr(268,270,8,28,3),'legno',{luce:[3,0]})+vol(rr(196,264,90,11,5),'legno',{luce:[4,4]})+
    tr('M232 240V232H248V240',T.vino[1],5)+vol(rr(216,238,48,28,7),'corallo',{luce:[6,4],lampo:[226,245,6,2.4,-8]})+p('M224 238H230V266H224ZM250 238H256V266H250Z',T.oro[0])+
    cornice(-2,290,312,13,'pietra')+lampione(16,292,110)}};

P.treno=c=>{const C=rr(96,128,152,104,22),K=rr(18,96,88,140,9),
  ruota=(x,y,r)=>vol(el(x,y,r),'notte',{luce:[3,3]})+vol(el(x,y,r*.74),c.oro,{luce:[3,3]})+fino(R(4,i=>g(`rotate(${i*45+20} ${x} ${y})`,tr(`M${x-r*.6} ${y}H${x+r*.6}`,c.oro[3],3.4))))+vol(el(x,y,r*.27),'notte',{luce:[2,2]});
  return{box:[-6,-8,316,320],terra:[152,300,148,10],insegna:[174,180,36],d:
    // il fumo va all'indietro: il treno corre verso destra
    [[222,44,13],[196,24,19],[164,14,11]].map(([x,y,r])=>vol(el(x,y,r),'bianco',{luce:[x-r*.16,y-r*.18,r*.94,r*.92]})).join('')+
    R(6,i=>vol(rr(2+i*52,288,36,12,5),'legno',{luce:[4,4]}))+vol(rr(-2,283,308,9,4),'acciaio',{luce:[0,3.5]})+
    vol('M202 66H248L238 92V134H212V92Z',c.tetto,{luce:[7,0]})+vol(rr(196,58,58,17,8),c.oro,{luce:[5,5]})+vol('M130 134V122A19 19 0 0 1 168 122V134Z',c.oro,{luce:[5,4],lampo:[143,114,5,3,-35]})+
    vol(rr(232,136,32,88,13),'notte',{luce:[5,5]})+vol(el(264,150,13),'oro',{luce:[3,3]})+vol(el(268,150,9),'luce',{luce:[2,3]})+
    vol(C,c.muro,{luce:[4,17],lampo:[132,138,20,4]})+[112,220].map(x=>p(rr(x,128,11,104,2),c.tetto[1])+p(rr(x,128,11,84,2),c.tetto[0])).join('')+su(el(174,180,42),C,c.muro,4,5,.5)+disco(174,180,36,c.oro)+
    vol(rr(14,228,238,20,8),'notte',{luce:[4,6]})+vol(tondo([[236,232],[262,232],[300,284],[236,284]],[5,8,8,5]),c.tetto,{luce:[6,4]})+fino(tr('M250 246V276M264 252V276M278 266V276',c.tetto[1],4.5))+
    vol(K,c.tetto,{luce:[10,0]})+finestra(34,120,52,46,{chi:[K,c.tetto],croce:false})+vol(rr(24,184,76,11,5),c.oro,{luce:[4,4]})+su(rr(4,80,116,20,10),K,c.tetto,2,9,.5)+vol(rr(2,78,120,22,11),c.oro,{luce:[5,6],lampo:[34,85,16,2.8]})+
    ruota(66,254,31)+ruota(136,254,31)+ruota(204,266,19)+vol(rr(58,257,86,11,5.5),'acciaio',{luce:[3,4]})+[66,136].map(x=>ell([x,262,3.4],T.acciaio[3])).join('')}};

// il gabbiano, posato: x,y = le zampe
const gabbiano=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,tr('M-4 -8V0H2M5 -8V0H11',T.arancio[1],3.4),vol('M-34 -20C-20 -20 -14 -36 2 -36C2 -52 28 -52 28 -36C30 -14 14 -6 0 -6C-14 -6 -24 -12 -34 -20Z','bianco',{luce:[3,3.5]}),vol('M-30 -20C-18 -20 -10 -30 4 -26C8 -16 -8 -11 -16 -13Z','acciaio',{luce:[2,3]}),vol('M26 -40L42 -34L26 -31Z','arancio',{luce:[1,2]}),ell([19,-39,3],T.bruno[3]),ell([20,-40,1],'#fff'));

P.nave=c=>{const S='M2 190H226C252 190 276 182 300 164C300 220 282 262 256 296H44C18 268 6 232 2 190Z',D=rr(40,144,196,54,8),E=rr(70,102,128,50,8),F='M108 34H160L156 108H112Z',Q=rr(-8,262,316,39,18);
  return{box:[-12,-20,324,332],terra:[150,300,150,9],insegna:[146,228,34],d:
    [[122,14,13],[96,-2,16],[66,-6,10]].map(([x,y,r])=>vol(el(x,y,r),'bianco',{luce:[x-r*.16,y-r*.18,r*.94,r*.92]})).join('')+
    // il fumaiolo a strisce e i due ponti
    vol(F,c.tetto,{luce:[14,0],poi:p('M100 54H170V76H100Z',T.bianco[1])+p('M100 54H146V76H100Z','#fff')})+vol(rr(102,26,64,14,7),'notte',{luce:[4,4]})+
    vol(E,'bianco',{luce:[10,0]})+[82,120,158].map(x=>finestra(x,116,28,28,{chi:[E,'bianco'],croce:false,telaio:c.altro})).join('')+vol(rr(60,96,148,13,6),c.altro,{luce:[4,4]})+
    vol(D,'bianco',{luce:[11,0]})+su(rr(60,144,148,6,3),D,'bianco',0,0,0)+[58,188].map(x=>finestra(x,158,32,24,{chi:[D,'bianco'],croce:false,telaio:c.altro})).join('')+vol(rr(30,140,216,13,6),c.altro,{luce:[4,4]})+
    // il salvagente
    vol(el(139,168,14.5),'corallo',{luce:[3,3]})+fino(tr('M139 156V162M139 174V180M127 168H133M145 168H151','#fff',6))+vol(el(139,168,6),'bianco',{luce:[-2,-2]})+
    vol(S,c.tetto,{luce:[6,-10],poi:p('M-10 182H238C262 182 282 172 310 152V170C284 192 262 203 238 203H-10Z',T.bianco[0])+p('M-10 200H238C262 200 282 189 310 167V170C284 192 262 203 238 203H-10Z',T.bianco[1])})+
    su(el(146,228,40),S,c.tetto,4,5,.5)+disco(146,228,34,c.oro)+
    [48,238].map(x=>vol(el(x,230,16),c.oro,{luce:[2,2]})+vol(el(x,230,11),'vetro',{luce:[3,3]})).join('')+
    dentro(Q,p(onde(-30,330,276,46,11,310),T.mare[1]),g('translate(14 12)',p(onde(-60,330,277,46,11,310),T.mare[0])),fino(tr('M24 291q8 -7 16 0M120 294q8 -7 16 0M222 290q8 -7 16 0',T.mare[2],4)))+
    gabbiano(272,184,.95)}};

P.sottomarino=c=>{const B='M30 194C30 136 82 112 156 112C236 112 284 146 284 194C284 242 236 274 156 274C82 274 30 252 30 194Z',Z='M112 122L122 78Q124 70 132 70H186Q194 70 196 78L206 122Z',
  oblo=(x,y,r)=>su(el(x,y,r),B,c.tetto,3,4,.5)+vol(el(x,y,r),c.oro,{luce:[2.5,2.5]})+vol(el(x,y,r*.68),'vetro',{luce:[3,3],lampo:[x-r*.2,y-r*.28,r*.24,r*.12,-35]});
  const alga=(x,h,k,s=1)=>{const a=-16*s,b=15*s;return vol(`M${x-7} 293C${x+a-7} ${292-h*.36} ${x+b-7} ${292-h*.64} ${x-3*s} ${292-h}C${x+b+9} ${292-h*.62} ${x+a+9} ${292-h*.34} ${x+8} 293Z`,k,{luce:[5,1]})};
  return{box:[-14,4,328,308],terra:[150,300,150,9],insegna:[156,194,40],d:
    alga(256,120,'verde')+alga(288,66,'menta',-1)+alga(14,52,'menta')+
    // il periscopio che guarda avanti
    tr('M168 74V36Q168 24 180 24H196',T.acciaio[1],15)+g('translate(-2 -2.5)',tr('M168 74V36Q168 24 180 24H196',T.acciaio[0],9))+vol(rr(194,10,22,30,8),c.oro,{luce:[4,3]})+vol(el(214,25,7,11),'vetro',{luce:[2,2]})+
    // l'elica e i timoni
    vol(el(12,170,11,24),c.oro,{luce:[4,3]})+vol(el(12,218,11,24),c.oro,{luce:[4,3]})+vol(rr(6,184,34,20,9),'acciaio',{luce:[3,5]})+
    vol(tondo([[34,150],[30,112],[62,112],[92,140]],[8,10,10,6]),c.muro,{luce:[5,4]})+vol(rr(88,258,26,36,7),'notte',{luce:[6,0]})+vol(rr(198,258,26,36,7),'notte',{luce:[6,0]})+
    vol(Z,c.muro,{luce:[12,0]})+fino(vol(rr(126,83,44,22,10),'bianco',{luce:[2.5,2.5]})+vol(rr(131,88,34,12,6),VETRO,{luce:[3,2.5]}))+vol(rr(112,62,92,15,7),c.oro,{luce:[4,5]})+
    vol(B,c.tetto,{luce:[7,15],lampo:[88,140,26,7,-20]})+oblo(76,190,20)+oblo(238,190,20)+su(el(156,194,47),B,c.tetto,4,6,.5)+disco(156,194,40,c.oro)+
    fino([[108,140],[204,140],[108,250],[204,250]].map(([x,y])=>ell([x,y,3.4],c.tetto[1])).join(''))+
    // il fondo di sabbia, le bolle e il pesciolino curioso
    vol(curva([[-8,300],[2,288],[60,282],[150,290],[236,280],[300,287],[308,300]])+'Z','sabbia',{luce:[2,-5]})+alga(38,44,'verde',-1)+
    [[30,86,11],[52,58,7.5],[26,34,6]].map(([x,y,r])=>vol(el(x,y,r),'vetro',{luce:[r*.25,r*.25]})).join('')+
    vol('M266 246L246 230Q253 246 246 262Z','arancio',{luce:[2,2]})+vol(el(283,246,22,16),'arancio',{luce:[3,4],lampo:[275,237,6,2.6,-18]})+p('M271 249Q280 245 284 251Q277 258 271 249Z',T.arancio[1])+occhio(292,242,.45)}};

P.mongolfiera=c=>{const V=k=>{const x=v=>150+v*k;return`M150 -10C${x(74)} -10 ${x(114)} 42 ${x(114)} 98C${x(114)} 150 ${x(60)} 184 ${x(38)} 218H${x(-38)}C${x(-60)} 184 ${x(-114)} 150 ${x(-114)} 98C${x(-114)} 42 ${x(-74)} -10 150 -10Z`},T1=V(1);
  const sacco=(x,y)=>tr(`M${x} ${y-6}V${y}`,T.legno[3],3.4)+vol(`M${x-6} ${y}H${x+6}C${x+15} ${y+10} ${x+14} ${y+25} ${x} ${y+25}C${x-14} ${y+25} ${x-15} ${y+10} ${x-6} ${y}Z`,'iuta',{luce:[3.5,2.5]});
  return{box:[28,-14,244,326],terra:[150,300,104,10],insegna:[150,96,38],d:
    tr('M118 256L58 294M182 256L242 294',T.legno[1],4)+tr('M120 222L122 254M180 222L178 254M140 222V254M160 222V254',T.legno[3],4)+
    vol(T1,c.tetto,{luce:[9,5]})+vol(V(.74),c.muro,{luce:[8,3]})+vol(V(.44),c.tetto,{luce:[7,2]})+
    ell([74,58,9,22,28],c.tetto[2])+su(el(150,96,44),T1,c.tetto,4,6,.45)+disco(150,96,38,c.oro)+
    // la toppa cucita
    fino(g('rotate(18 205 146)',vol(rr(190,137,30,26,6),c.altro,{luce:[2,2]})+tr('M198 132V142M211 132V142M199 158V168M212 158V168',c.tetto[3],3)))+
    vol(rr(104,210,92,17,8),c.oro,{luce:[5,5]})+
    // la cesta con i sacchetti, legata a terra
    vol(tondo([[112,254],[188,254],[182,300],[118,300]],[4,4,12,12]),'legno',{luce:[9,0]})+fino(tr('M118 270H182M120 284H180M136 262V268M160 262V268M148 273V281M172 273V281M126 273V281',T.legno[1],3.4))+vol(rr(104,246,92,15,7),'mattone',{luce:[4,5]})+sacco(108,268)+sacco(192,268)+
    [[56,-1],[244,1]].map(([x,s])=>vol(tondo([[x-6,280],[x+6,280],[x+4,301],[x-4,301]],3),'legno',{luce:[4,0]})+ciuffo(x+14*s,301,.8)).join('')}};

P.tendone=c=>{const n=7,ta=i=>134+i*32/n,tb=i=>14+i*272/n,telo=i=>{const a=ta(i),b=ta(i+1),x=tb(i),y=tb(i+1),l=(y-x)/2,k=(p,q)=>p+(q-p)*.3;return`M${a} 54H${b}Q${k(b,y)} 126 ${y} 170V178A${l} ${l} 0 0 1 ${x} 178V170Q${k(a,x)} 126 ${a} 54Z`},
  tetto=R(n,telo),W=rr(34,166,232,134,6),BU='M150 176C172 200 194 236 200 300H100C106 236 128 200 150 176Z';
  return{box:[-8,-12,316,324],terra:[150,300,146,11],insegna:[150,150,36],d:
    bandierina(150,56,60,c.tetto)+tr('M18 176L2 296M282 176L298 296',T.legno[1],4)+
    vol(W,c.muro,{luce:[12,0]})+[62,212].map(x=>p(rr(x,166,26,134,0),'#fff')).join('')+
    su(tetto,W,c.muro,0,11,.45)+
    // l'ingresso: buio caldo dentro, i due teli raccolti con il cordone
    vol(BU,[T.vino[1],T.vino[3]],{luce:[-9,-4]})+dentro(BU,ell([150,298,44,20],T.oro[1]),ell([148,301,40,18],T.oro[0]))+
    vol('M150 172C140 214 122 246 98 254L82 300H76L92 210Z',c.tetto,{luce:[7,3]})+vol('M150 172C160 214 178 246 202 254L218 300H224L208 210Z',c.tetto,{luce:[7,3]})+
    vol('M100 250L112 300H74L88 250Z',c.tetto,{luce:[7,0]})+vol('M200 250L188 300H226L212 250Z',c.tetto,{luce:[7,0]})+vol(rr(82,243,30,12,6),c.oro,{luce:[3,3]})+vol(rr(188,243,30,12,6),c.oro,{luce:[3,3]})+
    // il telo a strisce e le lucine
    R(n,i=>vol(telo(i),i%2?'bianco':c.tetto,{luce:[6,6]}))+R(n+1,i=>vol(el(tb(i),177,6.5),'luce',{luce:[2,2]}))+
    su(el(150,150,42),tetto,c.tetto,4,6,.4)+disco(150,150,36,c.oro)+vol(rr(126,46,48,14,7),c.oro,{luce:[4,5]})+
    // la palla dell'acrobata
    vol(el(262,278,22),c.altro,{luce:[5,5],poi:p('M236 271Q262 286 288 271V285Q262 300 236 285Z',T.bianco[1])+p('M230 271Q256 286 279 273V285Q258 298 230 285Z','#fff'),lampo:[254,266,6,3,-30]})}};

// il gufetto: x,y = le zampe
const gufo=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,vol('M-17 -38L-15 -50L-6 -43H6L15 -50L17 -38C21 -14 14 0 0 0C-14 0 -21 -14 -17 -38Z','legno',{luce:[4,2]}),vol(el(0,-12,10,11),'crema',{luce:[2,2]}),fino(tr('M-5 -13L-2.5 -10L0 -13L2.5 -10L5 -13',T.crema[3],2)),occhio(-7.5,-32,.6),occhio(7.5,-32,.6),p('M-4 -27H4L0 -20Z',T.arancio[1]),tr('M-6 0V2M6 0V2',T.arancio[1],5));

P.osservatorio=c=>{const D='M60 196V146A90 90 0 0 1 240 146V196Z',B=rr(42,196,216,104,8),chi=[B,c.muro],K='translate(150 152) rotate(36)';
  return{box:[4,2,296,310],terra:[150,300,130,11],insegna:[114,252,34],d:
    // la cupola con la fessura dai bordi chiari
    vol(D,c.tetto,{luce:[15,0],lampo:[90,100,23,9,-50],poi:fino(tr('M146 180C112 150 104 100 122 56M60 146Q100 160 146 158',c.tetto[1],4))+g(K,p(rr(-35,-120,70,230,4),T.avorio[1]),p(rr(-35,-120,64,230,4),T.avorio[0]),p(rr(-26,-120,52,230,2),T.notte[1]))})+
    // il telescopio che guarda fuori
    g(K,vol(rr(-17,-122,34,124,5),'bianco',{luce:[9,-3]}),vol(rr(-23,-160,46,56,8),'bianco',{luce:[12,-4]}),p(rr(-23,-122,46,10,0),c.tetto[0]),vol(rr(-27,-168,54,15,7),c.oro,{luce:[4,2]}),vol(rr(-21,-78,42,13,6),c.oro,{luce:[4,2]}))+
    vol(B,c.muro,{luce:[14,0]})+su(rr(30,192,240,14,7),B,c.muro,2,10,.5)+
    // la terrazza con la balaustra e il gufetto
    R(8,i=>vol(rr(36+i*31.2,166,10,28,4),'avorio',{luce:[3,0]}))+cornice(28,160,244,12)+cornice(24,190,252,15)+gufo(50,160,.98)+
    su(el(114,252,40),B,c.muro,4,5,.5)+disco(114,252,34,c.oro)+porta(180,226,50,74,'viola',{chi,oblo:true})+gradini(205,287,62,1,14)+cespuglio(32,300,15)+cespuglio(268,300,13)}};

P.mulino=c=>{const M=tondo([[110,92],[190,92],[212,258],[88,258]],[4,4,6,6]),B=rr(78,250,144,50,8),H=[150,92],
  // una pala: asta, telaio e tela. La luce resta quella del sole anche se la pala gira
  pala=a=>{const q=a*Math.PI/180,l=(x,y)=>[x*Math.cos(q)+y*Math.sin(q),y*Math.cos(q)-x*Math.sin(q)];return g(`translate(${H}) rotate(${a})`,vol(rr(1,-96,31,70,5),'bianco',{luce:l(4,4)}),fino(tr('M3 -78H30M3 -61H30M3 -44H30M17 -94V-28',T.legno[2],3)),vol(rr(-5,-100,10,100,5),'legno',{luce:l(3,3)}))},
  sacco=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,vol('M-9 -38L-13 -48Q0 -42 13 -48L9 -38C24 -28 26 0 17 0H-17C-26 0 -24 -28 -9 -38Z','iuta',{luce:[6,3]}),tr('M-9 -37H9',T.corallo[0],5));
  return{box:[44,4,238,308],terra:[160,300,112,10],insegna:[150,187,33],d:
    vol(M,c.muro,{luce:[14,0]})+dentro(M,[127,217].map(a=>g(`translate(${H[0]+5} ${H[1]+8}) rotate(${a})`,p(rr(-5,-100,37,100,5),c.muro[3],.35))).join(''))+
    vol('M100 102C100 56 126 38 150 38C174 38 200 56 200 102Q200 106 194 106H106Q100 106 100 102Z',c.tetto,{luce:[9,6],lampo:[122,60,13,5,-42]})+
    su(el(150,187,39),M,c.muro,4,5,.5)+disco(150,187,33,c.oro)+
    vol(B,c.altro,{luce:[13,0]})+su(rr(62,250,176,8,4),B,c.altro,2,9,.5)+porta(130,264,40,36,'viola',{chi:[B,c.altro],arcata:false})+
    R(6,i=>vol(rr(69+i*30.8,236,9,18,3),'legno',{luce:[3,0]}))+vol(rr(62,230,176,9,4.5),'legno',{luce:[3,3]})+vol(rr(58,250,184,12,6),'legno',{luce:[4,4]})+
    [37,127,217,307].map(pala).join('')+vol(el(...H,13),c.oro,{luce:[3.5,3.5]})+
    sacco(254,300,.95)+sacco(222,300,.78)+vaso(72,300,.72)}};

// la paperella: x,y = il pelo dell'acqua
const papera=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,vol('M-24 -14Q-17 -10 -11 -13C-4 -14 -4 -20 -3 -26A13 13 0 1 1 20 -18C18 -14 22 -10 21 -4C20 4 12 6 0 6C-16 6 -24 0 -24 -14Z','sabbia',{luce:[3,3.5]}),vol('M-13 -6C-8 -12 4 -12 8 -8C6 0 -8 2 -13 -6Z','sabbia',{luce:[-1.5,-2.5]}),vol('M20 -27C30 -28 32 -22 28 -20C24 -18 21 -19 20 -20Z','arancio',{luce:[1,1.5]}),occhio(13,-27,.36));

P.diga=c=>{const W='M52 116Q150 160 248 116V286H52Z',
  torre=x=>{const M=rr(x,92,50,208,7),chi=[M,c.muro];return vol(`M${x-1} 86A26 26 0 0 1 ${x+51} 86Z`,c.tetto,{luce:[8,2],lampo:[x+15,72,7,3.4,-42]})+vol(el(x+25,57,6.5),c.oro,{luce:[2,2]})+su(M,W,'pietra',8,0,.35)+vol(M,c.muro,{luce:[12,0]})+su(rr(x-6,86,62,14,6),M,c.muro,2,9,.5)+finestra(x+12,120,26,38,{chi,arcata:true,croce:false})+cornice(x-7,82,64,14)},
  // la cascata esce dalla bocca di pietra e finisce in schiuma
  cascata=x=>su(arco(x-6,164,44,44),W,'pietra',4,3,.5)+vol(arco(x-6,164,44,44),'avorio',{luce:[4,4]})+vol(arco(x,170,32,38),'notte',{luce:[4,4]})+vol(rr(x+1,186,30,96,8),'azzurro',{luce:[7,0]})+tr(`M${x+9} 196V250M${x+19} 212V262`,'#fff',5),
  schiuma=x=>[[-3,272,9],[9,267,11],[23,268,12],[36,273,9]].map(([a,y,r])=>vol(el(x+a,y,r),'bianco',{luce:[2,2]})).join('');
  return{box:[-18,42,336,270],terra:[150,300,150,11],insegna:[150,200,35],d:
    // la valle, il lago pieno, il muro curvo che lo tiene
    vol(curva([[60,120],[88,88],[122,96],[156,80],[200,92],[240,120]],150),'menta',{luce:[-3,-6]})+
    vol(curva([[2,301],[-13,288],[-9,226],[16,156],[52,136],[96,170]],301),'verde',{luce:[-5,-8]})+vol(curva([[204,170],[248,136],[284,156],[309,226],[313,288],[298,301]],301),'verde',{luce:[6,-6]})+
    p('M60 110H240V160H60Z',T.mare[0])+tr('M94 120H120M182 118H206M142 129H164',T.mare[2],4)+
    vol(W,'pietra',{luce:[0,-8]})+su('M52 108Q150 152 248 108V130Q150 174 52 130Z',W,'pietra',0,9,.4)+
    fino(tr('M56 182Q150 216 244 182M56 226Q150 258 244 226',T.pietra[1],4))+cascata(76)+cascata(192)+
    tr('M58 120Q150 160 242 120',c.tetto[1],21)+g('translate(-1 -3)',tr('M58 120Q150 160 242 120',c.tetto[0],14))+
    su(el(150,200,41),W,'pietra',4,5,.5)+disco(150,200,35,c.oro)+torre(20)+torre(230)+
    // la vasca con la paperella
    vol('M18 270V284C18 296 80 303 150 303C220 303 282 296 282 284V270Z',[T.pietra[1],T.pietra[3],T.pietra[0],T.pietra[3]],{luce:[14,0]})+
    vol(el(150,271,132,19),'pietra',{luce:[1,3]})+vol(el(150,271,120,12.5),'mare',{luce:[0,-4]})+schiuma(76)+schiuma(192)+papera(150,279,.8)}};

P.funivia=c=>{const S=tondo([[86,128],[160,206],[160,300],[14,300],[14,206]],[4,6,8,8,6]),F=tondo([[86,106],[182,206],[170,224],[86,140],[2,224],[-10,206]],[16,8,8,10,8,8]),chi=[S,c.muro],
  PI=tondo([[256,50],[280,50],[296,300],[240,300]],4),CA=rr(150,96,82,72,17);
  return{box:[-18,14,328,298],terra:[148,300,150,11],insegna:[86,196,34],d:
    // il pilone, la ruota sul tetto e il cavo
    vol(PI,'acciaio',{luce:[9,0]})+fino(tr('M260 96L279 126M257 168L282 204M254 240L286 276',T.acciaio[1],5))+vol(rr(244,38,50,17,7),'notte',{luce:[4,4]})+
    vol(rr(80,88,13,34,4),'notte',{luce:[4,0]})+tr('M86 88L268 32',T.notte[1],6)+vol(el(86,88,15),c.oro,{luce:[4,4]})+vol(el(86,88,5),'notte',{luce:[1,1]})+vol(el(268,32,13),c.oro,{luce:[3.5,3.5]})+vol(el(268,32,4.5),'notte',{luce:[1,1]})+
    // la cabina
    vol(rr(186,56,10,44,4),'notte',{luce:[3,0]})+vol(rr(178,50,26,13,6),'notte',{luce:[3,3]})+vol(CA,c.tetto,{luce:[7,6]})+[[160,31],[195,28]].map(([x,w])=>vol(rr(x,108,w,30,7),'vetro',{luce:[4,4],lampo:[x+9,116,5,2.6,-35]})).join('')+p(rr(150,147,82,7,0),c.oro[0])+vol(rr(158,90,66,13,6),'bianco',{luce:[3,4]})+
    // la stazione con la neve sul tetto
    vol(S,c.muro,{luce:[12,0]})+su(F,S,c.muro,2,11,.45)+vol(F,c.tetto,{luce:[4,9]})+
    vol('M86 100C96 100 100 108 108 116L146 156C154 166 146 174 138 168C130 162 128 176 120 168C110 156 104 158 98 148C92 138 82 138 76 146C70 156 62 152 56 162C48 174 44 160 36 168C26 174 20 164 28 154L64 116C72 108 76 100 86 100Z','bianco',{luce:[3,5]})+
    su(el(86,196,40),S,c.muro,4,5,.5)+disco(86,196,34,c.oro)+
    porta(65,246,42,54,'viola',{chi,arcata:false,oblo:true})+finestra(24,250,30,30,{chi})+
    // gli sci in attesa e la neve per terra
    vol('M121 298L116 226Q116 216 123 217Q129 218 129 226L132 298Z','corallo',{luce:[3,0]})+vol('M137 298L138 226Q138 216 145 217Q151 218 150 226L148 298Z','corallo',{luce:[3,0]})+fino(tr('M119 262H131M138 262H149',T.notte[0],6))+
    vol(curva([[-12,301],[0,290],[30,288],[62,297],[110,298],[146,290],[200,287],[244,292],[290,287],[306,301]])+'Z','bianco',{luce:[2,-4]})+cipresso(212,294,68)}};

// il draghetto che dorme acciambellato: x,y = dove poggia la pancia
const draghetto=(x,y)=>g(`translate(${x} ${y})`,
  tr('M30 -12C52 -10 54 18 44 40',T.menta[1],13)+g('translate(-2 -1.5)',tr('M30 -12C52 -10 54 18 44 40',T.menta[0],8))+vol(tondo([[43,64],[26,42],[44,32],[60,46]],[3,6,8,6]),'oro',{luce:[3,2]})+
  [[8,-45,6],[23,-39,30]].map(([a,b,q])=>g(`translate(${a} ${b}) rotate(${q})`,vol('M-8 6L0 -9L8 6Z','oro',{luce:[2.5,1]}))).join('')+vol(el(4,-20,34,25),'menta',{luce:[6,5]})+
  vol('M-2 -22C2 -46 24 -52 36 -42C28 -38 32 -30 26 -26C22 -22 12 -12 4 -12Z',['#37B088','#1E8A68','#62DBAF','#14684D'],{luce:[3,3]}));
const testaDraghetto=(x,y)=>g(`translate(${x} ${y})`,
  vol('M7 -20C8 -32 14 -38 24 -40C22 -32 22 -24 19 -14Z','crema',{luce:[2,2]})+vol('M-6 -24C-6 -34 -1 -40 8 -43C6 -36 8 -30 6 -22Z','crema',{luce:[2,2]})+vol('M-34 -8C-34 -18 -22 -20 -14 -24C-6 -34 18 -32 20 -12C20 0 10 4 -6 4H-22C-30 4 -34 0 -34 -8Z','menta',{luce:[3,4],lampo:[0,-23,7,3,-14]})+
  tr('M-7 -13Q0 -7 7 -13',T.menta[3],3.6)+ell([-27,-9,2.4],T.menta[3])+fino(ell([9,-3,5.5,3.2],T.rosa[0])));

P.castello=c=>{const merli=(x,y,w,n,t)=>{const m=w/(n*1.5-.5);return R(n,i=>vol(rr(x+i*m*1.5,y,m,24,4),t,{luce:[4,4]}))+vol(rr(x-3,y+13,w+6,15,5),t,{luce:[4,5]})},
  cono=(x,y,w,h)=>vol(tondo([[x,y],[x+w/2,y+h],[x-w/2,y+h]],[9,9,9]),c.tetto,{luce:[w*.13,5],lampo:[x-w*.17,y+h*.62,w*.13,w*.045,-60]}),
  W=rr(72,150,158,150,4),A=rr(12,132,76,168,7),Z=rr(212,166,78,134,7),D=rr(150,82,56,90,5),G=arco(118,228,64,72);
  return{box:[-8,-18,320,330],terra:[151,300,148,11],insegna:[146,183,35],d:
    // la torre dietro, la torre alta e quella del draghetto
    bandierina(178,28,40,c.oro)+vol(D,c.muro,{luce:[10,0]})+finestra(167,102,22,32,{chi:[D,c.muro],arcata:true,croce:false})+cono(178,20,78,70)+
    bandierina(50,56,40,c.oro)+cono(50,48,72,72)+
    draghetto(252,150)+
    vol(W,c.muro,{luce:[10,0]})+merli(88,134,126,4,c.muro)+
    vol(A,c.muro,{luce:[13,0]})+su(rr(6,118,88,28,5),A,c.muro,2,8,.45)+merli(10,110,80,4,c.muro)+finestra(37,166,27,40,{chi:[A,c.muro],arcata:true,croce:false})+
    vol(Z,c.muro,{luce:[13,0]})+su(rr(206,152,90,28,5),Z,c.muro,2,8,.45)+merli(210,144,82,4,c.muro)+testaDraghetto(238,146)+finestra(238,200,27,40,{chi:[Z,c.muro],arcata:true,croce:false})+
    fino(tr('M26 232H42M52 254H68M28 276H44M228 262H244M256 280H272M94 214H104M198 240H206M96 250H108',c.muro[1],4.5))+
    su(el(146,183,41),W,c.muro,4,5,.5)+disco(146,183,35,c.oro)+
    // il portone con la grata alzata a metà
    su(arco(110,220,80,80),W,c.muro,3,3,.5)+vol(arco(110,220,80,80),'pietra',{luce:[5,5]})+vol(G,'notte',{luce:[-6,-4]})+dentro(G,tr('M134 222V268M150 222V268M166 222V268M118 244H182M118 260H182',T.legno[1],7),g('translate(-1.5 -1.5)',tr('M134 222V268M150 222V268M166 222V268M118 244H182M118 260H182',T.legno[0],4)))+
    vol('M122 282H178L186 303H114Z','legno',{luce:[4,4]})+cespuglio(17,300,14)+fino(cespuglio(284,300,14))}};
