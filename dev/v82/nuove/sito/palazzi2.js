// I palazzi, seconda parte. Terra a y=300, centro a x=150. c = i colori del capitolo, già in tre tinte: muro, tetto, altro, oro.
import {T,R,f,rr,el,arco,tondo,curva,onde,p,tr,ell,g,dentro,vol,su,fino,tinta,occhio,disco,finestra,porta,gradini,colonna,tendina,tegole,bandierina,comignolo,fumo,vaso,cespuglio,albero,cipresso,fiore,foglia,lampione,mesci,lch} from './mano.js';
export const P={};

/* ---- i pezzi miei ---- */
// un tubo, un'asta, una corda grossa: la linea in ombra e la stessa in luce verso il sole
const tubo=(d,t,w)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-w*.13)} ${f(-w*.12)})`,tr(d,tinta(t)[0],f(w*.68)));
// un libro sdraiato, con il dorso a sinistra (o a destra, se gira): la copertina a C e le pagine dentro
const libro=(x,y,w,h,t,gira)=>{const s=h*.23,r=h*.46,X=x+w-s/2,q=gira?-1:1,C=`M${f(x+r)} ${y}H${f(X)}A${f(s/2)} ${f(s/2)} 0 0 1 ${f(X)} ${f(y+s)}H${f(x+r+s*.5)}C${f(x+r-s*.9)} ${f(y+s)} ${f(x+r-s*.9)} ${f(y+h-s)} ${f(x+r+s*.5)} ${f(y+h-s)}H${f(X)}A${f(s/2)} ${f(s/2)} 0 0 1 ${f(X)} ${f(y+h)}H${f(x+r)}C${f(x-r*.35)} ${f(y+h)} ${f(x-r*.35)} ${f(y)} ${f(x+r)} ${f(y)}Z`;
  const d=vol(rr(x+r*.7,y+s-2,w-r*.7-9,h-2*s+4,3),'avorio',{luce:[0,-h*.15]})+fino(tr(`M${f(x+r+s)} ${f(y+h*.52)}H${f(x+w-24)}M${f(x+r+s+14)} ${f(y+h*.65)}H${f(x+w-12)}`,T.avorio[1],2.6))+vol(C,t,{luce:[4*q,s*.42],lampo:[x+w*.3,y+s*.3,w*.1,s*.17]});
  return gira?g(`translate(${2*x+w} 0) scale(-1 1)`,d):d};
const gatto=(x,y,s,t)=>g(`translate(${x} ${y}) scale(${s})`,tubo('M20 -8C40 -8 44 4 36 14S36 30 42 32',t,8.5),vol('M-20 0C-30 0 -30 -12 -25 -19C-18 -29 -6 -29 4 -28C22 -27 32 -16 30 -6Q29 0 22 0Z',t,{luce:[4,3.5]})+vol(rr(-29,-9,19,10,5),t,{luce:[2.5,3]}),vol(tondo([[-31,-54],[-20,-47],[-6,-47],[5,-54],[6,-32],[-4,-20],[-22,-20],[-32,-32]],[4,4,4,4,12,10,10,12]),t,{luce:[3,3]}),occhio(-20,-35,.36),occhio(-6,-35,.36),ell([-13,-28.5,2.6,1.9],T.rosa[0]));
// un gradino tondo visto un po' dall'alto: il fianco e sopra il piano; w e b sono i raggi, h quanto è alto
const giro=(y,w,h,b)=>`M${150-w} ${y}A${w} ${b} 0 0 1 ${150+w} ${y}V${y+h}A${w} ${b} 0 0 1 ${150-w} ${y+h}Z`;
const ripiano=(y,w,h,b,t='avorio')=>{const[L,O,Z]=tinta(t);return vol(giro(y,w,h,b),[mesci(L,O,.45),O,Z],{luce:[w*.12,0]})+p(el(150,y,w,b),L)};

P.biblioteca=c=>{const M=rr(56,150,188,150,8),Z=rr(56,272,188,28,5),L=rr(30,122,240,44,20);
  return{box:[10,-4,280,316],terra:[150,300,132,10],insegna:[150,206,35],d:
    vol(M,c.muro,{luce:[13,0]})+vol(Z,'pietra',{luce:[13,0]})+su(L,M,c.muro,2,14,.55)+
    [70,196].map(x=>finestra(x,182,34,82,{chi:[M,c.muro],arcata:true})).join('')+
    porta(127,246,46,54,'viola',{chi:[M,c.muro]})+disco(150,206,35,c.oro)+
    libro(26,120,248,44,c.tetto)+libro(44,84,206,38,'menta',true)+libro(66,52,178,34,'corallo')+
    // il segnalibro che pende
    vol('M206 104H220V146L213 139L206 146Z','oro',{luce:[4,0]})+
    gatto(178,54,.98,'notte')+
    gradini(150,290,74,1,11)+cespuglio(38,300,17)+cespuglio(262,300,17)}};

P.teatro=c=>{const B=rr(40,166,220,134,8),F='M40 176V150A110 110 0 0 1 260 150V176Z',I='M66 176V150A84 84 0 0 1 234 150V176Z',O=arco(92,190,116,110),
  tenda='M88 200H150C146 236 126 250 108 256C110 270 112 284 116 296H88Z',corda=x=>tr(`M${x} 270Q${x+13} 284 ${x+26} 270`,T.corallo[1],5)+[x,x+26].map(a=>vol(rr(a-3.5,266,7,34,3),'oro',{luce:[2.4,0]})+vol(el(a,264,6),'oro',{luce:[2,2]})).join('');
  return{box:[20,-2,260,314],terra:[150,300,126,10],insegna:[150,112,38],d:
    bandierina(150,44,40,c.altro)+vol(B,c.muro,{luce:[13,0]})+
    vol(F,c.tetto,{luce:[6,7]})+vol(I,c.muro,{luce:[-5,-6]})+
    // le lampadine lungo l'arco
    R(9,i=>{const a=Math.PI*(1-(i+.5)/9),x=150+97*Math.cos(a),y=152-97*Math.sin(a);return fino(ell([x+1.6,y+2,7.6],c.tetto[3]??c.tetto[1]))+vol(el(x,y,7),'luce',{luce:[2,2]})})+
    disco(150,112,38,c.oro)+su(rr(28,162,244,20,8),B,c.muro,2,12,.5)+
    // il palco, il cono di luce e il sipario aperto
    vol(rr(84,184,132,116,10),'avorio',{luce:[5,4]})+vol(arco(92,192,116,102),'notte',{luce:[-8,-8]})+dentro(arco(92,192,116,102),p('M150 180L196 300H104Z',T.notte[2])+vol(rr(90,280,120,24,3),'legno',{luce:[0,5]}))+
    dentro(arco(92,192,116,102),vol(tenda,'corallo',{luce:[6,0],poi:tr('M102 204Q104 230 98 252M120 204Q120 226 108 246',T.corallo[1],4)})+g('translate(300 0) scale(-1 1)',vol(tenda,'corallo',{luce:[-6,0],poi:tr('M102 204Q104 230 98 252M120 204Q120 226 108 246',T.corallo[1],4)}))+tr('M96 256H112M188 256H204',T.oro[0],7))+
    vol(rr(28,162,244,20,8),'avorio',{luce:[5,6]})+
    [[50,c.altro],[222,c.altro]].map(([x,t])=>su(rr(x,200,28,42,5),B,c.muro,4,4,.6)+vol(rr(x,200,28,42,5),'oro',{luce:[3,3]})+vol(rr(x+5,205,18,32,3),t,{luce:[4,4]})+fino(vol(el(x+14,219,6),'corallo',{luce:[2,2]}))).join('')+
    gradini(150,286,120,1,14)+vol('M130 284H170L184 303H116Z','corallo',{luce:[7,0]})+corda(56)+corda(218)}};

P.stadio=c=>{const y=(x,q=1)=>Math.sqrt(1-((x-150)/138)**2)*60*q,W='M12 164V238A138 62 0 0 0 288 238V164Z',C=el(150,166,124,50),K=[c.tetto,T.bianco,c.altro,T.bianco],
  faro=(x,s)=>tubo(`M${x} 160V52`,'pietra',12)+g(`translate(${x} 32) rotate(${s*7})`,vol(rr(-33,-24,66,48,9),'notte',{luce:[4,4]}),[-20,0,20].map(a=>[-11,11].map(b=>vol(el(a,b,8.4),'luce',{luce:[2,2]})).join('')).join(''));
  return{box:[4,0,292,312],terra:[150,300,140,11],insegna:[150,248,36],d:
    faro(48,-1)+faro(252,1)+bandierina(112,112,46,c.tetto)+bandierina(172,110,46,c.altro)+
    vol(W,c.muro,{luce:[15,0]})+[34,64,216,246].map(x=>{const a=arco(x,190+y(x+10)*1.02,20,40);return p(a,c.muro[3]??c.muro[1])+vol(a,'notte',{luce:[-4,-3]})}).join('')+
    vol(el(150,164,138,60),'avorio',{luce:[3,6]})+
    // gli spalti a spicchi, il pubblico, il campo
    dentro(C,R(12,i=>{const a=(i+.5)*Math.PI/6,b=a+Math.PI/6;return p(`M150 166L${f(150+260*Math.cos(a))} ${f(166+105*Math.sin(a))}L${f(150+260*Math.cos(b))} ${f(166+105*Math.sin(b))}Z`,K[i%4][i>5&&i<11?1:0])}),fino(tr(el(150,168,100,38.5),T.bianco[3],3,.6)))+
    fino(()=>R(26,i=>{const a=i*Math.PI/13+.12,q=i%2?112:90;return ell([150+q*Math.cos(a),165+q*.4*Math.sin(a),4.6],[T.arancio,T.notte,T.corallo,T.oro,T.viola][i%5][0])}))+
    vol(el(150,168,80,29),'avorio',{luce:[0,-3]})+vol(el(150,169,73,24),'verde',{luce:[-3,-4]})+dentro(el(150,169,73,24),tr('M150 140V200','#fff',3.4)+tr(el(150,169,17,8),'#fff',3.4))+
    disco(150,248,36,c.oro)}};

P.laboratorio=c=>{const F='M124 44H176V100C176 116 184 128 192 140L262 252C280 282 264 300 240 300H60C36 300 20 282 38 252L108 140C116 128 124 116 124 100Z',D='M236 300V256A40 38 0 0 1 316 256V300Z',
  liq='M0 162Q30 150 60 162T120 162T180 162T240 162T300 162V310H0Z';
  return{box:[8,-20,312,332],terra:[164,300,148,10],insegna:[150,196,38],d:
    // il tubo va dal collo alla cupoletta
    tubo('M170 84H258Q280 84 280 106V212',c.oro,15)+vol(D,c.muro,{luce:[9,5],lampo:[262,236,8,4,-30]})+vol(rr(264,204,32,19,7),'acciaio',{luce:[5,4]})+vol(rr(230,288,90,13,6),'pietra',{luce:[4,4]})+vol(el(294,262,10),'bianco',{luce:[2,2]})+vol(el(294,262,6.5),'luce',{luce:[1.6,2]})+
    vol(F,'vetro',{luce:[8,0],poi:p(liq,c.tetto[1])+g('translate(-10 5)',p(liq,c.tetto[0]))+`<path d="${F}" fill="none" stroke="#A6D3F6" stroke-width="13"/><path d="${F}" transform="translate(-3 0)" fill="none" stroke="#EAF8FF" stroke-width="10"/>`})+
    [[96,216,9],[206,182,7],[222,232,10],[118,178,5.5]].map(([x,y,r])=>vol(el(x,y,r),[c.tetto[2],c.tetto[0],'#ffffff'],{luce:[r*.25,r*.25]})).join('')+
    [[143,132,8],[157,110,6]].map(([x,y,r])=>vol(el(x,y,r),c.tetto,{luce:[2,2]})).join('')+tr('M138 60V96','#fff',7)+
    vol(rr(110,28,80,21,10),c.altro,{luce:[5,6],lampo:[132,34,10,2.8]})+
    [[140,14,11],[164,0,8],[146,-12,5.5]].map(([x,y,r])=>vol(el(x,y,r),c.tetto,{luce:[r*.25,r*.25],lampo:[x-r*.35,y-r*.35,r*.3,r*.2,-35]})).join('')+
    disco(150,196,38,c.oro)+porta(127,246,46,54,'viola',{oblo:true})+[76,224].map(x=>vol(el(x,268,15),'bianco',{luce:[2.5,2.5]})+vol(el(x,268,10.5),'luce',{luce:[2.5,3],lampo:[x-3,264,3,1.8,-35]})).join('')+
    cespuglio(34,300,15)}};

P.casaalbero=c=>{const M=rr(92,108,116,76,7),Te=tondo([[150,26],[228,104],[218,122],[82,122],[72,104]],[18,12,8,8,12]),CH=el(150,82,84)+el(76,112,58)+el(228,110,56)+el(98,54,50)+el(210,56,48)+el(70,158,34)+el(236,154,32),B=rr(66,180,168,16,7);
  return{box:[14,-6,272,318],terra:[150,300,108,10],insegna:[150,96,34],d:
    vol('M122 170H180C178 226 178 262 206 300H96C122 262 124 226 122 170Z','legno',{luce:[13,0],poi:fino(tr('M142 214Q144 252 134 284M160 222Q160 244 164 262',T.legno[1],4))})+
    tubo('M218 186V262M250 160V262','iuta',5)+vol(rr(207,258,54,12,5),c.tetto,{luce:[4,4]})+
    vol(CH,'verde',{luce:[10,11],lampo:[[84,28,20,8,-32],[42,92,12,6,-40]]})+fino(tr('M52 132q10 11 22 2M216 34q10 10 21 1M238 122q9 9 18 0M112 18q9 9 19 1',T.verde[1],4.5))+
    su(Te,CH,'verde',6,10,.35)+su(M,CH,'verde',8,6,.35)+
    vol(M,c.muro,{luce:[11,0]})+su(Te,M,c.muro,1,10,.55)+
    finestra(100,140,24,28,{chi:[M,c.muro]})+finestra(176,140,24,28,{chi:[M,c.muro]})+porta(134,134,32,48,'viola',{chi:[M,c.muro]})+
    vol(Te,c.tetto,{luce:[6,9],lampo:[107,66,17,4,-45]})+disco(150,96,34,c.oro)+
    // la pedana, la scala, l'altalena e la lanterna
    su(B,'M122 170H180C178 226 178 262 206 300H96C122 262 124 226 122 170Z','legno',0,10,.5)+
    tubo('M82 190L72 298M110 190L104 298','legno',7.5)+[212,236,260,284].map(y=>tubo(`M${f(82-(y-190)*.09)} ${y}H${f(109-(y-190)*.05)}`,'legno',7)).join('')+
    tubo('M196 194V206','notte',5)+vol(rr(187,210,18,21,7),'luce',{luce:[4,3]})+vol(rr(184,204,24,9,4),'notte',{luce:[3,2.5]})+vol(rr(186,228,20,7,3.5),'notte',{luce:[3,2.5]})+
    vol(B,'legno',{luce:[4,6]})}};

P.miniera=c=>{const H='M8 300C4 262 22 236 40 214C46 170 70 150 86 122C98 78 122 44 158 46C196 48 208 88 222 118C244 142 262 168 266 208C286 236 298 264 292 300Z',
  prato='M86 122C98 78 122 44 158 46C196 48 208 88 222 118C226 130 214 136 206 126C198 118 190 122 188 132C184 146 170 144 166 132C162 122 152 122 148 132C144 142 130 142 128 130C124 118 114 120 110 128C102 138 84 134 86 122Z',O='M100 300V206Q100 190 116 190H184Q200 190 200 206V300Z';
  return{box:[2,-6,296,318],terra:[150,300,146,11],insegna:[150,132,37],d:
    cipresso(186,62,62)+cipresso(208,92,50)+
    vol(H,c.muro,{luce:[17,0]})+fino(tr('M46 236q12-16 28-14M36 268q8-9 18-8M236 176q12 6 16 20M244 230q14 4 20 16',c.muro[1],5))+
    vol(prato,'verde',{luce:[7,6],lampo:[126,68,13,5,-48]})+
    vol(O,'notte',{luce:[-9,-9]})+
    // le travi
    [[86,0],[196,1]].map(([x])=>vol(rr(x,188,20,112,5),'legno',{luce:[6,0]})).join('')+fino(tr('M108 214L126 198M192 214L174 198','#96502A',8))+vol(rr(74,172,152,22,7),'legno',{luce:[5,6],lampo:[104,178,14,2.6]})+
    disco(150,132,37,c.oro)+
    // i binari e il carrello
    R(7,i=>vol(rr(52+i*30,293,16,9,3),'legno',{luce:[3,2.5]}))+vol(rr(40,287,220,8,4),'acciaio',{luce:[3,3]})+
    [[122,224,13],[142,216,15],[164,218,14],[180,226,11]].map(([x,y,r])=>vol(tondo([[x-r,y],[x-r*.4,y-r],[x+r*.6,y-r*.85],[x+r,y],[x+r*.5,y+r],[x-r*.6,y+r]],r*.4),'oro',{luce:[r*.25,r*.25],lampo:[x-r*.25,y-r*.45,r*.28,r*.16,-25]})).join('')+
    vol(tondo([[104,228],[196,228],[186,275],[114,275]],[5,5,13,13]),c.tetto,{luce:[8,5]})+vol(rr(98,223,104,13,6),'acciaio',{luce:[4,4]})+
    [126,174].map(x=>vol(el(x,276,13),'notte',{luce:[3,3]})+vol(el(x,276,5),'oro',{luce:[1.4,1.4]})).join('')+
    // la lampada e il piccone
    tubo('M216 194V206','notte',5)+vol(rr(207,210,18,24,7),'luce',{luce:[4,3]})+vol(rr(204,204,24,9,4),'notte',{luce:[3,2.5]})+vol(rr(205,231,22,8,4),'notte',{luce:[3,2.5]})+
    g('translate(54 286) rotate(-14)',tubo('M0 -4V-62','legno',9),vol('M-32 -52C-20 -76 20 -76 32 -52C18 -62 -18 -62 -32 -52Z','acciaio',{luce:[1,5]}))+cespuglio(272,300,15)}};

P.antenna=c=>{const x=y=>16+(y-84)*.235,gamba=(a,b,s,t)=>{const q=[[150+s*(x(a)-8),a],[150+s*(x(a)+8),a],[150+s*(x(b)+8),b],[150+s*(x(b)-8),b]];return vol(tondo(q,2),t,{luce:[5,0]})},Z=[[84,138,'corallo'],[138,200,'bianco'],[200,298,'corallo']],
  M=rr(128,238,120,62,6),Te=tondo([[142,204],[236,204],[262,236],[256,246],[120,246],[114,236]],[9,9,7,5,5,7]),onda=(r,s)=>{const a=.62,p1=[150+s*r*Math.cos(a),52-r*Math.sin(a)],p2=[p1[0],52+r*Math.sin(a)];return tubo(`M${f(p1[0])} ${f(p1[1])}A${r} ${r} 0 0 ${s>0?1:0} ${f(p2[0])} ${f(p2[1])}`,c.tetto,11)};
  return{box:[28,-14,244,326],terra:[150,300,116,10],insegna:[150,52,38],d:
    [62,88].map(r=>onda(r,-1)+onda(r,1)).join('')+
    Z.map(([a,b,t])=>tubo(`M${f(150-x(a))} ${a}L${f(150+x(b))} ${b}M${f(150+x(a))} ${a}L${f(150-x(b))} ${b}`,t==='bianco'?'pietra':'corallo',8)).join('')+
    Z.map(([a,b,t])=>gamba(a,b,-1,t)+gamba(a,b,1,t)).join('')+
    [138,200].map(y=>vol(rr(150-x(y)-13,y-6,x(y)*2+26,12,5),'acciaio',{luce:[4,4]})).join('')+
    vol(rr(122,82,56,16,7),'acciaio',{luce:[5,5]})+disco(150,52,38,c.oro)+
    vol(M,c.muro,{luce:[11,0]})+su(Te,M,c.muro,1,9,.55)+vol(Te,c.tetto,{luce:[5,8],lampo:[158,214,14,3.4]})+
    porta(140,250,34,50,'viola',{chi:[M,c.muro]})+finestra(192,256,38,28,{chi:[M,c.muro]})+
    // la parabola sul prato
    vol(tondo([[60,268],[76,268],[90,300],[48,300]],4),'acciaio',{luce:[4,0]})+g('translate(68 256) rotate(-38)',vol(el(0,0,32,25),c.altro,{luce:[1,4]}),vol(el(0,-4,26,18),'bianco',{luce:[-3,-4]}),tubo('M0 -2V-26','acciaio',5),vol(el(0,-29,7),'corallo',{luce:[1.8,1.8]}))}};

P.rifugio=c=>{const M=rr(62,184,176,116,6),Fr='M72 194L150 96L228 194Z',falda='M150 60L262 184Q268 194 258 200L244 207L150 116L56 207L42 200Q32 194 38 184Z',
  neve='M150 40C158 40 164 46 170 53L262 156C270 166 264 178 254 175C246 172 246 164 238 162C228 160 226 168 218 162C210 156 214 146 204 138C196 132 190 138 182 128C176 120 172 110 162 100Q150 88 138 100C128 110 124 116 120 126C114 138 106 130 98 138C90 146 92 158 84 163C76 167 72 158 64 162C56 166 54 178 45 176C34 174 30 166 38 156L130 53C136 46 142 40 150 40Z',
  abete=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,vol(rr(-6,-22,12,22,3),'legno',{luce:[4,0]}),[[46,-16,46],[37,-46,42],[27,-74,38]].map(([w,b,h])=>vol(tondo([[0,b-h],[w,b],[-w,b]],[7,9,9]),'verde',{luce:[8,3]})).join(''),vol('M0 -116C5 -114 14 -96 17 -90C12 -84 8 -92 3 -86C-2 -82 -6 -92 -16 -89C-13 -96 -5 -114 0 -116Z','bianco',{luce:[4,2]}));
  return{box:[-4,-22,308,334],terra:[150,300,148,10],insegna:[150,150,37],d:
    abete(44,298,1.02)+abete(258,298,.88)+
    fumo(208,30,.95)+vol(rr(194,56,30,80,5),'mattone',{luce:[9,0]})+vol(rr(187,46,44,16,8),'bianco',{luce:[5,5]})+
    // i tronchi
    [0,1,2,3,4].map(i=>vol(rr(56,184+i*23.2,188,23.2,11),'legno',{luce:[3,6]})).join('')+[0,1,2,3,4].map(i=>[66,234].map(x=>fino(vol(el(x,195.6+i*23.2,9),'crema',{luce:[2,2]})+tr(el(x-.8,195+i*23.2,3.4),T.crema[1],2))).join('')).join('')+
    vol(Fr,c.muro,{luce:[-8,-9]})+su(falda,M,'legno',0,10,.5)+
    vol(falda,c.tetto,{luce:[4,7]})+vol(neve,'bianco',{luce:[5,8]})+disco(150,150,37,c.oro)+
    porta(130,238,40,62,c.tetto,{arcata:false,oblo:true})+finestra(84,226,32,34,{fiori:true})+finestra(186,226,30,34)+
    // gli sci
    [[226,8],[250,-6]].map(([x,a])=>g(`translate(${x} 299) rotate(${a})`,vol('M-7 0V-108Q-7 -124 4 -128Q8 -120 7 -108V0Z','sabbia',{luce:[4,0]}),vol(rr(-8.5,-52,17,18,4),'notte',{luce:[3,3]}))).join('')+
    vol('M8 300C10 288 28 284 42 290C52 282 74 284 82 292C88 294 90 297 90 300Z','bianco',{luce:[3,4]})}};

P.tempio=c=>{const hu=lch(c.tetto[0])[2],al=hu>115&&hu<205?'oro':'verde',TR='M30 140Q150 114 270 140V163Q150 139 30 163Z',Te='M150 22C158 22 163 26 168 32L282 120Q292 130 280 140Q150 110 20 140Q8 130 18 120L132 32C137 26 142 22 150 22Z',CE='M78 138H222V256Q150 272 78 256Z';
  return{box:[4,-14,292,326],terra:[150,291,144,16],insegna:[150,102,36],d:
    vol(el(150,-1,11),'oro',{luce:[3,3],lampo:[146,-5,3.5,2,-35]})+vol(tondo([[141,8],[159,8],[164,30],[136,30]],3),'oro',{luce:[4,0]})+
    ripiano(270,138,15,14)+ripiano(259,127,13,13)+ripiano(248,116,13,13)+
    // la cella tonda, le colonne in giro
    vol(CE,c.muro,{luce:[22,0]})+su(TR,CE,c.muro,0,14,.5)+porta(125,188,50,76,'viola',{chi:[CE,c.muro],due:true})+
    [[39,146,19,108],[242,146,19,108],[74,142,22,120],[204,142,22,120]].map(([x,y,w,h])=>colonna(x,y,w,h,{chi:[CE,c.muro]})).join('')+
    vol(TR,'avorio',{luce:[6,7]})+su(Te,TR,'avorio',0,7,.6)+vol(Te,c.tetto,{luce:[13,7],lampo:[92,74,24,5,-39],poi:fino(tr('M150 24Q104 74 66 140M150 24Q196 74 234 140M150 24V60',c.tetto[1],4))})+
    // l'alloro intorno all'insegna: verde, o d'oro se il tetto è già verde
    [1,-1].map(q=>g(`translate(150 102) scale(${q} 1)`,R(5,i=>{const a=70-i*27,b=a*Math.PI/180;return foglia(46*Math.cos(b),46*Math.sin(b),25,a+22,al)+fino(foglia(41*Math.cos(b-.2),41*Math.sin(b-.2),20,a-22,al))}))).join('')+
    disco(150,102,36,c.oro)}};

P.hangar=c=>{const A=arco(18,82,264,218),V=arco(48,132,204,168),pala=a=>g(`rotate(${a})`,vol('M-7 0C-13 -22 -9 -44 0 -46C9 -44 13 -22 7 0Z','bruno',{luce:[3,1]}));
  return{box:[6,38,312,274],terra:[160,300,152,11],insegna:[150,88,38],d:
    // la manica a vento
    tubo('M300 298V58','pietra',9)+vol('M298 56V92L240 84Q236 74 240 66Z','corallo',{luce:[1,5]})+dentro('M298 56V92L240 84Q236 74 240 66Z',tr('M280 50V100M256 50V100','#fff',11)+tr('M286 92L238 85',T.corallo[3],5,.3))+vol(el(300,54,8),'oro',{luce:[2,2]})+
    vol(A,c.tetto,{luce:[13,8]})+fino(dentro(A,tr([18,48,132,162].map(q=>{const a=q*Math.PI/180;return`M${f(150+140*Math.cos(a))} ${f(214-140*Math.sin(a))}L${f(150+90*Math.cos(a))} ${f(228-90*Math.sin(a))}`}).join(''),c.tetto[1],5)))+vol(arco(38,122,224,178),'avorio',{luce:[6,6]})+
    p(V,T.notte[1])+vol(V,'notte',{luce:[-11,-11],poi:p('M42 306L96 262H204L258 306Z',T.pietra[1])+p('M96 262V200A54 54 0 0 1 204 200V262Z',T.notte[2])})+
    // l'aeroplanino
    vol(tondo([[62,226],[238,226],[244,234],[238,246],[62,246],[56,234]],[8,8,6,8,8,6]),c.altro,{luce:[3,6]})+
    tubo('M124 258L112 284M176 258L188 284','pietra',7)+[110,190].map(x=>vol(rr(x-8,274,16,26,7),'bruno',{luce:[4,3]})).join('')+
    vol(tondo([[128,206],[136,180],[164,180],[172,206]],[4,12,12,4]),'vetro',{luce:[5,4],lampo:[142,190,6,3,-35]})+
    vol(el(150,232,39),c.altro,{luce:[7,7],lampo:[128,209,10,4.5,-38]})+vol(el(150,234,27),'bianco',{luce:[3,3]})+
    g('translate(150 234)',pala(62),pala(182),pala(302),vol(el(0,0,11),'corallo',{luce:[3,3],lampo:[-3,-4,3,1.8,-35]}))+
    disco(150,88,38,c.oro)}};

P.porto=c=>{const cassa=(x,y,w,h,t)=>vol(rr(x,y,w,h,5),t,{luce:[7,5]})+fino(tr(R(Math.round(w/17)-1,i=>`M${f(x+17*(i+1))} ${y+9}V${y+h-11}`),tinta(t)[1],3.4)),B=rr(26,96,132,94,7);
  return{box:[-2,-10,304,322],terra:[150,300,146,10],insegna:[92,143,36],d:
    // la gru
    tubo('M222 6L120 34M222 6L284 40','notte',5)+
    vol(tondo([[210,4],[236,4],[252,274],[232,274],[222,60],[214,274],[194,274]],3),c.tetto,{luce:[6,0]})+[96,142,188,234].map((y,i)=>vol(rr(206-i*2.6,y,34+i*5.4,10,4),c.tetto,{luce:[4,4]})).join('')+
    vol(rr(8,34,284,20,8),c.tetto,{luce:[6,6]})+vol(rr(262,30,30,42,6),'acciaio',{luce:[7,5]})+
    vol(rr(172,50,44,40,8),'bianco',{luce:[6,5]})+vol(rr(177,56,24,22,5),'vetro',{luce:[4,4],lampo:[185,62,5,2.6,-35]})+
    // il carrello, i cavi e il container con l'insegna
    vol(rr(66,46,52,15,6),'notte',{luce:[4,4]})+tubo('M78 60L44 98M106 60L140 98','notte',5)+
    cassa(26,96,132,94,c.muro)+disco(92,143,36,c.oro)+
    cassa(16,238,90,36,'corallo')+cassa(110,238,78,36,'sabbia')+cassa(52,202,90,36,'menta')+
    // la banchina, il mare, la bitta
    vol(rr(0,270,300,18,7),'pietra',{luce:[4,7]})+vol(onde(4,296,288,36.5,5,301),'mare',{luce:[0,-5]})+
    vol(rr(262,250,20,24,5),'notte',{luce:[5,3]})+vol(rr(255,242,34,13,6.5),'notte',{luce:[4,4]})+tubo('M284 263C266 270 254 262 246 270C238 280 246 288 242 299','iuta',7)}};

const cavallino=(x,y,s,t,k)=>g(`translate(${x} ${y}) scale(${s})`,
  tubo('M-24 -4C-38 -4 -36 12 -42 18',k,9),
  fino(tr('M-18 8L-26 24L-20 34M14 8L26 18L22 30',tinta(t)[1],8)),
  ...[['M-14 10L-16 34'],['M18 8L16 32']].map(q=>tubo(q[0],t,8.5)),
  vol('M-26 -2C-26 -14 -12 -14 0 -12C6 -14 8 -24 10 -34C12 -46 24 -48 30 -40L44 -26C46 -18 38 -14 32 -18L26 -20C28 -8 26 14 12 15H-12C-22 15 -26 8 -26 -2Z',t,{luce:[4,4]}),
  fino(vol(tondo([[15,-38],[18,-58],[29,-42]],3),t,{luce:[3,1]})),tubo('M16 -44C6 -38 4 -26 0 -14',k,8.5),
  fino(vol('M-13 -14H5V0Q-4 8 -13 0Z',k,{luce:[3,3]})),ell([28,-33,3],T.bruno[1]));
P.giostra=c=>{const n=8;
  return{box:[6,-28,288,340],terra:[150,292,142,15],insegna:[150,92,37],d:
    bandierina(150,30,48,c.altro)+
    ripiano(275,136,13,12)+ripiano(262,124,14,12,c.altro)+
    vol('M114 140H186V260Q150 268 114 260Z',c.muro,{luce:[16,0]})+
    [[60,217],[240,215],[150,225]].map(([x,y],i)=>tubo(`M${x} 140V${i>1?270:264}`,'oro',8)+cavallino(x-2,y,1.02,['bianco','legno','rosa'][i],['corallo','oro','viola'][i])).join('')+
    // il tetto a strisce con la frangia e le lampadine
    R(n,i=>{const a=26+i*31,b=a+31,d=`M150 28L${b} 126V150A15.5 15.5 0 0 1 ${a} 150V126Z`;return vol(d,i%2?'bianco':c.tetto,{luce:[4,5]})})+
    tubo('M26 130Q150 112 274 130','oro',16)+fino(()=>R(8,i=>{const x=41+i*31;return ell([x,120+((x-150)/124)**2*9,4.4],T.luce[2])}))+
    disco(150,92,37,c.oro)}};

P.ruota=c=>{const X=150,Y=134,r=98,K=['corallo','sabbia','menta','viola','azzurro','rosa','verde','arancio'],
  cab=(x,y,t)=>g(`translate(${f(x)} ${f(y)})`,vol('M-20 6H20V20Q20 34 6 34H-6Q-20 34 -20 20Z',t,{luce:[5,4]}),fino(vol(rr(-14,7,28,11,3),'vetro',{luce:[3,3]})),vol('M-22 9C-22 -10 22 -10 22 9Z','avorio',{luce:[4,3]}),fino(vol(el(0,-6,5),'oro',{luce:[1.4,1.4]})));
  return{box:[28,24,270,288],terra:[162,300,128,11],insegna:[X,Y,36],d:
    [0,1,2,3].map(i=>{const a=(i*45+22.5)*Math.PI/180,x=r*Math.cos(a),y=r*Math.sin(a);return tubo(`M${f(X-x)} ${f(Y-y)}L${f(X+x)} ${f(Y+y)}`,'pietra',7)}).join('')+
    tr(el(X,Y,64),c.altro[1],8)+tr(el(X-1,Y-1,64),c.altro[0],5)+
    tr(el(X,Y,r),c.tetto[1],15)+tr(el(X-2,Y-2,r),c.tetto[0],10)+
    fino(()=>R(16,i=>{const a=(i*22.5+11.25)*Math.PI/180;return ell([X-1+r*Math.cos(a),Y-1+r*Math.sin(a),3.6],T.luce[2])}))+
    // le gambe
    tubo('M150 134L82 292','acciaio',15)+tubo('M150 134L218 292','acciaio',15)+
    R(8,i=>{const a=(i*45+22.5)*Math.PI/180;return cab(X+r*Math.cos(a),Y+r*Math.sin(a),K[i])})+
    disco(X,Y,36,c.oro)+
    vol(rr(48,288,220,12,6),'avorio',{luce:[4,4]})+
    // la biglietteria
    vol(rr(116,238,68,56,5),c.muro,{luce:[8,0]})+vol(rr(127,254,46,22,5),'notte',{luce:[-3,-3]})+vol(rr(121,274,58,9,4),'legno',{luce:[3,3]})+tendina(108,226,84,24,6,c.tetto,{chi:[rr(116,238,68,56,5),c.muro]})+
    cespuglio(272,300,15)}};

P.pagoda=c=>{const muro=(x,y,w,h)=>vol(rr(x,y,w,h,4),c.muro,{luce:[w*.07,0]})+[x+w*.1,x+w*.82].map(a=>vol(rr(a,y,w*.08+2,h,2),'corallo',{luce:[3,0]})).join(''),
  // un tetto con le punte all'insù: largo w ai lati del centro, b = la falda più stretta in alto
  tetto=(y,w,h,b)=>{const X=160,d=`M${X-b} ${y}H${X+b}C${X+b+8} ${y+h*.5} ${X+w*.8} ${y+h*.66} ${X+w} ${y+h*.42}C${X+w+9} ${y+h*.4} ${X+w+8} ${y+h*.66} ${X+w-2} ${y+h*.8}Q${X+w*.72} ${y+h*1.1} ${X+w*.45} ${y+h}H${X-w*.45}Q${X-w*.72} ${y+h*1.1} ${X-w+2} ${y+h*.8}C${X-w-8} ${y+h*.66} ${X-w-9} ${y+h*.4} ${X-w} ${y+h*.42}C${X-w*.8} ${y+h*.66} ${X-b-8} ${y+h*.5} ${X-b} ${y}Z`;return vol(d,c.tetto,{luce:[4,h*.17],lampo:[X-b*.6,y+h*.3,b*.3,h*.07]})+fino(tr(`M${X-b*.5} ${y+h*.24}Q${X-b*.6} ${y+h*.5} ${X-w*.45} ${y+h*.74}M${X} ${y+h*.24}V${y+h*.74}M${X+b*.5} ${y+h*.24}Q${X+b*.6} ${y+h*.5} ${X+w*.45} ${y+h*.74}`,c.tetto[1],4))+vol(rr(X-b-5,y-6,b*2+10,12,6),'oro',{luce:[4,4]})},
  lant=(x,y)=>tubo(`M${x} ${y-10}V${y}`,'notte',3.5)+vol(el(x,y+10,10,11),'corallo',{luce:[3,3],lampo:[x-3,y+5,3,2,-30]})+vol(rr(x-6,y-3,12,5,2.5),'oro',{luce:[2,1.5]})+vol(rr(x-6,y+18,12,5,2.5),'oro',{luce:[2,1.5]}),
  fiori=el(46,176,30)+el(20,204,24)+el(74,202,24)+el(44,212,26);
  return{box:[-8,-14,300,326],terra:[150,300,136,10],insegna:[160,158,35],d:
    vol(rr(154,-4,12,42,5),'oro',{luce:[4,0]})+vol(el(160,-2,9),'oro',{luce:[2.5,2.5]})+vol(rr(147,18,26,9,4.5),'oro',{luce:[4,3]})+
    muro(126,62,68,40)+finestra(149,68,22,20)+muro(108,120,104,76)+muro(90,226,140,64)+
    tetto(36,68,38,24)+tetto(96,88,40,34)+tetto(196,112,42,46)+
    [82,238].map(x=>lant(x,136)).join('')+lant(258,240)+
    disco(160,158,35,c.oro)+porta(138,242,44,50,'viola',{due:true})+finestra(106,250,22,26)+finestra(192,250,22,26)+
    gradini(160,288,150,1,12)+
    // il ciliegio
    vol('M36 300C42 276 40 250 36 226L48 222C50 232 52 238 54 242L64 220L72 224C66 240 58 252 57 264C56 278 58 290 62 300Z','bruno',{luce:[5,0]})+vol(fiori,'rosa',{luce:[7,7],lampo:[36,158,11,5,-30]})+fino([[56,172],[24,196],[46,200],[78,198],[58,222]].map(([x,y])=>fiore(x,y,'#FFE0DC',5)).join('')+ell([18,296,4.5,3],T.rosa[0])+ell([76,293,4.5,3],T.rosa[0]))}};

P.piramide=c=>{const fila=i=>[138-i*21,259-i*37],giunti=[[-96,-54,54,98],[-76,74],[-56,58],[],[-20,22]],chiari=[[0,-54,-10],[1,74,140],[2,-120,-56]];
  return{box:[-8,30,330,282],terra:[156,300,156,11],insegna:[150,168,37],d:
    [4,3,2,1,0].map(i=>{const[w,y]=fila(i),d=rr(150-w,y,w*2,41,8);return vol(d,c.muro,{luce:[w*.2,i?9.5:7]})+fino(()=>dentro(rr(150-w,y,w*1.8,i?31.5:34,8),chiari.filter(q=>q[0]===i).map(q=>p(`M${150+q[1]} ${y}H${150+q[2]}V${y+40}H${150+q[1]}Z`,mesci(c.muro[0],c.muro[1],.38))).join('')))+fino(giunti[i].length?tr(giunti[i].map(a=>`M${150+a} ${y+6}V${y+26}`).join(''),c.muro[1],4.5):'')}).join('')+
    vol(tondo([[150,36],[196,108],[190,119],[110,119],[104,108]],[10,9,6,6,9]),'oro',{luce:[8,4],lampo:[136,76,5,14,33]})+
    // l'ingresso
    vol(tondo([[106,300],[112,226],[188,226],[194,300]],[2,8,8,2]),'avorio',{luce:[6,5]})+vol(tondo([[122,300],[126,242],[174,242],[178,300]],[1,7,7,1]),'notte',{luce:[-8,-7]})+vol(rr(100,217,100,18,7),c.tetto,{luce:[5,5]})+
    disco(150,168,37,c.oro)+
    // la palma
    vol('M30 300C39 268 40 240 34 206L48 203C55 238 54 270 50 300Z','legno',{luce:[5,0]})+fino(tr('M41 230L50 227M43 250L52 247M42 271L51 269',T.legno[1],4))+
    [[-1,34,.94,1],[1,30,.94,1],[-1,-24,.9,1],[1,-30,.9,1],[-1,4,.98,0],[1,2,.98,0]].map(([q,a,k,o])=>g(`translate(42 204) scale(${q*k} ${k}) rotate(${a})`,vol('M-4 3C2 -24 34 -30 50 -2C52 4 46 6 42 2C32 -7 14 -6 2 7Z',o?[T.verde[1],'#33824D']:'verde',{luce:[q*2,5]}))).join('')+[[37,208],[48,210]].map(([x,y])=>vol(el(x,y,7.5),'legno',{luce:[2,2]})).join('')+
    // il cammello seduto
    g('translate(268 300)',tubo('M42 -22C52 -20 52 -10 50 -4','pelle',6),vol('M-34 0C-40 -14 -34 -30 -20 -34C-16 -40 -12 -58 2 -58C16 -58 20 -42 24 -36C40 -34 48 -18 44 0Z','pelle',{luce:[6,5],lampo:[-3,-49,6,3,-25]}),
      vol('M-14 -36C-10 -44 -6 -58 2 -58C10 -58 18 -44 20 -37C16 -20 -10 -20 -14 -36Z',c.tetto,{luce:[4,4]}),fino(tr('M-10 -31Q4 -22 17 -31','#FFCF3F',4)),
      vol(rr(-38,-13,34,13,6.5),'pelle',{luce:[3,4]}),vol(rr(10,-13,34,13,6.5),'pelle',{luce:[3,4]}),
      vol('M-22 -10C-40 -8 -44 -26 -42 -44L-42 -58C-58 -54 -66 -58 -66 -66C-66 -76 -54 -78 -46 -80C-34 -84 -26 -76 -27 -64C-28 -48 -28 -36 -18 -30Z','pelle',{luce:[5,4]}),vol(el(-29,-79,5.5,6.5),'pelle',{luce:[2,2]}),
      occhio(-44,-69,.34),tr('M-62 -63Q-57 -60 -52 -62',T.pelle[3],2.6))}};
