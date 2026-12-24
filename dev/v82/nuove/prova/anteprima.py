"""L'app vera, com'è sul ramo di prova, in una forma che si apre da un link: librerie in casa, senza le versioni vecchie e senza service worker."""
import os,shutil,json,re,time
QUI=os.path.dirname(os.path.abspath(__file__))+'/'
D=os.environ.get('PROVA','/home/claude/anteprima').rstrip('/')+'/'; S=os.path.normpath(QUI+'../../../../sfide/sito')+'/'; LIBS=os.environ.get('LIBS','/tmp/libs').rstrip('/')+'/'
if os.path.isdir(D):
    for r,_,f in os.walk(D):
        for x in f: os.unlink(os.path.join(r,x))
os.makedirs(D,exist_ok=True)
VIA=('rally/espressioni/','v80/','v81/','ordine_en.js','ordine_fr.js','sw.js','manifest.webmanifest','_headers','icon-512')
for r,_,f in os.walk(S):
    for x in f:
        p=os.path.join(r,x); q=os.path.relpath(p,S)
        if q.startswith(VIA): continue
        os.makedirs(os.path.dirname(D+q),exist_ok=True); shutil.copyfile(p,D+q)
os.makedirs(D+'libs',exist_ok=True)
for x in('react','jsx','dom','lucide'): shutil.copyfile(LIBS+f'{x}.js',D+f'libs/{x}.js')
h=open(D+'index.html',encoding='utf-8').read()
def uno(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:90]); h=h.replace(a,b)
uno('https://esm.sh/react@18.3.1",','./libs/react.js",'); uno('https://esm.sh/react@18.3.1/jsx-runtime','./libs/jsx.js'); uno('https://esm.sh/react-dom@18.3.1/client?deps=react@18.3.1','./libs/dom.js'); uno('https://esm.sh/lucide-react@0.263.1?deps=react@18.3.1','./libs/lucide.js')
uno('  <link rel="manifest" href="manifest.webmanifest" />\n','')
i=h.index("  <script>\n    if ('serviceWorker' in navigator)"); j=h.index('</script>',i)+9; h=h[:i]+h[j:]
uno('<title>Centcraft</title>','''<title>Centcraft, prova</title>
  <meta name="claude:search" content="Prova giocabile dell'app Centcraft per imparare le basi della finanza. Si apre sul capitolo «Quanto vale una fila di pagamenti?»: nove stanze da accendere, una palestra di 12 esercizi con i numeri che cambiano e un caso lungo da smontare. Ogni capitolo è un palazzo, ogni lezione accende una stanza, il test mette il tetto. 115 lezioni in cinque passi, ripasso, livello universitario e il tasto Chiedi a Rally, a cui risponde Claude. Una striscia in alto fa ripartire da capo o salta avanti nel tempo." />''')
