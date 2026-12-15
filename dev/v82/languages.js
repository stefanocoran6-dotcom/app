// Read by both the lightweight loading screen and the React app.
const FL_LANG = (() => {
  const valid = l => ['it','en','fr'].includes(l);
  try {
    const url = new URLSearchParams(location.search);
    const requested = url.get('lang');
    if (valid(requested)) {
      try { localStorage.setItem('fl_lang',requested); localStorage.setItem('fl_lang_chosen','1'); } catch {}
      return requested;
    }
    const saved=localStorage.getItem('fl_lang');
    if (valid(saved)) return saved;
    if (['fl2_state','finlearn_user','finlearn_los_progress'].some(k=>localStorage.getItem(k)))return 'it';
  } catch {}
  const primary = ((navigator.languages||[])[0] || navigator.language || 'it').split('-')[0].toLowerCase();
  return valid(primary)?primary:'it';
})();
if(new URLSearchParams(location.search).has('lang')){
  try {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(history.state,'',url);
  } catch {}
}
let FL_EN_LOADED=false, FL_FR=false;
const {OrdineApp,OrdineSplash,OrdineWelcome} = await (async()=>{
  try {
    if(FL_LANG==='fr'){
      const pack=await import('./ordine_fr.js');
      FL_FR=FL_EN_LOADED=true;
      return pack;
    }
    if(FL_LANG==='en'){
      const pack=await import('./ordine_en.js');
      FL_EN_LOADED=true;
      return pack;
    }
  } catch(err){ console.warn('Centcraft locale unavailable',err) }
  return import('./ordine.js');
})();
document.documentElement.lang=FL_EN_LOADED?FL_LANG:'it';
