// La palestra e il caso lungo. Gli esercizi nascono in stampi.js: qui ci sono solo le schermate.
// Una regola sola: si scrive il numero. Chi sbaglia sa quale errore ha fatto, chi si blocca chiede un passo alla volta.
import {calcola,contesto,fmt,riempi} from './conti.js';
import {esercizio,giudica,leggi} from './stampi.js';
import {leggiConto} from './conto-scritto.js';

const QUANTI={12:'Dodici',13:'Tredici',14:'Quattordici',15:'Quindici',16:'Sedici'};
const LIVELLI=['','Facili','Medi','Da esame'],LIV1=['','Facile','Medio','Da esame'];
// quante cifre dopo la virgola: più il numero è piccolo, più ne servono
const cifre=v=>{const d=Math.abs(v)>=1000?3:Math.abs(v)>=1?6:8;return v.toFixed(d).replace(/\.?0+$/,'')||'0'};
const punti=t=>{const[a,b]=t.split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(b!=null?','+b:'')};
export const valuta=s=>{try{const v=leggiConto(s);return Number.isFinite(v)?v:null}catch{return null}};

export const palestra=T=>{const{h,raw,testo,mat,legenda,schermo,cta,metti,quieti,foglio,pagina,cornice,segui,st,info,testata,quesito,rallyRisponde,ico,fonti,segnaScelta,adatta,esci}=T;
  /* il conto scritto come sul quaderno: gli esponenti stanno in alto */
  const bella=s=>{const f=[];let i=0;while(i<s.length){const c=s[i];
      if(/[\d.]/.test(c)){let t='';while(i<s.length&&/[\d.]/.test(s[i]))t+=s[i++];f.push(punti(t));continue}
      if(c==='^'){let e='',n=0;i++;if(s[i]==='-')e+=s[i++];if(s[i]==='('){do{n+=s[i]==='('?1:s[i]===')'?-1:0;e+=s[i++]}while(i<s.length&&n>0)}else while(i<s.length&&/[\d.]/.test(s[i]))e+=s[i++];f.push(h('sup',{},e?bella(e):'▢'));continue}
      if(s.startsWith('ln',i)){f.push('ln');i+=2;continue}
      if(s.startsWith('rad(',i)){f.push('√(');i+=4;continue}
      if(s.startsWith('exp(',i)){let e='',n=1;i+=4;while(i<s.length&&n>0){n+=s[i]==='('?1:s[i]===')'?-1:0;if(n>0)e+=s[i];i++}f.push('e',h('sup',{},e?bella(e):'▢'));continue}
      f.push(({'*':' × ','/':' ÷ ','+':' + ','-':i&&!/[(*/^+-]/.test(s[i-1])?' − ':'−'})[c]??c);i++}return f};

  /* la tastiera: fa i conti, ricorda i risultati, e il numero che mostra è la risposta */
  // perc: la risposta è una percentuale. noti: i numeri già trovati, [nome, come si scrive]: si toccano invece di ricopiarli
  const tastiera=({cambia,manda,aperta=false,unita='',inizio=null,perc=false,noti=[]})=>{let s=inizio==null?'':cifre(inizio),finito=inizio!=null,letto=finito,tieni=[];const conPerc=()=>perc&&/^-?[\d.]+%$/.test(s);
    const sopra=h('span',{class:'tas-s'}),sotto=h('b',{class:'tas-v'}),fatti=h('div',{class:'tas-r'}),tasti=h('div',{class:'tas-t'}),campo=h('button',{type:'button',class:'tas-c','aria-label':'La tua risposta',onclick:()=>apri(!e.classList.contains('su'))},h('span',{class:'tas-d'},sopra,sotto),h('i',{'aria-hidden':'true'}));
    const valore=()=>s?valuta(s):null;
    /* come si può leggere quello che c'è scritto: la prima lettura è quella che si mostra. Una percentuale si scrive 92,2 oppure 92,2% oppure 0,922; e 29,5 ÷ 32 è il 92,2% */
    const letture=()=>{const v=valore();if(v==null)return null;if(!perc||letto)return[v];if(conPerc())return[v*100];const conto=finito||!/^-?[\d.]*$/.test(s);return Math.abs(v)<=1?conto?[v*100,v]:[v,v*100]:conto?[v,v*100]:[v]};
    const scrivi=()=>{const v=valore(),solo=/^-?[\d.]*$/.test(s)||conPerc(),nuda=perc&&finito&&!letto&&Math.abs(v)<=1;sopra.replaceChildren(...(s&&!solo?bella(s):[]));sotto.replaceChildren(...(!s?[h('small',{},aperta?'0':'Tocca e scrivi il numero')]:solo?[(s[0]==='-'?'−':'')+punti(s.replace(/[-%]/g,''))+(v!=null&&!nuda?unita:'')]:v==null?['…']:[punti(cifre(v)).replace('-','−')]));sopra.scrollLeft=9999;
      const usa=t=>()=>{if(finito||/[\d.)%]$/.test(s))s='';finito=letto=false;s+=t[0]==='-'?`(${t})`:t;scrivi()},bello=t=>punti(t).replace('-','−');
      fatti.replaceChildren(...tieni.map(t=>h('button',{type:'button','aria-label':'Usa '+punti(t),onclick:usa(t)},bello(t))),...noti.map(([nome,t])=>h('button',{type:'button',class:'noto','aria-label':`${nome}: usa ${punti(t)}`,onclick:usa(t)},h('small',{},nome),bello(t))));fatti.hidden=!(tieni.length||noti.length)||!e.classList.contains('su');cambia(letture()?.[0]??null)};
    const batti=t=>{
      if(t==='C')s='';else if(t==='<')s=s.endsWith('ln(')?s.slice(0,-3):s.slice(0,-1);
      else if(t==='='){const v=valore();if(v!=null&&!/^-?[\d.]*$/.test(s)&&!conPerc()){s=cifre(v);letto=false;tieni=[s,...tieni.filter(x=>x!==s)].slice(0,5);finito=true}return scrivi()}
      else{const op=/^[+\-*/^%]$/.test(t);if(finito&&!op&&t!==')')s='';
        if(t==='.'){const u=/[\d.]*$/.exec(s)[0];if(u.includes('.'))return;if(!u)s+='0'}
        if(/^[+*/^%)]$/.test(t)&&!s)return;if(/^[+*/^]$/.test(t)&&/[+\-*/^]$/.test(s))s=s.replace(/[+\-*/^]+$/,'');
        if((/^\d$/.test(t)||t==='.')&&/[)%]$/.test(s))s+='*';if((t==='('||t==='ln(')&&/[\d.)%]$/.test(s))s+='*';s+=t}
      finito=letto=false;scrivi()};
    const K=[['7'],['8'],['9'],['/','÷'],['('],['<','⌫','Cancella una cifra'],['4'],['5'],['6'],['*','×'],[')'],['C','C','Cancella tutto'],['1'],['2'],['3'],['-','−'],['^',null,'Alla potenza'],['ln(','ln','Logaritmo naturale'],['0'],['.',','],['%'],['+'],['=','=','Uguale']];
    for(const[t,et,nome]of K){const b=h('button',{type:'button',class:/[\d.]/.test(t)?'n':t==='='?'u':'','aria-label':nome??(et||t),onclick:()=>batti(t)});if(t==='^')b.append('x',h('sup',{},'y'));else b.append(et??t);tasti.append(b)}
    // aperta, la tastiera copre mezza pagina: la domanda si sposta subito sopra, così la leggi mentre fai i conti
    const apri=su=>{aperta=su;e.classList.toggle('su',su);campo.setAttribute('aria-expanded',String(su));tasti.hidden=!su;scrivi();if(su&&e.isConnected)e.closest('.lz')?.querySelector('.numero-e .dom')?.scrollIntoView({block:'end'})};
    const e=h('div',{class:'tast'},fatti,campo,tasti);
    // chi è al computer usa la tastiera vera
    const fisica=ev=>{if(!e.isConnected)return document.removeEventListener('keydown',fisica);if(ev.ctrlKey||ev.metaKey||ev.altKey||/^(textarea|input)$/i.test(ev.composedPath()[0]?.tagName??''))return;
      const t=({',':'.','.':'.','x':'*',Backspace:'<',Escape:null})[ev.key]??(/^[\d+\-*/()^%=]$/.test(ev.key)?ev.key:null);if(ev.key==='Enter'){ev.preventDefault();if(/^-?[\d.]*$/.test(s)||finito||conPerc())manda();else batti('=');return}if(t){ev.preventDefault();if(!aperta)apri(true);batti(t)}};document.addEventListener('keydown',fisica);
    apri(aperta);return{e,apri,valore,letture,noto:(nome,t)=>{if(noti.some(x=>x[1]===t))return;noti=[[nome,t],...noti];scrivi()},svuota:()=>{s='';finito=letto=false;scrivi()}}};
  /* un numero scritto in una riga, pronto per la tastiera: «2,40 €» è 2.4, «4,8%» è 4.8%. Se la riga ne ha più di uno non si sa quale serve, e si lascia stare */
  const daRiga=t=>{const N=String(t).replace(/\{,\}/g,',').replace(/\\%/g,'%').match(/[-−]?\d[\d.]*(?:,\d+)?%?/g)??[];if(N.length!==1)return null;const p=N[0].endsWith('%'),v=leggi(N[0].replace('%',''))[0];return v==null?null:cifre(v)+(p?'%':'')};
  const noto=E=>[E.t,cifre(+E.ris.toFixed(E.u==='%'?4:6))+(E.u==='%'?'%':'')];
  const mostra=(E,v)=>E.u==='%'?fmt(v,'p2'):E.u==='volte'?fmt(v,'volta|volte'):fmt(v,Math.abs(v-Math.round(v))<.005?'e0':'e2');

  /* prova un tasso: serve dove una formula non c'è, e si va per tentativi */
  const provaTasso=E=>{let x=.5;const max=3,out=h('output',{}),dice=h('p',{class:'pt-v'}),r=h('input',{type:'range',min:0,max,step:.01,'aria-label':'Tasso di un mese',oninput:()=>{x=+r.value;mostra()}});
    const mostra=()=>{r.value=x;r.style.setProperty('--q',x/max*100+'%');out.textContent=fmt(x,'p2')+' al mese';dice.replaceChildren(E.aiuto.dice+' ',h('b',{},fmt(calcola(E.aiuto.conto,{...E.num,x:x/100}),'e2')))},sposta=d=>{x=Math.min(max,Math.max(0,+(x+d).toFixed(2)));mostra()};mostra();
    return h('div',{class:'stima prova-t'},h('small',{},'Prova un tasso'),out,h('div',{},h('button',{type:'button','aria-label':'Meno',onclick:()=>sposta(-.01)},'−'),r,h('button',{type:'button','aria-label':'Più',onclick:()=>sposta(.01)},'+')),dice)};

  // il risultato non si stacca mai dalla sua unità: se la riga è lunga va a capo prima dell'uguale
  const conto=f=>{const m=/^\\\((.*)=(.*)\\\)(.*)$/.exec(f);return h('p',{class:'calcolo'},m?[mat(m[1],''),h('span',{class:'ris'},mat('{}='+m[2],''),m[3])]:testo(f))};
  // i conti si vedono come nelle lezioni: che cos'è, l'operazione, il risultato
  const piano=t=>t.replace(/\{,\}/g,',').replace(/\\%/g,'%').replace(/^-/,'−'),riga=(f,nome='')=>{const m=/^\\\((.*)=(.*)\\\)(.*)$/.exec(f);return m&&`#${nome}|\\(${m[1]}\\)|${piano(m[2])}${m[3]}`};
  const tabella=(F,L)=>F.map((f,i)=>riga(f,L?.[i])).join('\n');
  const passetto=([t,x,F,L])=>h('li',{},h('b',{},t),x&&h('p',{},testo(x)),F?.length?F.every(f=>f.includes('='))?h('p',{},testo(tabella(F,L))):F.map(conto):null);
  const scheda=(c,t,x)=>x&&h('div',{class:c},h('b',{},t),h('p',{},testo(x)));
  const perRally=(E,extra='')=>()=>`Esercizio: ${E.t}\n${E.x}\n${E.q}\nRisposta giusta: ${E.detto}.\nCome ci si arriva:\n${E.passi.map(([t,x,F,L],i)=>`${i+1}. ${t}: ${x} ${(F??[]).map((f,j)=>(L?.[j]?L[j]+': ':'')+f).join(' ; ')}`).join('\n')}${extra}`;

  /* un esercizio in cui si scrive il numero. dopo(aiutato): che cosa succede quando è giusto */
  const numero=(E,{sotto=[],p,dopo,soluzione,nome,cartello,noti=[],disegno})=>{let visti=0,errati=0,b;const lista=h('ol',{class:'passetti stretti'}),ultimo=E.passi.length-1;lista.hidden=true;
    const T1=tastiera({unita:E.u==='%'?'%':'\u00a0'+E.u,perc:E.u==='%',noti,manda:()=>b&&!b.disabled&&b.click(),cambia:v=>{if(!b)return;b.disabled=v==null;b.textContent=v==null?'Controlla':`Controlla: ${mostra(E,v)}`}});
    const passo=()=>{if(visti>=ultimo)return soluzione(true);lista.hidden=false;const P=E.passi[visti++];lista.append(passetto(P));(P[2]??[]).forEach((f,j)=>{const t=f.includes('=')&&daRiga(f.slice(f.lastIndexOf('=')+1));if(t)T1.noto(P[3]?.[j]||P[0],t)});adatta(lista);T1.apri(false);piedi();segui(lista.lastChild)};
    const aiuti=()=>[[visti>=ultimo?'Guarda la soluzione':visti?'Un altro passo':'Dammi un passo',passo],errati>1&&visti<ultimo&&['Guarda la soluzione',()=>soluzione(true)]];
    const piedi=()=>{b=h('button',{type:'button',class:'cta',onclick:()=>controlla()},'Controlla');metti('tasti',T1.e,b,quieti(aiuti()));const v=T1.letture()?.[0];b.disabled=v==null;if(v!=null)b.textContent=`Controlla: ${mostra(E,v)}`};
    const controlla=()=>{const L=T1.letture();if(!L)return;const g=giudica(E,L),detto=mostra(E,L[0]);segnaScelta(detto,g.ok);
      if(g.ok){p.risolto=true;return dopo({aiuti:visti,errati,detto})}
      errati++;T1.svuota();foglio('no','Non ancora.',[testo(g.x??`${detto} non torna, e non è uno degli errori che conosco. ${visti?'Rifai il conto un passo alla volta.':'Chiedi il primo passo, poi riprova.'}`),!g.x&&E.ind&&[h('b',{},'Un indizio. '),...testo(E.ind)]],'Riprova',()=>{piedi();T1.apri(true)},[aiuti()[0],rallyRisponde()])};
    schermo('usa numero-e',p,[cornice(),pagina(h('div',{class:'capo-d'},h('h1',{class:'medio'},nome??E.t),cartello&&h('small',{class:'cartello'},cartello)),h('p',{class:'dati'},testo(E.x)),disegno,h('p',{class:'dom'},testo(E.q)),E.aiuto&&provaTasso(E),sotto,lista,h('p',{class:'arrotonda'},'Arrotonda solo alla fine.'))],piedi)};

  const lettere=E=>[E.forma?.length&&h('h1',{class:'medio'},'La formula, con le lettere'),E.forma?.length&&h('dl',{class:'forme'},E.forma.map(([a,t])=>h('div',{},h('dt',{},a),h('dd',{},mat(t))))),
    E.legenda?.length&&legenda(E.legenda,(E.forma??[]).map(r=>r[1]))];
  const spiegata=E=>[h('ol',{class:'passetti stretti'},E.passi.map(passetto)),scheda('scheda facile','La prova',E.prova+(E.provaF?'\n'+tabella(E.provaF,E.provaL):'')),...E.errori.slice(0,2).map(o=>scheda('scheda errore',`Se ti è venuto ${fmt(o.v,E.fm)}`,o.x)),scheda('scheda trucco','Per ricordarlo',E.trucco),lettere(E),
    E.esame&&h('p',{},h('b',{},'All’università: '),E.esame+'.'),E.nota&&h('div',{class:'regole'},h('b',{},'Nella vita vera'),h('p',{},testo(E.nota[0])),fonti([[E.nota[1],E.nota[2]]]))];

  /* la palestra: l'elenco, un esercizio, la sua soluzione */
  const allenamento=P=>{const S=P.stampi,stato={...info.palestra.stato},semi={},nuovo=()=>1+Math.floor(Math.random()*999983);
    const fatto=id=>stato[id]?.n>0,solo=id=>!!stato[id]?.s,prossimo=da=>{const i=da?S.findIndex(s=>s.id===da)+1:0;return[...S.slice(i),...S.slice(0,i)].find(s=>!fatto(s.id))};
    const salva=(id,x)=>{stato[id]={n:0,s:0,p:0,...stato[id],...x};info.palestra.segna(id,stato[id])};
    const barra=E=>testata(S.map(s=>s.id===E?.id?'ora':solo(s.id)?'si':fatto(s.id)?'meta':''),E?`${S.findIndex(s=>s.id===E.id)+1} di ${S.length} · ${LIV1[E.liv]}`:'Palestra');
    const riga=s=>{const segno=solo(s.id)?'si':fatto(s.id)?'meta':'';
      return h('button',{type:'button',onclick:()=>apri(s.id)},h('i',{class:segno,'aria-hidden':'true'},segno&&raw(ico('ok',15,4))),h('span',{},h('b',{},s.t),h('small',{},segno==='si'?'Fatto da solo':segno?'Fatto con un aiuto':`Dalla lezione ${s.da}`)))};
    const elenco=()=>{testata(null,'Palestra');const finiti=S.every(s=>solo(s.id)),q=prossimo();
      schermo('usa elenco-e',{k:'palestra',titolo:'La palestra',risolto:true},[cornice(),pagina(h('h1',{},`${QUANTI[S.length]??S.length} esercizi, e i numeri cambiano sempre`),h('p',{},'Nei primi quattro scegli la risposta. Negli altri il numero lo scrivi tu. Se ti blocchi, chiedi un passo alla volta.'),
        [1,2,3].map(l=>h('section',{class:'eserc'},h('h2',{},LIVELLI[l]),S.filter(s=>s.liv===l).map(riga))),
        finiti&&h('div',{class:'sai'},h('b',{},'Li hai fatti tutti da solo'),h('p',{},'Se vuoi tenerli in mente, rifanne uno da esame tra una settimana.')))],
        ()=>cta(!q?'Uno da esame, numeri nuovi':Object.keys(stato).length?`Continua: ${q.t}`:'Comincia dal primo',()=>q?apri(q.id):apri(S.filter(s=>s.liv===3)[Math.floor(Math.random()*4)].id,true)))};
    const apri=(id,altri)=>{const s=S.find(x=>x.id===id);semi[id]=altri||stato[id]?.p?(info.palestra.seme?.(id)??nuovo()):semi[id]??0;const E=esercizio(s,semi[id]),p={k:'esercizio',titolo:E.t};p.perRally=perRally(E);barra(E);
      const vai=a=>{salva(id,{n:(stato[id]?.n??0)+1,s:a?stato[id]?.s??0:1,p:1});barra(E);const q=prossimo(id);
        foglio('si',a?'Adesso sì.':'Giusto.',[testo(a?`${E.detto}. Rifallo con altri numeri, senza aiuti: è lì che lo impari.`:`${E.detto}. ${E.trucco}`)],...(a?['Rifallo con altri numeri',()=>apri(id,true)]:[q?'Il prossimo':'Torna agli esercizi',()=>q?apri(q.id):elenco()]),[a?['Torna agli esercizi',elenco]:['Altri numeri',()=>apri(id,true)],['Guarda il conto',()=>soluzione(E)],rallyRisponde()])};
      if(E.liv===1){let aiutato=0;const lista=h('ol',{class:'passetti stretti',hidden:true}),q=quesito({q:E.q,opz:E.opz,giusto:`${E.passi.at(-1)[0]}: ${E.passi.at(-1)[2].at(-1)}`,indizio:E.passi[0][1]},sbagli=>{p.risolto=true;const a=sbagli+aiutato;salva(id,{n:(stato[id]?.n??0)+1,s:a?stato[id]?.s??0:1,p:1});barra(E);const z=prossimo(id);
            return a?['Rifallo con altri numeri',()=>apri(id,true),[['Torna agli esercizi',elenco],['Guarda il conto',()=>soluzione(E)]]]:[z?'Il prossimo':'Torna agli esercizi',()=>z?apri(z.id):elenco(),[['Altri numeri',()=>apri(id,true)],['Guarda il conto',()=>soluzione(E)]]]});
        const K=tastiera({cambia:()=>{},manda:()=>{},aperta:true}),n=()=>{lista.hidden=false;lista.append(passetto(E.passi[aiutato++]));adatta(lista);segui(lista.lastChild);if(aiutato>=E.passi.length-1)passo.remove()},passo=h('button',{type:'button',class:'piccolo',onclick:n},'Dammi un passo');
        return schermo('usa numero-e',p,[cornice(),pagina(h('h1',{class:'medio'},E.t),h('p',{class:'dati'},testo(E.x)),q.nodi,lista,passo,h('details',{class:'calc nuova'},h('summary',{},'Calcolatrice'),K.e))],q.attivo)}
      numero(E,{p,dopo:({aiuti,errati})=>vai(aiuti+errati),soluzione:()=>{salva(id,{p:1});soluzione(E)}})};
    const soluzione=E=>{barra(E);schermo('nome',{k:'esercizio',titolo:E.t,risolto:true,perRally:perRally(E)},[cornice(),pagina(h('small',{class:'cartello'},E.t),h('p',{class:'dati'},testo(E.x)),h('h1',{},`Come si arriva a ${E.detto}`),spiegata(E))],()=>cta('Rifallo con altri numeri',()=>apri(E.id,true),{altre:[['Torna agli esercizi',elenco],rallyRisponde()]}))};
    if(st.tutto)return S.forEach(s=>soluzione(esercizio(s,0)));
    info.palestra.apri?apri(info.palestra.apri):elenco()};

  /* il caso lungo: un foglio e cinque domande legate. Si può uscire e riprendere: resta scritto a che domanda eri */
  const MACCHIA='<svg viewBox="0 0 120 46" width="118" height="45" aria-hidden="true"><path d="M14 9Q30 1 57 5 84-1 104 9 121 21 110 34 92 47 62 42 34 47 15 38-2 25 14 9z" fill="#7b4a26" opacity=".93"/><path d="M22 13q30-8 74 1 14 9 3 18-32 10-72 3-18-10-5-22z" fill="none" stroke="#5b3417" stroke-width="2.500" opacity=".55"/><circle cx="116" cy="41" r="3" fill="#7b4a26"/><circle cx="4" cy="6" r="2.200" fill="#7b4a26"/></svg>';
  const caso=C=>{const c=contesto(C.calc,C.base),D=C.domande.map(s=>esercizio(s,0)),r=t=>riempi(t,c),F=C.foglio,stato={n:0,aiuti:0,...info.palestra.stato},salva=x=>{Object.assign(stato,x);info.palestra.segna(null,{...stato})};
    const volantino=k=>h('div',{class:'volantino'},h('small',{class:'finto'},F.finto),h('div',{class:'v-t'},h('p',{},F.titolo),h('b',{},F.numero),h('p',{},F.sotto)),h('dl',{},F.righe.map(([a,b,da])=>h('div',{},h('dt',{},a),h('dd',{},da&&k<da?raw(MACCHIA,'macchia'):r(b))))),h('p',{class:'v-p'},r(F.piccolo)));
    const parole=aperte=>h('details',{class:'v-d',open:aperte?true:null},h('summary',{},'Le parole del foglio'),h('dl',{class:'casi sopra'},C.parole.map(([a,b])=>h('div',{},h('dt',{},h('b',{},a)),h('dd',{},b)))));
    const appunti=k=>k>0&&h('dl',{class:'v-a'},h('b',{},'I tuoi conti'),D.slice(0,k).map(E=>h('div',{},h('dt',{},E.t),h('dd',{},E.detto))));
    const barra=k=>testata(D.map((_,j)=>j===k?'ora':j<k?'si':''),k==null?'Il caso':`Domanda ${k+1} di ${D.length}`);
    const copertina=()=>{testata(null,'Il caso');const k=stato.n%D.length||0,ripresa=stato.n>0&&stato.n<D.length;schermo('usa caso-e',{k:'caso',titolo:C.t,risolto:true},[cornice(),pagina(h('h1',{},C.t),h('p',{},testo(C.x)),volantino(stato.n>=D.length?9:stato.n),parole(!stato.n),appunti(stato.n))],
      ()=>cta(ripresa?`Riprendi dalla domanda ${k+1}`:stato.n?'Rifallo da capo':'Comincia',()=>{if(!ripresa)salva({n:0,aiuti:0});domanda(ripresa?k:0)},{altre:[stato.n>=D.length&&['Guarda com’è finita',fine]]}))};
    const foglioAperto=k=>[h('details',{class:'v-d',open:k<2?true:null},h('summary',{},'Il foglio'),volantino(k),parole()),appunti(k)];
    const avanti=(k,a)=>{salva({n:Math.max(stato.n,k+1),aiuti:stato.aiuti+(a?1:0),...(k+1===D.length?{fine:Date.now()}:{})});k+1<D.length?domanda(k+1):fine()},segui1=k=>k+1<D.length?'Domanda '+(k+2):'Com’è finita';
    const domanda=k=>{const E=D[k],p={k:'caso',titolo:E.t,perRally:perRally(E,`\nFa parte di un caso: ${C.t}. Il foglio dice: ${F.righe.map(([a,b,da])=>`${a} ${da&&k<da?'(coperto da una macchia)':r(b)}`).join('; ')}. ${r(F.piccolo)}`)};barra(k);
      numero(E,{p,sotto:foglioAperto(k),noti:[...D.slice(0,k).reverse().map(noto),...F.righe.filter(([,,da])=>!(da&&k<da)).map(([a,b])=>[a,daRiga(r(b))]).filter(x=>x[1])],dopo:({aiuti,errati})=>foglio('si',errati?'Adesso sì.':'Giusto.',[testo(`${E.detto}. ${E.poi??''}`)],segui1(k),()=>avanti(k,aiuti),[['Guarda il conto',()=>soluzione(k,aiuti)],rallyRisponde()]),soluzione:()=>soluzione(k,1)})};
    const soluzione=(k,a)=>{const E=D[k];barra(k);schermo('nome',{k:'caso',titolo:E.t,risolto:true,perRally:perRally(E)},[cornice(),pagina(h('small',{class:'cartello'},`Domanda ${k+1}: ${E.t}`),h('p',{class:'dom'},testo(E.q)),h('h1',{},E.detto),spiegata(E))],()=>cta(segui1(k),()=>avanti(k,a),{altre:[rallyRisponde()]}))};
    const fine=()=>{testata(null,'Il caso');const L=C.fine;schermo('nome',{k:'caso',titolo:C.t,risolto:true},[cornice(),pagina(h('h1',{},L.titolo),h('dl',{class:'casi'},L.righe.map(([a,b])=>h('div',{},h('dt',{},a),h('dd',{},r(b))))),L.schede.map(([s,t,x])=>scheda(s,t,x)),volantino(9))],()=>cta('Torna al palazzo',esci,{altre:[['Rifallo da capo',()=>{salva({n:0,aiuti:0});domanda(0)}],rallyRisponde()]}))};
    if(st.tutto){copertina();D.forEach((_,k)=>soluzione(k));return fine()}copertina()};

  return{palestra:allenamento,caso,numero,spiegata,tastiera,noto,mostra}};
