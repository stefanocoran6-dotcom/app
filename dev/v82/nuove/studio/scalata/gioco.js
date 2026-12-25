// La scalata: le regole, senza schermo. Le stesse funzioni servono alla prova da toccare, al film e ai controlli (prova-conti.mjs).
const REGOLE={c0:100000,
  // da solo: 27 domande, +10% nelle prime nove, +20% nelle nove di mezzo, +30% nelle ultime nove; un campo ogni tre; copertura 10%; «diversifica» dimezza
  resa:[.1,.2,.3],blocco:9,campo:3,solo:27,copertura:.1,
  // in due: 9 domande in tre blocchi, leva 3x una volta per blocco dal secondo, un'opzione sola prima della settima, un prestito solo
  due:9,terna:3,leva:3,costoLeva:.05,prestito:10000};
// 1.000 e non 1000: toLocaleString in italiano toglie il punto alle cifre da quattro
const punti=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.'),soldi=n=>punti(n)+'\u00a0€';
/* ---- da solo ---- */
const resaSolo=i=>REGOLE.resa[Math.min(2,Math.floor(i/REGOLE.blocco))];
const sali=(cap,i,meta)=>Math.round(cap*(1+resaSolo(i)/(meta?2:1)));
const pieno=n=>{let c=REGOLE.c0;for(let k=0;k<n;k++)c=sali(c,k);return c};
const premioCopertura=cap=>Math.round(cap*REGOLE.copertura);
/* ---- in due ---- */
// che cosa succede investendo «quota» (10-100) del capitale, con o senza leva: tutti i numeri da mostrare prima di scegliere
function conto(cap,quota,leva){const inv=Math.round(cap*quota/100),x=leva?REGOLE.leva:1,debito=leva?(REGOLE.leva-1)*inv:0,costo=Math.round(debito*REGOLE.costoLeva),giu=cap-x*inv-costo;
  return{inv,mosso:x*inv,debito,costo,su:cap+x*inv-costo,giu:Math.max(0,giu),scoperto:giu<0}}
// le opzioni sulle risposte delle domande 7-9: premio e pagamenti in % del capitale di prima della settima
const OPZIONI={
  call:{premio:.10,paga:[0,0,0,.30],su:'tu',nome:'Call su di te'},
  put:{premio:.05,paga:[.30,.15,0,0],su:'tu',nome:'Put su di te',tetto:true},
  altro:{premio:.05,paga:[.30,.15,0,0],su:'altro',nome:'Put sull’avversario'}};
const premio=(cap,id)=>id?Math.round(cap*OPZIONI[id].premio):0;
// quanto paga l'opzione alla fine. perso = quanto si è perso tra la settima e la nona (serve al tetto della put su di sé)
function paga(id,base,giuste,perso){if(!id)return 0;const o=OPZIONI[id],v=Math.round(base*o.paga[giuste]);return o.tetto?Math.min(v,Math.max(0,perso)):v}
const giocatore=chi=>({chi,cap:REGOLE.c0,prestito:0,fuori:false,giuste:0,tempo:0,leva:[false,false],opz:null,base:0,dopoPremio:0,terza:0,mosse:[]});
const bloccoDi=n=>Math.floor(n/REGOLE.terna);
const puoLeva=(g,n)=>bloccoDi(n)>0&&!g.leva[bloccoDi(n)-1];
function compra(g,id){g.base=g.cap;const p=premio(g.cap,id);g.opz=id||null;g.cap-=p;g.pagato=p;g.dopoPremio=g.cap;return p}
// una domanda risolta per un giocatore: cambia il capitale, dà il prestito se serve, dice com'è andata
function risolvi(g,n,{quota,leva,ok,ms=0}){const c=conto(g.cap,quota,leva),prima=g.cap;if(leva)g.leva[bloccoDi(n)-1]=true;g.cap=ok?c.su:c.giu;g.tempo+=ms;if(ok){g.giuste++;if(n>=6)g.terza++}
  const m={n,quota,leva:!!leva,ok,prima,dopo:g.cap,...c,zero:g.cap<=0,prestito:false,fuori:false};
  // all'ultima domanda il prestito non serve più: la partita è finita
  if(m.zero){if(g.prestito){m.fuori=g.fuori=true}else if(n<REGOLE.due-1){g.prestito=REGOLE.prestito;g.cap=REGOLE.prestito;m.prestito=true}}
  g.mosse.push(m);return m}
// la fine: si incassa l'opzione, si restituisce il prestito
function chiudi(g,altro){const perso=g.dopoPremio-g.cap+(g.mosse.some(m=>m.n>=6&&m.prestito)?REGOLE.prestito:0);g.perso=perso;const inc=g.fuori?0:paga(g.opz,g.base,g.opz==='altro'?altro.terza:g.terza,perso);g.incasso=inc;g.finale=g.fuori?0:Math.max(0,g.cap+inc-g.prestito);return g.finale}
const vincitore=(a,b)=>!!a.fuori!==!!b.fuori?(a.fuori?b:a):a.finale!==b.finale?(a.finale>b.finale?a:b):a.tempo!==b.tempo?(a.tempo<b.tempo?a:b):null;
/* ---- Rally ---- */
const RALLY={prudente:{nome:'Rally prudente',giuste:.55,quote:[10,20],leva:()=>false,opz:'put',secondi:[7,13],dice:'Investe poco e si assicura.'},
  sveglio:{nome:'Rally sveglio',giuste:.70,quote:[30,40],leva:(facile)=>facile,opz:null,secondi:[5,10],dice:'Rischia di più se è dietro.'},
  spericolato:{nome:'Rally spericolato',giuste:.85,quote:[60,80],leva:()=>true,opz:'call',secondi:[3,7],dice:'Tanto coraggio e sempre la leva.'}};