E_=json.load(open(QUI+'chiavi.json')); base=json.loads(json.load(open(QUI+'stato0.json'))['fl2_state'][:0] or '{}')
uno('<body>','''<body>
  <!-- Striscia di prova: solo qui, non fa parte dell'app -->
  <style>
    :root{--barra:32px;--sat:calc(env(safe-area-inset-top,0px) + var(--barra))!important}
    #prova{position:fixed;inset:0 0 auto;z-index:95;font:650 14px/1.25 system-ui,sans-serif;color:#fff}
    #prova button{all:unset;box-sizing:border-box;cursor:pointer}#prova button:focus-visible{outline:3px solid #ffda48;outline-offset:-3px}
    #prova #striscia{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:calc(env(safe-area-inset-top,0px) + var(--barra));padding:env(safe-area-inset-top,0px) 16px 0;background:#121b2f;color:#c5cee6}
    #prova #striscia b{color:#ffda48;font-weight:750}
    #momenti{display:grid;gap:2px;padding:6px 10px 14px;background:#121b2f;border-radius:0 0 22px 22px;box-shadow:0 14px 30px #0005}#momenti[hidden]{display:none}
    #momenti button{display:block;padding:9px 12px;border-radius:13px;color:#fff;font-size:16px}#momenti button[aria-pressed=true]{background:#ffda48;color:#121b2f}
    #momenti small{display:block;font-size:13.5px;font-weight:500;opacity:.78}
  </style>
  <script>
  /* Solo nella prova: a «Chiedi a Rally» risponde Claude, chiesto da questa pagina. Nell'app vera risponde il modello collegato con OpenRouter */
  window.RALLY_PROVA=(()=>{
    let sample=null;const dopo=[],chiama=(async()=>{try{sample=window.claude&&window.claude.use?await window.claude.use('sample'):null}catch(e){sample=null}dopo.forEach(f=>f())})();
    const ko=d=>Object.assign(new Error('prova'),{kind:'prova',detail:d});
    return{quando:f=>dopo.push(f),async chat({system,messages,onText,signal,photo}){
      if(photo)throw ko('Le foto del quaderno si provano solo nell’app vera.');
      await Promise.race([chiama,new Promise(r=>setTimeout(r,20000))]);
      if(!sample)throw ko('Qui Rally non riesce a rispondere. Apri la prova dentro Claude, con il tuo account, e riprova.');
      const m=messages.map(x=>({role:x.role==='assistant'?'assistant':'user',content:String(x.content)}));let prima='';
      while(m.length&&m[0].role==='assistant')prima+='\\nHai già scritto allo studente: '+m.shift().content;
      if(!m.length)throw ko('Scrivi prima una domanda.');
      m[0]={role:'user',content:system+'\\n'+prima+'\\n\\nLo studente scrive:\\n'+m[0].content};
      try{const r=await sample(m,{onText:t=>onText&&onText(t.text),signal,cache:false});return{text:r.text,model:null,cut:!!r.truncated,long:false}}
      catch(e){if(signal&&signal.aborted)throw Object.assign(new Error('stop'),{name:'AbortError'});const c=e&&e.code;
        throw ko(c==='not_granted'?'Senza il tuo permesso Rally non può rispondere. Chiudi la prova, riaprila e scegli di sì quando Claude te lo chiede.':c==='rate_limited'?(e.reason==='usage_limit'?'Hai raggiunto il limite di utilizzo di Claude. Riprova più tardi.':'Troppe domande di fila. Aspetta un minuto e riprova.'):'Rally non è riuscito a rispondere. Riprova tra poco.')}
    }}})();
  </script>
  <div id="prova"><button type="button" id="striscia" aria-expanded="false" aria-controls="momenti"><span>Versione di prova</span><b>Salta avanti</b></button><div id="momenti" hidden></div></div>
  <script>
  (function(){
    const CHIAVI='''+json.dumps(E_,ensure_ascii=False,separators=(',',':'))+''';
    let L,T;try{L=window.localStorage;T=window.sessionStorage;L.setItem('prova-ok','1')}catch(e){L=null}
    const barra=document.getElementById('prova');
    if(!L){barra.remove();document.documentElement.style.setProperty('--barra','0px');return}
    // l'app parte in italiano, qualunque sia la lingua del telefono
    if(!L.getItem('fl_lang'))L.setItem('fl_lang','it');
    const G=864e5,giorno=n=>{const d=new Date(Date.now()-n*G);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    function prepara(q){const m=q==='notte'?'mese':q;
      for(const k of Object.keys(L))if(!/^prova-|^fl_lang/.test(k))L.removeItem(k);T.clear();T.setItem('prova-momento',q);
      if(m==='inizio')return;
      const ora=Date.now(),fatte=CHIAVI.filter(([s])=>{const[k,c,i]=s.split('-').map((x,j)=>j?+x:x);return m==='fine'||(m==='capitolo'&&(k[0]==='B'||(k==='Nu1'&&c===1)))||(m!=='capitolo'&&k==='Ba1'&&(m==='test'||m==='ripasso'?c===1:c<5||(c===5&&i<4)))}),test={},nuove={},inizio=m==='fine'?210:m==='capitolo'?60:m==='mese'?30:4;
      fatte.forEach(([s,id],j)=>{const quando=m==='test'?ora:ora-(m==='fine'?(j%70)+1:m==='ripasso'?3:Math.round(inizio-(inizio-1)*j/fatte.length))*G;nuove[id]={s:1,t:quando,g:m==='ripasso'?0:5,r:3}});
      for(const s of m==='mese'?['Ba1-5-1','Ba1-5-2']:m==='fine'?['Ba1-3-2']:[]){const x=CHIAVI.find(a=>a[0]===s);nuove[x[1]]={s:0,t:ora-3*G,g:0}}
      if(m!=='test')for(const s of new Set(fatte.map(([s])=>s.replace(/-[0-9]+$/,''))))if(CHIAVI.filter(([x])=>x.startsWith(s+'-')).every(a=>fatte.includes(a)))test[s]=ora-3*G;
      const att={};for(let n=0;n<(m==='fine'?120:m==='capitolo'?41:m==='mese'?23:2);n++)att[giorno(n)]={min:9,los:1};
      const u='guest_'+ora;L.setItem('finlearn_user',JSON.stringify({uid:u,email:null,displayName:'',photoURL:null,guest:true}));L.setItem('finlearn_activity',JSON.stringify(att));L.setItem('fl_avvio81','1');
      L.setItem('finlearn_data_'+u,JSON.stringify({stats:{xp:m==='fine'?4180:m==='capitolo'?1900:m==='mese'?620:90,coins:0,level:1,streak:0,quizzes:0,correct:0,cards:0},completedLessons:[],activeLesson:1,settings:{timerEnabled:false}}));
      L.setItem('fl2_state',JSON.stringify({v:1,name:'',onboard:{goal:'zero',start:'zero',level:true,t:ora-inizio*G},mis:{goal:'zero',level:'zero',known:[],more:[],add:[],t:ora,go:null},started:['basi'],cur:'basi',rotta78:m==='capitolo'?'I conti che servono':'I miei soldi',basi:[...new Set(fatte.flatMap(a=>a[2]))],expl:{d:'',n:0},tests:{},ans:{},settings:{goalMin:10},caffe95:{stima:80,bloccata:true,conclusa:true,premiata:true,giorno:giorno(30)},nuove100:nuove,tetti100:test,qui100:m==='capitolo'?{k:'Nu1',c:2}:{k:'Ba1',c:m==='fine'?3:m==='mese'?5:1}}));
    }
    // una prova nuova riparte dal capitolo da provare, anche per chi aveva già aperto quella vecchia
    if(L.getItem('prova-versione')!=='4'){prepara('capitolo');L.setItem('prova-versione','4')}
    if(T.getItem('prova-momento')==='notte')Date.prototype.getHours=()=>22;
    const ora=T.getItem('prova-momento')||(L.getItem('fl2_state')?'':'capitolo'),striscia=document.getElementById('striscia'),momenti=document.getElementById('momenti'),apri=v=>{momenti.hidden=!v;striscia.setAttribute('aria-expanded',String(v));striscia.lastElementChild.textContent=v?'Chiudi':'Salta avanti'};
    striscia.onclick=()=>apri(momenti.hidden);document.addEventListener('pointerdown',e=>{if(!momenti.hidden&&!barra.contains(e.target))apri(false)},true);
    for(const[id,t,p]of[['capitolo','Il capitolo nuovo','Quanto vale una fila di pagamenti? Nove stanze, e sotto la palestra'],['inizio','Da capo','Come la vede chi apre l’app per la prima volta'],['test','Al primo tetto','Quattro stanze accese, manca il test'],['ripasso','Al primo ripasso','Tre giorni dopo il primo palazzo'],['mese','Dopo un mese','Quattro palazzi e mezzo'],['notte','Di notte','Gli stessi palazzi, con le luci accese'],['fine','Alla fine','Tutta la città illuminata']]){const b=document.createElement('button');b.type='button';b.innerHTML='<span></span><small></small>';b.firstChild.textContent=t;b.lastChild.textContent=p;b.setAttribute('aria-pressed',String(id===ora));b.onclick=()=>{prepara(id);location.reload()};momenti.append(b)}
  })();
  </script>''')
