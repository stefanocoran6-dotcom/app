// I link si aprono prima dell'accesso. Il gioco è in italiano, ma non cambia
// la preferenza di lingua di chi apre il link da un'altra edizione.
export function integraAppSfida95(s){
 const uno=(a,b)=>{
  if(s.split(a).length!==2)throw Error('Stime · riferimento da aggiornare '+a);
  s=s.replace(a,()=>b);
 };
 uno('const FL_LANG = (() => {', "const FL_LANG = (() => {\n  if(location.hash.startsWith('#stima95='))return 'it';");
 uno('const {OrdineApp,OrdineSplash,OrdineWelcome}', 'const {OrdineApp,OrdineSplash,OrdineWelcome,InvitoStima95}');
 uno("  if(loading && avvio82==='reading')return null;",`  const [invito95,apri95]=useState(()=>location.hash.startsWith('#stima95=')?location.hash:'');
  useEffect(()=>{
    const leggi=()=>{
      if(location.hash.startsWith('#stima95=')&&!InvitoStima95){location.reload();return}
      apri95(location.hash.startsWith('#stima95=')?location.hash:'');
    };
    window.addEventListener('hashchange',leggi);
    return ()=>window.removeEventListener('hashchange',leggi);
  },[]);
  if(loading && avvio82==='reading')return null;
  if(invito95&&InvitoStima95)return React.createElement(InvitoStima95,{
    key:invito95,hash:invito95,chiudi:()=>{
      try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
      apri95('');setShowSplash(false);
      try{if(['en','fr'].includes(localStorage.getItem('fl_lang')))location.reload()}catch{}
    }
  });`);
 return s;
}
