// La calcolatrice usa lo stesso motore nei quiz, nelle lezioni e in chat.
// Il dialogo nativo resta sopra anche alla chat aperta da una lezione.
function CalcChat82({edit}){
 const [open,setOpen]=useState(false), h=React.createElement;
 return h(React.Fragment,null,
  h('button',{type:'button','aria-label':'Apri calcolatrice',title:'Calcolatrice',
    style:{width:44,height:44,flex:'none',borderRadius:14,background:'#d9ecff',color:'#121b2f',border:'none',display:'grid',placeItems:'center',padding:0},
    onClick:()=>setOpen(true)},h(Calculator,{size:22})),
  open&&h(TICalculator,{onClose:()=>setOpen(false),onInsert:value=>edit(s=>s+(s&&!/\s$/.test(s)?' ':'')+value)}));
}
function CalcPanel82({onClose,onInsert,answerMode,value,pieno,children}){
 const ref=useRef(null), h=React.createElement;
 React.useLayoutEffect(()=>{
   const d=ref.current, previous=document.activeElement, viewport=window.visualViewport;
   if(previous?.matches('input,textarea'))previous.blur();
   const resize=()=>{
     d.style.setProperty('--visH',(viewport?.height||window.innerHeight)+'px');
     d.style.setProperty('--visY',(viewport?.offsetTop||0)+'px');
   };
   resize();
   if(d.showModal)d.showModal();else d.setAttribute('open','');
   viewport?.addEventListener('resize',resize);
   viewport?.addEventListener('scroll',resize);
   window.addEventListener('resize',resize);
   return ()=>{
     viewport?.removeEventListener('resize',resize);
     viewport?.removeEventListener('scroll',resize);
     window.removeEventListener('resize',resize);
     d.close?.();
     if(previous?.matches('button'))previous.focus({preventScroll:true});
   };
 },[]);
 const number=String(value).replace(/,/g,'');
 const usable=/^[+-]?\d*\.?\d+(?:e[+-]?\d+)?$/i.test(number)&&Number.isFinite(+number);
 const [display,...rest]=children;
 return h('dialog',{className:'calc82',ref,'aria-label':'Calcolatrice',onCancel:e=>{e.preventDefault();onClose()},
    onClick:e=>{if(e.target===e.currentTarget)onClose()},onKeyDown:e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();onClose()}}},
   h('section',null,
     h('header',null,h('strong',null,'Calcolatrice'),
       h('button',{type:'button','aria-label':'Chiudi calcolatrice',onClick:onClose},'Chiudi',h(X,{size:20,strokeWidth:3}))),
     h('div',{className:'display82','aria-live':'polite'},display),
     h('div',{className:'keys82'},...rest),
     onInsert&&h('button',{type:'button',className:'insert82',disabled:!usable,onClick:()=>{
       // come risposta va il numero intero: arrotonda chi controlla
       onInsert((answerMode&&Number.isFinite(pieno)?String(+pieno.toPrecision(12)):number).replace('.',','));onClose()
     }},answerMode?'Usa come risposta':'Inserisci nella chat',h(ChevronRight,{size:18}))));
}
