// La città: da una riga di mappa.js nasce un mondo intero. Forma dell'edificio, insegna, sfondo, colori,
// tavolo di lavoro, cornice, cursore, costume e passaggio si combinano, e due capitoli non sono mai uguali.
// Qui ci sono i colori e i pezzi piccoli; palazzi, sfondi e costumi stanno nelle loro ricette (palazzi*.js, luoghi*.js, costumi1.js).
const B='#191b21',S='#121b2f',w='#fff',Y='#ffeb8c',G='#ffda48',V='#bce6ff',L='#eca24b',Lo='#c47a2c',M='#85eabe',Mv='#46c79b',Ac='#68baff',cr='#fff3cd';
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const url=(a,b,d)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${b}" viewBox="0 0 ${a} ${b}" fill="none" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`)}")`;
const hx=h=>[1,3,5].map(i=>parseInt((h.length===4?'#'+[...h.slice(1)].map(c=>c+c).join(''):h).slice(i,i+2),16));
export const mx=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const P=(d,f='none',o='')=>`<path d="${d}" fill="${f}" ${o}/>`,Q=(x,y,a,b,f,r=0,o='')=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${f}" ${o}/>`,C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,ns='stroke="none"';
/* ---- le tinte: t fondo, A D R edificio, c bottone, o accento ---- */
const chiaro=(t,A,D,Rr,c,o=G)=>({t,A,D,R:Rr,c,o,f:mx(t,w,.88),v:mx(t,w,.34),b:mx(t,w,.62),p:mx(t,'#3a4a68',.1)});
const scuro=(t,A,D,Rr,c,o=G)=>({t,A,D,R:Rr,c,o,f:mx(t,'#000000',.14),v:mx(t,'#000000',.32),b:mx(t,'#000000',.14),p:mx(t,w,.1),notte:1});
export const TINTE={
  menta:chiaro('#96e9cb','#8fdcff','#5cb6ee','#ff8d59','#85eabe'),cielo:chiaro('#a5d8ff','#ffe08a','#f0b94a','#ff7d7d','#8fc5ff'),sole:chiaro('#ffe08a','#a5d2ff','#6fb0f2','#ff8357','#ffda48','#ffab8a'),lavanda:chiaro('#d6c6ff','#fff3cd','#f0d99a','#a88beb','#cebcff'),
  pesca:chiaro('#ffcfae','#c6f0df','#85d6b6','#ff7d62','#ffab8a'),rosa:chiaro('#ffc4d6','#d6c6ff','#ab93ec','#ef5f8b','#ffb0c8'),acqua:chiaro('#a6ecec','#ffd3bd','#f5a884','#3fb3b8','#7fe3e0'),sabbia:chiaro('#f6e0b4','#ffb79a','#ee8a63','#4fb99a','#f7c873','#ffab8a'),
  erba:chiaro('#c6ec9c','#fff3cd','#eccf8d','#5fb158','#a9e17d'),ghiaccio:chiaro('#d3ecfb','#b9c9ff','#8d9ff0','#4d8fe0','#a9d6fb'),mattone:chiaro('#ffb9a3','#fff0dc','#efc9a0','#c9553f','#ff9d7e'),lilla:chiaro('#eec6f6','#b9efff','#74cbe8','#b765d2','#e7a9f3'),
  notte:scuro('#2a2f6d','#8fa6ff','#6278dd','#ff8d6b','#ffda48'),viola:scuro('#44246f','#ff9fd2','#dc68a8','#ffc24a','#ff9fd2','#5fe3e0'),bosco:scuro('#1d4b46','#ffd98a','#e2ab4e','#ff7d62','#85eabe'),abisso:scuro('#123f63','#ffd34f','#e9a52c','#ff7d7d','#7fd8ff'),vino:scuro('#5d2140','#ffc9a8','#ec9a72','#ffda48','#ffab8a')
};

