// I moduli italiani si applicano dopo la costruzione delle altre lingue.
export function strumenti82(s,src,swap){
 const calc='function TICalculator({\n  onClose\n}) {';
 s=swap(s,calc,src('calcolatrice.js')+'\nfunction TICalculator({onClose,onInsert,answerMode}) {');
 s=swap(s,'RichText, TICalculator, AiChatModal,','RichText, TICalculator, CalcChat82, AiChatModal,');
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
 s=swap(s,'`;\nfunction ordInjectCss()',src('calcolatrice.css')+'\n'+src('casi.css')+'\n`;\nfunction ordInjectCss()');
 s=swap(s,'<input aria-label="AI Coach"', '<${K.CalcChat82} edit=${setQ}/><input aria-label="AI Coach"');
 s=swap(s,'const BASI_LIST = ', 'const RACCOLTA82 = '+JSON.stringify(lessons)+';\n'+src('casi.js')+'\n'+src('missioni.js')+'\nconst BASI_LIST = ');
 s=swap(s,'lab:null,lessons:[l]', 'lab:null,lessons:[l,...aggiunte82(key)]');
 s=swap(s,'lessons[0]?.breve?', 'lessons.length===1&&lessons[0]?.breve?');
 s=swap(s,"<strong>${LAB78[id]?'Caso breve con simulatore':'Caso breve'} · ${l.minutes} min</strong>", "<strong>${unitLessons(u).length>1?lezioni79(unitLessons(u).length):(LAB78[id]?'Caso breve con simulatore':'Caso breve')+' · '+l.minutes+' min'}</strong>");
 s=swap(s,"${st.deep && html`<${Deep}", "${l.caso82&&st.note&&html`<${FonteCaso82} l=${l}/>`}${st.deep && html`<${Deep}");
 s=swap(s,'const short = q.q.length <= 90','const short = !q.lesson?.caso82 && q.q.length <= 90');
 s=swap(s,'${short && html`<${Rally} pose=${pose}', '${q.lesson?.caso82&&q.key===q.lesson.key&&html`<${Scena82} l=${q.lesson}/>`}${short && html`<${Rally} pose=${pose}');
 s=swap(s,'const ISTEPS = { guess:', 'const ISTEPS = { mission82:Missione82, guess:');
 const begin=s.indexOf('function NumStep('),end=s.indexOf('const ISTEPS',begin);
 const num=s.slice(begin,end);
 s=swap(s,num,swap(num,'<${Rich} text=${st.q} cls="q"/>','<${Rich} text=${st.q} cls="q"/>${l.caso82&&html`<${Aiuto82} st=${st} setS=${setS}/>`}'));
 return s;
}
