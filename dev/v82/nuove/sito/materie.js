// La mappa degli argomenti e la pagina di una materia. Sono le due pagine disegnate per Centcraft: qui si toccano, e dicono a che punto sei.
// Mappa: due schede, per materia e per obiettivo. Materia: sette argomenti su una linea, con i capitoli che li spiegano e quello che manca ancora.
import {mondo,ritratto,rally} from './mondi.js';
import {oggetto} from './oggetti.js';
import {h,raw,ico} from './strada.js';
const calma=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const stella='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.600l2.800 6 6.500.8-4.800 4.500 1.250 6.500L12 17.200l-5.750 3.200 1.250-6.500L2.700 9.400l6.500-.8z" fill="#ffdf65" stroke="#191b21" stroke-width="2" stroke-linejoin="round"/></svg>';
const quante=(n,uno,tanti)=>`${n} ${n===1?uno:tanti}`;
// le voci di un argomento in fila: la prima con la maiuscola, il punto resta attaccato a quella prima
const frase=v=>v.length?v[0][0].toUpperCase()+v.join('\u00a0· ').slice(1):'';
// un importo non va a capo a metà
const lega=t=>t.replace(/(\d) (?=[€%])/g,'$1\u00a0');
const TINTE={basi:'#d6f8ee',mercati:'#afdbff',aziende:'#ffc6d7',portafoglio:'#d3c3ff',economia:'#ffe187'},TESTE={...TINTE,basi:'#a4edd4'},FOGLIO='#fffbf7';
const marchio=()=>h('span',{class:'marchio','aria-hidden':'true'},h('i',{},'C'),h('b',{},'centcraft'));
// il posto di un capitolo in piccolo: lo stesso edificio che poi si trova nella sua pagina, colorato quanto hai studiato
const mini=(k,n,q,alto=44,classe='mini')=>{const w=mondo(k,n),e=h('span',{class:classe,'aria-hidden':'true'});e.style.background=w.css['--tinta'];e.innerHTML=ritratto(w.edificio,q,{alto});return e};
// la lista resta dov'era quando si ridisegna con i progressi nuovi
const cornice=(ospite,classe,azioni)=>{const radice=ospite.shadowRoot,pagina=h('div',{class:'mm '+classe});radice.querySelectorAll('.mm').forEach(e=>e.remove());radice.append(pagina);
  const metro=new ResizeObserver(()=>pagina.style.setProperty('--mezzo',pagina.clientWidth/2+'px'));metro.observe(pagina);return{radice,pagina,metro}};