open(D+'index.html','w',encoding='utf-8').write(h)
# l'app copiata: Rally passa dalla pagina, niente elenco dei modelli
a=open(D+'app.js',encoding='utf-8').read()
def due(x,y):
    global a
    assert a.count(x)==1,(a.count(x),x[:90]); a=a.replace(x,y)
due("// il codice che OpenRouter rimanda all'app: lo tolgo subito dall'indirizzo","if(window.RALLY_PROVA){const R=window.RALLY_PROVA;flOR._models=[];flOR.on=()=>true;flOR.chat=o=>R.chat(o)}\n// il codice che OpenRouter rimanda all'app: lo tolgo subito dall'indirizzo")
due("function flOrMsg(e) {","function flOrMsg(e) {\n  if (e && e.kind === 'prova') return e.detail;")
due("function FlOrModelBtn({ pal, onOpen }) {","function FlOrModelBtn({ pal, onOpen }) {\n  if (window.RALLY_PROVA) return React.createElement('span', { style: { fontSize: 12, fontWeight: 700, color: pal.muted } }, 'In questa prova risponde Claude. La prima volta ti chiede il permesso.');")
open(D+'app.js','w',encoding='utf-8').write(a)
n=[(os.path.getsize(os.path.join(r,x)),os.path.relpath(os.path.join(r,x),D)) for r,_,f in os.walk(D) for x in f]
print(len(n),'file',round(sum(a for a,_ in n)/1e6,1),'MB'); print(sorted(n,reverse=True)[:9]); json.dump(sorted(b for _,b in n),open('/tmp/anteprima_file.json','w'))
