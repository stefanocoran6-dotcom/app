// Il livello università. Stesse scene, stessi tasti e stessa voce delle altre lezioni, con quello che chiede un esame:
// le ipotesi, la dimostrazione una riga alla volta, il compito svolto, il compito da fare con i numeri nuovi, dove si rompe, l'orale.
// Chi comincia da zero legge ogni riga anche con i numeri. Chi studia può rifare la dimostrazione a memoria.
import {esercizio} from './stampi.js';
import {uguaglianza} from './matrioska.js';

export const ateneo=T=>{const{h,raw,testo,mat,legenda,schermo,cta,metti,quieti,foglio,pagina,cornice,cielo,dice,righe,segui,st,info,l,W,rally,rallyRisponde,fonti,accendi,oltre,adatta,mescola,seme,calma,stelle,segnaScelta,mostraPassi,numero,spiegata,noto,ico,piede,dove,figura}=T;
  const vibra=b=>{b.classList.remove('trema');void b.offsetWidth;b.classList.add('trema')},lettera=i=>'abcdefgh'[i];
  const passetto=([t,x])=>h('li',{},t&&h('b',{},testo(t)),righe(x).map(z=>h('p',{},z)));
  const scheda=(c,t,x)=>x&&h('div',{class:'scheda '+c},h('b',{},t),righe(x).map(z=>h('p',{},z)));
  /* un foglio che sale dal basso e poi rimette i tasti di prima: serve per rileggere il testo del compito */
  const sopra=(titolo,...f)=>{const prima=[...piede.childNodes],cl=piede.className;metti('nota',h('h2',{},titolo),...f,h('button',{type:'button',class:'cta bianca',onclick:()=>{piede.className=cl;piede.replaceChildren(...prima)}},'Chiudi'));adatta(piede)};

  /* ---- le ipotesi: prima si leggono, poi un caso alla volta ne fa saltare una. Toccando quella giusta si scopre che cosa succede */
  const ipotesi=p=>{let n=-1;const ordine=mescola(p.casi.length,seme+3);
    const carte=p.righe.map(([nome,frase,salta,tex],i)=>{const s=h('span',{class:'salta',hidden:!st.tutto},h('b',{},'Se non è vera: '),testo(salta)),b=h('button',{type:'button',class:'ip',disabled:true,onclick:()=>prova(i)},h('i',{'aria-hidden':'true'},'H'+(i+1)),h('span',{},h('b',{},testo(nome)),h('span',{},testo(frase)),tex&&h('span',{class:'ip-f'},mat(tex)),s));b.s=s;return b});
    const chiedi=()=>{const c=p.casi[ordine[n]],pagina=carte[0].parentElement,giu=pagina.getBoundingClientRect().top-dove().getBoundingClientRect().top-90;for(const b of carte){b.disabled=false;b.s.hidden=true}if(n&&giu<0)dove().scrollBy({top:giu,behavior:calma?'auto':'smooth'});metti('caso-i',h('div',{class:'caso-t',role:'status'},h('small',{},`Caso ${n+1} di ${p.casi.length}`),h('p',{},testo(c[0]))),h('p',{class:'caso-q'},'Quale ipotesi non è più vera? Toccala.'),quieti([['Non lo so',()=>trovata(c,true)]]))};
    const trovata=(c,aiuto)=>{const b=carte[c[1]-1];for(const x of carte){x.disabled=true;x.classList.remove('no')}b.classList.add('si');b.s.hidden=false;if(!aiuto)stelle(b);segnaScelta('H'+c[1],!aiuto);
      foglio('si',aiuto?`È la H${c[1]}.`:'Giusto.',[testo(c[2])],n+1<p.casi.length?'Il prossimo caso':'Continua',()=>{b.classList.remove('si');b.classList.add('vista');if(++n<p.casi.length)return chiedi();accendi(p);oltre()},[rallyRisponde()]);segui(b)};
    const prova=i=>{const c=p.casi[ordine[n]];if(i===c[1]-1)return trovata(c);const b=carte[i];vibra(b);b.classList.add('no');b.disabled=true;const q=piede.querySelector('.caso-q');q?.replaceChildren(h('b',{},`La H${i+1} regge ancora. `),'Guarda che cosa cambia nel caso, e riprova.')};
    schermo('usa ipotesi-e',p,[cornice(),pagina(h('h1',{class:'medio'},testo(p.titolo)),p.x&&h('p',{},testo(p.x)),h('div',{class:'ips'},carte),st.tutto&&h('dl',{class:'casi sopra'},p.casi.map(([a,k,c])=>h('div',{},h('dt',{},testo(a)),h('dd',{},`Salta la H${k}. `,testo(c))))))],
      ()=>cta('Mettiamole alla prova',()=>{n=0;chiedi()},{altre:[rallyRisponde()]}))};

  /* ---- la dimostrazione: un foglio da compito che si riempie una riga alla volta. Ogni riga dice quale regola la permette.
     Ogni tanto la riga la sceglie chi studia. Un tasto fa vedere tutto con i numeri; alla fine si può rifare a memoria */
  const stile=r=>/H\d/.test(r)?'ip-r':/^defin|^chiam/i.test(r)?'de':/limite|infinit/i.test(r)?'li':/deriva/i.test(r)?'dv':/sostitu|metto/i.test(r)?'so':'';
  const dimostra=p=>{const V=p.passaggi,lista=h('ol',{class:'dimo'}),aiuto=h('div',{class:'dice piccolo-d'}),resto=h('div',{class:'pila'});let k=0,coperta=false;
    const numeri=V.some(v=>v.num),tasti=numeri&&[['l','Con le lettere'],['n','Con i numeri']].map(([m,t])=>h('button',{type:'button','aria-pressed':String(m==='l'),onclick:()=>modo(m)},t));
    const carta=h('section',{class:'protocollo','data-modo':'l'},h('div',{class:'tesi'},h('small',{},'Da dimostrare'),h('div',{class:'tesi-f'},mat(p.tesi.tex)),p.tesi.dice&&h('p',{},testo(p.tesi.dice)),p.segni&&legenda(p.segni,[p.tesi.tex]),p.vale&&h('ul',{class:'vale-r'},p.vale.map(v=>h('li',{},testo(v))))),lista);
    const modo=m=>{const c=dove(),ferma=[...lista.children].findLast(x=>x.getBoundingClientRect().top<c.getBoundingClientRect().bottom-60),prima=ferma?.getBoundingClientRect().top;
      carta.dataset.modo=m;for(const li of lista.children)delete li.dataset.modo;tasti.forEach((b,i)=>b.setAttribute('aria-pressed',String('ln'[i]===m)));adatta(carta);if(ferma)c.scrollTop+=ferma.getBoundingClientRect().top-prima};
    const altroModo=()=>numeri&&[carta.dataset.modo==='l'?'Con i numeri':'Con le lettere',()=>{modo(carta.dataset.modo==='l'?'n':'l');turno()}];
    const gira=li=>{li.dataset.modo=(li.dataset.modo??carta.dataset.modo)==='l'?'n':'l';adatta(li)};
    const F=t=>[].concat(t).map(x=>h('div',{class:'dm-r'},mat(x)));   // una riga può avere due formule, una sotto l'altra
    // ogni riga può avere il suo disegno: la stessa uguaglianza, con le bambole e le monete al posto delle lettere
    const disegno=v=>v.fig&&raw(uguaglianza(v.fig),'ug');
    const riga=v=>{const due=numeri&&v.num,li=h('li',{class:due?'gira':null},disegno(v),h('div',{class:'dm',...(due?{role:'button',tabindex:'0','aria-label':'Gira la riga: lettere o numeri',onclick:()=>coperta||gira(li),onkeydown:e=>{if(coperta)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();gira(li)}}}:{})},h('div',{class:'let'},F(v.tex)),numeri&&h('div',{class:'num'},F(v.num??v.tex),v.dn&&h('small',{class:'dn'},testo(v.dn))),due&&raw(ico('gira',16,2.6),'gira-i')),h('p',{},h('b',{class:'regola '+stile(v.regola)},testo(v.regola)),' ',testo(v.x)));li.v=v;return li};
    // la riga si scrive da sola, da sinistra a destra, con la matita davanti
    const scrivi=subito=>{const li=riga(V[k++]);lista.append(li);adatta(li);if(!subito&&!calma&&!st.tutto){const d=li.querySelector((li.dataset.modo??carta.dataset.modo)==='l'?'.let':'.num')??li.querySelector('.let'),m=h('i',{class:'matita','aria-hidden':'true'}),g={duration:Math.min(1100,420+d.scrollWidth*2),easing:'cubic-bezier(.4,.1,.4,1)'};d.parentElement.append(m);d.animate({clipPath:['inset(-6px 100% -6px 0)','inset(-6px -8px -6px 0)']},g);
        const larga=Math.max(30,...[...d.querySelectorAll('.base')].map(b=>b.offsetLeft+b.offsetWidth));m.animate({left:['0px',Math.min(larga,d.clientWidth)+'px'],opacity:[1,1,1,0]},g).finished.then(()=>m.remove(),()=>m.remove());li.querySelector('p').animate({opacity:[0,1]},{duration:300,delay:g.duration*.6,fill:'backwards'})}
      return li};
    const pulisci=()=>{aiuto.replaceChildren();resto.replaceChildren()};
    const scegli=v=>{const O=[[[].concat(v.tex).at(-1)],...v.scegli.map(s=>[s.tex,s.x])],ord=mescola(O.length,seme+k*7,true),nominate=[...String(v.chiede??'').matchAll(/rig(?:a|he) (\d+)(?:,? e (?:la )?(\d+))?/g)].flatMap(m=>[m[1],m[2]]).filter(Boolean).map(Number).filter(n=>n<k);const mostrala=()=>{pulisci();segnaScelta('ho chiesto di vederla',false);segui(scrivi());turno()};
      aiuto.replaceChildren(raw(rally('scrive',W.costume,58),'chi'),h('p',{},v.chiede?testo(v.chiede):'Quale riga viene adesso?',/=/.test(v.fig??'')&&disegno(v)),...(nominate.length?[h('ol',{class:'richiamo'},nominate.map(n=>h('li',{value:n},mat([].concat(V[n-1].tex).at(-1)))))]:[]));adatta(aiuto);
      const piedi=()=>metti('',quieti([['Non lo so, mostramela',mostrala],rallyRisponde()]));
      resto.replaceChildren(...ord.map(i=>{const b=h('button',{type:'button',class:'tessera',onclick:()=>{if(!i){segnaScelta('la riga giusta');pulisci();const li=scrivi();stelle(li);segui(li);return turno()}
          segnaScelta('una riga sbagliata',false);vibra(b);b.classList.add('no');b.disabled=true;foglio('no','Non è questa.',[mat(O[i][0]),testo(O[i][1])],'Riprova',piedi,[['Mostramela',mostrala],rallyRisponde()])}},mat(O[i][0]));return b}));adatta(resto);piedi();segui(resto,aiuto)};
    const turno=()=>{if(k>=V.length)return fine();const v=V[k];if(v.scegli)return scegli(v);
      cta(k?`Avanti · riga ${k+1} di ${V.length}`:'Comincia',()=>{segui(scrivi());turno()},{altre:[!k&&['Mostra tutta',()=>{while(k<V.length)scrivi(true);fine()}],k&&altroModo(),rallyRisponde()]})};
    const verifica=()=>p.verifica&&h('section',{class:'svolto'},h('h2',{},'La prova, con i numeri'),righe(p.verifica).map(z=>h('div',{},z)));
    const timbro=()=>h('div',{class:'cvd'},raw(rally('festeggia','laureato',74),'chi'),h('p',{},h('b',{},'c.v.d.'),h('small',{},'come volevasi dimostrare')));
    const fine=()=>{pulisci();const c=timbro();carta.append(c);if(!calma&&!st.tutto){c.lastChild.animate({transform:['rotate(-7deg) scale(2.1)','rotate(-7deg) scale(1)'],opacity:[0,1]},{duration:420,easing:'cubic-bezier(.3,1.5,.5,1)'});stelle(c)}
      const V1=verifica();if(V1){carta.closest('.pagina').append(V1);adatta(V1)}segui(c);
      const poi=()=>{accendi(p);oltre()},prova=()=>{metti('');cta('Continua',poi,{altre:[['Rifalla a memoria',memoria],rallyRisponde()]});mostraPassi(V1,carta.closest('.pagina'))};
      foglio('si','Dimostrato.',[testo(p.ricorda)],...(V1?['Adesso con i numeri',prova]:['Continua',poi]),[['Rifalla a memoria',memoria],V1&&['Continua',poi]])};
    /* a memoria: restano le regole, le formule si coprono. Si scrive su un foglio e poi si tocca per controllare */
    const memoria=()=>{if(coperta)return;coperta=true;carta.classList.add('coperta');let viste=0;const tot=lista.children.length;
      const piedi=()=>cta(viste<tot?`Scoperte ${viste} di ${tot}`:'Continua',()=>{accendi(p);oltre()},{fermo:viste<tot,altre:[viste<tot&&['Scoprile tutte',()=>{lista.querySelectorAll('.copre').forEach(b=>b.remove());viste=tot;piedi()}],rallyRisponde()]});
      for(const li of lista.children){const b=h('button',{type:'button',class:'copre',onclick:()=>{b.remove();viste++;piedi()}},'Scrivila, poi tocca');li.querySelector('.dm').append(b)}
      piedi();const c=dove();c.scrollBy({top:carta.getBoundingClientRect().top-c.getBoundingClientRect().top-90,behavior:calma?'auto':'smooth'})};
    if(st.tutto)while(k<V.length)scrivi(true);
    schermo('nome dimostra-e',p,[cornice(),pagina(h('h1',{class:'medio'},testo(p.titolo)),p.x&&righe(p.x).map(z=>h('p',{},z)),numeri&&h('div',{class:'segmenti lettere-n'},tasti),numeri&&!st.tutto&&h('p',{class:'giro-d'},'Se ti perdi, tocca una riga: la vedi con i numeri.'),carta,aiuto,resto,st.tutto&&verifica())],()=>{if(!st.tutto)turno()})};

  /* ---- il testo di un compito: chi lo dà, i dati, le domande */
  const compito=(p,attiva)=>h('section',{class:'compito'},h('small',{},p.da??'Testo del compito'),h('p',{},testo(p.testo)),p.dati?.length&&h('dl',{},p.dati.map(([a,b])=>h('div',{},h('dt',{},testo(a)),h('dd',{},testo(b))))),p.domande&&h('ol',{},p.domande.map((d,i)=>h('li',{class:i===attiva?'ora':''},testo(d.q)))));
  /* il compito svolto: una domanda alla volta, un passaggio alla volta, come si scrive sul foglio */
  const svolto=p=>{const pag=pagina(h('h1',{class:'medio'},testo(p.titolo)),compito(p)),mosse=[];
    p.domande.forEach((d,i)=>{let lista;d.passi.forEach((v,j)=>mosse.push({t:j?`Avanti · ${j+1} di ${d.passi.length}`:`Svolgi la ${lettera(i)}`,i,fa(){if(!j){lista=h('ol',{class:'passetti'});pag.append(h('section',{class:'svolto risposta-c'},h('h2',{},h('i',{},lettera(i)),h('span',{},testo(d.q))),lista))}const e=passetto(v);lista.append(e);adatta(e);return j?e:lista.parentElement}}))});
    if(p.punti)mosse.push({t:'Dove si perdono i punti',i:-1,fa(){const e=h('div',{class:'pila'},p.punti.map(([t,x])=>scheda('errore',t,x)));pag.append(e);return e}});
    let n=0;const mostra=()=>{const e=mosse[n++].fa();piedi();segui(e)};
    const piedi=()=>n<mosse.length?cta(mosse[n].t,mostra,{altre:[n&&['Rileggi il testo',()=>sopra('Il testo',compito(p,mosse[n-1].i))],n&&['Mostra tutto',()=>{const da=n;let e;while(n<mosse.length){const x=mosse[n++].fa();e??=x}piedi();segui(e)}],rallyRisponde()]}):cta('Ho capito',()=>{accendi(p);oltre()},{altre:[['Rileggi il testo',()=>sopra('Il testo',compito(p))],rallyRisponde()]});
    if(st.tutto)mosse.forEach(m=>m.fa());
    schermo('nome svolto-e',p,[cornice(),pag],()=>{if(!st.tutto)piedi()})};

  /* ---- tocca a te: un compito con più domande legate. Il numero si scrive. I numeri cambiano ogni volta che lo rifai */
  const tocca=p=>{const F=[];let s=0,ultimi=[];
    const nuovo=()=>1+Math.floor(Math.random()*999983),parti=()=>p.parti.map(x=>esercizio(x,s,p.parti)),tot=p.parti.length;
    const appunti=k=>k>0&&h('dl',{class:'v-a'},h('b',{},'I tuoi conti'),F.slice(0,k).map(E=>h('div',{},h('dt',{},testo(E.t)),h('dd',{},E.detto))));
    const pr=E=>({k:'tocca',passo:p,titolo:E.t,perRally:()=>`Compito: ${E.x}\n${E.q}\nRisposta giusta: ${E.detto}.\nCome ci si arriva:\n${E.passi.map(([t,x,f],i)=>`${i+1}. ${t}: ${x} ${(f??[]).join(' ; ')}`).join('\n')}`});
    const avanti=(k,E,a)=>{F[k]=E;ultimi[k]=a;k+1<tot?domanda(k+1):chiusa()};
    const domanda=k=>{const E=parti()[k],q=pr(E);
      numero(E,{p:q,disegno:p.tempi?.[k]&&figura({t:'tempo',...p.tempi[k]},E.num),nome:tot>1?`${lettera(k)}. ${E.t}`:null,cartello:tot>1?`${k+1} di ${tot}`:null,sotto:!E.nuova&&appunti(k),noti:E.nuova?[]:F.slice(0,k).reverse().map(noto),dopo:({aiuti,errati})=>foglio('si',errati?'Adesso sì.':'Giusto.',[testo(`${E.detto}. ${E.poi??E.trucco}`)],k+1<tot?`Domanda ${lettera(k+1)}`:'Com’è andata',()=>avanti(k,E,aiuti+errati),[['Guarda il conto',()=>soluzione(k,E,aiuti+errati)],rallyRisponde()]),soluzione:()=>soluzione(k,E,9)})};
    const soluzione=(k,E,a)=>schermo('nome',{...pr(E),risolto:true},[cornice(),pagina(tot>1&&h('small',{class:'cartello'},`Domanda ${lettera(k)}`),h('p',{class:'dati'},testo(E.x)),h('p',{class:'dom'},testo(E.q)),p.tempi?.[k]&&figura({t:'tempo',...p.tempi[k]},E.num),h('h1',{},E.detto),spiegata(E))],()=>cta(k+1<tot?`Domanda ${lettera(k+1)}`:'Com’è andata',()=>avanti(k,E,a),{altre:[rallyRisponde()]}));
    const chiusa=()=>{const soli=ultimi.filter(a=>!a).length,tutte=soli===tot;if(tutte)st.s++;else if(!soli)st.s--;
      const ancora=()=>{s=nuovo();F.length=0;ultimi=[];domanda(0)};
      schermo('nome',{k:'tocca',passo:p,titolo:p.titolo,risolto:true},[cornice(),pagina(dice(tutte?'festeggia':soli?'giusto':'indica',tutte?'Fatto tutto da solo.':`Da solo: ${soli} su ${tot}.`),h('h1',{},tutte?'Questo compito lo sai fare':'Rifallo con altri numeri'),h('p',{},tutte?testo(p.fine??'I numeri cambiano ogni volta. Se vuoi essere sicuro, rifallo prima dell’esame.'):'Il compito è lo stesso, i numeri no. Il metodo si impara al secondo giro.'),
          h('dl',{class:'casi'},F.map((E,i)=>h('div',{},h('dt',{},`${lettera(i)}. `,testo(E.t),h('small',{},!ultimi[i]?'da solo':ultimi[i]>=9?'hai guardato la soluzione':ultimi[i]===1?'con un aiuto':`con ${ultimi[i]} aiuti`)),h('dd',{},E.detto)))))],
        ()=>tutte?cta('Continua',()=>{accendi(p);oltre()},{altre:[['Altri numeri',ancora]]}):cta('Rifallo con altri numeri',ancora,{altre:[['Vai avanti',()=>{accendi(p);oltre()}]]}))};
    if(st.tutto)return parti().forEach((E,k)=>soluzione(k,E,0));domanda(0)};

  /* ---- dove si rompe: che cosa succede quando un'ipotesi salta, e che cosa hanno trovato quelli che l'hanno controllata sui dati */
  const limiti=p=>schermo('nome limiti-e',p,[cornice(),pagina(h('h1',{class:'medio'},testo(p.titolo)),p.x&&h('p',{},testo(p.x)),p.righe?.length&&h('dl',{class:'casi sopra'},p.righe.map(([a,b])=>h('div',{},h('dt',{},h('b',{},testo(a))),h('dd',{},testo(b))))),
      p.prove?.length&&[h('h2',{class:'prove-t'},'Che cosa dicono i dati'),h('ol',{class:'prove'},p.prove.map(([anno,chi,che,segue,F])=>h('li',{},h('b',{class:'anno'},anno),h('div',{},h('b',{},testo(chi)),h('p',{},testo(che)),segue&&h('p',{class:'segue'},testo(segue)),F&&fonti([F])))))],p.nota&&righe(p.nota).map(z=>h('p',{},z)))],
    ()=>cta('Continua',()=>{accendi(p);oltre()},{altre:[rallyRisponde()]}));

  /* ---- l'orale: peschi una domanda, rispondi ad alta voce, poi spunti quello che hai detto e vedi il voto. In fondo la risposta da 30 e la domanda in più */
  const voto=(P,S)=>{const q=n=>{const x=P.map((p,i)=>[p[1],S[i]]).filter(x=>x[0]===n);return x.length?x.filter(x=>x[1]).length/x.length:1};if(q(18)<1)return 0;const v=18+Math.round(9*q(27)+3*q(30));return v===30&&S.every(Boolean)?31:v};
  const orale=p=>{const D=p.domande;let carta=-1;const testa=(posa,t,...f)=>h('div',{class:'apre spiega-t orale-t'},cielo(),h('div',{class:'dice'},raw(rally(posa,'laureato',96),'chi'),h('h1',{},t)),...f);
    const chat=d=>`Domanda d’orale: ${d.q}\nI punti che la risposta deve toccare:\n${d.punti.map(([t,n])=>`- (${n===18?'per la sufficienza':n===27?'per un voto alto':'per il 30'}) ${t}`).join('\n')}\nUna risposta da 30: ${d.risposta}\nFai tu l’esaminatore: chiedi allo studente di rispondere con parole sue. Poi digli quali punti ha detto e quali mancano, uno alla volta, e chiudi con un voto in trentesimi.`;
    const saluto=d=>`Buongiorno. ${d.q} Risponda con parole sue, come davanti alla commissione. Poi le dico quali punti mancano, e il voto.`;
    const pesca=()=>{const ord=mescola(D.length,seme+11),B=ord.map((i,j)=>h('button',{type:'button',class:'busta',style:`--q:${j}`,'aria-label':'Pesca la domanda '+(j+1),onclick:()=>{if(carta>=0)return;carta=i;for(const b of B)b.classList.toggle('via',b!==B[j]);B[j].classList.add('aperta');setTimeout(()=>domanda(i),calma?0:520)}},h('span',{},'?')));
      schermo('guarda spiega orale-e',p,[testa('saluta','Buongiorno. Peschi una domanda.'),pagina(h('div',{class:'buste'},B),h('p',{},'Rispondi ad alta voce, come davanti alla commissione. Poi ti dai il voto da solo, punto per punto. Non registriamo niente.'))],()=>metti('',quieti([['Salta l’orale',()=>{accendi(p);oltre()}]])))};
    const domanda=i=>{const d=D[i],q={k:'orale',passo:p,titolo:d.q,saluto:saluto(d),perRally:()=>chat(d)},tempo=p.tempo??120,m=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;let da=0,timer;
      const anello=h('button',{type:'button',class:'anello',style:'--r:360deg','aria-label':'Fai partire il tempo',onclick:()=>{if(da)return;da=Date.now();timer=setInterval(()=>{if(!anello.isConnected)return clearInterval(timer);const r=Math.max(0,tempo-(Date.now()-da)/1000);anello.style.setProperty('--r',r*360/tempo+'deg');anello.firstChild.textContent=m(r);if(!r)clearInterval(timer)},250)}},h('b',{},m(tempo)));
      schermo('guarda spiega orale-e',q,[testa('pensa',testo(d.q)),pagina(h('div',{class:'tempo'},anello,h('p',{},h('b',{},'Rispondi ad alta voce.'),' Tocca il cerchio per far partire il tempo.')),d.traccia&&h('p',{class:'traccia'},h('b',{},'Se ti blocchi: '),testo(d.traccia)))],()=>cta('Ho risposto, correggimi',()=>{clearInterval(timer);corregge(i)},{altre:[info.chiedi&&['Fatti interrogare da Rally',rallyRisponde()[1]]]}))};
    const NOMI={18:'Per passare',27:'Per un voto alto',30:'Per il 30'};
    const corregge=i=>{const d=D[i],P=[...d.punti].sort((a,b)=>a[1]-b[1]),S=P.map(()=>st.tutto),q={k:'orale',passo:p,titolo:d.q,risolto:true,saluto:saluto(d),perRally:()=>chat(d)},num=h('b',{class:'voto-n'},'—'),sotto=h('span',{},'Spunta quello che hai detto'),mio=h('div',{class:'voto-o',role:'status'},num,sotto);
      const conta=()=>{const v=voto(P,S);num.textContent=!S.some(Boolean)?'—':!v?'<18':v===31?'30L':String(v);mio.dataset.v=!v?'no':v>29?'top':'si';sotto.textContent=!S.some(Boolean)?'Spunta quello che hai detto':!v?'Manca un punto necessario per passare':v===31?'Trenta e lode':v>26?'Molto bene':v>22?'Bene':'Passato, si può salire'};
      const gruppi=[18,27,30].map(n=>{const x=P.map((y,j)=>[y,j]).filter(y=>y[0][1]===n);return x.length&&h('fieldset',{class:'scala v'+n},h('legend',{},NOMI[n]),x.map(([y,j])=>{const c=h('input',{type:'checkbox',checked:st.tutto,onchange:()=>{S[j]=c.checked;conta()}});return h('label',{},c,h('span',{},testo(y[0])))}))});conta();
      const risposta=h('section',{class:'svolto da30',hidden:!st.tutto},h('h2',{},'Una risposta da 30'),righe(d.risposta).map(z=>h('p',{},z)),d.incalza&&h('div',{class:'scheda facile'},h('b',{},'Se ti incalzano'),h('p',{},testo(d.incalza[0])),h('p',{},testo(d.incalza[1]))));
      const piedi=()=>risposta.hidden?cta('Leggi una risposta da 30',()=>{risposta.hidden=false;adatta(risposta);piedi();segui(risposta)},{altre:[rallyRisponde()]}):cta('Continua',()=>{accendi(p);oltre()},{altre:[D.length>1&&['Un’altra domanda',()=>domanda((i+1)%D.length)],info.chiedi&&['Fatti interrogare da Rally',rallyRisponde()[1]]]});
      schermo('usa orale-c',q,[cornice(),pagina(h('p',{class:'dom'},testo(d.q)),mio,gruppi,risposta)],()=>{if(!st.tutto)piedi()})};
    if(st.tutto)return D.forEach((_,i)=>corregge(i));D.length>1?pesca():domanda(0)};

  return{ipotesi,dimostra,svolto,tocca,limiti,orale}};
