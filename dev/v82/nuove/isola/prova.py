"""La prova dell'isola: l'app vera da aprire con un link, con una striscia in alto che porta nei momenti da guardare.
Uso, dalla radice: node sfide/prepara-sito.mjs, poi python3 dev/v82/nuove/isola/prova.py   (PROVA= cartella di uscita, LIBS= librerie, vedi ../prova/LEGGIMI.md)
Parte dalla prova del palazzo (../prova/anteprima.py), che resta com'è, e cambia solo la striscia."""
import json,os,re,subprocess,sys
QUI=os.path.dirname(os.path.abspath(__file__))+'/';D=os.environ.get('PROVA','/home/claude/isola_prova').rstrip('/')+'/'
subprocess.run([sys.executable,QUI+'../prova/anteprima.py'],check=True,env={**os.environ,'PROVA':D})
h=open(D+'index.html',encoding='utf-8').read()
# 1. che cosa trova chi cerca questa pagina
h,n=re.subn(r'<meta name="claude:search" content="[^"]*" />','<meta name="claude:search" content="Prova giocabile della nuova home di Centcraft: l\'isola di Sardi, dove nacquero le prime monete d\'oro. Ogni lezione accende una luce, ogni capitolo si chiude battendo una moneta con tre colpi di maglio, e con tutte le monete arriva il giorno. Quindici posti veri, uno per capitolo, con la loro storia. Una striscia in alto salta tra i momenti da guardare e fa tornare anche al palazzo di prima." />',h);assert n==1
h=h.replace('<title>Centcraft, prova</title>','<title>Centcraft, la zecca di Sardi</title>',1)
# la striscia non è del tutto opaca: se lo è, Chrome toglie dal fondo della tela le righe che la striscia copre in alto
h,n=re.subn(r'(#prova #striscia\{[^}]*background:)#121b2f','\\1rgba(18,27,47,.985)',h);assert n==1
# chi salta a un momento non rivede la sigla: resta all'apertura e in «Da capo»
a="let mode='reading';";assert h.count(a)==1;h=h.replace(a,a+"try{if(window.sessionStorage.getItem('prova-salta')){window.sessionStorage.removeItem('prova-salta');mode='skip'}}catch{}")
# 2. i momenti
a=h.index("    const G=864e5,giorno=n=>");b=h.index("  })();\n  </script>",a)
h=h[:a]+"""    const G=864e5,giorno=n=>{const d=new Date(Date.now()-n*G);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    // quante lezioni sono finite, quante monete battute e dove si riparte, per ogni momento
    const M={meta:{n:18,c:['Ba1',5]},inizio:null,conio:{n:21,via:1,c:['Ba1',5]},alba:{n:31,via:1,c:['Ba1',7]},ripasso:{n:18,c:['Ba1',5],fioche:['Ba1-4-2','Ba1-4-3']},fine:{n:62,c:['Ba2',8]},notte:{n:62,c:['Ba2',8]},palazzo:{n:18,c:['Ba1',5],palazzo:1}};
    function prepara(q){const m=M[q];
      for(const k of Object.keys(L))if(!/^prova-|^fl_lang/.test(k))L.removeItem(k);T.clear();T.setItem('prova-momento',q);if(!m)return;
      const ora=Date.now(),fatte=CHIAVI.filter(([s])=>s[0]==='B').slice(0,m.n),test={},nuove={},conio={},inizio=m.n>40?70:m.n+6;
      fatte.forEach(([s,id],j)=>nuove[id]={s:1,t:ora-Math.max(1,Math.round(inizio*(1-j/fatte.length)))*G,g:5,r:3});
      for(const s of m.fioche||[]){const x=CHIAVI.find(a=>a[0]===s);nuove[x[1]]={s:0,t:ora-4*G,g:0}}
      const cap=[...new Set(fatte.map(([s])=>s.replace(/-[0-9]+$/,'')))].filter(s=>CHIAVI.filter(([x])=>x.startsWith(s+'-')).every(a=>fatte.includes(a)));
      cap.forEach((s,j)=>{const quando=ora-Math.max(0,cap.length-1-j)*3*G-(m.via&&j===cap.length-1?0:G);test[s]=quando;if(!(m.via&&j===cap.length-1))conio[s]=quando});
      for(const k of['Ba1','Ba2'])if(m.n>40)conio[k]=ora-(k==='Ba1'?40:1)*G;
      const att={};for(let n=0;n<Math.min(120,m.n+5);n++)att[giorno(n)]={min:9,los:1};
      const u='guest_'+ora;L.setItem('finlearn_user',JSON.stringify({uid:u,email:null,displayName:'',photoURL:null,guest:true}));L.setItem('finlearn_activity',JSON.stringify(att));L.setItem('fl_avvio81','1');
      L.setItem('finlearn_data_'+u,JSON.stringify({stats:{xp:m.n*35,coins:0,level:1,streak:0,quizzes:0,correct:0,cards:0},completedLessons:[],activeLesson:1,settings:{timerEnabled:false}}));
      L.setItem('fl2_state',JSON.stringify({v:1,name:'',onboard:{goal:'zero',start:'zero',level:true,t:ora-inizio*G},mis:{goal:'zero',level:'zero',known:[],more:[],add:[],t:ora,go:null},started:['basi'],cur:'basi',rotta78:'I miei soldi',basi:[...new Set(fatte.flatMap(a=>a[2]))],expl:{d:'',n:0},tests:{},ans:{},settings:{goalMin:10},caffe95:{stima:80,bloccata:true,conclusa:true,premiata:true,giorno:giorno(30)},nuove100:nuove,tetti100:test,conio100:conio,qui100:{k:m.c[0],c:m.c[1]},...(m.palazzo?{forma100:'palazzo'}:{})}));
    }
    if(L.getItem('prova-versione')!=='isola-1'){prepara('meta');L.setItem('prova-versione','isola-1')}
    if(T.getItem('prova-momento')==='notte')Date.prototype.getHours=()=>22;
    const ora=T.getItem('prova-momento')||(L.getItem('fl2_state')?'':'meta'),striscia=document.getElementById('striscia'),momenti=document.getElementById('momenti'),apri=v=>{momenti.hidden=!v;striscia.setAttribute('aria-expanded',String(v));striscia.lastElementChild.textContent=v?'Chiudi':'Salta a'};
    striscia.lastElementChild.textContent='Salta a';striscia.onclick=()=>apri(momenti.hidden);document.addEventListener('pointerdown',e=>{if(!momenti.hidden&&!barra.contains(e.target))apri(false)},true);
    for(const[id,t,p]of[['meta','A metà strada','Quattro monete tue, la quinta in arrivo'],['inizio','Da capo','Come la vede chi apre l’app la prima volta'],['conio','Batti una moneta','Il test è superato, mancano i tre colpi'],['alba','L’ultima moneta di una faccia','Batti la settima e arriva l’alba'],['ripasso','Un ripasso','Due luci si sono abbassate'],['fine','Tutta accesa','Le 15 monete e le due speciali'],['notte','Tutta accesa, di sera','La stessa isola con il buio'],['palazzo','Il palazzo di prima','Gli stessi progressi, nella home di prima']]){const b=document.createElement('button');b.type='button';b.innerHTML='<span></span><small></small>';b.firstChild.textContent=t;b.lastChild.textContent=p;b.setAttribute('aria-pressed',String(id===ora));b.onclick=()=>{prepara(id);if(id!=='inizio')T.setItem('prova-salta','1');location.reload()};momenti.append(b)}
"""+h[b:]
open(D+'index.html','w',encoding='utf-8').write(h);print('Prova dell’isola pronta in',D)