/* ---- il tavolo di lavoro, la cornice sotto la barra e il cursore ---- */
const TRAME={
  onde:k=>url(80,40,P('M0 12q10-8 20 0t20 0 20 0 20 0M-20 32q10-8 20 0t20 0 20 0 20 0 20 0','none',`stroke="${k}" stroke-width="3"`)),quadri:k=>url(44,44,P('M0 .8H44M.8 0V44','none',`stroke="${k}" stroke-width="1.7"`)),righe:k=>url(60,30,P('M0 29H60','none',`stroke="${k}" stroke-width="2"`)),
  punti:k=>url(34,34,C(9,9,3,k)+C(26,26,3,k)),triangoli:k=>url(70,60,P('M14 40L26 18L38 40zM48 24L56 8L64 24z','none',`stroke="${k}" stroke-width="3"`)),mattoni:k=>url(60,40,P('M0 1H60M0 21H60M14 1V21M44 21V41','none',`stroke="${k}" stroke-width="2.2"`)),
  foglie:k=>url(90,80,P('M18 40q4-24 26-26 0 24-26 26zM56 72q-2-22 18-30 6 22-18 30z',k)),esagoni:k=>url(56,97,P('M28 1L54 16V47L28 62L2 47V16zM28 62V97M2 47V16M54 16V47','none',`stroke="${k}" stroke-width="2.2"`)),stelle:k=>url(90,90,P('M24 10l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM68 52l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',k)),
  frecce:k=>url(80,50,P('M8 14h26M26 6l8 8-8 8M48 38h26M66 30l8 8-8 8','none',`stroke="${k}" stroke-width="3"`)),assi:k=>url(180,56,P('M0 1h180M0 29h180M62 1v28M138 29v28M14 14q24-6 40 0M88 18q26 6 56 0M20 42q36-7 80 0','none',`stroke="${k}" stroke-width="2.2"`)),monete:k=>url(84,84,C(22,22,13,'none',`stroke="${k}" stroke-width="3"`)+P('M27 17a7 7 0 1 0 0 10','none',`stroke="${k}" stroke-width="3"`)+C(64,62,13,'none',`stroke="${k}" stroke-width="3"`)+P('M69 57a7 7 0 1 0 0 10','none',`stroke="${k}" stroke-width="3"`)),
  binari:k=>url(60,46,P('M0 12H60M0 32H60M12 6V38M42 6V38','none',`stroke="${k}" stroke-width="3"`)),goccie:k=>url(66,66,P('M18 8q8 12 8 18a8 8 0 0 1-16 0q0-6 8-18zM48 38q7 10 7 15a7 7 0 0 1-14 0q0-5 7-15z',k))};
const n1=`stroke="${B}" stroke-width="2.2"`;
const CORNICI={
  tenda:p=>url(56,26,P('M0 0H28V14A14 11 0 0 1 0 14z',p.R,n1)+P('M28 0H56V14A14 11 0 0 1 28 14z',w,n1)),tacche:p=>url(60,20,P('M0 0H60V20H0z',p.t)+P('M5 0v9M15 0v9M25 0v9M35 0v15M45 0v9M55 0v9','none',`stroke="${p.D}" stroke-width="2.4"`)+P('M0 19h60','none',n1)),lucine:p=>url(56,24,P('M0 3Q28 16 56 3','none',n1)+C(14,12,6,p.o,n1)+C(42,12,6,p.R,n1)),
  merli:p=>url(48,22,P('M0 0H48V20H36V10H12V20H0z',p.A,n1)),corda:p=>url(30,16,P('M0 0H30V13H0z',p.o)+P('M-4 13L8 0M8 13L20 0M20 13L32 0','none',n1)+P('M0 13H30M0 1H30','none',n1)),pellicola:p=>url(40,22,P('M0 0H40V20H0z',S)+Q(6,5,12,10,w,2)+Q(26,5,12,10,w,2)),
  dentini:p=>url(28,20,P('M-1 0H29L14 17z',p.R,n1)),ondine:p=>url(40,20,P('M0 0H40V10q-10 12-20 0T0 10z',p.D,n1)),spartito:p=>url(120,30,P('M0 4H120M0 10H120M0 16H120M0 22H120','none',`stroke="${p.D}" stroke-width="1.6"`)+`<ellipse cx="24" cy="18" rx="5" ry="4" fill="${B}"/><path d="M29 18V2M84 12V28" stroke="${B}" stroke-width="2"/><ellipse cx="79" cy="13" rx="5" ry="4" fill="${B}" transform="translate(0 -1)"/>`),
  binario:p=>url(40,20,R(2,i=>Q(4+i*20,0,8,18,Lo,1,n1))+P('M0 5H40M0 13H40','none',`stroke="${B}" stroke-width="5"`)+P('M0 5H40M0 13H40','none','stroke="#c9d3e6" stroke-width="2"')),scacchi:p=>url(24,18,P('M0 0H24V16H0z',w)+P('M0 0H12V8H0zM12 8H24V16H12z',p.D)+P('M0 17H24','none',n1)),foglioline:p=>url(50,24,P('M0 4H50','none',`stroke="${B}" stroke-width="2.4"`)+P('M10 4q-4 14 6 17 5-10-6-17zM34 4q-4 14 6 17 5-10-6-17z',Mv,n1)),
  libri:p=>url(72,24,R(5,i=>Q(1+i*14.4,[4,0,6,2,5][i],13,24,[p.R,p.o,p.A,w,p.D][i],1.5,n1))),ghiaccioli:p=>url(56,26,P('M0 0H56V6L50 18L44 6L37 23L29 6L22 15L15 6L8 21L0 6z',w,n1))};
