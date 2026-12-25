// Le cornici di tutte le altre schermate. Sono quattro, e in italiano hanno tutte la forma della lezione: in alto la scena di un posto, sotto un foglio con gli angoli tondi.
// Chi arriva dalla strada resta nel posto del capitolo; Allenati, News, AI Coach e Profilo hanno ognuno il loro posto.
let tabOra100='home',pronto100=null;
// mentre una lezione arriva si vede già il colore del suo posto, non un lampo bianco
const attesa100=(k,c)=>({position:'fixed',inset:0,zIndex:70,background:k&&c&&pronto100?.posto(k,c).colori['--tinta100']||'#99ecce'});
// la sigla e il disegno del primo avvio aspettano questa promessa: sotto di loro la prima schermata si prepara, e quando sfumano c'è già
let scenaFatta100=()=>{};
if(LANG==='it'&&typeof window!=='undefined'){window.scena100=new Promise(ok=>{scenaFatta100=()=>ok()});window.addEventListener?.('sfuma100',()=>setTimeout(tingi100,420));setTimeout(()=>carica100().catch(()=>{}))}
const quiOra100=()=>{const k=dove100(),q=s2get().qui100;return [k,q?.k===k&&mappa().corsi[k].caps[q.c-1]?q.c:1]};
function usaPosto100(tab=tabOra100){
 const [m,metti]=useState(()=>pronto100);
 useEffect(()=>{let vivo=true;if(!m)carica100().then(x=>vivo&&metti(()=>x)).catch(()=>{});return ()=>{vivo=false}},[]);
 const W=useMemo(()=>!m?null:tab==='home'?m.posto(...quiOra100()):m.posto(tab==='sfide'?'allenati':tab),[m,tab]);
 useEffect(()=>{if(W)barraTelefono100(W.colori['--tinta100'],W.colori['--foglio100'])},[W]);
 return W;
}
/* Le barre del telefono prendono il colore della schermata davanti. Ogni schermata lo scrive sul suo strato, in cima e in fondo: chi torna davanti ritrova il suo.
   Safari colora la barra in alto con il tema della pagina, e quella in basso con l'elemento fisso che trova sul bordo: qui è l'orlo, nelle lezioni è il loro piede. */