function sceglieRally(k,g,altro,n,facile,caso=Math.random){const r=RALLY[k],[a,b]=r.quote;let q=a+10*Math.floor(caso()*((b-a)/10+1));if(k==='sveglio'&&g.cap<altro.cap*.8)q+=10;return{quota:Math.min(100,q),leva:puoLeva(g,n)&&r.leva(facile)}}
/* ---- la frase finale: racconta la partita con quello che è successo davvero ---- */
const ORD=['prima','seconda','terza','quarta','quinta','sesta','settima','ottava','nona'];
const senzaOpzione=g=>{const h=giocatore(g.chi);for(const m of g.mosse)if(!h.fuori)risolvi(h,m.n,m);h.finale=h.fuori?0:Math.max(0,h.cap-h.prestito);return h.finale};
const la=n=>n===7?'l’ottava':'la '+ORD[n],alla=n=>n===7?'all’ottava':'alla '+ORD[n],Su=s=>s[0].toUpperCase()+s.slice(1);
function racconto(io,lui,nome='Rally'){const v=vincitore(io,lui),vinto=v===io,E=soldi,colpo=g=>g.mosse.filter(m=>!m.ok).sort((a,b)=>(b.prima-b.dopo)-(a.prima-a.dopo))[0],media=g=>Math.round(g.mosse.reduce((s,m)=>s+m.quota,0)/g.mosse.length),mio=colpo(io),suo=colpo(lui),piu=io.giuste-lui.giuste;
  if(!v)return'Pari in tutto, anche nel tempo. Serve la rivincita.';
  if(io.finale===lui.finale&&!!io.fuori===!!lui.fuori)return`${io.finale?`Stessa cifra, ${E(io.finale)} a testa`:'Zero a testa'}: a parità vince chi risponde più in fretta, e stavolta ${vinto?'sei tu':'è '+nome}.`;
  if(io.opz&&!io.fuori){const s=senzaOpzione(io),che=io.opz==='call'?'call':'put';if(vinto&&s<lui.finale)return`Ha deciso la ${che}: senza, chiudevi a ${E(s)} e vinceva ${nome}.`;if(!vinto&&s>lui.finale)return`Il premio della ${che} ti è costato la vittoria: senza, chiudevi a ${E(s)}.`}
  if(lui.opz&&!lui.fuori){const s=senzaOpzione(lui),che=lui.opz==='call'?'call':'put';if(!vinto&&s<io.finale)return`Ha deciso la ${che} di ${nome}: senza, chiudeva a ${E(s)} e vincevi tu.`}
  if(io.fuori)return`Due volte a zero: ${alla(mio.n)} ${mio.leva?'la leva non ti ha lasciato niente':'avevi investito il '+mio.quota+'%'}. Chi rischia tutto deve indovinare sempre.`;
  if(lui.fuori)return`${nome} è finito a zero due volte${lui.mosse.filter(m=>m.zero).every(m=>m.leva)?', sempre con la leva':': rischiava sempre tanto'}. A te è bastato restare in piedi.`;
  if(!vinto&&piu>0){if(mio?.zero)return`Hai risposto meglio tu, ma ${mio.leva?'con la leva '+alla(mio.n):alla(mio.n)+', investendo il '+mio.quota+'%,'} hai perso tutto.`;
    if(media(io)<media(lui)-12)return`Hai risposto meglio tu, ma hai investito poco: in media il ${media(io)}%, ${nome} il ${media(lui)}%.`;
    // chi non sbaglia mai non ha nessun colpo da raccontare
    if(!mio)return`Nove su nove: hai risposto meglio tu. Ma ${nome} ha rischiato di più, e stavolta gli è andata bene.`;
    return`Hai risposto meglio tu, ma ${alla(mio.n)} hai perso ${E(mio.prima-mio.dopo)} in un colpo solo.`}
  if(vinto&&piu<0)return suo?`${nome} ha indovinato più di te, ma ${alla(suo.n)} ha perso ${E(suo.prima-suo.dopo)}${suo.leva?' con la leva':''}. Contava anche quanto rischiare.`:`${nome} ha indovinato più di te, ma ha investito poco: in media il ${media(lui)}%.`;
  if(piu===0&&vinto&&suo?.zero)return`Stesse risposte giuste, ${io.giuste} a testa. Ma ${alla(suo.n)} ${nome} aveva investito il ${suo.quota}%${suo.leva?' con la leva':''}, e ha perso tutto.`;
  if(piu===0)return vinto?`Stesse risposte giuste, ${io.giuste} a testa. Hai vinto perché hai scelto meglio quanto investire.`:`Stesse risposte giuste, ${io.giuste} a testa. ${mio&&(mio.prima-mio.dopo)>io.finale*.5?'Ha pesato '+la(mio.n)+': lì hai perso '+E(mio.prima-mio.dopo)+'.':nome+' ha scelto meglio quanto investire.'}`;
  if(vinto)return`${io.giuste===1?'1 risposta giusta':io.giuste+' risposte giuste'} contro ${lui.giuste}, e hai investito in media il ${media(io)}%: abbastanza da far contare quello che sai.`;
  return`${nome} ha risposto meglio, ${lui.giuste} a ${io.giuste}. ${mio?`${Su(la(mio.n))} ti è costata ${E(mio.prima-mio.dopo)}: se hai dubbi, investi meno.`:''}`}
if(typeof module!=='undefined')module.exports={punti,soldi,REGOLE,resaSolo,sali,pieno,premioCopertura,conto,OPZIONI,premio,paga,giocatore,bloccoDi,puoLeva,compra,risolvi,chiudi,vincitore,RALLY,sceglieRally,racconto,ORD};
