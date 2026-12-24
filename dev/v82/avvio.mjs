// Inserito direttamente nell'HTML. Deve funzionare prima di React, durante il
// download dei moduli, e anche senza rete nella copia locale per iPhone.
function preparaAvvio82(boot,localStorage,sessionStorage,lang){
 const params=new URLSearchParams(location.search);
 const replay=params.get('sigla');
 let mode='reading';
 if(params.has('code') || params.has('error') || /^#(?:sfida|gara|stima95)=/.test(location.hash))mode='skip';
 try{
   if(['finlearn_gara_invito','finlearn_sfida_invito','fl_resume'].some(k=>sessionStorage.getItem(k)))mode='skip';
 }catch{}
 if(mode!=='skip' && replay!=='iniziale'){
   if(replay!==null)mode='replay';
   else try{if(localStorage.getItem('fl_avvio81')==='1')mode='quick'}catch{}
 }
 boot.dataset.mode=mode;
 boot.lang=lang;
 boot.setAttribute('aria-label',lang==='fr'?'Ouverture de Centcraft':lang==='en'?'Loading Centcraft':'Apertura di Centcraft');
 if(mode==='reading'){
   const picture=document.getElementById('illustrazione82').content.cloneNode(true);
   boot.replaceChildren(picture);
   boot.querySelector('button').onclick=()=>location.reload();
 }
}

// Il segnale di fine è il primo commit della schermata utilizzabile, mai la
// durata dell'animazione. Una richiesta interrotta non conta come primo avvio.
function useAvvio82(loading){
 React.useLayoutEffect(()=>{
   const boot=document.getElementById('boot');
   if(!boot)return;
   if(boot.dataset.mode==='reading'){
     if(loading)return;
     try{localStorage.setItem('fl_avvio81','1')}catch{}
   }
   boot.remove();
 },[loading]);
}

export function avvioApp(app,swap){
 const start='  const [showSplash,setShowSplash]=useState(()=>{';
 app=swap(app,'function FinLearnMain() {',useAvvio82.toString()+'\nfunction FinLearnMain() {');
 app=swap(app,start,`  useAvvio82(loading);
  const avvio82=document.getElementById('boot')?.dataset.mode;
`+start+`
    if(avvio82==='reading'||avvio82==='skip')return false;`);
 return swap(app,'  // Show splash first',`  if(loading && avvio82==='reading')return null;
  // La riapertura e la riproduzione manuale mantengono la sigla originale.`);
}

export function avvioHtml(page,app,src,swap){
 // Usa lo stesso profilo e la stessa regola per la lingua dell'app.
 const storage=src('storage82.js').replaceAll('export const','const');
 const lang=app.match(/const FL_LANG = \(\(\) => \{[\s\S]*?\n\}\)\(\);/);
 if(!lang)throw Error('Manca la selezione della lingua');
 const mark=swap(src('wordmark.svg'),'opacity="0"','transform="translate(196.5 575) scale(.965278)"')
   .replace(/data-x="([-\d.]+)"/g,'transform="translate($1 0)"');
 const art=swap(src('lettura.svg'),'<!-- WORDMARK -->',mark)
   .replace(' xmlns="http://www.w3.org/2000/svg"','').replace(/>\s+</g,'><');
 const base=page.match(/  <div id="root">(<div id="boot">.*<\/div>)<\/div>/);
 if(!base)throw Error('Manca la schermata di avvio');
 page=swap(page,'<script src="https://cdn.tailwindcss.com">','<script defer src="https://cdn.tailwindcss.com">');
 page=swap(page,'  </style>',src('avvio.css')+'  </style>');
 return swap(page,base[0],`  <template id="illustrazione82">${art}
    <button type="button"><span class="it82">Riprova</span><span class="en82">Retry</span><span class="fr82">Réessayer</span></button>
  </template>
  <div id="root"></div>${base[1].replace('id="boot"','id="boot" role="status"')}
  <script id="avvio82">
  (function(){
    ${storage}
    ${lang[0]}
    (${preparaAvvio82.toString()})(document.getElementById('boot'),localStorage,sessionStorage,FL_LANG);
    document.getElementById('illustrazione82').remove();
    // in italiano la prima schermata è disegnata dal motore delle lezioni: i suoi file partono insieme all'app, non dopo
    if(FL_LANG==='it'&&document.head){
      const anticipa=(rel,href,altro)=>document.head.append(Object.assign(document.createElement('link'),{rel,href,...altro}));
      for(const f of ['ordine.js','sigla.js','lezioni/apri.js','lezioni/motore.js','lezioni/mondi.js','lezioni/strada.js','lezioni/oggetti.js'])anticipa('modulepreload',f);
      anticipa('preload','lezioni/bricolage.woff2',{as:'font',type:'font/woff2',crossOrigin:'anonymous'});
    }
  })();
  </script>`);
}
