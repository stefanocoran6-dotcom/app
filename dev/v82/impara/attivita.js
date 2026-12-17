function Stages79({nav,r,compact=false}){
 const s=useS2(),p=piano91(r,s),e=p.prossimo,index=r.caps.indexOf(e?.x);
 const start=compact?Math.max(0,Math.min(index-2,r.caps.length-8)):0;
 return html`<div class="stages79">
  ${r.caps.slice(start,compact?start+8:undefined).map((x,i)=>{
    const attiva=x===e?.x, fatto=sezione91(x).every(a=>p.esiti.get(a)), c=chapter81(x.u);
    return html`<div class="step79" key=${x.u.id}>
     <${Item79} icon=${fatto?Check:attiva?Play:start+i+1} color=${fatto?MENTA:attiva?AZ:'#fff'} title=${x.q}
       sub=${c.done+'/'+c.list.length+' lezioni'+breve91(x,s)} card=${attiva} click=${()=>apri78(nav,x)}/>
    </div>`;
  })}
 </div>`;
}
function Fine91({nav,l}){
 const r=percorsoDi91(l),p=piano91(r),a=p.lista.find(e=>e.l===l),e=a&&dopo91(r,a);
 return html`<div class="fine91">
    ${e?html`<button type="button" class="vai91" onClick=${()=>apriPasso91(nav,r,e,true)}>
       <span><small>Continua · ${e.tipo}</small><strong>${e.titolo}</strong></span>${Ico(ChevronRight,20)}
     </button>`:html`<strong>Hai svolto tutte le tappe del percorso.</strong>`}
    <button type="button" class="o-link" onClick=${nav.back}>Torna indietro</button>
    <details class="extra91"><summary>Altri esercizi sulla lezione</summary>
     <${Porta86} nav=${nav} l=${l}/><${DopoLezione84} nav=${nav} l=${l}/>
    </details>
 </div>`;
}
// Salviamo solo indici e scelte per le verifiche di Impara. Il tempo continua
// a scorrere in assenza. Non si carica mai codice o una soluzione dal profilo.
function ripresaTest91(e,s){
 if(e.screen!=='testInizio')return;
 const rec=s.test91?.[e.params.section],sec=e.l.section;
 if(!Array.isArray(rec?.keys)||!rec.keys.length||!Number.isFinite(rec.dead)||!Number.isFinite(rec.t0))return;
 const pool=allQuestions(sec.lessons),byKey=new Map(pool.map(q=>[q.key,q]));
 if(rec.keys.length!==Math.min(pool.length,10)||new Set(rec.keys).size!==rec.keys.length||!rec.keys.every(k=>byKey.has(k)))return;
 const qs=rec.keys.map(k=>byKey.get(k));
 const t=buildTest('unit',e.l.course,sec);
 if(rec.dead-rec.t0!==t.secs*1000||rec.t0>Date.now())return;
 const validi=Object.entries(rec.ans||{}).every(([i,v])=>Number.isInteger(v)&&v>=0&&v<qs[i]?.options?.length);
 return validi?{...t,qs,bozza91:rec}:undefined;
}
function salvaTest91(t,v){
 const k=t.section.id;
 s2set(s=>{const test91={...s.test91};if(v)test91[k]=v;else delete test91[k];return {test91}});
}
function Attivita91({nav,rid,id,prova}){
 const s=useS2(), r=rotta79(rid),e=sequenza91(r).find(a=>a.id===id);
 if(!e)return html`<${Page79} nav=${nav} title="Attività non disponibile"><button type="button" class="o-link" onClick=${()=>nav.tab('home')}>Torna a Impara</button><//>`;
 return html`<${Sessione91} key=${e.id} ...${{s,r,e,nav,prova}}/>`;
}
function Sessione91({s,r,e,nav,prova}){
 const [vista,mostra]=useState(()=>{
   const test=ripresaTest91(e,s);
   if(test)return ['testRun',{test}];
   return prova?['prova86',{}]:[e.screen,e.params];
 });
 const [nome,params]=vista;
 const risultato=esito91(e,s);
 const stato=leggiStato86(s);
 const pronto=!!risultato&&nome!=='testRun'&&(nome!=='prova86'||stato.attuale?.consegnata);
 useEffect(()=>{
   if(!risultato||s.cammino91?.fatte?.[e.id]===risultato)return;
   s2set(v=>({cammino91:{...v.cammino91,fatte:{...v.cammino91?.fatte,[e.id]:risultato}}}));
 },[risultato,e.id]);
 const dopo=pronto&&dopo91(r,e);
 const continua=()=>apriPasso91(nav,r,dopo,true);
 const figlio={...nav,impara91:true,continua91:continua,
   go:(k,a)=>k==='prova86'?mostra([k,a]):nav.go(k,a),
   replace:(k,a)=>['testRun','testFine','prova86'].includes(k)?mostra([k,a]):nav.go(k,a),
   back:()=>nome==='prova86'?mostra([e.screen,e.params]):nav.back()
 };
 const barra=pronto&&!['grafico82','testFine'].includes(nome);
 return html`<div class="sessione91">
  <div class="schermo91" key=${nome}>${SCREENS[nome]({...params,nav:figlio})}</div>
  ${barra&&html`<div class="uscita91">
    <button type="button" class="vai91" onClick=${continua}>
      <span><small>${risultato===2?'Da rivedere':'Attività svolta'}${dopo?' · Continua':''}</small><strong>${dopo?dopo.titolo:'Torna a Impara'}</strong></span>${Ico(ChevronRight,20)}
    </button>
  </div>`}
 </div>`;
}

