// La strada: la schermata iniziale. Ogni capitolo è un posto, con lo stesso fondale, lo stesso edificio e lo stesso Rally che si ritrovano nella lezione.
// Si scorre col dito da un posto all'altro: il paesaggio sfuma, gli edifici scorrono, Rally cammina e si cambia il costume.
// La città è un disegno da colorare: ogni lezione finita dà colore al suo edificio. Quando le lezioni sono tutte fatte, la prova del capitolo lo inaugura.
import {mondo,dipinto,ritratto,cartolina,sagoma,pronto,colora,rally,aria} from './mondi.js';
import {oggetto} from './oggetti.js';
import {QUARTIERI,MAPPA} from './mappa.js';
// le cinque città della mappa: le aree dell'app con il nome che si legge
export const CITTA={basi:'Basi',mercati:'Mercati',aziende:'Aziende',portafoglio:'Portafoglio',economia:'Economia e regole'};
export const h=(tag,attr={},...figli)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attr)){if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
  e.append(...figli.flat(3).filter(x=>x!=null&&x!==false));return e};
export const raw=(s,classe='')=>{const e=h('span',{class:classe});e.innerHTML=s;return e};
const D={mappa:'M9 4L3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20',va:'M5 12h14M13 6l6 6-6 6',ok:'M5 12.500l4.500 4.500L19 7.500',giu:'M6 9l6 6 6-6',dx:'M9 5l7 7-7 7',sx:'M15 5l-7 7 7 7',fiamma:'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-10z',lente:'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16 16l5 5',giro:'M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500'};
export const ico=(k,q=22,p=2.6)=>`<svg viewBox="0 0 24 24" width="${q}" height="${q}" fill="none" stroke="currentColor" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${D[k]}"/></svg>`;
const calma=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* lavori a fette: uno per fotogramma, quando il disegno a schermo è già partito. Quello che serve dopo si prepara così, e chi scorre non se ne accorge.
   Un lavoro può restituire il suo seguito, che va fatto subito dopo */
export const aFette=()=>{let coda=[],t=0,r=0;
  const avanti=()=>{if(!t&&!r&&coda.length)r=requestAnimationFrame(()=>{r=0;t=setTimeout(gira)})},gira=()=>{t=0;const x=coda.shift();if(!x)return;const poi=x[1]();if(typeof poi==='function')coda.unshift([x[0],poi]);avanti()};
  return{metti(k,f){coda=coda.filter(x=>x[0]!==k);coda.push([k,f]);avanti()},togli(k){coda=coda.filter(x=>x[0]!==k)},svuota(){coda=[];clearTimeout(t);cancelAnimationFrame(r);t=r=0}}};
export const veste=(e,W)=>{for(const[k,v]of Object.entries({'--scritta':'#121b2f','--scritta-piano':'#4b5670',...W.css}))if(!/trama|cornice|pollice/.test(k))e.style.setProperty(k,v);e.classList.toggle('notte',!!W.notte)};

/* ---- le cose che si toccano ---- */
export const TIPO={Lezione:'libro',Laboratorio:'microscopio',Simulatore:'pc',Esperimento:'dadi','Caso pratico':'lente','Trova l’errore':'lente',Verifica:'cronometro','Prova scritta':'contratto',Calcolo:'grafico','Sfida sul grafico':'grafico','Scheda e due prove':'polizza',Decisione:'bivio',Confronto:'bilancia','Trova il valore':'bersaglio'};
const figura=(r,W,alto)=>oggetto(r.o?.[0]??(r.tipo==='Lezione'&&W.insegna||TIPO[r.tipo]||'libro'),alto);
const minuti=m=>m===1?'1 minuto':`${m} minuti`;

