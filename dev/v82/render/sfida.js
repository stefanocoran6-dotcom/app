// Le stime sono interi da 0 a 100. Il link contiene solo domanda, istante,
// identificativo casuale e una o due stime. I risultati restano sul telefono.
const quesitiStima95=[
 {q:'100 € in un cassetto. Quanti caffè compri tra vent’anni?',nota:'Oggi un caffè costa 1 €. Tra vent’anni costa 2 €.',u:'caffè',v:50,perche:'Con 100 € compri 50 caffè da 2 €. Se i prezzi raddoppiano, gli stessi soldi comprano la metà.'},
 {q:'Un paio di scarpe costa 100 €. Quanto paghi dopo due sconti del 20%?',u:'€',v:64,perche:'Il primo sconto porta il prezzo a 80 €. Il secondo toglie il 20% di 80 €, cioè 16 €. Restano 64 €.'},
 {q:'Un titolo perde il 20%. Di quanto deve salire per recuperare?',u:'%',v:25,perche:'Se da 100 € scendi a 80 €, per recuperare i 20 € persi serve un quarto di 80 €, cioè il 25%.'},
 {q:'Metti via 50 € al 10% annuo per due anni. Quanti euro hai guadagnato?',nota:'Reinvesti gli interessi. Arrotonda all’euro superiore e ignora le imposte.',u:'€',v:11,perche:'Il primo anno guadagni 5 €. Il secondo parti da 55 € e ne guadagni 5,50. In tutto hai guadagnato 10,50 €, cioè 11 € arrotondando in su.'},
 {q:'Spendi 42 € alla settimana per i pranzi. Quanti euro risparmi in quattro settimane se riduci la spesa di un quarto?',u:'€',v:42,perche:'Un quarto di 42 € è 10,50 €. In quattro settimane metti via 42 €, il costo di una settimana intera.'},
 {q:'Un abbonamento costa 8 € al mese o 72 € per un anno. Quanto risparmi in percentuale pagando subito l’anno?',u:'%',v:25,perche:'Dodici rate da 8 € costano 96 €. Pagando 72 € risparmi 24 €, un quarto di 96 €.'},
 {q:'Un biglietto da 40 € aumenta del 50%, poi scende del 30%. Quanto costa alla fine?',u:'€',v:42,perche:'L’aumento porta il biglietto a 60 €. Lo sconto successivo toglie 18 €, perché si applica al prezzo nuovo.'}
];
// per ogni domanda, gli oggetti sul palco
const cosaStima95=[['cassetto','tazza'],['scarpe','offerte'],['montagneRusse','grafico'],['salvadanaio','calendario'],['pizza','barattoli'],['telefono','calendario'],['biglietto','offerte']];
const votoStima95=x=>Number.isInteger(x)&&x>=0&&x<=100;
function leggiStima95(hash,now=Date.now()){
 if(typeof hash!=='string'||hash.length>55)return null;
 const m=/^#stima95=1\.(\d{1,2})\.([a-z0-9]{7,9})\.([a-z0-9]{1,7})\.(\d{1,3})(?:\.(\d{1,3}))?$/.exec(hash);
 if(!m)return null;
 const i=+m[1],t=parseInt(m[2],36),a=+m[4],b=m[5]===undefined?null:+m[5];
 if(!quesitiStima95[i]||!votoStima95(a)||(b!=null&&!votoStima95(b))||t>now+300000)return null;
 const id=hash.split('.').slice(0,5).join('.');
 return {id,i,t,a,b,scaduta:now-t>=2*DAY};
}
function idStima95(i,a){
 const seme=Math.floor(Math.random()*4294967296).toString(36);
 return '#stima95=1.'+i+'.'+Date.now().toString(36)+'.'+seme+'.'+a;
}
function storicoStime95(s){
 const storico=s.stime95?.partite;
 if(!Array.isArray(storico))return [];
 return storico.slice(0,24).flatMap(p=>{
  const r=leggiStima95(p?.hash);
  return r&&typeof p.invio==='boolean'?[{...r,invio:p.invio}]:[];
 });
}
function registraStima95(g,giocata){
 s2set(s=>{
  const vecchie=storicoStime95(s).filter(a=>a.id!==g.id);
  const partite=[g,...vecchie].slice(0,24).map(p=>({hash:p.id+(p.b==null?'':'.'+p.b),invio:p.invio}));
  const stime95={...s.stime95,partite};
  if(giocata){stime95.giorno=dayKey();stime95.indice=g.i}
  const caffe=giocata&&g.i===0&&!s.caffe95?{caffe95:{stima:g.invio?g.a:g.b,conclusa:true,invito:true}}:{};
  return {stime95,...caffe};
 });
}
function inizioSfida95(s,hash){
 const storia=storicoStime95(s);
 if(hash){
  const inv=leggiStima95(hash);
  if(!inv)return {errore:'Questo link è incompleto o non valido.'};
  const mia=storia.find(g=>g.id===inv.id);
  if(inv.b!=null)return {...inv,invio:mia?.invio??null};
  if(mia?.b!=null)return mia;
  if(inv.scaduta)return {errore:'Questa sfida è scaduta. Gli inviti durano 48 ore.'};
  return mia||{...inv,invio:false};
 }
 const oggi=s.stime95?.giorno===dayKey();
 if(oggi&&storia.length&&!storia[0].scaduta)return storia[0];
 if(!storia.length&&votoStima95(s.caffe95?.stima)&&!s.caffe95.invito&&s.caffe95.giorno===dayKey()){
  return {...leggiStima95(idStima95(0,s.caffe95.stima)),invio:true,iniziale:true};
 }
 return {i:storia.length?(storia[0].i+1)%quesitiStima95.length:0,invio:true};
}
function confrontoStima95(a,b,v){
 const da=Math.abs(a-v),db=Math.abs(b-v);
 return da===db?0:da<db?1:-1;
}
function EsitoStima95({g}){
 const q=quesitiStima95[g.i],prima=g.invio===null?'Prima stima':g.invio?'Tu':'Amico',seconda=g.invio===null?'Seconda stima':g.invio?'Amico':'Tu';
 const vincitore=confrontoStima95(g.a,g.b,q.v);
 const titolo=!vincitore?'Pareggio!':g.invio===null?(vincitore===1?'Vince la prima stima':'Vince la seconda stima'):(vincitore===1)===g.invio?'Hai vinto!':'Vince il tuo amico';
 return html`<section class="esitoS95">
  <h2>${titolo}</h2>
  <div class="votiS95"><b>${prima} · ${g.a}</b><b>${seconda} · ${g.b}</b></div>
  <div class="asseS95" aria-hidden="true">
   <i style=${{left:g.a+'%'}}></i><i style=${{left:g.b+'%'}}></i><i style=${{left:q.v+'%'}}></i>
  </div>
  <div class="contoS95">Risposta esatta · ${q.v} ${q.u}</div>
  <p>${q.perche}</p>
 </section>`;
}
function CondividiStima95({g}){
 const [esito,dillo]=useState(''),[manuale,mostra]=useState(false);
 const risposta=g.b!=null;
 const url=casaApp()+g.id+(risposta?'.'+g.b:'');
 const titolo=risposta?'Guarda il risultato su Centcraft':'Ti sfido in dieci secondi su Centcraft';
 async function invia(copia){
  mostra(false);dillo('');
  if(!risposta&&Date.now()-g.t>=2*DAY){dillo('Invito scaduto. Avvia un’altra stima.');return}
  if(!copia&&navigator.share){
   try{await navigator.share({title:'Centcraft',text:titolo,url});return}
   catch(e){if(e?.name==='AbortError')return}
  }
  try{await navigator.clipboard.writeText(url);dillo('Link copiato. Incollalo nella chat con il tuo amico.')}
  catch{mostra(true);dillo('Seleziona e copia il link qui sotto.')}
 }
 return html`<div class="condividiS95">
  <p>${risposta?'Rimanda il risultato al tuo amico per fargli vedere il confronto.':'Chi apre il link gioca subito, senza account. Vince chi si avvicina di più. Il link dura 48 ore.'}</p>
  <button type="button" class="azioneS95" onClick=${()=>invia(false)}>${PathIco('M3 11 21 3 13 21l-2-8-8-2Zm8 2L21 3',20)} ${risposta?'Invia il risultato':'Manda la sfida'}</button>
  <button type="button" class="copiaS95" onClick=${()=>invia(true)}>Copia link</button>
  ${esito&&html`<p role="status">${esito}</p>`}
  ${manuale&&html`<input readOnly aria-label="Link da copiare" value=${url} onFocus=${e=>e.target.select()}/>`}
 </div>`;
}
function CartaStima95({q,i,valore,W}){
 return html`<div class="cartaS95">
  <div class="testoS95"><h2>${q.q}</h2>
   ${valore!=null&&html`<div class="adesivoS95"><small>Io ho detto</small>${valore}</div>`}</div>
  ${q.nota&&html`<p>${q.nota}</p>`}
  <div class="scenaS95" aria-hidden="true">
   ${cosaStima95[i].map(n=>html`<${Ogg100} key=${n} n=${n} alto=${120}/>`)}
   <${Rally100} W=${W} posa="indica" alto=${96}/>
  </div>
 </div>`;
}
function TempoStima95({u,conferma}){
 const [valore,cambia]=useState(40),[tempo,conta]=useState(10000);
 const fine=useRef(Date.now()+10000),ultima=useRef(null),stop=useRef(false);
 function termina(manuale=false){
  if(stop.current)return;
  stop.current=true;
  conferma(manuale&&Date.now()<fine.current?valore:ultima.current);
 }
 useEffect(()=>{
  const tick=()=>{const t=fine.current-Date.now();if(t<=0)termina();else conta(t)};
  const id=setInterval(tick,100);
  document.addEventListener('visibilitychange',tick);
  return ()=>{clearInterval(id);document.removeEventListener('visibilitychange',tick)};
 },[]);
 function imposta(x){
  if(Date.now()>=fine.current)return termina();
  ultima.current=clamp(x,0,100);cambia(ultima.current);
 }
 return html`<section class="tempoS95">
   <div class="tempoTitoloS95"><span>La tua stima</span><strong>${Math.ceil(tempo/1000)} s</strong></div>
   <div class="lineaS95"><span style=${{width:tempo/100+'%'}}></span></div>
   <output>${valore} ${u}</output>
   <div class="cursoreS95">
    <button aria-label="Diminuisci" onClick=${()=>imposta(valore-1)}>−</button>
    <input type="range" min="0" max="100" step="1" value=${valore} aria-label="La tua stima" aria-valuetext=${valore+' '+u} onChange=${e=>imposta(+e.target.value)}/>
    <button aria-label="Aumenta" onClick=${()=>imposta(valore+1)}>+</button>
   </div>
   <button type="button" class="azioneS95" onClick=${()=>termina(true)}>Conferma la stima</button>
   <p>Allo scadere conta l’ultimo valore scelto.</p>
 </section>`;
}
function Sfida95({nav,hash}){
 const W=usaPosto100('allenati'),s=useS2(),[g,cambia]=useState(()=>inizioSfida95(s,hash));
 const [fase,vai]=useState('pronto'),sc=useRef(null);
 const q=quesitiStima95[g.i],finita=g.b!=null,giocata=finita||g.invio&&g.id;
 const ultima=storicoStime95(s).find(p=>p.b!=null&&p.id!==g.id&&(p.i!==g.i||giocata));
 useEffect(()=>{
  if(!g.id)return;
  if(g.iniziale)registraStima95(g,true);
  else if(hash&&g.invio===true&&finita)registraStima95(g,false);
 },[g.id,g.b]);
 useEffect(()=>{if(sc.current)sc.current.scrollTop=0},[g.id,g.i,g.b,fase]);
 function conferma(stima){
  if(g.id&&Date.now()-g.t>=2*DAY){cambia({errore:'Questo invito è scaduto.'});vai('pronto');return}
  if(stima==null){vai('scaduto');return}
  const risultato=g.invio?{...leggiStima95(idStima95(g.i,stima)),invio:true}:{...g,b:stima};
  registraStima95(risultato,true);cambia(risultato);vai('pronto');
 }
 function rivincita(){
  cambia({i:((g.i??-1)+1)%quesitiStima95.length,invio:true});
  vai('pronto');
 }
 const titolo=g.errore?'Invito non disponibile':finita?'Ecco il risultato':g.invio?'Sfida un amico in dieci secondi':'Hai dieci secondi per rispondere';
 const valore=g.invio===true?g.a:g.invio===false?g.b:null;
 return html`<div class=${classe100('o-scr stimaS95',W)} style=${vesti100(W)}><div ref=${sc} class="o-scroll"><div class="foglioS95">
  <header><${Cielo100} W=${W}/><div><${IBtn} d=${D_X} onClick=${nav.back} label="Chiudi"/><b>Stima del giorno</b></div>
   <h1>${titolo}</h1>
  </header>
  <div class="corpoS95">
   ${g.errore?html`<p role="alert">${g.errore}</p><button class="azioneS95" onClick=${rivincita}>Prova una stima</button>`:html`
    <${CartaStima95} q=${q} i=${g.i} valore=${valore} W=${W}/>
    ${fase==='gioca'?html`<${TempoStima95} u=${q.u} conferma=${conferma}/>`:giocata?html`
     ${finita?html`<${EsitoStima95} g=${g}/>`:html`<div class="soloS95">
      <strong>Risposta esatta · ${q.v} ${q.u}</strong>
      <p>${q.perche}</p>
     </div>`}
     ${(!finita||g.invio===false)&&html`<${CondividiStima95} key=${g.id} g=${g}/>`}
     <button type="button" class="azioneS95 altraS95" onClick=${rivincita}>${finita?'Rivincita':'Nuova stima'}</button>
    `:html`
     ${fase==='scaduto'&&html`<p role="status">Tempo scaduto. Nessuna stima registrata.</p>`}
     <button type="button" class="azioneS95 viaS95" onClick=${()=>vai('gioca')}>${fase==='scaduto'?'Riprova':'Fai la tua stima'} · 10 s ${Ico(ChevronRight,18)}</button>
     <p>${g.invio?'Puoi giocare anche da solo. Dopo la risposta decidi se mandare la sfida.':'Vince chi si avvicina di più. Dopo la stima vedrai entrambe le risposte.'}</p>
    `}
    ${ultima&&fase!=='gioca'&&!finita&&html`<section class="ultimaS95">
     <h2>Ultima sfida</h2><p>${quesitiStima95[ultima.i].q}</p>
     <${EsitoStima95} g=${ultima}/>
    </section>`}
   `}
   ${hash&&fase!=='gioca'&&html`<button class="copiaS95" type="button" onClick=${nav.back}>Vai a Centcraft</button>`}
  </div>
 </div></div></div>`;
}
export function InvitoStima95({hash,chiudi}){
 ordInjectCss();useOrdFit();
 return html`<div class="o-app"><${Sfida95} hash=${hash} nav=${{back:chiudi}}/></div>`;
}