/* ---- la mappa ---- */
export function mappa(ospite,{leggi,azioni,scheda='materia',area}){
  const{pagina,metro}=cornice(ospite,'mappa',azioni);let S=leggi(),attesa,vivo=true;const M=id=>S.materie[id-1];
  const campo=h('input',{type:'search',placeholder:'Cerca: mutuo, IBAN, ETF…','aria-label':'Cerca fra gli argomenti e le lezioni',enterkeyhint:'search',autocomplete:'off',oninput:()=>{clearTimeout(attesa);attesa=setTimeout(trova,140)}});
  const cerca=h('label',{class:'campo',hidden:true},raw(ico('lente',20,2.6)),campo,h('button',{type:'button',class:'via-x','aria-label':'Chiudi la ricerca',onclick:()=>cercando(false)},'×'));
  const titolo=h('h1',{}),conto=h('p',{class:'conto'}),fila=h('div',{class:'cima'},h('button',{type:'button',class:'tondo','aria-label':'Torna alla lezione',onclick:()=>azioni.indietro()},raw(ico('sx',22,3))),marchio(),cerca,h('button',{type:'button',class:'tondo lente','aria-label':'Cerca un argomento o una lezione',onclick:()=>cercando(true)},raw(ico('lente',21,2.6))));
  const linguette=['materia','obiettivo'].map(id=>h('button',{type:'button',role:'tab',id:'ling-'+id,'aria-controls':'mappa-foglio',onclick:()=>cambia(id)},'Per '+id));
  const toro=h('button',{type:'button',class:'toro','aria-label':'Rally',tabindex:'-1','aria-hidden':'true',onclick:()=>{toro.classList.remove('salta');void toro.offsetWidth;toro.classList.add('salta')}});toro.innerHTML=rally('indica','cuoco',92);
  const corpo=h('div',{class:'corpo',id:'mappa-foglio',role:'tabpanel'}),esito=h('div',{class:'corpo esito',hidden:true});
  const scelta=h('div',{class:'scelta',role:'tablist','aria-label':'Come vuoi scegliere',onkeydown:e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){cambia(scheda==='materia'?'obiettivo':'materia');linguette.find(x=>x.tabIndex===0).focus()}}},linguette);
  pagina.append(h('header',{class:'testa-m'},fila,conto,titolo,toro),h('div',{class:'foglio-m'},scelta,corpo,esito));
  // a destra di ogni riga: dove sei, quanto hai fatto, o che cosa manca
  const segno=m=>m.id===S.qui?h('em',{class:'qui'},'Sei qui'):m.fatta?h('em',{class:'si','aria-label':'Finita'},raw(ico('ok',15,3.6))):m.q>0?h('em',{class:'parte','aria-label':`Fatta al ${Math.max(1,Math.round(m.q*100))} per cento`},Math.max(1,Math.round(m.q*100))+'%'):!m.n?h('em',{class:'arrivo'},'in arrivo'):null;
  const riga=(m,domanda)=>h('li',{},h('button',{type:'button',class:'voce'+(m.id===S.qui?' tua':'')+(m.n?'':' vuota'),onclick:()=>azioni.materia(m.id)},!domanda&&(m.nuova?raw(stella,'punto'):h('span',{class:'punto'},h('i',{}))),h('b',{},domanda?lega(m.domanda):m.nome,!domanda&&m.nuova&&h('span',{class:'solo-voce'},', nuova')),segno(m),raw(ico('dx',17,3.2),'va')));
  const carta=(nome,ico100,tinta,materie,domanda)=>h('section',{class:'area '+tinta},h('span',{class:'bollo','aria-hidden':'true'},raw(oggetto(ico100,46))),h('div',{class:'carta-m'},h('h2',{},nome,h('small',{},domanda?quante(materie.length,'domanda','domande'):quante(materie.length,'materia','materie'))),h('ul',{},materie.map(m=>riga(m,domanda)))));
  function mostra(entra){
    const per=scheda==='materia';titolo.textContent=per?'Mappa degli argomenti':'Scegli per obiettivo';conto.textContent=`${S.materie.length} materie · ${S.argomenti} argomenti`;
    linguette.forEach((e,i)=>{const mia=(i===0)===per;e.setAttribute('aria-selected',mia);e.tabIndex=mia?0:-1});corpo.setAttribute('aria-labelledby','ling-'+scheda);
    corpo.classList.toggle('entra',!!entra&&!calma());
    corpo.replaceChildren(...(per?S.aree.map(a=>carta(a.nome,a.ico,a.id,S.materie.filter(m=>m.area===a.id))):S.obiettivi.map(o=>carta(o.nome,o.ico,o.tinta,o.domande.map(M),true))),
      per?h('p',{class:'nota'},raw(stella),h('b',{},`${S.materie.filter(m=>m.nuova).length} nuove materie`),h('span',{},'Tocca un titolo per aprirlo.')):h('p',{class:'nota'},h('span',{},'Tocca una domanda per aprire la materia.')))}
  function cambia(id){if(id===scheda)return;scheda=id;azioni.scheda?.(id);pagina.scrollTop=0;mostra(true)}
  function cercando(si){cerca.hidden=!si;fila.classList.toggle('cerca',si);if(si){campo.focus()}else{campo.value='';trova();fila.querySelector('.lente').focus({preventScroll:true})}}
  function trova(){
    const q=campo.value.trim();corpo.hidden=scelta.hidden=!!q;esito.hidden=!q;if(!q)return;
    const R=azioni.cerca(q)??{argomenti:[],lezioni:[]},tot=R.argomenti.length+R.lezioni.length;
    esito.replaceChildren(h('p',{role:'status'},tot?tot===1?'Un risultato':`${R.lezioni.length>=40?'Più di ':''}${tot} risultati`:'Niente con questa parola. Prova «mutuo», «ETF» o «inflazione».'),
      R.argomenti.length>0&&h('h2',{},'Argomenti'),h('div',{class:'trovate'},R.argomenti.map(x=>h('button',{type:'button',class:x.area,onclick:()=>azioni.materia(x.m,x.a)},h('span',{class:'mini ogg','aria-hidden':'true'},raw(oggetto(x.ico,38))),h('span',{},h('b',{},x.t),h('small',{},x.s)),raw(ico('dx',18,3))))),
      R.lezioni.length>0&&h('h2',{},'Lezioni'),h('div',{class:'trovate'},R.lezioni.map(x=>h('button',{type:'button',onclick:x.apri},mini(x.k,x.c,1),h('span',{},h('b',{},x.t),h('small',{},x.s)),raw(ico('dx',18,3))))));pagina.scrollTop=0}
  mostra(true);azioni.tinta?.(TINTE.basi,FOGLIO);
  // la tua materia è sempre in vista quando si apre; un link può portare davanti a un'area
  requestAnimationFrame(()=>{const e=vivo&&corpo.querySelector(area?'.area.'+area:'.tua');if(e&&area)e.scrollIntoView();else if(e){const y=e.getBoundingClientRect().bottom-pagina.getBoundingClientRect().top;if(y>pagina.clientHeight-130)pagina.scrollTop=y-pagina.clientHeight*.5}});
  return{aggiorna(){azioni.tinta?.(TINTE.basi,FOGLIO);const N=leggi();if(JSON.stringify(N)===JSON.stringify(S))return;S=N;const y=pagina.scrollTop;mostra();pagina.scrollTop=y},ferma(){},chiudi(){vivo=false;clearTimeout(attesa);metro.disconnect();pagina.remove()}}}

