// Partenza, otto campi intermedi e vetta. Fra due campi Rally avanza
// di un tratto per ciascuna risposta corretta. Nessun contatore separato.
const campi95=[[32,253],[73,238],[134,226],[202,214],[298,192],[159,161],[213,139],[285,116],[226,94],[243,60]];
// Il punto d'appoggio di Rally resta a lato della tenda all'arrivo.
// Interpoliamo anche lo scarto fra due campi per non farlo arretrare.
const scarti95=[11,32,32,42,26,32,26,25,-26,-19];
function quota95(giuste){
 const i=giuste/SCALATA_CAMPO, a=campi95[Math.floor(i)],b=campi95[Math.ceil(i)],t=i%1;
 const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
 const spostamento=scarti95[Math.floor(i)]*(1-t)+scarti95[Math.ceil(i)]*t;
 return [x,y,x+spostamento];
}
function Montagna95({giuste}){
 const [x,y,rallyX]=quota95(giuste);
 const sentiero=campi95.map(([x,y])=>x+','+y).join(' ');
 const scala=giuste>=24 ? .3 : giuste>=18 ? .33 : giuste>=12 ? .37 : .43;
 return html`<svg role="img" aria-label=${giuste===SCALATA_N?'In vetta':'Campi raggiunti '+Math.floor(giuste/SCALATA_CAMPO)+' su '+(SCALATA_N/SCALATA_CAMPO-1)} viewBox="0 0 390 290" class="picco95">
  <g fill="#fff">
    ${Array.from({length:83},(_,i)=>html`<circle key=${i} cx=${(i*137)%739-170} cy=${(i*23+i*i*3)%135} r=${i%4===0?1.5:.85} opacity=${i%2?.92:.65}/>`)}
    <path d="M342 30l1.5 5.5L349 37l-5.5 1.5L342 44l-1.5-5.5L335 37l5.5-1.5Z"/>
  </g>
  <g strokeLinejoin="round" strokeLinecap="round">
    <path fill="#655393" opacity=".37" d="M-360 160l122-67 81 59 12-9 92 69L64 126l61 52 51-65 57 53 89-66 89 83 92-77 53 27 32-16 120 62v111H-360Z"/>
    <path fill="#7e6ead" d="M-360 215l148-45 19 3 48-40 65 73 43-26 77 40 310-44 71 31 97-67 61 39 61-22 115 33v100H-360Z"/>
    <path stroke="#181d3d" strokeWidth="2.6" fill="#8496e6" d="M-98 288L64 200l40 12 51-75 22 5 66-82 31 30 18-3 42 71 21-7 121 137Z"/>
    <path fill="#697bcf" d="M243 63l48 26 42 71 21-7 118 134H276l15-78-45-32 10-45Z"/>
    <path fill="#5365b8" d="M258 117l33-28 42 71 21-7 118 134H301l25-58-15-30Z"/>
    <path fill="#e2edf9" d="M129 178l26-39 22 5 47-58-28 48-12 9-9 11-13-5-17 16-6-4Z"/>
    <path fill="white" stroke="#181d3d" strokeWidth="2" d="M220 89l23-29 31 30 18-3 13 22-18-5-16 12-15-18-22 15Z"/>
    <path fill="#c1d5ee" d="M243 62l31 29 17-3 12 19-16-4-16 12-15-18-2 2Z"/>
    <path fill="#249f81" d="M-380 241Q-98 201 1 257Q67 225 160 249Q305 228 408 254Q495 211 760 249v41H-380Z"/>
    <path fill="#13785e" d="M-380 246Q-82 260-5 269Q74 241 172 273Q312 246 436 275Q538 241 760 258v32H-380Z"/>
    ${[[-143,267,1],[-80,270,.7],[10,271,1],[39,266,.55],[108,278,.9],[332,269,.6],[355,273,1.18],[380,263,.68],[405,264,1],[478,270,.8],[510,264,.63]].map(([x,y,k])=>html`<path key=${x} transform=${'translate('+x+' '+y+') scale('+k+')'} fill="#074e4a" d="M0-36L-7-24H-3L-10-13H-5L-13-2H-2V4H2V-2H13L5-13H10L3-24H7Z"/>`)}
    <polyline points=${sentiero} fill="none" stroke="#263964" strokeWidth="9" opacity=".3"/>
    <polyline points=${sentiero} fill="none" stroke="#fef3ce" strokeWidth="3" strokeDasharray="1 7"/>
    <polyline points=${[...campi95.slice(0,Math.ceil(giuste/SCALATA_CAMPO)),[x,y]].map(a=>a.join(',')).join(' ')} fill="none" stroke="#ffdb58" strokeWidth="3" strokeDasharray="1 7"/>
    ${campi95.slice(1,-1).map(([x,y],j)=>{
     const acceso=giuste>=(j+1)*SCALATA_CAMPO;
     return html`<g key=${j} transform=${'translate('+x+' '+y+') scale('+(1-.04*j)+')'} stroke="#191d35" strokeWidth="2.2">
       ${acceso&&html`<circle cy="-10" r="13" fill="#fff5a8" stroke="none" class="bagliore95"/>`}
       <path d="M-14 3L0-20 14 3Z" fill=${acceso?'#ffe16a':'#dce4ff'}/>
       <path d="M0-18L13 2H5Z" fill=${acceso?'#ffb347':'#a0b0dd'} stroke="none"/>
       <path d="M-5 3L0-8 5 3Z" fill="#fff9e0"/>
     </g>`;
    })}
    <g stroke="#191d35" strokeWidth="3">
     <path d="M243 60V17"/>
     <path fill="#ffda46" d="M243 18H282L274 28 282 38H243Z"/>
     <path d="M262 24a6 6 0 1 0 0 8" strokeWidth="2.7" fill="none"/>
    </g>
    <g class="guidaAlpina95" style=${{transform:'translate('+rallyX+'px,'+(y+(giuste<12?-3:3))+'px) scale('+scala+')'}}>
      <image href="rally/saluta.svg" x="-114" y="-207" width="228" height="236"/>
      <g transform="translate(-80 -163)" stroke="#171e37" strokeWidth="4">
       <path d="M30 30Q46-14 91 0Q122 4 131 26Q91 5 30 30" fill="#86cafa"/>
       <path d="M30 27Q81 5 128 19Q140 24 131 32Q89 22 34 39Q22 38 30 27" fill="white"/>
       <circle cx="74" cy="-2" r="10" fill="white"/>
      </g>
    </g>
  </g>
 </svg>`;
}
function Scalata95({nav,scrollRef,run,q,fb,dopo,resa,su,sel,diversa,pronta,locked,fermo,corta,over,copri,dividi,tocca,check,fermati}){
 const giuste=run.i+Number(fb==='ok');
 const cap=dopo?.run?.cap??(giuste===SCALATA_N?su:run.cap);
 const sic=dopo?.run?.sic??(giuste===SCALATA_N?su:run.sic);
 const disattivo=locked||fermo;
 return html`<div class="o-scr scalata95">
   <div class="o-top testata95">
    <${IBtn} d=${D_X} onClick=${nav.back} label="Chiudi"/>
    <strong>Domanda ${run.i+1} di ${SCALATA_N}</strong>
    <${Pill} bg=${GIALLO} rot=${2}>Se è giusta +${pct(resa)}<//>
   </div>
   <div class="o-scroll" ref=${scrollRef}>
    <div class="scenario95">
      <div class="quadro95">
       <${Montagna95} giuste=${giuste}/>
       <div class="quota95" aria-live="polite">
         <div>Il tuo capitale<b>${eur0(cap)}</b></div>
         <div>Al sicuro<b>${eur0(sic)}</b></div>
       </div>
      </div>
    </div>
    <div class="quesito95">
      ${corta?html`<h1 class="o-q" lang=${q.lang}>${q.q}</h1>`:html`<${Rich} text=${q.q} cls="q" lang=${q.lang}/>`}
      <${FormulaGioco86} q=${q}/>
      <div class="scelteAlpine95"><${OpzioniScalata} q=${q} sel=${sel} due=${diversa} onSel=${tocca} locked=${locked} fermo=${fermo}/></div>
      ${run.cp>0&&html`<p class="o-note o-fade" role="status">Hai pagato il ${pct(SCALATA_PREMIO)} del capitale per la copertura. Se sbagli, resti qui e ricevi un’altra domanda. Come in un’assicurazione, paghi il premio anche se non lo usi.</p>`}
      ${diversa&&html`<p class="o-note o-fade" role="status">Scegli due risposte. Se una è giusta, sali e guadagni il ${pct(resa)} anziché il ${pct(resa*2)}.</p>`}
      <div class="mezzi95">
       <button type="button" disabled=${!!run.uk||diversa||disattivo} aria-pressed=${!!run.cp} onClick=${copri}>
        <span>${Ico(Shield,15)} Copertura</span><small>${run.cp?'Attiva':run.uk?'Usata':'Costa il '+pct(SCALATA_PREMIO)}</small>
       </button>
       <button type="button" disabled=${!!run.ud||!!run.cp||disattivo} aria-pressed=${diversa} onClick=${dividi}>
        <span>${Ico(PieChart,15)} Diversifica</span><small>${run.ud?'Usata':diversa?'2 risposte':'Metà guadagno'}</small>
       </button>
       <button type="button" disabled=${!run.i||run.cap<=run.sic||disattivo} onClick=${fermati}>
        <span>${Ico(Tent,15)} Mi fermo</span><small>${eur0(run.cap)}</small>
       </button>
      </div>
      <p class="o-s">Se rispondi bene arrivi a ${eur0(su)}. Se sbagli ${run.cp?'resti qui con una nuova domanda':run.sic?'torni al campo con '+eur0(run.sic):'perdi tutto il capitale'}.</p>
    </div>
   </div>
   <div class="o-foot">
    <${IBtn} lg=${true} icon=${Ico(Calculator,24,2.2)} onClick=${nav.openCalc} label="Calcolatrice"/>
    <${Btn} cls="lg" bg=${PESCA} disabled=${!pronta||disattivo} onClick=${check}>Sali<//>
   </div>
   ${over}
 </div>`;
}
