import {readFileSync,readdirSync,cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {USCITA82} from './uscita.mjs';
const qui=f=>new URL(f,import.meta.url);
// Le lezioni nuove entrano nella sequenza di Impara. Solo nella versione italiana.
export function integra100(s){
 const uno=(a,b)=>{if(s.split(a).length!==2)throw Error('Lezioni nuove · riferimento da aggiornare '+a);s=s.replace(a,()=>b)};
 uno(' blocchi91.set(x.u,righe);return righe;',' const nuove=ordina100(x,righe);blocchi91.set(x.u,nuove);return nuove;');
 uno(" case 'lezione':return Number(isHad(e.key));"," case 'lezione':return Number(fatta100(e));");
 uno("lista.find(e=>e.l===vecchia)","(ok||!lista[0]?.nuova?lista.find(e=>e.l===vecchia||e.nuova?.ls.includes(vecchia)):null)");
 uno(" if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);"," if(e.nuova)return apri('nuova100',{rid:r.id,id:e.id});\n if(e.screen==='lezione')return apri78({...nav,go:apri},e.x,e.l);");
 uno('finito:!prossima,progresso:fatte/v.length}',"finito:!prossima,progresso:fatte/v.length,...(v.some(e=>e.nuova)?{lezioni:v.filter(e=>e.screen==='lezione').length,lette:v.filter(e=>e.screen==='lezione'&&statoPasso91(e,s)).length}:{})}");
 uno('const aperto=lista.find(e=>e.id===cerca);','const aperto=lista.find(e=>segno100(e,cerca));');
 uno(' const aperta=v.find(e=>e.id===ultima)||v.find(e=>note.includes(e.id));',' const aperta=v.find(e=>segno100(e,ultima))||v.find(e=>note.some(n=>segno100(e,n)));');
 s=s.replaceAll('e.l.minutes','(e.min||e.l.minutes)');
 uno(' /* IT78 */if (LANG === "it") return html`<${Learn82} nav=${nav}/>`;/* /IT78 */',' /* IT78 */if (LANG === "it") return html`<${Casa100} nav=${nav}/>`;/* /IT78 */');
 uno('completa=${()=>mostra95(false)}','completa=${()=>{subito100();enter(()=>auth.guest())}}');
 uno("  if(chiedi95&&!inv)body=html`<${Caffe95}","  const inv100=useMemo(()=>!dopo&&!inv&&invito100(),[]);\n  useEffect(()=>{if(inv100){subito100(inv100);enter(()=>auth.guest())}},[]);\n  if(inv100)body=html`<div class=\"o-scr\" style=\"background:#fff\"></div>`;\n  else if(chiedi95&&!inv)body=html`<${Apertura100}");
 // ogni corso è una strada: chi apre un corso, o torna in città da un'attività, ci arriva davanti
 uno('function Corso79({nav,code,vista}){','function Corso79({nav,code,vista}){\n if(LANG===\'it\')return html`<${Verso100} nav=${nav} code=${code}/>`;');
 uno(' const vai=replace?nav.replace:nav.go;\n',' if(LANG===\'it\')return vaiStrada100(nav,x.corso.code,x.n);\n const vai=replace?nav.replace:nav.go;\n');
 // la mappa degli argomenti è l'unico elenco: ci portano tutte le porte che prima aprivano corsi, aree e obiettivi
 uno(' catalogo:p=>html`<${Esplora79} ...${p}/>`,'," catalogo:p=>LANG==='it'?html`<${Mappa100} ...${p}/>`:html`<${Esplora79} ...${p}/>`,");
 uno(' obiettivo79:p=>html`<${Scelta79} ...${p}/>`,'," obiettivo79:p=>LANG==='it'?html`<${Mappa100} ...${p} scheda=\"obiettivo\"/>`:html`<${Scelta79} ...${p}/>`,");
 uno(' percorso80:p=>html`<${Percorso80} ...${p}/>`,'," percorso80:p=>LANG==='it'?html`<${Percorso100} ...${p}/>`:html`<${Percorso80} ...${p}/>`,");
 uno("nav.go('area79',{id:'mercati'});","nav.go(LANG==='it'?'catalogo':'area79',{id:'mercati'});");
 // le 22 materie sono percorsi: Allenati, il ripasso, i risultati e Rally seguono quella che stai studiando
 uno('elenco79=[...rotte78(),','elenco79=[...rotteMaterie100(),...rotte78(),');
 uno('function rotta79(id){return rotte79().find(r=>r.id===id)||rotte79()[0]}','function rotta79(id){return rotte79().find(r=>r.id===id)||rotte78()[0]}');
 // i link diretti: …#impara-Bi1-5 porta davanti al capitolo 5 di quella strada
 uno("nav.tab('home');nav.go('corso79',{code:c.code});\n     nav.go('percorso',{course:c.app.id,unit:c.caps[base?4:5].u.id});","vaiStrada100(nav,c.code,base?5:6);");
 uno("nav.tab('home');nav.go('corso79',{code:c.code});\n       if(n)nav.go('percorso',{course:c.app.id,unit:c.caps[n-1].u.id});","vaiStrada100(nav,c.code,n);");
 // le cornici di tutte le altre schermate prendono la forma della lezione
 uno('function Frame82({nav,tab,children,overlay}){\n',"function Frame82({nav,tab,children,overlay}){\n if(LANG==='it'&&tab!=='home')return html`<${Frame100} nav=${nav} tab=${tab} overlay=${overlay}>${children}<//>`;\n");
 uno('function Page79({nav,title,back,children,',"function Page79(p){return LANG==='it'?html`<${Page100} ...${p}/>`:html`<${Pagina79} ...${p}/>`}\nfunction Pagina79({nav,title,back,children,");
 uno('function TopBar({ onClose,',"function TopBar(p){return LANG==='it'?html`<${Barra100} ...${p}/>`:html`<${BarraAlta} ...${p}/>`}\nfunction BarraAlta({ onClose,");
 uno('function Room({ color, tab,',"function Room(p){return LANG==='it'?html`<${Room100} ...${p}/>`:html`<${Stanza} ...${p}/>`}\nfunction Stanza({ color, tab,");
 uno('const tabRef = useRef(tab); tabRef.current = tab;','const tabRef = useRef(tab); tabRef.current = tab;tabOra100=tab;');
 // a ogni cambio di schermata le barre del telefono prendono il colore di quella davanti
 uno('  const top = stack.length - 1;\n  const tabScreen',"  const top = stack.length - 1;\n  useEffect(()=>{window.fermi100=!stack.length;if(LANG==='it')tingi100()});\n  const tabScreen");
 uno('    <${TermHost}/>\n    ${dopo && html`','    ${LANG===\'it\'&&html`<i class="orlo100" aria-hidden="true"></i>`}\n    <${TermHost}/>\n    ${dopo && html`');
 uno('    <${GameTop82} nav=${nav} g=${g} gOk=${gOk} gFatta=${gFatta} gioca=${gioca} a=${a} fila=${fila}/>','    ${GameTop82({nav,g,gOk,gFatta,gioca,a,fila})}');
 // in fondo al Profilo si legge di quando è la versione che hai sul telefono
 uno("${R('Obiettivo', /* IT78 */attiva79().title","${R(LANG==='it'?'La tua materia':'Obiettivo', /* IT78 */attiva79().title");
 uno("R('Tutte le materie', 'Corsi, capitoli e lezioni'","R(LANG==='it'?'La mappa degli argomenti':'Tutte le materie', LANG==='it'?'22 materie':'Corsi, capitoli e lezioni'");
 uno("'Tutte le materie':'The map'} click=${()=>nav.go('catalogo')}/>\n <//>`;","'La mappa degli argomenti':'The map'} click=${()=>nav.go('catalogo')}/>\n  ${it82&&html`<p class=\"versione100\">Versione del "+USCITA82.data+"</p>`}\n <//>`;");
 // gli oggetti in 3D delle lezioni anche nelle altre schermate: righe, schede, notizie, figurine
 uno('function Row82({icon,color=',"function Row82(p){return LANG==='it'?html`<${Riga100} ...${p}/>`:html`<${Riga82} ...${p}/>`}\nfunction Riga82({icon,color=");
 const tegola=n=>"  ${LANG==='it'&&html`<${Tegola100} n=${"+n+"}/>`}";
 uno("  <span><small>${m?'Lezione e simulatore':",tegola("rami?'bivio':nuovo?'casetta':banca?'montagneRusse':'bilancia'")+"<span><small>${m?'Lezione e simulatore':");
 uno("   <span><small>${m?'Approfondisci · due prove':",tegola("'cedole'")+"<span><small>${m?'Approfondisci · due prove':");
 uno("  <span><small>${due?due+' da ripassare':all.length",tegola("'lente'")+"<span><small>${due?due+' da ripassare':all.length");
 uno('<img class="cup82" alt="" src="./coppa.svg"/>','${LANG===\'it\'?html`<${Ogg100} n="coppa" alto=${164} cls="premio100"/>`:html`<img class="cup82" alt="" src="./coppa.svg"/>`}');
 uno('  <section class="banner82 daily82">\n','  <section class="banner82 daily82"><${Ogg100} n=${done?\'gara\':n?\'sveglia\':\'bersaglio\'} alto=${164} cls="premio100"/>\n');
 uno("<strong>${lead.numero||lead.cat}</strong></div>","<strong>${lead.numero||lead.cat}</strong></div>${it82&&html`<${Ogg100} n=${oggNews100(lead)} alto=${112} cls=\"notizia100\"/>`}");
 uno("${rows.map((a,i)=>html`<${Row82} key=${a.id} title=${a.titolo} icon=","${rows.map((a,i)=>html`<${Row82} key=${a.id} title=${a.titolo} ogg=${it82?oggNews100(a):null} icon=");
 uno('height: big ? 64 : 52,',"height: LANG==='it'?(big?80:58):big ? 64 : 52,");
 uno('}}>${miss ? \'?\' : (emoji || stickerSym(l))}${gold','}}>${LANG===\'it\'?html`<${Ogg100} di=${diLezione100(l)} alto=${big?64:44} cls=${miss?\'sagoma100\':\'\'}/>`:miss ? \'?\' : (emoji || stickerSym(l))}${gold');
 uno("icon=${[Coins,Dumbbell,ListChecks][i%3]}/>`)}","icon=${[Coins,Dumbbell,ListChecks][i%3]} ogg=${it82?['lampadina','lente','pagella'][i%3]:null}/>`)}");
 // nella pagina Pro il ritratto di Rally sta sotto la scena, intero
 uno('width:200px;height:200px;flex:none;margin-top:-28px;','width:200px;height:200px;flex:none;margin-top:${LANG===\'it\'?\'34px\':\'-28px\'};');
 // la sigla: lo stile c'è già al primo fotogramma, e alla fine aspetta che la strada sotto sia pronta
 uno(' const ref=useRef(null);\n useEffect(()=>{\n   ordInjectCss();\n   const quick=',' const ref=useRef(null);useMemo(()=>ordInjectCss(),[]);\n useEffect(()=>{\n   const quick=');
 uno("localStorage.setItem('fl_avvio81','1');}catch{}\n     onComplete();\n   });","localStorage.setItem('fl_avvio81','1');}catch{}\n     onComplete();\n   },LANG==='it'&&!full?window.scena100:null);");
 const dati=f=>JSON.stringify(JSON.parse(readFileSync(qui(f),'utf8'))),codice=['host.js','materie.js','casa.js','cornici.js'].map(f=>readFileSync(qui(f),'utf8')).join('').replace('__PROGRAMMA__',()=>dati('programma.json')).replace('__MATERIE__',()=>dati('materie.json'));
 // lo stile delle schermate che non sono disegnate dal motore
 // i luoghi delle lezioni stanno anche dietro ai titoli delle schede: stesse regole, dalla stessa fonte
 const strati=readFileSync(qui('sito/aria.css'),'utf8'),luoghi=strati.slice(strati.indexOf('/* I luoghi:'),strati.indexOf('/* il colore che sale su un palazzo'));if(!luoghi.includes('.ritratto>.figurina'))throw Error('aria.css: non trovo le regole dei luoghi');
 uno('`;\nfunction ordInjectCss()',readFileSync(qui('casa.css'),'utf8')+luoghi+'\n`;\nfunction ordInjectCss()');
 uno('const SCREENS = {',codice+'\nconst SCREENS = {\n nuova100:p=>html`<${Nuova100} key=${p.id} ...${p}/>`,\n prova100:p=>html`<${Prova100} ...${p}/>`,\n palestra100:p=>html`<${Palestra100} ...${p}/>`,\n materia100:p=>html`<${Materia100} ...${p}/>`,');
 return s;
}
// L'apertura e la casa sono una scena sola: la sigla finisce sul marchio, aspetta che sotto la strada sia pronta (al massimo un secondo e mezzo) e sfuma su di lei
export {sigla100} from './sigla.mjs';
// Rally riceve anche le istruzioni su come spiegare, quando la pagina le manda
export function integraApp100(s){
 const a="Rispondi partendo da questa pagina e usa gli stessi termini della lezione. Se chiede altro, rispondi lo stesso.`;";
 if(s.split(a).length!==2)throw Error('Chiedi a Rally · riferimento da aggiornare');
 s=s.replace(a,()=>a.slice(0,-2)+"${cq.come||''}`;");
 // «Lezione in pausa» sta in una targhetta: sotto si vede la testata della lezione e le scritte si coprivano
 const pausa=/(fontFamily: 'inherit' \} \}, )(q\.where==='News'\|\|q\.where==='Allenati'\?back:lesson \? [^\n]*?"Quiz paused · tap to return"\)\))\),/;
 if(!pausa.test(s))throw Error('Lezione in pausa · riferimento da aggiornare');
 const uno=(a,b)=>{if(s.split(a).length!==2)throw Error('Avvio · riferimento da aggiornare '+a);s=s.replace(a,()=>b)};
 // in italiano la casa si prepara sotto la sigla, e il disegno del primo avvio resta finché la prima domanda non è pronta
 uno('   boot.remove();\n },[loading]);',"   if(boot.dataset.mode==='reading'&&window.scena100){\n     boot.classList.add('attende');\n     Promise.race([window.scena100,new Promise(ok=>setTimeout(ok,3500))]).then(()=>{boot.style.transition='opacity .35s';boot.style.opacity=0;setTimeout(()=>{boot.remove();window.dispatchEvent(new Event('sfuma100'))},360)});\n     return;\n   }\n   boot.remove();\n },[loading]);");
 uno('  if (showSplash) return ordine ?',"  const sotto100=!!(ordine&&window.scena100),sigla100=showSplash&&sotto100&&React.createElement(OrdineSplash,{key:'sigla',onComplete:()=>setShowSplash(false)});\n  if(sigla100&&(loading||!user))return React.createElement(React.Fragment,null,null,sigla100);\n  if (showSplash&&!sotto100) return ordine ?");
 uno('  return /*#__PURE__*/React.createElement(MainApp, {\n    user: user,',"  const app100=React.createElement(MainApp, {\n    key:'app',\n    user: user,");
 uno('    onUser: setUser\n  });\n}','    onUser: setUser\n  });\n  return sotto100?React.createElement(React.Fragment,null,app100,sigla100):app100;\n}');
 return s.replace(pausa,(_,x,y)=>x+"React.createElement('span',{style:{display:'inline-block',background:'#121b2f',borderRadius:999,padding:'7px 13px'}}, "+y+")),");
}
// l'isola, il palazzo e la città dei monumenti restano in archivio (dev/BACKUP.md): nel sito non ci vanno
const FUORI100=/\/(isola(\/|\.|$)|palazzo\.(js|css)$|quadro\.js$|zone(-paesaggi)?\.(js|css|json)$)/;
export function copia100(sito){cpSync(fileURLToPath(qui('sito')),join(sito,'lezioni'),{recursive:true,filter:f=>!FUORI100.test(f.split('/nuove/sito')[1]??'')})}
const cartella=(d,re)=>readdirSync(qui('sito/'+d)).filter(f=>re.test(f)).sort().map(f=>d+'/'+f);
export const guscio100=['apri.js','motore.js','conti.js','patto.js','stampi.js','conto-scritto.js','muso.js','palestra.js','ateneo.js','appello.js','mondi.js','citta.js','mappa.js','oggetti.js','disegni.js','materia.js','matrioska.js','resi.js','mano.js','luoghi1.js','luoghi2.js','luoghi3.js','palazzi1.js','palazzi2.js','palazzi3.js','costumi1.js','strada.js','materie.js','materie.css','base.css','motore.css','strada.css','aria.css','palazzi.json','strade.json','katex/katex.min.css','katex/katex.min.js',...cartella('katex',/^KaTeX_(Main-Regular|Math-Italic|AMS-Regular|Size\d-Regular)\.woff2$/),'bricolage.woff2',...cartella('testi',/\.json$/),...cartella('palestra',/\.json$/)].map(f=>'./lezioni/'+f);