/* ---- una materia ---- */
export function materia(ospite,{leggi,azioni,aperto}){
  const{pagina,metro}=cornice(ospite,'materia',azioni);let S=leggi(),aperti=new Set(),vivo=true;const NOMI={basi:'Basi',mercati:'Mercati',aziende:'Aziende',portafoglio:'Portafoglio',economia:'Economia e regole'};
  const minuti=m=>m===1?'1 minuto':`${m} minuti`;
  const quando=c=>c.fatto?c.nuovo&&c.fatte<c.lezioni?`Finito · ${quante(c.lezioni-c.fatte,'lezione nuova','lezioni nuove')}`:'Finito':c.fatte?`${c.fatte} di ${quante(c.lezioni,'lezione','lezioni')}`:`${quante(c.lezioni,'lezione','lezioni')} · ${minuti(c.min)}`;
  const capitolo=c=>h('li',{},h('button',{type:'button',class:'cap-m'+(c.fatto?' fatto':''),onclick:()=>azioni.vai(c.k,c.n)},mini(c.k,c.n,c.q1),h('span',{},h('b',{},c.q),h('small',{},quando(c))),c.fatto?raw(ico('ok',16,3.4),'si'):raw(ico('dx',16,3.2),'va')));
  function argomento(a,i){
    const B=a.cap.filter(c=>!c.fondo),U=B.length?B:a.cap,fatti=U.length>0&&U.every(c=>c.fatto),mosso=a.cap.some(c=>c.fatte),uno=a.cap.length===1&&a.cap[0],altri=!a.cap.length&&a.vedi.length>0,vuoto=!a.cap.length&&!altri,su=aperti.has(i);
    const lezioni=a.cap.reduce((n,c)=>n+c.lezioni,0),fatte=a.cap.reduce((n,c)=>n+c.fatte,0),no=vuoto?a.voci:a.no,sotto=su&&!uno&&!vuoto;
    const meta=uno?quando(uno):a.cap.length?fatti&&B.length===a.cap.length?'Finito':`${quante(a.cap.length,'capitolo','capitoli')} · ${fatte?`${fatte} di ${quante(lezioni,'lezione','lezioni')}`:quante(lezioni,'lezione','lezioni')}`:altri?`Per ora se ne parla in «${a.vedi[0].nome}»`:null;
    const dentro=[h('span',{class:'nodo','aria-hidden':'true'},fatti?raw(ico('ok',13,4.4)):h('i',{})),h('b',{class:'tit'},a.t),h('span',{class:'voci'},frase(a.voci.filter(v=>vuoto||!no.includes(v)))),meta&&h('small',{class:'meta'},meta),no.length>0&&h('small',{class:'manca'},h('em',{},vuoto?'In arrivo':'In arrivo: '),!vuoto&&no.join('\u00a0· ')),
      !vuoto&&raw(ico(uno?'dx':'giu',18,3.2),'va')];
    const S1=h('li',{class:'arg'+(fatti?' fatto':mosso?' mosso':'')+(vuoto?' vuoto':altri?' altrove':'')+(su?' aperto':'')},
      vuoto?h('div',{class:'testa-a'},dentro):h('button',{type:'button',class:'testa-a','aria-expanded':uno?null:String(su),onclick:()=>uno?azioni.vai(uno.k,uno.n):apri(i)},dentro));
    if(sotto)S1.append(h('ul',{class:'dentro-a'},B.map(capitolo),B.length>0&&a.cap.length>B.length&&h('li',{class:'fondo-m'},'Per andare a fondo'),a.cap.filter(c=>c.fondo).map(capitolo),
      a.vedi.map(v=>h('li',{},h('button',{type:'button',class:'cap-m',onclick:()=>azioni.vai(v.k,v.n)},mini(v.k,v.n,1),h('span',{},h('b',{},v.q),h('small',{},'In «'+v.nome+'»')),raw(ico('dx',16,3.2),'va'))))));
    return S1}
  const elenco=h('ol',{class:'arg-m'});
  function apri(i){aperti.has(i)?aperti.delete(i):aperti.add(i);const nuovo=argomento(S.argomenti[i],i);elenco.children[i].replaceWith(nuovo);nuovo.querySelector('button').focus({preventScroll:true})}
  const vicina=(m,verso)=>h('button',{type:'button',class:'vicina '+m.area,'aria-label':`${verso==='prima'?'La materia prima':'La materia dopo'}: ${m.nome}`,onclick:()=>cambia(m.id,verso)},verso==='prima'&&raw(ico('sx',17,3.2)),h('span',{},m.nome),verso==='dopo'&&raw(ico('dx',17,3.2)));
  function mostra(verso){
    const P=S.prossima;pagina.dataset.area=S.area;pagina.classList.remove('basi','mercati','aziende','portafoglio','economia');pagina.classList.add(S.area);
    const carta=P?h('button',{type:'button',class:'adesso',onclick:()=>azioni.vai(P.k,P.n)},mini(P.k,P.n,S.argomenti[P.a].cap.find(c=>c.k===P.k&&c.n===P.n)?.q1??0,72,'quadro'),h('span',{class:'testo'},h('small',{},`Argomento ${P.a+1} · ${S.argomenti[P.a].t}`),h('b',{},P.prova?'La prova del capitolo':P.t)),h('span',{class:'cta'},S.q>0?'Continua':'Comincia',raw(ico('va',21,3))))
      :S.fatta?h('div',{class:'adesso finita'},raw(rally('festeggia',null,78),'quadro'),h('span',{class:'testo'},h('small',{},'Materia finita'),h('b',{},S.argomenti.some(a=>a.cap.some(c=>c.fondo&&!c.fatto))?'Le basi ci sono tutte. Se vuoi, vai a fondo.':'Hai finito tutto quello che c’è.')))
      :S.n?null:h('div',{class:'adesso vuota'},raw(rally('scrive',null,78),'quadro'),h('span',{class:'testo'},h('small',{},'In arrivo'),h('b',{},'Le lezioni di questa materia sono da scrivere. Qui sotto vedi che cosa spiegheranno.')));
    elenco.replaceChildren(...S.argomenti.map(argomento));
    const dentro=h('div',{class:'dentro-m'},carta,elenco,h('h2',{},'Materie collegate'),h('div',{class:'collegate'},S.collegate.map(m=>h('button',{type:'button',class:'collegata '+m.area,onclick:()=>cambia(m.id,'dopo')},raw(oggetto(m.ico,38),'ogg'),h('b',{},m.nome),raw(ico('dx',17,3.2),'va')))),
      h('nav',{class:'piede-m','aria-label':'Le altre materie'},vicina(S.prima,'prima'),vicina(S.dopo,'dopo')));
    const testa=h('header',{class:'testa-m'},h('div',{class:'cima'},h('button',{type:'button',class:'tondo largo',onclick:()=>azioni.mappa()},raw(ico('sx',20,3.2)),'Mappa'),h('span',{class:'briciola'},NOMI[S.area])),h('h1',{},S.nome),h('p',{class:'domanda'},h('i',{'aria-hidden':'true'},'?'),h('span',{},lega(S.domanda))),raw(oggetto(S.ico,96),'grande'));
    const foglio=h('div',{class:'foglio-m'},dentro);pagina.replaceChildren(testa,foglio);if(verso&&!calma()){testa.classList.add('da-'+verso);foglio.classList.add('da-'+verso)}
    azioni.tinta?.(TESTE[S.area],FOGLIO)}
  function cambia(id,verso){azioni.cambia(id);S=leggi();aperti=new Set();pagina.scrollTop=0;mostra(verso)}
  // chi arriva cercando un argomento lo trova già aperto
  if(aperto!=null){if(S.argomenti[aperto].cap.length!==1)aperti.add(aperto)}
  mostra();if(aperto!=null)requestAnimationFrame(()=>{const e=vivo&&elenco.children[aperto];if(e){e.scrollIntoView({block:'center'});e.classList.add('cercato')}});
  return{aggiorna(){azioni.tinta?.(TESTE[S.area],FOGLIO);const N=leggi();if(JSON.stringify(N)===JSON.stringify(S))return;const prima=S;S=N;const y=pagina.scrollTop;mostra();pagina.scrollTop=y;
      // un argomento finito proprio adesso si accende davanti a te
      S.argomenti.forEach((a,i)=>{const finito=x=>{const B=x.cap.filter(c=>!c.fondo),U=B.length?B:x.cap;return U.length>0&&U.every(c=>c.fatto)};if(prima.id===S.id&&finito(a)&&!finito(prima.argomenti[i]))elenco.children[i].classList.add('acceso')})},ferma(){},chiudi(){vivo=false;metro.disconnect();pagina.remove()}}}
