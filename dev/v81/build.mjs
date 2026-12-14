// Costruisce esclusivamente /v81/ dal pacchetto già validato della 80.
// Il sorgente principale, il contratto delle sfide e gli indirizzi esistenti restano identici.
import { readFileSync,writeFileSync,mkdirSync,cpSync,readdirSync } from 'node:fs';
import { join } from 'node:path';
const file=name=>new URL('./'+name,import.meta.url);
const src=name=>readFileSync(file(name),'utf8');
const replace=(s,a,b)=>{
 if(!s.includes(a))throw Error('Base 81 non compatibile con '+a.slice(0,75));
 return s.replace(a,()=>b);
};
const section=(s,start,end,insert)=>{
 const a=s.indexOf(start), b=s.indexOf(end,a+start.length);
 if(a<0||b<0)throw Error('Sezione mancante '+start);
 return s.slice(0,a)+insert+'\n'+s.slice(b);
};
const store="import {localStorage,sessionStorage} from './storage81.js';\n";
const brand=s=>s.replace(/\bFinLearn\b/g,'Centcraft').replaceAll('>finlearn<','>centcraft<').replaceAll('finlearn-dati-','centcraft-81-dati-');

function lessons(s,en){
 s=section(s,'function Wordmark(','const GOALS =',src('avvio.js'));
 s=replace(s,'const ORD_CSS = `','const ORD_CSS = `\n'+src('theme.css')+'\n');
 s=replace(s,'function markSeen(l) { s2set(s => ({ cur:',src('capitoli.js')+'\nfunction markSeen(l) { s2set(s => ({ chapter81: remember81(l,s), cur:');
 s=replace(s,'const l = unitLessons(x).find(z => !isHad(z.key));','const l = chapter81(x).next;');
 s=replace(s,'const curL = unitLessons(u).find(l => !isDone(l.key));','const {next:curL, started:begun81}=chapter81(u);');
 s=replace(s,'const done = isDone(l.key), isCur = l === curL','const done = isHad(l.key), isCur = l === curL');
 s=replace(s,'const d = doneCount(sec.lessons), qn','const d = hadCount(sec.lessons), qn');
 s=replace(s,'const subOf = l => { const st','const subOf = l => { if(!isDone(l.key))return '+JSON.stringify(en?'Already known':'Già acquisita')+'; const st');
 s=replace(s,'class="o-home-dot">${had ? PathIco(D_CHECK, 20, 3) : start + i + 1}', 'class="o-home-dot">${had ? PathIco(D_CHECK,20,3) : current&&chapter81(unit).started ? Ico(Coin81,40) : start+i+1}');
 const mark=s.split('\n').find(x=>x.includes('padding-top:14px;position:relative')&&x.includes("PathIco('M8 5l11 7-11 7z'"));
 if(!mark)throw Error('Riga della lezione non trovata');
 s=replace(s,mark,'                <span style="padding-top:14px;flex:none"><span class=${begun81?"mark81":"mark81 idle81"}>${begun81?Ico(Coin81,50):off+k+1}</span></span>');
 const begin=en?'Get started':'Inizia';
 s=replace(s,"nav.go('lezione', { key: l.key })}>"+begin+'<//></div></div>',"nav.go('lezione', { key: l.key })}>${begun81?'"+(en?'Resume':'Riprendi')+"':'"+begin+"'}<//></div></div>");
 for(const num of ['x.num || k + 1','k + 1']){
  s=replace(s,'d = doneCount(ls); return html`<${Row} key=${x.id} icon=${'+num+'} ibg=${x === u','d = hadCount(ls); return html`<${Row} key=${x.id} icon=${badge81(x,'+num+')} ibg=${x === u');
 }
 s=replace(s,'icon=${u.num || units.indexOf(u) + 1}', 'icon=${badge81(u,u.num || units.indexOf(u)+1)}');
 s=replace(s,'${had ? PathIco(D_CHECK, 15, 3) : k + 1}', '${isHad(x.key)?PathIco(D_CHECK,15,3):now||chapter81(l.unit).next===x&&chapter81(l.unit).started?Ico(Coin81,32):k+1}');
 s=replace(s,'function SettingsScreen({ nav, sheet: sheet0 }) {','function SettingsScreen({ nav, sheet: sheet0 }) {\n  const [replay81,setReplay81]=useState(false);');
 s=replace(s,'<p class="o-s" style="text-align:center;margin-top:26px">FinLearn 2.0 · ',
   '${R(LANG==="it"?"Rivedi la sigla":"Replay intro",null,()=>setReplay81(true),null,true)}'+
   '${replay81&&html`<${OrdineSplash} full=${true} onComplete=${()=>setReplay81(false)}/>`}'+
   '<p class="o-s" style="text-align:center;margin-top:26px">Centcraft · ');
 if(!en)s=italiano(s);
 return store+"import {play81} from './sigla.js';\n"+brand(s);
}

