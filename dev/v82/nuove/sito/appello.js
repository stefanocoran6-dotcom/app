// L'appello: il compito d'esame di un capitolo. I numeri cambiano ogni volta, c'è l'orologio e non ci sono aiuti.
// Le soluzioni arrivano dopo la consegna, con il voto in trentesimi. I conti del voto stanno in stampi.js, così i controlli li provano da soli.
import {esercizio,correggi,quote,puntiTeoria,votoFinale} from './stampi.js';
import {fmt} from './conti.js';
import {brillante} from './oggetti.js';

export const appello=T=>{const{h,raw,testo,schermo,cta,metti,quieti,pagina,cornice,cielo,righe,segui,st,info,W,rallyRisponde,adatta,calma,piede,barra,testata,ico,esci,spiegata,tastiera,fuori,festa,dove}=T;
  const lettera=i=>'abcd'[i],virgola=x=>String(x).replace('.',','),punti=x=>`${virgola(x)} ${x===1?'punto':'punti'}`,orario=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  // un tasso si può scrivere 10,73 oppure 0,1073: è lo stesso numero
  const vale=(E,v)=>E.u==='%'&&Math.abs(v)<.5?v*100:v,mostra=(E,v)=>E.u==='%'?fmt(v,'p2'):fmt(v,Math.abs(v-Math.round(v))<.005?'e0':'e2');
  const giorno=t=>new Date(t).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
  const scheda=(c,t,...f)=>h('div',{class:'scheda '+c},h('b',{},t),...f);
  /* un foglio che sale dal basso e poi rimette i tasti di prima: quello che stavi scrivendo resta */
  const chiede=(titolo,x,t,f,altre)=>{const prima=[...piede.childNodes],cl=piede.className,torna=()=>{piede.className=cl;piede.replaceChildren(...prima)};
    metti('nota',h('div',{role:'alert'},h('h2',{},titolo),h('p',{},x)),h('button',{type:'button',class:'cta bianca',onclick:f},t),quieti(altre(torna)))};

  return A=>{
    const stato={prove:[],corso:null,ultimo:null,...info.palestra.stato},salva=x=>{Object.assign(stato,x);info.palestra.segna(null,{...stato})};
    const V=[...A.esercizi.flatMap((e,i)=>e.parti.map((_,k)=>({i,k}))),...A.teoria.map((_,t)=>({t}))],PE=24/A.esercizi.length; // il foglio in fila: prima gli esercizi, poi la teoria
    /* il compito in corso. seme: i numeri; r: le risposte; x: la teoria scritta qui; f: la teoria fatta; s: i punti di teoria spuntati; resta: i secondi */
    let C=null,F=[],da=0,timer,nascosto=false;
    const fogli=c=>A.esercizi.map(e=>e.parti.map(p=>esercizio(p,c.seme))),id=v=>v.i+'-'+v.k;
    const data=v=>v.t!=null?(C.f[v.t]?'Fatta':''):C.r[id(v)]!=null?mostra(F[v.i][v.k],C.r[id(v)]):'';
    const pr=(titolo,extra={})=>({k:'appello',titolo,...extra});

    /* ---- l'orologio: si tocca per nasconderlo, perché a qualcuno mette ansia. Se esci si ferma */
    const cifre=h('b',{}),ora=h('button',{type:'button',class:'orologio-a',onclick:()=>{nascosto=!nascosto;batti()}},raw('<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><circle cx="12" cy="13.500" r="8"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/></svg>'),cifre);
    const resta=()=>Math.max(0,C.resta-(da?(Date.now()-da)/1000:0));
    const batti=()=>{if(!ora.isConnected||!C)return clearInterval(timer);const r=resta();cifre.textContent=C.oltre?'fuori tempo':nascosto?'':orario(r);ora.classList.toggle('poco',r<=300);ora.setAttribute('aria-label',C.oltre?'Tempo finito':`Restano ${Math.ceil(r/60)} minuti. Tocca per ${nascosto?'vedere':'nascondere'} l’orologio`);
      if(!r&&!C.oltre){C.oltre=true;segnaCorso();batti();chiede('Il tempo è finito.','All’esame consegneresti adesso. Se vuoi finisci con calma: il voto resta, la lode no.','Consegna',()=>chiudi(),torna=>[['Finisco con calma',torna]])}};
    const segnaCorso=()=>{if(C.tempo){C.resta=resta();if(da)da=Date.now()}salva({corso:C})};
    const dentro=si=>{barra.parentElement?.classList.toggle('in-esame',si);if(si&&C.tempo){da=Date.now();barra.append(ora);clearInterval(timer);timer=setInterval(batti,500);batti()}else{ora.remove();clearInterval(timer);da=0}};
    const lascia=()=>{if(C&&!C.fine&&barra.isConnected&&barra.parentElement?.classList.contains('in-esame'))segnaCorso()};
    if(!st.tutto){barra.firstElementChild?.addEventListener('click',()=>{lascia();clearInterval(timer);da=0},true);const via=()=>barra.isConnected?document.hidden&&lascia():document.removeEventListener('visibilitychange',via);document.addEventListener('visibilitychange',via)}

    /* ---- la copertina */
    const copertina=()=>{testata(null,'L’appello');const c=stato.corso,conTempo=h('input',{type:'checkbox',checked:true}),voti=stato.prove;
      const palco=[['cronometro',`${A.minuti} minuti`],['calcolatrice','24 punti'],['pagella','18 per passare']].map(([o,t],i)=>h('figure',{style:'--q:'+i},raw(brillante(o,76,i)),h('figcaption',{},t)));
      const comincia=()=>{C={seme:info.palestra.seme?.('appello')??(voti.length||c?1+Math.floor(Math.random()*999983):0),r:{},x:{},f:{},s:{},tempo:conTempo.checked,resta:A.minuti*60,oltre:false,da:Date.now()};F=fogli(C);dentro(true);segnaCorso();domanda(0)};
      const riprendi=()=>{C=structuredClone(c);F=fogli(C);dentro(true);indice()};
      schermo('inizio copertina-a',pr(A.titolo,{risolto:true}),[h('div',{class:'apre'},cielo(),h('h1',{},A.titolo),h('div',{class:'palco'},palco)),
        pagina(c&&scheda('trucco','Hai un compito a metà',h('p',{},(n=>n===1?`Una domanda fatta su ${V.length}.`:n?`${n} domande fatte su ${V.length}.`:'Non hai ancora risposto a niente.')(V.filter(v=>v.t!=null?c.f[v.t]:c.r[id(v)]!=null).length)+(c.tempo&&!c.oltre?` Ti restano ${Math.max(1,Math.round(c.resta/60))} minuti: l’orologio era fermo.`:''))),
          h('p',{},testo(A.x)),
          h('dl',{class:'casi sopra'},[[`${A.esercizi.length===2?'Due':'Tre'} esercizi: 24 punti`,'I numeri cambiano ogni volta che lo rifai.'],['Due domande di teoria: 6 punti','Le correggi tu dopo la consegna, con l’elenco delle cose da dire.'],['Un errore si paga una volta sola','Se una domanda parte da un tuo numero sbagliato ma il conto è giusto, vale tutti i suoi punti.'],['Nessun aiuto','Rally torna dopo la consegna, con il voto e le soluzioni.']].map(([a,b])=>h('div',{},h('dt',{},a),h('dd',{},b)))),
          !c&&h('label',{class:'con-tempo'},conTempo,h('span',{},h('b',{},'Con l’orologio'),` ${A.minuti} minuti. Se esci si ferma.`)),
          voti.length>0&&h('div',{class:'voti-a'},h('b',{},voti.length===1?'Il tuo voto':'I tuoi voti'),h('div',{},voti.slice(-6).map(p=>h('span',{class:p.v<18?'no':p.v>29?'top':''},p.l?'30L':String(p.v))))))],
        ()=>cta(c?'Riprendi il compito':voti.length?'Rifallo con altri numeri':'Comincia',c?riprendi:comincia,{altre:[c&&['Ricomincia da capo',comincia],!c&&stato.ultimo&&['Rivedi l’ultimo compito',()=>{C=structuredClone(stato.ultimo);F=fogli(C);esito(true)}]]}))};

    /* ---- tutto il foglio: che cosa hai scritto e che cosa manca. All'esame si va avanti e indietro come si vuole */
    const indice=()=>{testata(V.map(v=>data(v)?'si':''),'Il foglio');const vuota=V.findIndex(v=>!data(v)),n=V.filter(v=>!data(v)).length;
      const riga=(v,t,sigla)=>{const d=data(v);return h('button',{type:'button',onclick:()=>domanda(V.indexOf(v))},h('i',{class:d?'si':'','aria-hidden':'true'},sigla),h('span',{},h('b',{},testo(t)),h('small',{},d||'In bianco')))};
      schermo('usa elenco-e foglio-a',pr(A.titolo),[cornice(),pagina(h('h1',{},n?n===V.length?'Il compito':n===1?'Manca una domanda':`Mancano ${n} domande`:'Hai risposto a tutto'),h('p',{},n?'Puoi rispondere nell’ordine che vuoi.':'Rileggi quello che ti convince meno, poi consegna.'),
          A.esercizi.map((e,i)=>h('section',{class:'eserc'},h('h2',{},`${i+1}. ${e.titolo}`),V.filter(v=>v.i===i).map(v=>riga(v,F[i][v.k].t,lettera(v.k))))),
          h('section',{class:'eserc'},h('h2',{},'Teoria'),V.filter(v=>v.t!=null).map(v=>riga(v,A.teoria[v.t].q,String(v.t+1)))))],
        ()=>vuota>=0?cta(n===V.length?'Comincia dal primo':'Vai alla prossima in bianco',()=>domanda(vuota),{altre:[['Consegna',consegna]]}):cta('Consegna',consegna))};

    /* ---- una domanda: si scrive il numero e si va avanti. Nessuno dice se è giusto */
    const domanda=n=>{const v=V[n];if(v.t!=null)return scritta(n);const{i,k}=v,E=F[i][k],e=A.esercizi[i];let b;
      testata(V.map((w,j)=>j===n?'ora':data(w)?'si':''),`Esercizio ${i+1} · domanda ${lettera(k)}`);
      const T1=tastiera({unita:E.u==='%'?'':'\u00a0'+E.u,inizio:C.r[id(v)]??null,manda:()=>b?.click(),cambia:x=>{if(b)b.textContent=x==null?'Salta per ora':`Scrivi ${mostra(E,vale(E,x))}`}});
      const tieni=()=>{const x=T1.valore();if(x==null)delete C.r[id(v)];else C.r[id(v)]=vale(E,x);segnaCorso()},avanti=()=>{tieni();n+1<V.length?domanda(n+1):indice()};
      const mie=V.filter(w=>w.i===i&&w.k<k&&C.r[id(w)]!=null);
      schermo('usa numero-e',pr(E.t),[cornice(),pagina(h('small',{class:'cartello'},`Domanda ${lettera(k)} · ${punti(quote(PE,e.parti.length)[k])}`),h('h1',{class:'medio'},testo(e.titolo)),h('p',{class:'dati'},testo(E.x)),h('p',{class:'dom'},testo(E.q)),
          mie.length>0&&h('dl',{class:'v-a'},h('b',{},'Hai scritto'),mie.map(w=>h('div',{},h('dt',{},`${lettera(w.k)}. `,testo(F[i][w.k].t)),h('dd',{},mostra(F[i][w.k],C.r[id(w)]))))))],
        ()=>{b=h('button',{type:'button',class:'cta',onclick:avanti},'Salta per ora');metti('tasti',T1.e,b,quieti([n>0&&['Indietro',()=>{tieni();domanda(n-1)}],['Tutto il foglio',()=>{tieni();indice()}]]));const x=T1.valore();if(x!=null)b.textContent=`Scrivi ${mostra(E,vale(E,x))}`})};

    /* ---- una domanda di teoria: su un foglio, o qui sotto. Si corregge dopo la consegna */
    const scritta=n=>{const{t}=V[n],d=A.teoria[t],box=h('textarea',{class:'appunto risposta-a','aria-label':'La tua risposta',placeholder:'Scrivi su un foglio, oppure qui.'});box.value=C.x[t]??'';
      testata(V.map((w,j)=>j===n?'ora':data(w)?'si':''),`Teoria · domanda ${t+1}`);
      const tieni=f=>{const x=box.value.trim();if(x)C.x[t]=x;else delete C.x[t];if(f||x)C.f[t]=1;else if(f===false)delete C.f[t];segnaCorso()},poi=()=>n+1<V.length?domanda(n+1):indice();
      schermo('usa teoria-a',pr(d.q),[cornice(),pagina(h('small',{class:'cartello'},`Teoria · ${punti(3)}`),h('h1',{class:'dom'},testo(d.q)),h('p',{},'Rispondi con parole tue, in una decina di righe. Dopo la consegna la correggi punto per punto.'),box)],
        ()=>cta('L’ho scritta',()=>{tieni(true);poi()},{altre:[['Indietro',()=>{tieni();domanda(n-1)}],['Salta per ora',()=>{tieni(false);poi()}],['Tutto il foglio',()=>{tieni();indice()}]]}))};

    const consegna=()=>{const n=V.filter(v=>!data(v)).length;if(!n)return chiudi();
      chiede(n===1?'Una domanda è in bianco.':`${n} domande sono in bianco.`,'Una risposta in bianco vale zero. All’esame conviene scrivere almeno fin dove arrivi.','Torna al foglio',()=>indice(),()=>[['Consegna lo stesso',()=>chiudi()]])};
    /* consegnato: prima ti correggi la teoria, poi arriva il voto */
    const chiudi=()=>{C.resta=C.tempo?resta():null;C.fine=true;dentro(false);const D=A.teoria.map((_,t)=>t).filter(t=>C.f[t]);salva({corso:C});const giro=j=>j<D.length?correggiT(D[j],j,D.length,()=>giro(j+1)):voto();giro(0)};
    const GRUPPI=[[18,'Per passare'],[27,'Per un voto alto'],[30,'Per il 30']];
    const daTrenta=d=>h('section',{class:'svolto da30'},h('h2',{},'Una risposta da 30'),righe(d.risposta).map(z=>h('p',{},z)),d.incalza&&h('div',{class:'scheda facile'},h('b',{},'Se ti incalzano'),h('p',{},testo(d.incalza[0])),h('p',{},testo(d.incalza[1]))));
    const spunte=(d,S,cambia)=>GRUPPI.map(([n,nome])=>{const x=d.punti.map((y,j)=>[y,j]).filter(y=>y[0][1]===n);return x.length>0&&h('fieldset',{class:'scala v'+n,disabled:!cambia},h('legend',{},nome),x.map(([y,j])=>{const c=h('input',{type:'checkbox',checked:!!S[j],onchange:()=>{S[j]=c.checked;cambia()}});return h('label',{},c,h('span',{},testo(y[0])))}))});
    const correggiT=(t,j,tot,poi)=>{const d=A.teoria[t],S=C.s[t]=d.punti.map((_,q)=>!!C.s[t]?.[q]),conto=()=>puntiTeoria(S.filter(Boolean).length,S.length);testata(null,tot>1?`Correggi la teoria · ${j+1} di ${tot}`:'Correggi la teoria');
      const num=h('b',{class:'voto-n'}),mio=h('div',{class:'voto-o',role:'status'},num,h('span',{},'su 3. Spunta solo quello che hai scritto davvero.')),conta=()=>{num.textContent=virgola(conto());mio.dataset.v=conto()>=3?'top':conto()>=1.5?'si':'no';salva({corso:C})};
      const lunga=h('div',{class:'pila',hidden:true},daTrenta(d)),piedi=()=>cta(tot>j+1?'La prossima':'Vai al voto',poi,{altre:[lunga.hidden&&['Leggi una risposta da 30',()=>{lunga.hidden=false;adatta(lunga);piedi();segui(lunga)}]]});
      num.textContent=virgola(conto());mio.dataset.v='no';
      schermo('usa orale-c',pr(d.q),[cornice(),pagina(h('p',{class:'dom'},testo(d.q)),C.x[t]&&h('div',{class:'scritta-a'},h('b',{},'Hai scritto'),h('p',{},C.x[t])),mio,spunte(d,S,conta),lunga)],piedi)};

    /* ---- il voto: si calcola sempre dalle risposte, così si può rivedere anche dopo */
    const conti=()=>{const E=A.esercizi.map((e,i)=>correggi(e.parti,F[i],F[i].map((_,k)=>C.r[i+'-'+k]??null),PE)),S=A.teoria.map((d,t)=>C.f[t]?puntiTeoria((C.s[t]??[]).filter(Boolean).length,d.punti.length):0),som=a=>a.reduce((x,y)=>x+y,0),pe=E.map(r=>som(r.map(x=>x.p))),tot=som(pe)+som(S),v=votoFinale(tot);
      return{E,S,pe,ps:som(S),tot,v,lode:tot>=30&&!C.oltre}};
    const voto=()=>{const R=conti();salva({corso:null,ultimo:C,prove:[...stato.prove,{v:R.v,l:R.lode?1:0,t:Date.now(),...(C.tempo?{m:Math.max(1,Math.round(A.minuti-C.resta/60)),...(C.oltre?{o:1}:{})}:{})}].slice(-20)});esito(false)};
    const CHE={giusta:'',trascinata:'conto giusto, partiva da un numero sbagliato',vicina:'quasi: è un arrotondamento',sbagliata:'sbagliata',bianco:'in bianco'};
    const esito=(dopo,su)=>{const R=conti(),passa=R.v>=18,detto=R.lode?'Trenta e lode':R.v>=30?'Trenta':R.v>=27?'Un gran bel voto':R.v>=24?'Un bel voto':passa?'Passato':R.v>=15?'Ci sei quasi':'Da rifare',ultima=stato.prove.at(-1);testata(null,dopo?'L’ultimo compito':'Il voto');
      const quadro=h('section',{class:'libretto'},h('div',{class:'lib-t'},h('small',{},'Libretto'),h('small',{},giorno(ultima?.t??Date.now()))),
        h('div',{class:'lib-e'},h('span',{},h('b',{},testo(A.titolo)),h('small',{},[ultima?.m&&`${ultima.m===1?'1 minuto':ultima.m+' minuti'}${ultima.o?', fuori tempo':''}`,`${virgola(R.tot)} punti su 30`].filter(Boolean).join(' · '))),h(passa?'b':'small',{class:'lib-v'+(passa?'':' no')},passa?R.lode?'30L':String(R.v):'Sotto il 18 non si registra')),
        h('dl',{},[...A.esercizi.map((e,i)=>[`${i+1}. ${e.titolo}`,R.pe[i],PE]),['Teoria',R.ps,3*A.teoria.length]].map(([t,p,m])=>h('div',{},h('dt',{},t),h('dd',{},h('i',{style:`--q:${p/m*100}%`,'aria-hidden':'true'}),h('span',{},`${virgola(p)} su ${m}`))))));
      const riga=v=>{const x=v.t!=null?{p:R.S[v.t],max:3,che:C.f[v.t]?'':'bianco'}:R.E[v.i][v.k],E=v.t==null&&F[v.i][v.k];
        return h('button',{type:'button',onclick:()=>rivedi(V.indexOf(v))},h('i',{class:x.p>=x.max?'si':x.p?'meta':'no','aria-hidden':'true'},x.p>=x.max?raw(ico('ok',15,4)):E?lettera(v.k):String(v.t+1)),h('span',{},h('b',{},testo(E?`${v.i+1}${lettera(v.k)}. ${E.t}`:A.teoria[v.t].q)),h('small',{},[`${virgola(x.p)} su ${x.max}`,E&&C.r[id(v)]!=null&&x.p<x.max?`hai scritto ${mostra(E,C.r[id(v)])}`:'',CHE[x.che]].filter(Boolean).join(' · '))))};
      const L=[...new Set(V.filter(v=>v.t!=null?R.S[v.t]<3:R.E[v.i][v.k].p<R.E[v.i][v.k].max).map(v=>(v.t!=null?A.teoria[v.t]:A.esercizi[v.i].parti[v.k]).da).filter(Boolean))].sort((a,b)=>a-b).map(n=>info.lezioni?.find(l=>l.i===n)).filter(Boolean);
      const timbro=h('div',{class:'timbro-a'+(passa?'':' no'),role:'img','aria-label':passa?`Voto: ${R.lode?'trenta e lode':R.v+' su 30'}`:`${virgola(R.tot)} punti su 30: non basta per passare`},h('b',{},passa?R.lode?'30':String(R.v):String(R.v)),h('small',{},passa?R.lode?'e lode':'su trenta':'su 30'));
      schermo('fine esito-a',pr(A.titolo,{risolto:true}),[fuori('traguardo',passa?1:.45,passa?'festeggia':'pensa',passa?'laureato':W.costume,h('div',{class:'sopra-t'},passa&&!dopo&&festa(),timbro),passa),
        pagina(h('h1',{},detto),h('p',{},passa?R.v>=30?'Hai fatto tutto quello che chiede il compito.':'Guarda dove hai lasciato i punti: di solito sono sempre gli stessi due passaggi.':`Per passare servono 18 punti, e ne hai ${virgola(R.tot)}. Guarda le soluzioni, poi rifallo con altri numeri.`),quadro,
          L.length>0&&h('div',{class:'sai'},h('b',{},L.length===1?'Riguarda questa lezione':'Riguarda queste lezioni'),h('ul',{},L.map(l=>h('li',{},h(l.vai?'button':'div',{class:'lez-a',...(l.vai?{type:'button',onclick:l.vai}:{})},h('b',{},String(l.i)),h('span',{},l.t),l.vai&&raw(ico('va',18,3))))))),
          h('section',{class:'eserc corretto-a'},h('h2',{},'Domanda per domanda'),V.map(riga)))],
        ()=>{cta('Rifallo con altri numeri',copertina,{altre:[['Torna in strada',esci],rallyRisponde()]});if(!calma&&!su)timbro.animate({transform:['rotate(-10deg) scale(2.4)','rotate(-10deg) scale(1)'],opacity:[0,1]},{duration:460,delay:380,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards'});const c=dove(),alto=()=>barra.parentElement?.classList.toggle('scorso',c.isConnected&&c.scrollTop>c.firstElementChild.offsetHeight-90);c.addEventListener('scroll',alto,{passive:true});alto();if(su)c.querySelector('.corretto-a')?.scrollIntoView({block:'start'})})};

    /* ---- una domanda corretta: che cosa hai scritto, che errore era, come si fa */
    const rivedi=n=>{const v=V[n],R=conti(),avanti=()=>n+1<V.length?rivedi(n+1):esito(true,1),piedi=()=>cta(n+1<V.length?'La prossima':'Torna al voto',avanti,{altre:[n+1<V.length&&['Torna al voto',()=>esito(true,1)],rallyRisponde()]});
      if(v.t!=null){const d=A.teoria[v.t];testata(null,`Teoria · domanda ${v.t+1}`);return schermo('nome',pr(d.q,{risolto:true,perRally:()=>`Domanda di teoria di un compito d’esame: ${d.q}\nUna risposta da 30: ${d.risposta}${C.x[v.t]?`\nLo studente ha scritto: ${C.x[v.t]}`:''}`}),[cornice(),pagina(h('small',{class:'cartello'},`Teoria · ${virgola(R.S[v.t])} su 3`),h('p',{class:'dom'},testo(d.q)),C.x[v.t]&&h('div',{class:'scritta-a'},h('b',{},'Hai scritto'),h('p',{},C.x[v.t])),spunte(d,C.s[v.t]??[]),daTrenta(d))],piedi)}
      const E=F[v.i][v.k],x=R.E[v.i][v.k],mio=C.r[id(v)];testata(null,`Esercizio ${v.i+1} · domanda ${lettera(v.k)}`);
      const perche={trascinata:`Il conto è giusto, ma parte da un numero sbagliato in una domanda prima. L’errore l’hai già pagato lì: qui i punti ci sono tutti. Con il numero giusto viene ${E.detto}.`,vicina:x.x,sbagliata:x.x??'Non è uno degli errori più comuni. Confronta i tuoi passaggi con quelli qui sotto, uno alla volta.'}[x.che];
      schermo('nome',pr(E.t,{risolto:true,perRally:()=>`Domanda di un compito d’esame. ${E.x}\n${E.q}\nRisposta giusta: ${E.detto}. ${mio==null?'Lo studente l’ha lasciata in bianco.':`Lo studente ha scritto ${mostra(E,mio)}.`}\nCome ci si arriva:\n${E.passi.map(([t,y,f],i)=>`${i+1}. ${t}: ${y} ${(f??[]).join(' ; ')}`).join('\n')}`}),
        [cornice(),pagina(h('small',{class:'cartello'},`${E.t} · ${virgola(x.p)} su ${x.max}`),h('p',{class:'dati'},testo(E.x)),h('p',{class:'dom'},testo(E.q)),
          h('div',{class:'scheda '+(x.p>=x.max?'giusta-a':mio==null?'trucco':'errore')},h('b',{},mio==null?'L’hai lasciata in bianco':x.che==='giusta'?`Giusto: ${mostra(E,mio)}`:`Hai scritto ${mostra(E,mio)}`),perche&&h('p',{},testo(perche))),h('h1',{},x.che==='giusta'?'Come si fa':`Come si arriva a ${E.detto}`),spiegata(E))],piedi)};

    // pagina lunga: per rileggere tutto il capitolo, e per i controlli
    if(st.tutto){C={seme:0,r:{},x:{},f:{},s:{}};F=fogli(C);copertina();V.forEach((_,n)=>rivedi(n));return}
    copertina()}};
