// Un capitolo può appartenere a più percorsi. Usiamo l'unità della mappa
// per l'identità e la numerazione nel corso. Ba1 e Ba2 condividono BASI.
function capitolo92(u){return mappa().caps.find(x=>x.u===u)}
function statoCap92(x,s,p){
 const v=sezione91(x),c=chapter81(x.u);
 const stato=e=>p?.esiti.get(e)??statoPasso91(e,s);
 const inCorso=p?.prossimo?.x===x?p.prossimo:null;
 const ultima=s.cammino91?.capitoli?.[c.id];
 const note=Object.values(s.cammino91?.posizioni||{});
 const aperta=v.find(e=>e.id===ultima)||v.find(e=>note.includes(e.id));
 const pendente=e=>!stato(e);
 const indice=aperta?v.indexOf(aperta):-1;
 const prossima=inCorso||(aperta?[...v.slice(indice),...v.slice(0,indice)].find(pendente):
   (c.started&&v.find(e=>e.screen==='lezione'&&e.l===c.next&&pendente(e)))||v.find(pendente));
 const fatte=v.filter(e=>!!stato(e)).length;
 const avviato=!!(aperta||c.started||fatte);
 return {c,v,prossima,avviato,aperta,fatte,ripasso:v.some(e=>stato(e)===2)};
}
function Capitoli92({nav,caps,p,offset=0,apri,scelto,raggruppa=false,origine=false}){
 const s=useS2();
 const prossimo=p?.prossimo?.x;
 const meta=caps.includes(prossimo)?prossimo:caps.find(x=>statoCap92(x,s,p).prossima);
 return html`<div class="course79 indice92">
  ${meta&&html`<${Richiamo93} key=${meta.u.id} target=".corso92 .icon79"/>`}
  ${caps.map((x,j)=>{
   const {v,c,prossima,avviato,fatte,ripasso}=statoCap92(x,s,p);
   const riprendi=avviato&&prossima;
   const lez=avviato?c.done+'/'+lezioni79(c.list.length):lezioni79(c.list.length);
   const att=(avviato?(fatte-c.done)+'/':'')+(v.length-c.list.length)+' attività';
   const dettaglio=(origine?x.corso.mat.nome+' · ':'')+lez+' · '+att;
   return html`<section key=${c.id} class=${(x===meta?'corso92 ':'')+(x.u===scelto?'qui92':'')}>
    ${raggruppa&&x.parte&&x.parte!==caps[j-1]?.parte&&html`<h3 class="gap79">${x.parte}</h3>`}
    <${Item79} small=${true} icon=${!prossima?(ripasso?History:Check):x===meta?Coin81:offset+j+1}
     color=${!prossima?(ripasso?'#ffdfa3':MENTA):'#fff'} title=${x.q}
     sub=${html`${dettaglio}${x.u===scelto?' · Qui':''}${riprendi?html`<span class="riprendi92">Riprendi da «${prossima.titolo}»</span>`:!prossima&&ripasso?' · Da rivedere':''}`}
     click=${()=>apri?apri(x):apri78(nav,x)}/>
   </section>`;
  })}
 </div>`;
}
function Temi92({u}){
 const x=capitolo92(u),ls=unitLessons(u),passi=sezione91(x);
 const temi=TEMI78[x.corso.code]?.[x.n-1];
 const titoli=temi?temi.split(' · '):ls.map(l=>l.title);
 const pratica=passi.filter(a=>a.screen!=='lezione');
 return html`<div class="fl78 scope78">
  <strong>${lezioni79(ls.length)} · ${pratica.length} attività</strong>
  <p>${pratica.slice(0,3).map(a=>a.titolo).join(' · ')}</p>
  <details key=${ls[0].key}><summary>Programma del capitolo</summary>
   <ul>${titoli.map((t,i)=>html`<li key=${i}>${t}</li>`)}</ul>
  </details>
 </div>`;
}
function PercorsoScreen({nav,course,unit}){
 const s=useS2();useTick();
 const c=courseById(course)||currentCourse();
 const [uid,setUid]=useState(()=>unit||nextLesson(c)?.unit.id||misUnits(c)[0].id);
 const [pick,setPick]=useState(false),curRef=useRef(null),scrollRef=useRef(null);
 const u=c.units.find(y=>y.id===uid)||misUnits(c)[0],x=capitolo92(u);
 const corso=x.corso,n=corso.caps.length, r=percorsoDi91(unitLessons(u)[0]),p=piano91(r,s);
 const stato=statoCap92(x,s,p);
 useEffect(()=>{
   // Mantieni visibile l'inizio del capitolo alla prima visita. Alla ripresa
   // centra la moneta solo se la scheda è fuori dal riquadro di lettura.
   const sc=scrollRef.current;if(!sc)return;
   sc.scrollTop=0;
   if(!stato.avviato)return;
   const frame=requestAnimationFrame(()=>{
    const el=curRef.current;if(!el)return;
    const rect=el.getBoundingClientRect(),box=sc.getBoundingClientRect();
    if(rect.bottom>box.bottom-100)sc.scrollTop+=rect.top-box.top-Math.max(14,(sc.clientHeight-100-rect.height)/2);
   });
   return ()=>cancelAnimationFrame(frame);
 },[uid]);
 return html`<${Room} color=${corso.mat.color||AZ} tab="home" go=${nav.tab} headH=${156} scrollRef=${scrollRef}
   rally=${html`<${Rally} pose="indica" w=${180} alt="" style="position:absolute;max-width:40%;right:0;bottom:-10px"/>`}
   head=${html`<div class="o-rowf" style="min-height:44px;gap:12px"><${IBtn} d=${D_BACK} onClick=${nav.back} label="Indietro"/><span class="corsoNome92">${corso.title}</span></div>
    <div class="o-col nomeCap92">
      <h1 class="o-h1m titolo91">${x.q}</h1>
      <button type="button" onClick=${()=>setPick(true)} aria-label="Cambia argomento"><${Pill}>Capitolo ${x.n} di ${n}<//></button>
    </div>`}>
    <${Sheet} style=${{paddingTop:22}}>
     <${Temi92} u=${u}/>
     <${Partenza93} nav=${nav} key=${uid} codice=${x.n===1?corso.code:corso.code+'-'+x.n}/>
     ${u.pre?.length>0&&html`<details class="pre92" key=${uid}><summary>Prerequisiti</summary><${PreCard} nav=${nav} pre=${u.pre}/></details>`}
     <${Capitolo91} u=${u} nav=${nav} curRef=${curRef} stato=${stato} r=${r} p=${p}/>
    <//>
    ${pick&&html`<${BSheet} onClose=${()=>setPick(false)} label="Argomenti">
     <h2 class="o-big">${corso.title}</h2>
     <div class="o-scroll sceltaCap92">
      <${Capitoli92} nav=${nav} caps=${corso.caps} p=${p} scelto=${u} apri=${a=>{setUid(a.u.id);setPick(false)}}/>
     </div>
    <//>`}
 <//>`;
}
function risultati92(words,lezioni){
 if(!words.length)return [];
 // La ricerca nel programma mostra il laboratorio anche quando la parola
 // compare solo nell'esempio. Non elencare lo stesso capitolo per ogni lezione.
 const attivita=['Bi1','Bi2'].flatMap(code=>sequenza91(rotta79(code)).filter(a=>a.screen==='magazzino92'))
  .filter(a=>{
   const note=a.params.id==='base'?'first in first out last in first out media ponderata costo del venduto IAS 2 OIC 13 US GAAP telai inventario periodico permanente perpetual costo medio mobile ordini acquisti vendite':'FIFO variazione della riserva liquidazione strati LIFO costo del venduto rettifiche fiscali imposte differite patrimonio netto utile netto ROA ROE current ratio inventory turnover rotazione scorte stato patrimoniale';
   const hay=pulisci78([a.titolo,a.obiettivo,a.x.q,a.x.corso.title,a.x.corso.mat.nome,'rimanenze magazzino',note].join(' '));
   return words.every(w=>hay.includes(w));
  }).map(a=>({l:a.l,x:a.x,programma:false,att:a}));
 const visti=new Set(attivita.map(e=>e.x.u));
 return attivita.concat(lezioni.filter(e=>{
  if(e.programma&&visti.has(e.x.u))return false;
  visti.add(e.x.u);return true;
 }));
}
function Risultato92({hit,nav}){
 const {x,l,att,programma}=hit;
 return html`<${Item79} icon=${CAT_STILE[x.corso.mat.cat][1]} color=${x.corso.mat.color}
  title=${att?att.titolo:programma?x.q:l.title}
  sub=${x.corso.mat.nome+' · '+(att?'Laboratorio · '+x.corso.title:programma?x.corso.title:l.minutes+' min')}
  click=${()=>att?apriPasso91(nav,percorsoDi91(l),att):apri78(nav,x,programma?null:l)}/>`;
}