const davanti100=()=>[...document.querySelectorAll('.o-layer')].filter(e=>e.style.visibility!=='hidden').at(-1);
const tema100=su=>{document.querySelector('meta[name=theme-color]')?.setAttribute('content',su);if(matchMedia('(max-width:520px)').matches)for(const e of [document.documentElement,document.body])e.style.backgroundColor=su};
function tingi100(){
 if(document.querySelector('.launch81,#boot.attende'))return;
 const e=davanti100();if(!e)return;const k=getComputedStyle(e.firstElementChild||e).backgroundColor,base=/^rgb\(/.test(k)?k:'#f4f6fa',orlo=document.querySelector('.orlo100');
 tema100(e.dataset.su||base);if(orlo){orlo.style.setProperty('--orlo',e.dataset.giu||base);orlo.classList.toggle('sfuma',!!e.querySelector('.o-tabs')&&!e.querySelector('.senza100'))}
}
function barraTelefono100(su,giu,ospite){
 const e=ospite?ospite.closest('.o-layer'):davanti100();
 if(e){if(su)e.dataset.su=su;if(giu)e.dataset.giu=giu;tingi100()}else if(su)tema100(su);
 if(giu&&ospite)ospite.style.background=giu;
}
function Cielo100({W}){const d=useMemo(()=>W?.fondale(),[W]);return W&&html`<div class="cielo100" aria-hidden="true" dangerouslySetInnerHTML=${{__html:d}}></div>`}
const Rally100=({W,posa,alto=104})=>W&&html`<span class="rally100" aria-hidden="true" dangerouslySetInnerHTML=${{__html:W.rally(POSE100[posa]||'indica',alto)}}></span>`;
// le pose che esistono anche in costume. Le altre si avvicinano
const POSE100={...Object.fromEntries('calmo festeggia giusto indica insegna moneta occhiolino pensa saluta scrive telefono triste'.split(' ').map(p=>[p,p])),allena:'giusto',allena2:'giusto',sfida:'pensa',coach:'saluta',coach2:'insegna',re:'festeggia',re2:'festeggia','festa-grad':'festeggia',sbircia:'occhiolino'};
const vesti100=(W,altro)=>({...(W?.colori||{'--tinta100':'#f3f6fa','--foglio100':'#fff'}),...altro});
const classe100=(c,W)=>c+' posto100'+(W?.notte?' notte100':'');
// le schede in basso: Allenati, News, AI Coach, Profilo
function Frame100({nav,tab,children,overlay}){
 const W=usaPosto100(tab),[testa,...resto]=React.Children.toArray(children);
 return html`<div class=${classe100('o-scr c82 scheda100',W)} style=${vesti100(W)}><div class="o-scroll"><div class="box82">
   <header class="scena100"><${Cielo100} W=${W}/>${W&&html`<span class="casa82" aria-hidden="true" dangerouslySetInnerHTML=${{__html:W.edificio(tab==='profilo'?104:124)}}></span>`}<${Rally100} W=${W} posa=${{news:'scrive',coach:'saluta',profilo:'occhiolino'}[tab]||'giusto'} alto=${92}/>
    <div class="testa100"><small>${W?.nome||'\u00a0'}</small>${testa}</div></header>
   <section class="foglio100">${resto}<div class="o-tabpad"></div></section>
 </div></div><${TabBar} tab=${tab} go=${nav.tab}/>${overlay}</div>`;
}
// una pagina con il titolo in grande: attività, obiettivo, ripasso
function Page100({nav,title,back,children,pose='indica',pill,foot,tabs=false,wide=false,tag}){
 const W=usaPosto100();
 return html`<div class=${classe100('o-scr page79'+(wide?' wide79':''),W)} style=${vesti100(W)}>
  <div class="o-scroll"><div class="o-col wrap79">
   <header class="o-top head79"><${Cielo100} W=${W}/>
    <div class="pair79"><${IBtn} d=${D_BACK} label="Indietro" onClick=${back||nav.back}/>${tag&&html`<b>${tag}</b>`}</div>
    <h1 class=${title.length>23?'long79':''}>${title}</h1>
    ${pill&&html`<${Pill} rot=${0}>${pill}<//>`}
    <${Rally100} W=${W} posa=${pose} alto=${112}/>
   </header>
   <section class="o-sheet body79">${children}${tabs&&html`<div class="o-tabpad"></div>`}</section>
  </div></div>
  ${foot&&html`<div class="o-foot foot79">${foot}</div>`}
  ${tabs&&html`<div class="nav79"><${TabBar} tab=${nav.tabOrigine||'home'} go=${nav.tab}/></div>`}
 </div>`;
}
// una stanza dell'app con la testata alta: capitolo, corso, profilo
function Room100({tab,go,head,rally,children,tabs=true,headH=160,scrollRef,wide}){
 const W=usaPosto100();
 return html`<div class=${classe100('o-scr stanza100'+(wide?' o-wide':''),W)} style=${vesti100(W)}>
  <div class="o-scroll" ref=${scrollRef}><div class="o-col" style="min-height:100%">
   <div class="o-top" style=${{position:'relative',flex:'none',minHeight:`calc(var(--otop) + ${headH}px)`}}><${Cielo100} W=${W}/>
    ${rally&&html`<${Rally100} W=${W} posa="indica" alto=${112}/>`}<div class="o-pad" style="position:relative;padding-bottom:18px">${head}</div></div>
   ${children}</div></div>
  ${tabs&&html`<${TabBar} tab=${tab} go=${go}/>`}</div>`;
}
// la barra delle schermate a passi: prove, calcoli, lezioni di prima
function Barra100({onClose,onBack,n,i,title,right,mid}){
 const W=usaPosto100(),ref=useRef(null);
 React.useLayoutEffect(()=>{const s=ref.current?.parentElement;if(!s||!W)return;s.classList.add('passi100');s.classList.toggle('notte100',W.notte);for(const [k,v] of Object.entries(W.colori))s.style.setProperty(k,v)},[W]);
 return html`<div class="o-top o-pad barra100" ref=${ref}><${Cielo100} W=${W}/><div class="o-rowf" style="height:44px;gap:12px;position:relative">
  ${onBack?html`<${IBtn} d=${D_BACK} onClick=${onBack} label="Indietro"/>`:onClose?html`<${IBtn} d=${D_X} onClick=${onClose} label="Chiudi"/>`:null}
  ${mid||(n?html`<${Seg} n=${n} i=${i}/>`:html`<span class="o-grow titolo100">${title}</span>`)}${right||null}</div></div>`;
}
/* ---- gli oggetti delle lezioni nelle altre schermate: lo stesso disegno, grande quanto serve. n: il nome; di: la lezione [corso, capitolo, numero] ---- */
function Ogg100({n,di,alto=40,cls=''}){
 const [d,metti]=useState(()=>n&&pronto100?pronto100.oggetto(n,alto):'');
 useEffect(()=>{let vivo=true;carica100().then(async m=>{const id=n||await m.oggettoDi(...di);if(vivo)metti(m.oggetto(id,alto))}).catch(()=>{});return ()=>{vivo=false}},[n,String(di),alto]);
 return html`<span class=${'ogg100 '+cls} style=${{'--alto':alto+'px'}} aria-hidden="true" dangerouslySetInnerHTML=${{__html:d}}></span>`;
}
const Tegola100=({n,colore='#fff'})=>html`<span class="tegola100" style=${{background:colore}}><${Ogg100} n=${n}/></span>`;
let icone100;
const RIGHE100={'Ripasso a distanza':'calendario','Tris di casi':'scudo','Impostazioni':'ingranaggi','Lezioni salvate':'libro'};
const oggRiga100=(icona,t)=>RIGHE100[t]||(icone100??=new Map([[Timer,'cronometro'],[ListChecks,'pagella'],[GraduationCap,'cappelloLaurea'],[FileText,'giornale'],[TrendingUp,'grafico'],[Coins,'pila'],[Medal,'coppa'],[Crown,'corona'],[Download,'raccoglitori'],[Compass,'mappaCarta'],[Calculator,'calcolatrice'],[SlidersHorizontal,'mixer'],[History,'clessidra'],[Target,'bersaglio'],[Book79,'libro'],[Wallet,'barattoli']])).get(icona);
function Riga100({icon,color='#e0edff',title,sub,click,extra,ogg}){
 const n=ogg||oggRiga100(icon,title);
 return html`<button class="row82" type="button" onClick=${click}>${n?html`<${Tegola100} n=${n} colore=${color}/>`:html`<span class="ic82" style=${{background:color}}>${icon&&Ico(icon,21,2.1)}</span>`}
   <span class="flex82"><b>${title}</b>${sub&&html`<small>${sub}</small>`}</span>${extra}${Ico(ChevronRight,18,2.3)}</button>`;
}
// l'oggetto di una notizia: prima quello di cui parla, poi quello del suo argomento
const TEMI100=[[/benzin|gasolio|carburant|diesel|\bpieno\b/i,'pompaBenzina'],[/petrolio|brent|greggio/i,'barile'],[/bollett|\bluce\b|elettric/i,'lampadina'],[/\bpane\b|farina|grano/i,'pane'],[/caff/i,'tazza'],[/affitt|\bcas[ae]\b|immobil/i,'casetta'],[/\boro\b/i,'lingotto'],[/vol[oi]\b|aere/i,'aereo'],[/tren[oi]\b/i,'trenino'],[/\bauto\b|macchin/i,'auto'],[/regal|natal/i,'regalo']];
const ARGOMENTI100={Borsa:'grafico',Prezzi:'carrello','Stati Uniti':'mondo',Europa:'mappaCarta',Bollette:'lampadina',Economia:'ingranaggi',Tasse:'timbro',Tassi:'termometro',Pensioni:'sediaDondolo',Lavoro:'valigia',Risparmio:'salvadanaio',Consumi:'sacco',Petrolio:'barile',Energia:'barile',Export:'naveCargo',Commercio:'naveCargo',Imprese:'fabbrichetta',Industria:'fabbrichetta',Mutui:'casetta',Casa:'casetta',Stipendi:'cedolino',Pagamenti:'carta',Banche:'banca',Costruzioni:'gru',Manovra:'pergamena',Sud:'mappaCarta',Trasporti:'trenino',Turismo:'valigia'};
const oggNews100=a=>(/^(Prezzi|Consumi|Economia)$/.test(a.cat)||!ARGOMENTI100[a.cat])&&TEMI100.find(([r])=>r.test(a.titolo))?.[1]||ARGOMENTI100[a.cat]||'giornale';
// l'oggetto di una figurina: la lezione nuova in cui è finita, altrimenti il suo capitolo
let nuovaDi100;
const diLezione100=l=>{nuovaDi100??=new Map(Object.keys(PROGRAMMA100).flatMap(elenco100).flatMap(e=>e.nuova.chiavi.map((k,j)=>[k,[e.x.corso.code,e.nuova.c,e.nuova.i,j]])));const a=aula83.byKey[l.key];return nuovaDi100.get(l.key)||(a?[a.code,a.ch]:['Ba1',1])};