const n2=`stroke="${B}" stroke-width="2.6"`;
const POLLICI={
  goccia:p=>P('M20 3q14 18 14 24a14 12 0 0 1-28 0Q6 21 20 3z',p.D,n2),lente:p=>C(16,16,12,'#e4f4ff',n2)+P('M25 25l10 11','none',`stroke="${B}" stroke-width="7"`)+P('M25.500 25.500l9 10','none',`stroke="${L}" stroke-width="3"`),foglia:p=>P('M6 34Q2 8 34 6 36 36 6 34zM6 34L24 16',Mv,n2),stella:p=>P('M20 3l5 11 12 1.500-9 8.500 2.500 12L20 30l-10.500 6L12 24 3 15.500 15 14z',G,n2),
  dado:p=>Q(5,5,30,30,w,7,n2)+C(13,13,3,B)+C(27,27,3,B)+C(20,20,3,B),sole:p=>R(8,i=>`<path d="M20 2v6" transform="rotate(${i*45} 20 20)" stroke="${B}" stroke-width="3"/>`)+C(20,20,10,G,n2),fiocco:p=>P('M20 20L5 10v20zM20 20L35 10v20z',p.R,n2)+C(20,20,5,p.R,n2),cuore:p=>P('M20 35Q2 23 5 12 9 3 20 11 31 3 35 12 38 23 20 35z',p.R,n2),
  matita:p=>P('M10 26V4h20v22L20 37z',G,n2)+P('M16 33l4 4 4-4z',B)+P('M10 9h20','none',`stroke="${p.R}" stroke-width="5"`)+P('M10 26V4h20v22L20 37z','none',n2),bussola:p=>C(20,20,16,w,n2)+P('M27 13L22 24l-4-4z',p.R,n1)+P('M13 27l5-11 4 4z',p.D,n1),palloncino:p=>P('M20 28Q7 20 8 13a12 11 0 0 1 24 0q1 7-12 15zM16 32l4-4 4 4zM20 32v6',p.R,n2),lampadina:p=>P('M13 26Q5 20 6 13a14 12 0 0 1 28 0q1 7-7 13v4H13z',G,n2)+P('M14 34h12','none',n2),
  puzzle:p=>P('M5 12h9q-3-8 6-8t6 8h9v9q-8-3-8 6t8 6v2H5z',p.A,n2),treno:p=>P('M5 10h12v18H5zM17 16h16q3 0 3 3v9H17z',p.R,n2)+C(11,31,4,G,n1)+C(28,31,4,G,n1),mela:p=>P('M20 12q-14-7-15 8 0 12 9 16 6-3 12 0 9-4 9-16-1-15-15-8zM20 12q0-6 5-9',p.R,n2),uovo:p=>P('M20 4q13 12 13 22a13 11 0 0 1-26 0Q7 16 20 4z',cr,n2),
  razzo:p=>P('M20 2q11 11 10 22v8H10v-8Q9 13 20 2z',w,n2)+C(20,17,4,p.D,n1)+P('M10 26l-6 8h6zM30 26l6 8h-6z',p.R,n1),pesce:p=>P('M3 20q13-15 26 0-13 15-26 0zM29 20l9-8v16z',p.o,n2)+C(11,18,2,B),casco:p=>P('M5 28a15 16 0 0 1 30 0z',p.o,n2)+P('M2 28h36','none',`stroke="${B}" stroke-width="5"`),campana:p=>P('M20 6q11 0 11 14 0 8 5 11H4q5-3 5-11Q9 6 20 6z',G,n2)+P('M16 34h8','none',n2),
  corona:p=>P('M5 32L3 10l9 8 8-13 8 13 9-8-2 22z',G,n2),tazza:p=>P('M7 10h22v16q0 8-8 8h-6q-8 0-8-8zM29 14q8 0 8 6t-8 6',w,n2),pezzo:p=>P('M13 34h14l-3-14q6-3 3-9-7-8-14 0-3 6 3 9z',w,n2),fungo:p=>P('M4 20a16 14 0 0 1 32 0z',p.R,n2)+P('M14 20h12v14H14z',cr,n2)+C(14,13,2.4,w)+C(25,12,2.4,w)
};