export function strada(ospite,{leggi,azioni}){
  const radice=ospite.shadowRoot;let S=leggi(),cap=S.cap,qui=0,p=0,larga=0,passo=270,minima=112,vivo=true,mostra=null,timer=[];
  const fondi=new Map(),posti=[],fogli=[];
  const cielo=h('div',{class:'cielo','aria-hidden':'true'}),via=h('div',{class:'via','aria-hidden':'true'}),fila=h('div',{class:'fila'}),omino=h('div',{class:'omino'}),fumetto=h('p',{class:'fumetto',role:'status',hidden:true});
  via.append(fila,omino);
  const giro=h('div',{class:'giro',role:'group','aria-label':'I capitoli del corso, uno accanto all’altro',onscroll:()=>scorre()});
  const tacche=h('span',{class:'tacche','aria-hidden':'true'}),conta=h('b',{class:'conta'}),serie=h('button',{type:'button',class:'tasto fuoco',onclick:()=>oggi()});
  const testata=h('header',{class:'testata'},h('button',{type:'button',class:'tasto','aria-label':'La mappa: le Basi e le altre città',onclick:()=>azioni.citta()},raw(ico('mappa',23,2.3))),
    h('button',{type:'button',class:'dove',onclick:()=>elenco()},tacche,conta),serie);
  const prima=h('button',{type:'button',class:'freccia sx','aria-label':'Capitolo prima',onclick:()=>vai(qui-1)},raw(ico('sx',22,3))),dopo=h('button',{type:'button',class:'freccia dx','aria-label':'Capitolo dopo',onclick:()=>vai(qui+1)},raw(ico('dx',22,3)));
  const tutta=h('div',{class:'st'},cielo,via,giro,prima,dopo,testata,fumetto);
  radice.querySelector('.st')?.remove();radice.append(tutta);
  const W=i=>mondo(S.k,cap[i].n);

  /* ---- quanto è colorato un posto ---- */
  const fatte=c=>c.righe.filter(r=>r.fatta).length,quota=c=>c.righe.length?Math.min(1,fatte(c)/c.righe.length):1,finito=c=>c.righe.length&&fatte(c)===c.righe.length&&c.tetto!=='pronto';
  // il colore arriva in cima solo quando il capitolo è finito davvero, prova compresa
  const colore=c=>finito(c)?1:quota(c)*.92,casa=(i,q=colore(cap[i]),vivo)=>{const w=W(i);return(vivo?dipinto:ritratto)(w.edificio,q,{alto:200,titolo:w.nome})};
  // si disegnano solo i palazzi che si stanno per vedere
  const posa=j=>{if(!posti[j].firstChild)posti[j].innerHTML=casa(j)},vicini=(r=2)=>posti.forEach((e,j)=>{const d=Math.abs(j-qui);if(d<=r)posa(j);else if(d>4&&e.firstChild)e.replaceChildren()});
  // quello che servirà dopo si prepara quando il dito si è fermato, non mentre si scorre
  let quieto;const fette=aFette(),prepara=(ms=160)=>{clearTimeout(quieto);fette.svuota();quieto=setTimeout(()=>{if(!vivo)return;
    for(const j of[qui+1,qui-1])if(cap[j]){fette.metti('casa'+j,()=>{posa(j)});fette.metti('fondo'+j,()=>{if(!fondi.has(j)){fondo(j);muovi()}});fette.metti('foglio'+j,()=>{riempi(j)})}
    fette.metti('vicini',()=>{vicini()});
    // e intanto si preparano le ricette dei palazzi della mappa, quelli delle strade qui intorno
    const K=Object.keys(QUARTIERI),i=K.indexOf(S.k);for(const k of[S.k,...K.slice(Math.max(0,i-1),i+4)])for(let n=1;n<=(MAPPA[k]?.length??0);n++)fette.metti(k+n,()=>{pronto(mondo(k,n).edificio)})},ms)};

  /* ---- misure: il pavimento del fondale è a 42 su 380 dal basso, e tutto ci poggia sopra ---- */
  function misura(){
    const w=tutta.clientWidth,a=tutta.clientHeight;if(!w||!a)return;larga=w;tutta.style.setProperty('--mezzo',w/2+'px');
    // la scena è alta quanto serve al titolo più lungo della strada: l'edificio gli sta sempre sotto
    minima=a<620?84:112;const riga=h('h1'),metro=h('div',{class:'cap metro','aria-hidden':'true'},h('div',{class:'testa'},h('p',{class:'luogo'},'A'),riga));tutta.append(metro);
    const basso=Math.max(...cap.map(c=>{riga.textContent=c.q;return riga.offsetTop+riga.offsetHeight}));metro.remove();
    let H=Math.max(270,Math.min(a*(a<620?.455:.47),470)),k=Math.max(w/393,H/380);H=Math.round(Math.max(H,basso+42*k+minima+2));k=Math.max(k,H/380);passo=Math.max(236,Math.min(w*.68,420));
    tutta.style.setProperty('--h',H+'px');tutta.style.setProperty('--pav',(42*k).toFixed(1)+'px');tutta.style.setProperty('--passo',passo+'px');tutta.style.setProperty('--centro',Math.round(w/2-Math.min(w*.13,70))+'px');
    giro.scrollLeft=qui*w;p=qui;fogli.forEach((f,n)=>f.dataset.pieno&&proporziona(n));muovi()}

  /* ---- il paesaggio: due fondali alla volta, quello dopo sfuma sopra quello prima ---- */
  function fondo(i){if(!fondi.has(i)){const w=W(i),f=h('div',{class:'f'});f.style.background=w.css['--tinta'];f.innerHTML=w.fondale()+aria(w);fondi.set(i,f);cielo.append(f)}return fondi.get(i)}
  function muovi(){
    const i=Math.max(0,Math.min(cap.length-1,Math.floor(p))),f=Math.min(1,Math.max(0,p-i));
    for(const[j,e]of fondi)if(Math.abs(j-p)>2){e.remove();fondi.delete(j)}
    const a=fondo(i);a.style.opacity=1;a.style.zIndex=0;a.style.transform=`translate3d(${-f*36}px,0,0)`;
    if(f>0&&i+1<cap.length){const b=fondo(i+1);b.style.opacity=f<.02?0:Math.min(1,f*1.25-.12);b.style.zIndex=1;b.style.transform=`translate3d(${(1-f)*36}px,0,0)`}
    for(const[j,e]of fondi){const si=j===i||f>0&&j===i+1;if(!si)e.style.opacity=0;e.style.visibility=si?'':'hidden'}
    fila.style.transform=`translate3d(${-p*passo}px,0,0)`;
    posti.forEach((e,j)=>{const d=Math.min(1,Math.abs(j-p));e.style.transform=`translate3d(-50%,0,0) scale(${(1-.2*d).toFixed(3)})`;e.style.opacity=(1-.18*d).toFixed(2)})}
  let fermo;function scorre(){
    if(!larga)return;const x=giro.scrollLeft/larga,avanti=x>p;if(Math.abs(x-p)<.0005)return;p=x;requestAnimationFrame(muovi);
    omino.classList.add('cammina');omino.classList.toggle('indietro',!avanti);clearTimeout(fermo);fermo=setTimeout(()=>{omino.classList.remove('cammina','indietro');azioni.qui?.(S.k,cap[qui].n)},140);
    const n=Math.max(0,Math.min(cap.length-1,Math.round(x))),verso=avanti?Math.ceil(x):Math.floor(x);if(cap[verso]){riempi(verso);posa(verso)}if(n!==qui)arriva(n);prepara()}
  function arriva(n,subito){
    qui=n;const w=W(n),c=cap[n];veste(tutta,w);azioni.tinta?.(w.css['--tinta'],w.css['--foglio']);fumetto.hidden=true;
    riempi(n);vicini(1);prepara(subito?60:160);
    omino.innerHTML=(subito?'':'<span class="sbuffo" aria-hidden="true"></span>')+rally(c.righe.length&&fatte(c)===c.righe.length?'giusto':subito?'saluta':'calmo',w.costume,120);
    omino.dataset.n=n;proporziona(n);segna();prima.hidden=n===0;dopo.hidden=n===cap.length-1;
    fogli.forEach((s,j)=>{s.inert=j!==n;if(j!==n)s.scrollTop=0});alza()}
  function segna(){
    tacche.replaceChildren(...cap.map((c,j)=>h('i',{class:(finito(c)?'fatta':'')+(j===qui?' qui':'')},quota(c)>0&&!finito(c)&&(()=>{const e=h('u');e.style.width=quota(c)*100+'%';return e})())));
    conta.textContent=`Capitolo ${cap[qui].n} di ${cap.length}`;testata.querySelector('.dove').setAttribute('aria-label',`Capitolo ${cap[qui].n} di ${cap.length}, ${S.titolo}. Vedi tutti i capitoli`);
    serie.replaceChildren(raw(ico('fiamma',21,2.3)),h('b',{},S.serie));serie.setAttribute('aria-label',S.serie===1?'1 giorno di fila':S.serie+' giorni di fila')}

  /* ---- il foglio: la prossima cosa da fare, poi tutto il capitolo ---- */
  const riga=(r,i,w,adesso)=>{const st=r.fatta?'fatta':r===adesso?'ora':'';
    return h('li',{class:st},h('button',{type:'button',class:'riga',onclick:()=>azioni.entra(S.k,r.id)},raw(figura(r,w,44),'ogg'),h('span',{class:'testo'},h('b',{},r.t),h('small',{},r.fatta&&r.adesso?r.adesso:[r.tipo&&r.tipo!=='Lezione'?r.tipo:'',r.min?minuti(r.min):''].filter(Boolean).join(' · '))),
      h('span',{class:'stato','aria-label':r.fatta?(r.fioca?'Da ripassare':'Fatta'):'Da fare'},r.fatta?raw(ico(r.fioca?'giro':'ok',18,3.2)):String(i+1))))};
  const speciale=(o,t,x,f,classe='')=>h('button',{type:'button',class:'riga '+classe,onclick:f},raw(oggetto(o,44),'ogg'),h('span',{class:'testo'},h('b',{},t),h('small',{},x)),h('span',{class:'stato va'},raw(ico('va',18,3))));
  function riempi(n,ancora){
    const s=fogli[n];if(s.dataset.pieno&&!ancora)return;s.dataset.pieno=1;const c=cap[n],w=W(n);veste(s,w);
    const ora=c.righe.find(r=>r.id===S.prossima&&!r.fatta)??c.righe.find(r=>!r.fatta),tot=c.righe.length,k=ora?c.righe.indexOf(ora)+1:0,pronta=c.tetto==='pronto',altri=cap.slice(n+1).concat(cap.slice(0,n)).find(x=>!finito(x));
    const carta=ora?h('button',{type:'button',class:'adesso',onclick:()=>azioni.entra(S.k,ora.id)},h('span',{class:'quadro'},raw(figura(ora,w,78),'ogg grande')),
        h('span',{class:'testo'},h('small',{},[ora.tipo&&ora.tipo!=='Lezione'?ora.tipo:`${c.nuovo?'Lezione ':''}${k} di ${tot}`,ora.meta?'sei a metà':ora.min&&minuti(ora.min)].filter(Boolean).join(' · ')),h('b',{},ora.t)),h('span',{class:'cta'},ora.meta?'Riprendi':fatte(c)||S.meta===ora.id?'Continua':'Comincia',raw(ico('va',21,3))))
      :pronta?h('button',{type:'button',class:'adesso prova',onclick:()=>azioni.tetto(S.k,c.n)},h('span',{class:'quadro'},raw(oggetto('bandiera',78),'ogg grande')),h('span',{class:'testo'},h('small',{},'La prova del capitolo'),h('b',{},'Cinque domande per inaugurare questo posto')),h('span',{class:'cta'},'Inaugura',raw(ico('va',21,3))))
      :h('div',{class:'adesso finita'},h('span',{class:'quadro'},raw(rally('festeggia',null,84))),h('span',{class:'testo'},h('small',{},'Capitolo finito'),h('b',{},altri?'Questo posto è tuo. Andiamo al prossimo?':'Questa strada è tutta a colori!')),
        h('button',{type:'button',class:'cta',onclick:()=>altri?vai(indice(altri.n)):S.dopo?azioni.strada(S.dopo.k):azioni.citta()},altri?'Al prossimo posto':S.dopo?S.dopo.t:'Scegli un’altra strada',raw(ico('va',21,3))));
    const O=S.oggi,E=c.extra??{},P=Object.values(c.palestra??{}).filter(v=>v.s).length,Q=Math.min(E.domande??0,c.caso?.n??0),altre=c.altre??[],voti=c.appello?.prove??[],V=Math.max(0,...voti.map(p=>p.v+(p.l??0)));
    s.replaceChildren(h('div',{class:'testa',onclick:e=>tocca(e)},h('div',{class:'posto-l'},h('p',{class:'luogo'},CITTA[S.area]?`${CITTA[S.area].split(' ')[0]} · ${S.titolo}`:S.titolo),c.uni&&h('span',{class:'livello'},'Livello università')),h('h1',{},c.q)),
      h('div',{class:'foglio'},h('div',{class:'dentro'},carta,
        c.uni&&h('button',{type:'button',class:'riga pezzo uni',onclick:()=>azioni.strada(c.uni.k,c.uni.n)},raw(oggetto('scala',44),'ogg'),h('span',{class:'testo'},h('b',{},'Parti da zero?'),h('small',{},`Prima fai «${c.uni.q}», poi torna qui.`)),h('span',{class:'stato va'},raw(ico('va',18,3)))),
        h('h2',{},'In questo capitolo'),h('ol',{class:'righe'},c.righe.map((r,i)=>riga(r,i,w,ora))),
        c.tetto==='no'&&h('div',{class:'riga chiusa'},raw(oggetto('bandiera',44),'ogg'),h('span',{class:'testo'},h('b',{},'La prova del capitolo'),h('small',{},'Si apre quando hai finito le lezioni')),h('span',{class:'stato'},'')),
        c.su&&h('h2',{},'Fino all’esame'),
        c.su&&h('button',{type:'button',class:'riga pezzo uni',onclick:()=>azioni.strada(c.su.k,c.su.n)},raw(oggetto('cappelloLaurea',44),'ogg'),h('span',{class:'testo'},h('b',{},c.su.q),h('small',{},`Livello università · ${c.su.lezioni} lezioni, con l’appello`)),h('span',{class:'stato va'},raw(ico('va',18,3)))),
        h('section',{class:'oggi'},h('h2',{},'Oggi'),h('p',{},O.minuti>=O.meta?'Hai già studiato '+minuti(O.minuti)+': obiettivo raggiunto.':O.minuti?`${minuti(O.minuti)} su ${O.meta}.`:`Bastano ${minuti(O.meta)}.`,c.uni&&' Puoi fermarti a metà lezione: riprendi da lì.',' ',S.serie>1?`Sono ${S.serie} giorni di fila.`:''),
          (O.fioche.length||O.ripasso)&&speciale('clessidra',O.fioche.length===1?'Una lezione da ripassare':O.fioche.length?`${O.fioche.length} lezioni da ripassare`:'Il ripasso di oggi','Poche domande, prima di dimenticare',()=>azioni.ripassa(O.fioche),'pezzo'),
          O.posta&&speciale('raccomandata','La domanda di oggi','Un minuto, a occhio',()=>azioni.posta(),'pezzo')),
        (altre.length||c.extra)&&h('h2',{},E.appello?'Prepara l’esame':'Per allenarti ancora'),
        (altre.length||c.extra)&&h('div',{class:'righe'},
          E.stampi&&speciale('cronometro','La palestra',P?`${P} esercizi su ${E.stampi} fatti da solo`:`${E.stampi} esercizi con numeri sempre nuovi`,()=>azioni.allena(S.k,c.n,'palestra')),
          E.caso&&speciale('contratto',E.caso,Q===E.domande?'Il caso: finito':Q?`Il caso: ${Q} domande su ${E.domande}`:'Il caso: un foglio da smontare',()=>azioni.allena(S.k,c.n,'caso')),
          E.appello&&speciale('pagella','L’appello',c.appello?.corso?'Hai un compito a metà':V>30?'Il tuo voto: 30 e lode':V>=18?`Il tuo voto: ${V}`:V?`Per passare serve 18, l’ultima volta ${voti.at(-1).v}`:'Un compito d’esame, con il voto in trentesimi',()=>azioni.allena(S.k,c.n,'appello')),
          !E.appello&&altre.map((r,i)=>riga(r,i,w))),
        E.appello&&altre.length>0&&h('h2',{},'Per allenarti ancora'),E.appello&&altre.length>0&&h('div',{class:'righe'},altre.map((r,i)=>riga(r,i,w))),
        c.sai?.length?h('div',{class:'sai'},h('h2',{},'Alla fine sai'),h('ul',{},c.sai.map(x=>h('li',{},raw(ico('ok',18,3.2)),h('span',{},x))))):null,
        E.leggi?.length?h('details',{class:'sai'},h('summary',{},'Per continuare a leggere'),E.leggi.map(([t,dove,che,u])=>h('a',{href:u,target:'_blank',rel:'noopener noreferrer'},h('b',{},t),h('span',{},che),h('small',{},dove)))):null,
        !c.nuovo&&h('button',{type:'button',class:'filo',onclick:()=>azioni.scheda(S.k,c.n)},'Programma del capitolo e altri casi'),
        h('button',{type:'button',class:'cartolina',onclick:()=>azioni.citta()},cartoline(),h('span',{class:'testo'},h('b',{},'La mappa'),h('small',{},'Le Basi e le altre quattro città')),h('span',{class:'stato va'},raw(ico('va',18,3)))))));
    s.onscroll=()=>n===qui&&alza();proporziona(n)}
  function proporziona(n){
    const t=fogli[n]?.querySelector('h1');if(!t||!larga)return;const st=getComputedStyle(tutta),H=parseFloat(st.getPropertyValue('--h')),libero=H-parseFloat(st.getPropertyValue('--pav'))+8-(t.offsetTop+t.offsetHeight)-10;
    const a=Math.max(minima,Math.min(libero,larga<700?H*.62:H*.72));posti[n].style.setProperty('--alto',a+'px');if(n===qui)omino.style.setProperty('--alto',Math.max(92,Math.min(a*.64,170))+'px')}
  // la fiamma porta alle cose di oggi
  function oggi(){const s=fogli[qui],o=s.querySelector('.oggi');s.scrollTo({top:o.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-testata.offsetHeight-14,behavior:calma()?'instant':'smooth'})}
  // un assaggio degli altri quartieri, come cartoline
  const cartoline=()=>h('span',{class:'mazzo','aria-hidden':'true'},[['Az1',1],['Ob1',2],['De2',2]].map(([k,n])=>{const w=mondo(k,n),e=h('i',{});e.style.background=w.css['--tinta'];e.innerHTML=ritratto(w.edificio,1,{alto:62});return e}));

  /* ---- la scena segue il foglio a metà velocità, e la testata prende il colore quando il foglio le arriva sotto ---- */
  function alza(){const y=fogli[qui]?.scrollTop??0;tutta.style.setProperty('--sy',-Math.min(y,600)*.5+'px');tutta.classList.toggle('su',y>parseFloat(tutta.style.getPropertyValue('--h'))-120);if(y>24)fumetto.hidden=true}
  /* si tocca la scena: Rally racconta il posto, l'edificio fa un saltello */
  function tocca(e){const r=tutta.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(x>.93||x<.05)return;
    const c=cap[qui],casa=posti[qui].firstElementChild;casa.classList.remove('salta');void casa.getBoundingClientRect();casa.classList.add('salta');omino.classList.remove('salta');void omino.offsetWidth;omino.classList.add('salta');
    const t=c.storia||c.f;if(!t)return;fumetto.textContent=t;fumetto.hidden=!fumetto.hidden&&fumetto.dataset.n==qui;fumetto.dataset.n=qui;clearTimeout(timer[0]);timer[0]=setTimeout(()=>fumetto.hidden=true,7000)}

  /* ---- tutti i capitoli della strada, come manifesti ---- */
  function elenco(){
    if(mostra)return;const chiudi=()=>{mostra?.remove();mostra=null;testata.querySelector('.dove').focus({preventScroll:true})};
    mostra=h('div',{class:'manifesti',role:'dialog','aria-modal':'true','aria-label':'I capitoli di '+S.titolo,onkeydown:e=>e.key==='Escape'&&chiudi()},
      h('header',{},h('div',{},h('small',{},QUARTIERI[S.k]??S.materia),h('h2',{},S.titolo)),h('button',{type:'button',class:'tasto','aria-label':'Chiudi',onclick:chiudi},raw(ico('giu',24,3)))),
      h('div',{class:'griglia'},cap.map((c,j)=>h('button',{type:'button',class:'manifesto'+(j===qui?' qui':''),onclick:()=>{chiudi();vai(j)}},manifesto(S.k,c.n,colore(c)),h('b',{},c.q),h('small',{},finito(c)?'Finito':`${fatte(c)} di ${c.righe.length}`)))));
    tutta.append(mostra);mostra.querySelector('.tasto').focus({preventScroll:true});mostra.querySelector('.manifesto.qui')?.scrollIntoView({block:'center'})}

  const indice=n=>Math.max(0,cap.findIndex(c=>c.n===n));
  function vai(n){n=Math.max(0,Math.min(cap.length-1,n));giro.scrollTo({left:n*larga,behavior:calma()||Math.abs(n-qui)>3?'instant':'smooth'});if(calma()||Math.abs(n-qui)>3){p=n;arriva(n);muovi()}}
  function monta(){
    cap=S.cap;posti.length=0;fogli.length=0;for(const e of fondi.values())e.remove();fondi.clear();
    fila.replaceChildren(...cap.map((c,j)=>{const e=h('span',{class:'posto'});e.style.left=`calc(var(--centro) + ${j} * var(--passo))`;posti.push(e);return e}));
    giro.replaceChildren(...cap.map((c,j)=>{const s=h('section',{class:'cap','aria-label':`Capitolo ${c.n}: ${c.q}`});fogli.push(s);return s}));
    qui=indice(S.qui);arriva(qui,true);misura()}

  /* ---- si torna da una lezione: il colore sale davanti a te ---- */
  function cresci(n,da){
    const e=posti[n],a=colore(cap[n]),fine=a>=1,w=W(n);if(calma()){e.innerHTML=casa(n);return}
    omino.innerHTML=rally('festeggia',null,120);e.innerHTML=casa(n,Math.min(da,.999),true);e.classList.add('cresce');
    const festa=raw([...Array(16)].map((_,i)=>`<i style="--x:${(i*53)%100}%;--t:${(i*37)%9/12+.5}s;--k:${['#ffda48','#85eabe','#8fc5ff','#ffb4c8','#fff'][i%5]}"></i>`).join(''),'festa');
    timer.push(setTimeout(()=>{if(!vivo)return;via.append(festa);
        colora(e,w.edificio,da,a,{attesa:0,tinte:[w.css['--cta']],fine:async()=>{const nuova=raw(casa(n)).firstElementChild;await Promise.all([...nuova.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));if(!vivo)return;e.classList.remove('cresce');e.querySelector('svg')?.replaceWith(nuova);nuova.classList.add(fine?'salta':'gonfia')}})},420),
      setTimeout(()=>{festa.remove();if(vivo&&omino.dataset.n==n)omino.innerHTML=rally(fine?'giusto':'calmo',W(n).costume,120)},3200))}
  const senza=({qui,...x})=>JSON.stringify(x);
  function aggiorna(){
    const N=leggi(),prima=cap.map(c=>colore(c)),fermo=senza(N)===senza(S),altro=N.k!==S.k||N.cap.length!==cap.length;S=N;cap=N.cap;
    if(altro)return monta();
    const n=indice(S.qui),su=[];if(!fermo){prima.forEach((q,j)=>{const a=colore(cap[j]);if(a>q)su.push([j,q]);else if(a<q&&posti[j].firstChild)posti[j].innerHTML=casa(j)});
      segna();fogli.forEach((s,j)=>{if(s.dataset.pieno)riempi(j,true)})}
    // si guarda crescere il posto da cui si torna
    if(n!==qui){giro.scrollLeft=n*larga;p=n;arriva(n,true);muovi()}
    for(const[j,q]of su)if(j===n)cresci(j,q);else if(posti[j].firstChild)posti[j].innerHTML=casa(j)}
  const tasti=e=>{if(mostra||e.target.closest?.('input,textarea'))return;if(e.key==='ArrowRight')vai(qui+1);else if(e.key==='ArrowLeft')vai(qui-1)};
  const occhio=new ResizeObserver(misura);occhio.observe(tutta);tutta.addEventListener('keydown',tasti);
  monta();
  // dopo la sigla la strada si apre: sale il foglio, spunta l'edificio, arriva Rally
  const entra=()=>{if(calma())return;tutta.classList.add('entra');timer.push(setTimeout(()=>tutta.classList.remove('entra'),1500))};
  return{aggiorna,entra,ferma(){omino.classList.remove('cammina')},corso:()=>S.k,vai,chiudi(){vivo=false;occhio.disconnect();clearTimeout(quieto);fette.svuota();timer.forEach(clearTimeout);tutta.remove()}}}

/* un posto come manifesto: fondale, edificio, Rally. Lo usano la strada e la mappa della città */
export function manifesto(k,c,q=1,costume=true){
  const w=mondo(k,c),e=h('span',{class:'poster'+(w.notte?' notte':''),'aria-hidden':'true'});e.style.background=w.css['--tinta'];
  const m=sagoma(w.edificio),alto=108;e.innerHTML=`<span class="ritratto">${cartolina(w,165,178,[[w.edificio,q,165*.41-m.k*m.l/400*alto]],{alto,base:17})}</span>`+(costume?rally('calmo',w.costume,44):'');return e}