function italiano(s){
 s=section(s,'function Home79({nav})','function Scelta79(',src('home.js'));
 // Prima apertura. Gli inviti a una sfida conservano la corsia diretta.
 s=replace(s,'if (!STEPS_ALL.includes(step)) body =',`if(!STEPS_ALL.includes(step) && !inv) body=html\`<\${Welcome81}
      guide=\${()=>setStep('goal')} choose=\${id=>{
        const a=[0,2,1,1][id], b=[0,0,3,1][id];
        setChoice({id,a,b}); pickGoal(id===1?'invest':'zero');setStep('start');
      }} rest=\${rest} setRest=\${setRest}/>\`;
  else if (!STEPS_ALL.includes(step)) body =`);
 s=replace(s,'const next=pending.find(l=>l.key===resume)||pending.find(l=>l.key===last)||pending[0];',`const focus=lessons.find(l=>l.key===resume)||lessons.find(l=>l.key===last);
  const next=(focus && chapter81(focus.unit).next)||(pending[0] && chapter81(pending[0].unit).next);`);
 s=replace(s,"const lessons=unitLessons(x.u), n=hadCount(lessons);","const lessons=unitLessons(x.u), n=hadCount(lessons);\n  const c=chapter81(x.u); if(c.started&&c.next)return lessons.length===1?'Riprendi':n+' di '+lessons.length+' · Riprendi da «'+c.next.title+'»';");
 s=replace(s,"single?null:esito79(x);","single&&!chapter81(x.u).started?null:esito79(x);");
 s=replace(s,'function memorizza79(l){','function memorizza79(l){\n  if(isHad(l.key))return;');
 s=replace(s,"s2get().seen?.[next.course.id]===next.key||r.caps.some(capFatto)","chapter81(x.u).started");
 s=replace(s,'<span class="dot79" style=${{background:ready?MENTA:current?AZ:\'#fff\'}}>${ready?Ico(Check,18,3):j+a+1}</span>',
   '<span class=${!ready&&chapter81(x.u).started?"dot79 hasCoin81":"dot79"} style=${{background:ready?MENTA:current?AZ:"#fff"}}>${badge81(x.u,j+a+1)}</span>');
 s=replace(s,'icon=${capFatto(x)?Check:x.n}','icon=${icon81(x.u,x.n)}');
 s=replace(s,'icon=${capFatto(x)?Check:i+1}','icon=${icon81(x.u,i+1)}');
 s=replace(s,'caps.map(x=>html`<${Item79} key=${x.u.id} title=${x.q}','caps.map((x,j)=>html`<${Item79} key=${x.u.id} icon=${icon81(x.u,j+1)} title=${x.q}');
 s=replace(s,"typeof icon==='number'?icon:Ico(icon,21)","typeof icon==='number'?icon:Ico(icon,icon===Coin81?32:21)");
 s=replace(s,"icon=${Check} color=${MENTA} title=${x.q} sub=${capFatto(x)?","icon=${icon81(x.u,1)} color=${capFatto(x)?MENTA:'#fff'} title=${x.q} sub=${capFatto(x)?");
 s=replace(s,"const caption=next?(changing?(done?'Continua da qui':'Inizia il percorso'):'Riprendi'):", "const caption=next?(chapter81(next.unit).started?'Riprendi':done?'Continua da qui':'Inizia il percorso'):");
 return s;
}

export function build81(site){
 const output=join(site,'v81');
 const read=name=>readFileSync(join(site,name),'utf8');
 const write=(name,body)=>writeFileSync(join(output,name),body);
 const assets=readdirSync(site).filter(name=>name!=='v81'&&name!=='_headers');
 mkdirSync(output,{recursive:true});
 for(const name of assets)cpSync(join(site,name),join(output,name),{recursive:true});
 for(const name of ['moneta.svg','storage81.js','sigla.mp3'])cpSync(file(name),join(output,name));
 const coin=src('moneta.svg').replace(/^<svg [^>]+>/,'<symbol id="coin" viewBox="0 0 120 120">').replace('</svg>','</symbol>');
 const rally=read('rally/saluta.svg').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
 write('sigla.js',replace(replace(src('sigla.js'),'FIGURE_HERE',JSON.stringify(rally)),'COIN_HERE',coin).replaceAll('r3-','cc81-'));
 let app=replace(read('app.js'),"const FL_VERSION = '18.3 · 78';","const FL_VERSION = '81';");
 app=section(app,'// Splash screen - show once per session','useEffect(() => {',`// Evita attese per inviti e rientri dal collegamento di un account.
  const [showSplash,setShowSplash]=useState(()=>{
    try{return !location.search.includes('code=') && !sessionStorage.getItem('finlearn_gara_invito') && !sessionStorage.getItem('finlearn_sfida_invito') && !sessionStorage.getItem('fl_resume');}
    catch{return true;}
  });`);
 write('app.js',store+brand(app));
 write('ordine.js',lessons(read('ordine.js'),false));
 write('ordine_en.js',lessons(read('ordine_en.js'),true));
 let html=brand(read('index.html')).replace('content="#F4F6FA"','content="#85e2bc"').replace('#boot { position: fixed;', '#boot { background:#85e2bc; position: fixed;');
 html=replace(html,'let reloaded = false;', "let reloaded = !navigator.serviceWorker.controller?.scriptURL.endsWith('/v81/sw.js');");
 write('index.html',html);
 const manifest=JSON.parse(brand(read('manifest.webmanifest')));
 write('manifest.webmanifest',JSON.stringify({...manifest,id:'./',theme_color:'#85e2bc',background_color:'#85e2bc'},null,2));
 let sw=replace(read('sw.js'),"const CACHE = 'finlearn-v80';","const CACHE = 'centcraft-81-a';");
 sw=replace(sw,"const SHELL = [","const SHELL = ['./sigla.mp3','./storage81.js','./moneta.svg','./sigla.js',");
 sw=replace(sw,'k !== CACHE',"k.startsWith('centcraft-81-') && k !== CACHE");
 sw=replace(sw,"const fresh = same && (","const fresh = same && (u.pathname.endsWith('.js') || ");
 sw=replace(sw,"if (e.request.method !== 'GET') return;","if (e.request.method !== 'GET' || e.request.headers.has('Range')) return;");
 write('sw.js',sw);
}