const PASSA=['iride','sipario','onda','rombo','pagina','treno','scale','nebbia','saracinesca','porta','assi','piastre','lancetta','ascensore'];
/* le luci che stanno bene a ogni posto: il mare al tramonto sì, il mare marrone no */
const MODI=Object.fromEntries(Object.entries({colline:'erba cielo pesca menta lavanda',mare:'sole cielo acqua pesca lavanda',monti:'menta cielo rosa ghiaccio lavanda',citta:'cielo lavanda pesca sabbia menta',stelle:'notte viola bosco',campi:'sole erba sabbia cielo pesca',neve:'ghiaccio lavanda cielo rosa',deserto:'pesca sabbia mattone sole',fondale:'abisso',scaffali:'sabbia menta rosa lavanda cielo',macchine:'menta cielo lilla sole lavanda',lavagna:'menta sabbia cielo pesca lilla',mappa:'sabbia acqua pesca cielo',nuvole:'cielo rosa lavanda sole pesca',foresta:'erba menta acqua sole',spazio:'viola notte',finestra:'pesca cielo lavanda erba rosa',pioggia:'cielo lavanda ghiaccio menta rosa',sipario:'vino viola bosco',binari:'cielo erba pesca lavanda menta',grafico:'menta cielo'}).map(([k,v])=>[k,v.split(' ')]));
/* da un corso intero alle sue tinte: si tiene quella scritta nella mappa se il posto la regge, altrimenti la prima che non ripete il capitolo prima */
export const tinteDi=(righe,n,j)=>{const T=[];righe.forEach((r,i)=>{const[,,,,f,t]=r.split('|'),L=MODI[f],q=(n+i)*5+j*3;
    T.push(!L?t:L.includes(t)&&t!==T[i-1]?t:L.map((_,k)=>L[(q+k)%L.length]).find(x=>x!==T[i-1])??L[0])});return T};
/* da una riga di mappa a un mondo: nome|forma|insegna|costume|fondo|tinta. n è il numero del capitolo nella città */
export function costruisci(id,riga,n,j,tk){
  const[nome,forma,insegna,costume,fondo,tinta]=riga.split('|');tk??=tinta;const p=TINTE[tk],scegli=(o,k)=>{const q=Object.keys(o);return o[q[k%q.length]]};
  return{id,nome,tipo:forma,insegna,paesaggio:fondo,luce:tk,colori:{t:p.t,A:p.A,D:p.D,R:p.R,c:p.c,o:p.o},edificio:id,costume,passa:PASSA[(n*3+j)%PASSA.length],notte:p.notte,targa:1+(n*3+j)%7,
    css:{'--tinta':p.t,'--foglio':p.f,'--tavolo':p.v,'--cta':p.c,'--ora':p.o,'--bordo-fig':p.b,...(p.notte?{'--scritta':'#fff','--scritta-tavolo':'#fff','--scritta-piano':mx(p.t,w,.78)}:{}),
      '--trama':scegli(TRAME,n*5+j)(p.p),'--cornice':scegli(CORNICI,n*3+j*2)(p),'--pollice':url(40,40,scegli(POLLICI,n*7+j)(p))}};
}
