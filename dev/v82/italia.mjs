// I moduli italiani si applicano dopo la costruzione delle altre lingue.
export function strumenti82(s,src,swap){
 const calc='function TICalculator({\n  onClose\n}) {';
 s=swap(s,calc,src('calcolatrice.js')+'\nfunction TICalculator({onClose,onInsert,answerMode}) {');
 s=swap(s,'RichText, TICalculator, AiChatModal,','RichText, TICalculator, CalcChat82, AiChatModal, ensureKatex,');
 const input=`React.createElement('input', { 'aria-label': L('Scrivi all\\'AI Coach',`;
 if(s.split(input).length!==3)throw Error('Manca una delle due chat');
 s=s.replaceAll(input,()=>`FL_LANG==='it'&&React.createElement(CalcChat82,{edit:setMsg}),\n        `+input);
 // I tasti rispondono al rilascio del dito per distinguere tocco e scorrimento.
 const a=s.indexOf('function CalcKey('),b=s.indexOf('function CalcChat82(');
 const key=s.slice(a,b);
 s=swap(s,key,swap(swap(key,'onPointerDown: e => {',"type:'button', onPointerDown: e => {"),
    'fired.current = true;',`if(FL_LANG==='it'&&e.pointerType!=='mouse'){fired.current=false;setPressed(true);return}
      fired.current = true;`));
 const ui=s.indexOf('// ============ UI ============',s.indexOf('function TICalculator('));
 const start=s.indexOf('return /*',ui),end=s.indexOf('\n}',start);
 const content=s.indexOf('React.createElement("div", {\n    style: { background: \'#E3F0FF\'',start);
 if(ui<0||start<0||content<start||end<content||!s.slice(start,end).endsWith('));'))throw Error('Calcolatrice inattesa');
 // Riutilizza display e tastiera del programma originale, senza duplicare i tasti.
 const first=`return React.createElement(CalcPanel82,{onClose,onInsert,answerMode,value:S.display},...body);`;
 const common=s.slice(content,end-3);
 return s.slice(0,start)+'const body=['+common+'];\n  if(FL_LANG==="it")'+first+'\n  '+s.slice(start,content)+'...body));'+s.slice(end);
}
export function italiano82(s,src,swap,lessons){
 s=s.replaceAll('.compose82 button','.compose82>button');
 s=swap(s,'`;\nfunction ordInjectCss()',src('calcolatrice.css')+'\n'+src('casi.css')+'\n'+src('formule.css')+'\n'+src('teoria.css')+'\n`;\nfunction ordInjectCss()');
 s=swap(s,'<input aria-label="AI Coach"', '<${K.CalcChat82} edit=${setQ}/><input aria-label="AI Coach"');
 s=swap(s,'const BASI_LIST = ', 'const RACCOLTA82 = '+JSON.stringify(lessons)+';\n'+src('casi.js')+'\n'+src('missioni.js')+'\n'+src('formule.js')+'\n'+src('teoria.js')+'\n'+src('equazioni.js')+'\nconst BASI_LIST = ');
 s=swap(s,'lab:null,lessons:[l]', 'lab:null,lessons:[l,...aggiunte82(key)]');
 s=swap(s,'lessons[0]?.breve?', 'lessons.length===1&&lessons[0]?.breve?');
 s=swap(s,"<strong>${LAB78[id]?'Caso breve con simulatore':'Caso breve'} · ${l.minutes} min</strong>", "<strong>${unitLessons(u).length>1?lezioni79(unitLessons(u).length):(LAB78[id]?'Caso breve con simulatore':'Caso breve')+' · '+l.minutes+' min'}</strong>");
 s=swap(s,"${st.deep && html`<${Deep}", "${l.caso82&&st.note&&html`<${FonteCaso82} l=${l}/>`}${st.deep && html`<${Deep}");
 s=swap(s,'const short = q.q.length <= 90','const short = !q.lesson?.caso82 && q.q.length <= 90');
 s=swap(s,'${short && html`<${Rally} pose=${pose}', '${q.lesson?.caso82&&q.key===q.lesson.key&&html`<${Scena82} l=${q.lesson}/>`}${short && html`<${Rally} pose=${pose}');
 s=swap(s,'const ISTEPS = { guess:', 'const ISTEPS = { mission82:Missione82, guess:');
 const begin=s.indexOf('function NumStep('),end=s.indexOf('const ISTEPS',begin);
 let num=s.slice(begin,end);
 num=swap(num,'const body = html`<div class="o-pad"','const metodo=metodoNum82(l,st);\n  const body = html`<div class="o-pad svolgi82"');
 num=swap(num,'<${Rich} text=${st.q} cls="q"/>','<${Rich} text=${st.q} cls="q"/>${metodo&&html`<${Formula82} metodo=${metodo}/><${Aiuto82} l=${l} st=${st}/>`}');
 num=swap(num,'const foot = html`<div class="o-col"', 'const foot = html`<div class=${metodo?"o-col rispostaF82":"o-col"}');
 num=swap(num,'<${Btn} cls="lg" disabled=${isNaN(val)', '<div class=${metodo?"controllaTeoria82":""}>${metodo&&html`<${StrumentiConto82} insert=${n=>{setS(String(+n.toFixed(dec)).replace(".",","))}}/>`}<${Btn} cls="lg" disabled=${isNaN(val)');
 num=swap(num,'>Controlla<//></div>','>Controlla<//></div></div>');
 num=swap(num,'const over = fb ?',`if(l.key==='basi-1-3'&&!ok&&fb){
    const motivo=val===2400?'Hai usato la base iniziale due volte. Il secondo anno anche i primi 200 € di interessi rendono il 10%.':val===420?'Hai trovato gli interessi guadagnati. Il saldo comprende anche i 2.000 € che avevi depositato.':val===2200?'Sei alla fine del primo anno. Ora applica il 10% ai 2.200 € ottenuti.':'';
    if(motivo)q.exp=motivo+'\\n\\n'+st.exp;
  }
  if(fb&&metodo)q.conti82=esitoTex82(metodo,st.ans,st.unit,metodo[0].includes('≈'));
  const over = fb ?`);
 s=swap(s,s.slice(begin,end),num);

 s=swap(s,"formula,unita,...extra});","formula,unita,arrotondato82:Math.abs(ans*100-Math.round(ans*100))>1e-6,...extra});");
 s=swap(s,'<${Rich} text=${q.exp} cls="sm"/></div>`}', '${rispostaTex82(q)}<${Rich} text=${q.exp} cls="sm"/></div>`}');
 s=swap(s,'<${Rich} text=${st.after} cls="sm"/>','${stimaFinale82(l,st)}<${Rich} text=${st.after} cls="sm"/>');
 // Mantieni visibile il procedimento anche nei ripassi e nelle varianti generate.
 s=swap(s,'const short = !q.lesson?.caso82','const short = !metodoQuiz82(q) && !q.lesson?.caso82');
 s=swap(s,'<div style=${{ marginTop: short ? 18 : 16,', '<${FormulaQuiz82} q=${q}/><div style=${{ marginTop: short ? 18 : 16,');
 s=swap(s,'<${Options} q=${question} sel=${sel}', '<${FormulaQuiz82} q=${question}/><${Options} q=${question} sel=${sel}');
 s=swap(s,'<${Figura80} q=${q}/>', '<${Figura80} q=${q}/><${FormulaQuiz82} q=${q}/>');
 s=swap(s,'<label htmlFor="valore80">', '<${Formula82} key=${q.key} metodo=${metodoAllenati82(q)}/><label htmlFor="valore80">');
 s=swap(s,"a+' × (1 + '+p+'%)^'+n);","a+' × (1 + '+p+'%)^'+n,'€',{capitalizzazione82:{C:a,p,n}});");
 s=swap(s,"const n=q.key.endsWith('#1')?3:2, tot=a*(1+p/100)**n;", "const n=q.key.endsWith('#1')?3:2, tot=a*(1+p/100)**n; q={...q,capitalizzazione82:{C:a,p,n}};");
 s=swap(s,"r.ans = N.a; r.key =", "if(N.t==='composto')r.capitalizzazione82={C:N.p.C,p:N.p.r,n:N.p.n};r.ans = N.a; r.key =");
 s=swap(s,"'[('+u+' × (600 − '","'['+u+' × (600 − '");
 s=swap(s,'<div style="margin-top:14px"><${Options} q=${q} sel=${sel} onSel=${onSel}', '<${FormulaQuiz82} q=${q}/><div style="margin-top:14px"><${Options} q=${q} sel=${sel} onSel=${onSel}');
 s=swap(s,"'Ogni anno anche gli interessi maturano interessi. '+fmt80(a)+' × (1 + '+p+'%)^'+n+' = '+euro80(tot)+'.'", "esitoConto82(q)");
 s=swap(s,'<div class="formula80">${q.exp}</div>','<div class="formula80">${equazione82(esitoTex82(metodoAllenati82(q),q.ans,q.unita,q.arrotondato82),superscritti82(q.exp))}</div><div class="percheF82">${esitoConto82(q)}</div>');
 s=swap(s,"function GuessStep({ st, top, onNext, scrollRef })","function GuessStep({ st, l, top, onNext, scrollRef })");
 const a=s.indexOf('function GuessStep('),b=s.indexOf('const body = html`',a);
 const g=s.indexOf('<${Rich} text=${st.q} cls="q"/>',b);
 if(g<0||g-b>1500)throw Error('Stima non trovata');
 s=s.slice(0,g)+swap(s.slice(g),'<${Rich} text=${st.q} cls="q"/>','<${Rich} text=${st.q} cls="q"/>${!locked&&metodoStima82(l,st)&&html`<${Formula82} metodo=${metodoStima82(l,st)}/>`}');
 s=swap(s,"${st.widget === 'compound' && html`<${CompoundWidget}/>`}",'${st.widget==="primoComposto82"&&html`<${PrimoComposto82}/>`}${l.key==="basi-1-3"&&i===3&&html`<${LibroComposto82}/>`}${st.widget==="compound"&&html`<${CompoundWidget}/>`}');
 s=swap(s,'<${Options} q=${q} sel=${sel} onSel=${set} locked=${checked}/>', '<${FormulaQuiz82} q=${q}/><${Options} q=${q} sel=${sel} onSel=${set} locked=${checked}/>');
 // Una pagina introduttiva a parte mantiene intatti i passi numerati dei
 // segnalibri, delle chat e dei risultati. Chi torna da Rally riprende il passo.
 s=swap(s,'const [intro79,setIntro79]',`const scheda82=teoriaLezione82(l);
  const [inizia82,studia82]=useState(()=>!at&&!ask&&!!scheda82&&steps[0]?.k!=="page");
  const [intro79,setIntro79]`);
 s=swap(s,'if(intro79)return html', 'if(inizia82)return html`<${PrimaTeoria82} nav=${nav} l=${l} scheda=${scheda82} titolo=${l.title} prova=${()=>studia82(false)}/>`;\n  if(intro79)return html');
 s=swap(s,"'I due negozi':'Prima di leggere'","'I due negozi':'Prova tu'");
 s=swap(s,'bg=${GIALLO}>Prima di leggere<//>', 'bg=${GIALLO}>Prova tu<//>');
 s=swap(s,"'Prima di leggere: tu che dici?'", "teoriaLezione82(l)?'Ora tocca a te!':'Tu che dici?'");
 s=swap(s,'const over = st.k !== \'q\' ? null',`if(st.k==='q'&&!locked&&(scheda82||metodoQuiz82(st.q))&&l.kind!=='los'){
    foot=html\`<div class="piedeIdea82"><\${StrumentiConto82} scheda=\${scheda82} soloTeoria=\${!scheda82?.[2]&&!metodoQuiz82(st.q)&&!!scheda82}/>\${foot}</div>\`;
  }
  const over = st.k !== 'q' ? null`);
 s=swap(s,"const foot = !locked ? html`<${Btn} cls=\"lg\" disabled=${choice ?", "const azioneStima82 = !locked ? html`<${Btn} cls=\"lg\" disabled=${choice ?");
 s=swap(s,'  // il foglio per scrivere il numero:',`  const usaStima82=n=>{
    const v=+n.toFixed(dec);
    if(v<st.min||v>st.max)return 'La stima deve essere tra '+u(st.min)+' e '+u(st.max)+'.';
    setV(v);setMoved(true);requestAnimationFrame(()=>scrollRef.current?.querySelector('.o-bign')?.scrollIntoView({block:'nearest'}));
  };
  const ripasso82=teoriaLezione82(l);
  const foot=locked||!ripasso82?azioneStima82:html\`<div class="piedeIdea82">
    <\${StrumentiConto82} scheda=\${ripasso82} soloTeoria=\${choice&&!ripasso82[2]} insert=\${choice?undefined:usaStima82}/>
    \${azioneStima82}</div>\`;
  // il foglio per scrivere il numero:`);
 s=swap(s,'function LeverStep({ st, top, onNext, scrollRef })','function LeverStep({ st, l, top, onNext, scrollRef })');
 s=swap(s,'<span class="o-lab">Muovi le leve</span>', '${teoriaLezione82(l)&&html`<${StrumentiConto82} scheda=${teoriaLezione82(l)}/>`}<span class="o-lab">Muovi le leve</span>');
 s=swap(s,'<${Prova78} key=${l.key} id=${l.key.slice(7)}/>', '${scheda82&&html`<${StrumentiConto82} scheda=${scheda82}/>`}<${Prova78} key=${l.key} id=${l.key.slice(7)}/>');
 // Anche "Fai i conti" e le storie di Nora hanno la teoria prima del giro.
 s=swap(s,'function Giro80({nav,title,items,id,daily82,solo=false,calcolo=false}){',`function Giro80({nav,title,items,id,daily82,solo=false,calcolo=false}){
  const [avvioTeoria82,mostra82]=useState(()=>!!(calcolo||items[0]?.story||items[0]?.scelta));
  const primo82=teoriaGiro82(items[0]);`);
 s=swap(s,'  if(res[i])return html`<${Esito80}', '  if(avvioTeoria82&&primo82)return html`<${PrimaTeoria82} nav=${nav} titolo=${title} scheda=${primo82} prova=${()=>mostra82(false)}/>`;\n  if(res[i])return html`<${Esito80}');
 const oldFoot=s.slice(s.indexOf('    foot=${!q.scelta&&html'),s.indexOf('    <div class="o-pad o-test play80">'));
 if(!oldFoot.includes('nav.openCalc')||oldFoot.length>460)throw Error('Barra di allenamento non trovata');
 s=swap(s,oldFoot,`    foot=\${html\`<div class="piedeIdea82">
      <\${StrumentiConto82} scheda=\${teoriaGiro82(q)} insert=\${q.numeric?(v=>{const t=String(Math.round((v+1e-10)*100)/100).replace('.',',');if(input80(t)==null||t.length>15)return 'Il risultato è troppo grande per la casella.';setNum(t);requestAnimationFrame(()=>document.getElementById('valore80')?.scrollIntoView({block:'nearest'}))}):undefined}/>
      \${!q.scelta&&html\`<\${Btn} cls="lg" disabled=\${val==null} bg=\${MENTA} onClick=\${()=>submit(val)}>Controlla<//>\`}
    </div>\`}>
`);
 s=swap(s,'    ${q.offerte.map(({r,y},i)=>html`<button', '    <${Formula82} metodo=${[q.fig==="limite"?"Margine mensile = limite − rata":confrontoMutui82[2]]}/>\n    ${q.offerte.map(({r,y},i)=>html`<button');
 s=swap(s,'    foot = html`<${Btn} cls="lg" onClick=${next}>Ho capito<//>`;', '    if(i===0&&scheda82?.[2])body=html`<${React.Fragment}>${body}<div class="o-pad"><${Formula82} metodo=${[scheda82[2]]} modello=${modelliTeoria82.get(scheda82)}/></div><//>`;\n    foot = html`<${Btn} cls="lg" onClick=${next}>Ho capito<//>`;');
 s=s.replaceAll('<${Rich} text=${conNota(q,sel).exp||\'\'} cls="sm"/>', ()=>'<${React.Fragment}>${rispostaTex82(q)}<${Rich} text=${conNota(q,sel).exp||\'\'} cls="sm"/><//>');
 // Conteggi calcolati dai capitoli reali, senza cambiare l’ordine dei corsi.
 s=swap(s,"+capitoli79(c.caps.length)}\n   click=", "+capitoli79(c.caps.length)+(corsiBase82.includes(c.code)?' · '+lezioni79(contaLezioni82(c)):'')}\n   click=");
 s=swap(s,"+capitoli79(size)} tabs=", "+capitoli79(size)+(cs.length&&cs.every(c=>corsiBase82.includes(c.code))?' · '+lezioni79(cs.reduce((t,c)=>t+contaLezioni82(c),0)):'')} tabs=");
 return s;
}
