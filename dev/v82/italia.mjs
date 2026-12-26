// I moduli italiani si applicano dopo la costruzione delle altre lingue.
/* I conti vanno avanti con il numero intero, non con quello arrotondato che si legge sullo schermo: 5 ÷ 12 si legge 0,42,
   ma la rata di un mutuo vuole 0,41666… S.pieno è il numero intero di quello che c'è sullo schermo; chi scrive a mano lo cancella */
function contiInteri(s,swap){
 const a=s.indexOf('function TICalculator('),b=s.indexOf('// ========== AI ON-DEVICE',a);if(a<0||b<a)throw Error('Calcolatrice inattesa');let c=s.slice(a,b);
 c=swap(c,'const fmt = n => {\n','const fmt = n => {\n    S.pieno = n;\n');
 c=swap(c,"const cur = () => S.input !== '' ? parseFloat(S.input) || 0 : parseFloat(String(S.display).replace(/,/g, '')) || 0;",
  "const cur = () => S.input !== '' ? parseFloat(S.input) || 0 : Number.isFinite(S.pieno) ? S.pieno : parseFloat(String(S.display).replace(/,/g, '')) || 0;");
 const mani=/S\.display = (S\.input|'0'|'\.\.\.')/g;if((c.match(mani)??[]).length!==6)throw Error('Calcolatrice inattesa');
 c=c.replace(mani,(t)=>'S.pieno = null, '+t);
 // il segno cambia sul risultato intero, e il numero resta scritto come prima
 c=swap(c,'const plusMinus = () => {\n',"const plusMinus = () => {\n    if (S.input === '') { const v = cur(); if (v) show(-v); return; }\n");
 return s.slice(0,a)+c+s.slice(b);
}
export function strumenti82(s,src,swap){
 s=contiInteri(s,swap);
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
 const first=`return React.createElement(CalcPanel82,{onClose,onInsert,answerMode,value:S.display,pieno:cur()},...body);`;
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
 num=swap(num,'<${Rich} text=${st.q} cls="q"/>','<${Rich} text=${st.q} cls="q"/>${metodo&&html`<${Aiuto82} l=${l} st=${st}/>`}');
 num=swap(num,'const foot = html`<div class="o-col"', 'const foot = html`<div class=${metodo?"o-col rispostaF82":"o-col"}');
 num=swap(num,'<${Btn} cls="lg" disabled=${isNaN(val)', '<div class=${metodo?"controllaTeoria82":""}>${metodo&&html`<${StrumentiConto82} insert=${n=>{setS(String(+n.toFixed(dec)).replace(".",","))}}/>`}<${Btn} cls="lg" disabled=${isNaN(val)');
 num=swap(num,'>Controlla<//></div>','>Controlla<//></div></div>');
 // Il primo errore è una pausa. Il risultato è definitivo solo se si
 // chiede la soluzione o si conferma un secondo tentativo.
 num=swap(num,'const val = valoreNum(s);','const val = valoreNum(s); const [fase82,faseNum82]=useState(0);');
 num=swap(num,"setFb(Math.abs(val - st.ans) <= (st.tol || 0) + 1e-9 ? 'ok' : 'ko')",
   'Math.abs(val-st.ans)<=(st.tol||0)+1e-9?setFb("ok"):metodo&&!fase82?faseNum82(1):setFb("ko")');
 num=swap(num,'const over = fb ?',`if(fb&&metodo){
    q.conti82=st.soluzione||esitoTex82(metodo,st.ans,st.unit,metodo[0].includes('≈'));
    if(l.key==='basi-1-3')q.exp='**Saldo finale di '+withUnit(st.ans,st.unit,ansDec)+'.** '+(ok?'':spiegaSaldo82(val)+' ')+st.exp;
  }
  const over = !fb&&fase82===1 ? html\`<\${Riprova82} consiglio=\${indizioConto82(l,st,val)}
    riprova=\${()=>{faseNum82(2);setS('')}} soluzione=\${()=>setFb('ko')}/>\` : fb ?`);
 s=swap(s,s.slice(begin,end),num);

 s=swap(s,"formula,unita,...extra});","formula,unita,arrotondato82:Math.abs(ans*100-Math.round(ans*100))>1e-6,...extra});");
 s=swap(s,'<${Rich} text=${q.exp} cls="sm"/></div>`}', '<${Rich} text=${q.exp} cls="sm"/>${rispostaTex82(q)}</div>`}');
 s=swap(s,'<${Rich} text=${st.after} cls="sm"/>','<${Rich} text=${st.after} cls="sm"/>${stimaFinale82(l,st)}');
 // Nel testo delle domande lasciamo soltanto i dati del problema.
 s=swap(s,'const short = !q.lesson?.caso82','const short = !metodoQuiz82(q) && !q.lesson?.caso82');
 s=swap(s,"a+' × (1 + '+p+'%)^'+n);","a+' × (1 + '+p+'%)^'+n,'€',{capitalizzazione82:{C:a,p,n}});");
 s=swap(s,"const n=q.key.endsWith('#1')?3:2, tot=a*(1+p/100)**n;", "const n=q.key.endsWith('#1')?3:2, tot=a*(1+p/100)**n; q={...q,capitalizzazione82:{C:a,p,n}};");
 s=swap(s,"r.ans = N.a; r.key =", "if(N.t==='composto')r.capitalizzazione82={C:N.p.C,p:N.p.r,n:N.p.n};r.ans = N.a; r.key =");
 s=swap(s,"'[('+u+' × (600 − '","'['+u+' × (600 − '");
 s=swap(s,"'Ogni anno anche gli interessi maturano interessi. '+fmt80(a)+' × (1 + '+p+'%)^'+n+' = '+euro80(tot)+'.'", "esitoConto82(q)");
 s=swap(s,'<div class="formula80">${q.exp}</div>','<div class="formula80">${equazione82(esitoTex82(metodoAllenati82(q),q.ans,q.unita,q.arrotondato82),superscritti82(q.exp))}</div><div class="percheF82">${esitoConto82(q)}</div>');
 s=swap(s,"function GuessStep({ st, top, onNext, scrollRef })","function GuessStep({ st, l, top, onNext, scrollRef })");
 s=swap(s,"${st.widget === 'compound' && html`<${CompoundWidget}/>`}",'${st.widget==="primoComposto82"&&html`<${PrimoComposto82}/>`}${st.widget==="compound"&&html`<${CompoundWidget}/>`}');
 // Una pagina introduttiva a parte mantiene intatti i passi numerati dei
 // segnalibri, delle chat e dei risultati. Chi torna da Rally riprende il passo.
 s=swap(s,'const [intro79,setIntro79]',`const scheda82=teoriaLezione82(l);
  const [inizia82,studia82]=useState(()=>!at&&!ask&&!!scheda82&&steps[0]?.k!=="page");
  const [intro79,setIntro79]`);
 // Il secondo tentativo usa gli stessi dati e non registra due esiti.
 s=swap(s,'const ok = sel === st.q.ans; recordAnswer(st.q, ok);',
   'const ok = sel === st.q.ans; if(!ok&&scheda82&&st.q.options.length>2&&faseQuiz82===0){cambiaQuiz82(1);return} registra82(ok); };\n  const registra82 = ok => { recordAnswer(st.q, ok);');
 s=swap(s,'const scheda82=teoriaLezione82(l);','const scheda82=teoriaLezione82(l);\n  const [faseQuiz82,cambiaQuiz82]=useState(0);\n  useEffect(()=>cambiaQuiz82(0),[i]);');
 s=swap(s,"const over = st.k !== 'q' ? null : fb === 'ok' ?",`const over = st.k !== 'q' ? null : !fb&&faseQuiz82===1
    ? html\`<\${Riprova82} consiglio=\${indizioQuiz82(st.q)} riprova=\${()=>{setSel(null);cambiaQuiz82(2)}} soluzione=\${()=>registra82(false)}/>\`
    : fb === 'ok' ?`);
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
 s=swap(s,'    foot = html`<${Btn} cls="lg" onClick=${next}>Ho capito<//>`;', '    if(i===0&&scheda82?.[2]&&!st.text?.includes("$$"))body=html`<${React.Fragment}>${body}<div class="o-pad"><${Formula82} esempio=${scheda82[3]} metodo=${[scheda82[2]]} modello=${modelliTeoria82.get(scheda82)}/></div><//>`;\n    foot = html`<${Btn} cls="lg" onClick=${next}>Ho capito<//>`;');
 s=s.replaceAll('<${Rich} text=${conNota(q,sel).exp||\'\'} cls="sm"/>', ()=>'<${React.Fragment}>${rispostaTex82(q)}<${Rich} text=${conNota(q,sel).exp||\'\'} cls="sm"/><//>');
 // Conteggi calcolati dai capitoli reali, senza cambiare l’ordine dei corsi.
 s=swap(s,"+capitoli79(c.caps.length)}\n   click=", "+capitoli79(c.caps.length)+(mostraTotale82(c)?' · '+lezioni79(contaLezioni82(c)):'')}\n   click=");
 s=swap(s,"+capitoli79(size)} tabs=", "+capitoli79(size)+(cs.length&&cs.every(mostraTotale82)?' · '+lezioni79(cs.reduce((t,c)=>t+contaLezioni82(c),0)):'')} tabs=");
 return s;
}
