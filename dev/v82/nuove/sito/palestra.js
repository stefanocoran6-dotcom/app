// La palestra e il caso lungo. Gli esercizi nascono in stampi.js: qui ci sono solo le schermate.
// Una regola sola: si scrive il numero. Chi sbaglia sa quale errore ha fatto, chi si blocca chiede un passo alla volta.
import {calcola,contesto,fmt,riempi} from './conti.js';
import {esercizio,giudica,leggi} from './stampi.js';
import {leggiConto,parentesiAperte} from './conto-scritto.js';
import {muso} from './muso.js';

const QUANTI={12:'Dodici',13:'Tredici',14:'Quattordici',15:'Quindici',16:'Sedici'};
const LIVELLI=['','Facili','Medi','Da esame'],LIV1=['','Facile','Medio','Da esame'];
// quante cifre dopo la virgola: più il numero è piccolo, più ne servono
const cifre=v=>{const d=Math.abs(v)>=1000?3:Math.abs(v)>=1?6:8;return v.toFixed(d).replace(/\.?0+$/,'')||'0'};
const punti=t=>{const[a,b]=t.split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(b!=null?','+b:'')};
export const valuta=s=>{try{const v=leggiConto(s);return Number.isFinite(v)?v:null}catch{return null}};

export const palestra=T=>{const{h,raw,testo,mat,legenda,schermo,cta,metti,quieti,foglio,pagina,cornice,segui,st,info,testata,quesito,rallyRisponde,ico,fonti,segnaScelta,adatta,esci}=T;
  const segno=(t,c)=>{const e=h('span',{class:c});e.innerHTML=t;return e};
  /* il conto scritto come sul quaderno: gli esponenti stanno in alto, la radice è il suo segno */
  const RADICE=l=>`<svg viewBox="0 0 12 18" aria-hidden="true"><path d="M1.300 10.200L3.600 9 6.600 16.300 10.600 1.500h${l}" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    CANCELLA='<svg viewBox="0 0 26 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2H22.500A2 2 0 0 1 24.500 4V16A2 2 0 0 1 22.500 18H9L1.800 10ZM12.800 7L18.800 13M18.800 7L12.800 13"/></svg>';
  const bella=s=>{const f=[];let i=0;while(i<s.length){const c=s[i],e_=s.startsWith('exp',i);
      if(/[\d.]/.test(c)){let t='';while(i<s.length&&/[\d.]/.test(s[i]))t+=s[i++];f.push(punti(t));continue}
      if(c==='^'||e_){let e='',n=0;if(e_)f.push('e');i+=e_?3:1;if(s[i]==='-')e+=s[i++];const fun=/^(ln|rad|exp)/.exec(s.slice(i));if(fun){e+=fun[0];i+=fun[0].length}if(s[i]==='('){do{n+=s[i]==='('?1:s[i]===')'?-1:0;e+=s[i++]}while(i<s.length&&n>0)}else while(i<s.length&&/[\d.]/.test(s[i]))e+=s[i++];f.push(h('sup',{},e?bella(e):h('i',{class:'tas-q'})));continue}
      if(s.startsWith('ln',i)){f.push('ln');i+=2;continue}if(s.startsWith('rad',i)){f.push(segno(RADICE(2.5),'tas-rad'));i+=3;continue}
      f.push(({'*':' × ','/':' ÷ ','+':' + ','-':i&&!/[(*/^+-]/.test(s[i-1])?' − ':'−'})[c]??c);i++}return f};

  /* la calcolatrice di Rally: fa i conti, ricorda i risultati, e il numero che mostra è la risposta. Lui sta affacciato allo schermo:
     segue il dito, si illumina all'uguale, e se al conto manca qualcosa lo dice. Se il numero è lungo si abbassa e lo lascia leggere */
  /* i numeri del testo si toccano invece di ricopiarli. Con la calcolatrice aperta hanno sotto una riga lilla, il colore dei numeri pronti (motore.css).
     Anche quelli scritti nel disegno: sono gli stessi. viva: la calcolatrice aperta per ultima, quella che li riceve */
  let viva=null,saputo=false;const calma=matchMedia('(prefers-reduced-motion:reduce)').matches,NUM=/\d+(?:\.\d{3})*(?:,\d+)?(?:\s?%|\s€)?/g;
  const SV=(t,a)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);return e};
  const segnaNumeri=pagina=>{let n=0;for(const p of pagina.querySelectorAll('.dati,.dom,.carta b,.pagina>p')){const W=document.createTreeWalker(p,4),N=[];while(W.nextNode())if(!W.currentNode.parentElement.closest('.katex,button,a,.num-t'))N.push(W.currentNode);
      for(const v of N){const t=v.data,f=[];let z=0;for(const m of t.matchAll(NUM)){const q=m[0],i=m.index,x=daRiga(q.replace(/\s/g,''));
          // un anno (2026) e un numero attaccato a una lettera non sono dati del conto
          if(!x||/^(19|20)\d\d$/.test(q)||/[\p{L}\d.,]/u.test(t[i-1]??'')||/[\p{L}\d°ª]/u.test(t[i+q.length]??''))continue;
          const b=h('span',{class:'num-t',onclick:()=>viva?.(x,b)},q);f.push(t.slice(z,i),b);z=i+q.length}if(z)v.replaceWith(...f,t.slice(z))}}
    for(const t of pagina.querySelectorAll('.f-tempo svg text:not(.num-s text)')){if(!/^[\d.,]+\s?[€%]$/.test(t.textContent))continue;const x=daRiga(t.textContent.replace(/\s/g,'')),r=t.getBBox(),g=SV('g',{class:'num-s'});if(!x||!r.width)continue;
      t.replaceWith(g);g.append(SV('rect',{class:'riga',x:r.x-2,y:r.y+r.height*.58,width:r.width+4,height:r.height*.36,rx:3}),t,SV('rect',{class:'tocco',x:r.x-9,y:r.y-12,width:r.width+18,height:r.height+22}));g.addEventListener('click',()=>viva?.(x,g))}
    return pagina.querySelectorAll('.num-t,.num-s').length};

  // perc: la risposta è una percentuale. noti: i numeri già trovati, [nome, come si scrive]: si toccano invece di ricopiarli. dentro: sta nella pagina, non nel piede
  const tastiera=({cambia,manda,aperta=false,unita='',inizio=null,perc=false,noti=[],dentro=false,invito='Tocca e scrivi il numero'})=>{let s=inizio==null?'':cifre(inizio),finito=inizio!=null,letto=finito,intero=false,suoi=0,tieni=[],avviso='',festa=false,scritto='';const conPerc=()=>perc&&/^-?[\d.]+%$/.test(s);
    const sopra=h('span',{class:'tas-s',tabindex:-1}),sotto=h('b',{class:'tas-v'}),fatti=h('div',{class:'tas-r'}),tasti=h('div',{class:'tas-t'}),viso=segno(muso(),'tas-m'),testi=h('span',{class:'tas-d'},sopra,sotto),detto=h('span',{class:'tas-a',role:'status'}),campo=h('button',{type:'button',class:'tas-c','aria-label':'La tua risposta',onclick:ev=>{if(eco(ev))return;const d=dentro&&e.closest('details');if(!d)return apri(!e.classList.contains('su'));d.open=false;d.firstChild.focus({preventScroll:true})}},viso,testi,h('i',{'aria-hidden':'true'}));
    const valore=()=>s?valuta(s):null,chiede='La tua risposta'+(/\||volte|punti/.test(unita)?'':', in\u00a0'+unita.trim());
    /* come si può leggere quello che c'è scritto: la prima lettura è quella che si mostra. Una percentuale si scrive 92,2 oppure 92,2% oppure 0,922; e 29,5 ÷ 32 è il 92,2% */
    const letture=()=>{const v=valore();if(v==null)return null;if(!perc||letto)return[v];if(conPerc())return[v*100];const conto=finito||!/^-?[\d.]*$/.test(s);return Math.abs(v)<=1?conto?[v*100,v]:[v,v*100]:conto?[v,v*100]:[v]};
    // che cosa non va in un conto che non torna, detto in tre parole
    const manca=()=>{let v;try{v=leggiConto(s)}catch{}
      return/[-+*/^(]$|\(\)/.test(s)?'Manca un numero':parentesiAperte(s)<0?'Troppe parentesi':v==null?'Manca qualcosa':isFinite(v)?'Troppo grande':/ln/.test(s)&&v!==1/0?'ln vuole più di zero':/\//.test(s)&&!/rad/.test(s)?'Divisione per zero':v!==v?'Radice sotto zero':'Troppo grande'};
    // il conto fin qui, senza l'operazione che aspetta ancora un numero: si vede in grigio, e non è una risposta
    const finora=()=>{const t=s.replace(/(?:(?:ln|exp|rad)\(|[-+*/^(])+$/,''),v=t&&valuta(t);return t&&v!=null&&Math.abs(v)<1e15?punti(cifre(v)).replace('-','−'):''};
    const enorme=v=>v==null||Math.abs(v)>=1e15; // oltre, le cifre non si leggono più
    // un numero che arriva da fuori: da quelli pronti, o dalla calcolatrice finanziaria
    /* un numero intero in un tocco: pronto nella calcolatrice, preso dal testo, o dalla finanziaria. Se ne stavi scrivendo un altro prende il suo posto, il resto del conto rimane */
    const ULTIMO=/(?:\(-[\d.]+%?\)|[\d.]+%?)$/,togli=()=>{s=s.replace(intero?ULTIMO:/[\d.]+%?$/,'')};
    const usa=t=>{scritto='';if(finito)s='';else togli();if(/[)%]$/.test(s))s+='*';finito=letto=festa=false;intero=true;avviso='';s+=t[0]==='-'?`(${t})`:t;scrivi()},bello=t=>punti(t).replace('-','−');
    const scrivi=()=>{const v=valore(),solo=/^-?[\d.]*$/.test(s)||conPerc(),nuda=perc&&finito&&!letto&&Math.abs(v)<=1;const dritta=!s&&aperta&&suoi&&!saputo;sopra.classList.toggle('vuota',!s);sopra.replaceChildren(...(s&&!solo?bella(s):finito&&scritto?[...bella(scritto),' =']:!s&&aperta&&!dritta&&!dentro&&unita?[chiede]:[]));
      sotto.replaceChildren(...(avviso?[h('em',{},avviso)]:!s?[dritta?h('small',{class:'dritta'},'Tocca\u00a0i\u00a0numeri nel\u00a0testo',', o\u00a0scrivili'):aperta?h('small',{class:'zero'},'0'):h('small',{},invito)]:solo?[(s[0]==='-'?'−':'')+punti(s.replace(/[-%]/g,''))+(v!=null&&!nuda?unita:'')]:enorme(v)?[h('small',{class:'zero'},v==null&&finora()||'…')]:[bello(cifre(v))]));
      const prima=tieni.filter(t=>!(finito&&t===s));fatti.replaceChildren(...prima.map(t=>tasto('','Usa '+punti(t),()=>usa(t),bello(t))),...noti.map(([nome,t])=>tasto('noto',`${nome}: usa ${punti(t)}`,()=>usa(t),h('small',{},corto(nome)),bello(t))));fila(!!(prima.length||noti.length)&&e.classList.contains('su'));fatti.classList.toggle('taglia',fatti.scrollWidth>fatti.clientWidth+1);
      campo.setAttribute('aria-label',(dentro?'Calcolatrice':'La tua risposta')+(s?`: ${sotto.textContent}`:''));e.dataset.f=avviso?'triste':festa?'felice':s&&!finito?'pensa':'calmo';posto();cambia(letture()?.[0]??null)};
    // «Il prezzo di oggi» su un'etichetta è «Prezzo di oggi»: così ce ne stanno due. Una frase intera («Il primo versamento rende…») resta com'è
    const corto=t=>{if(t.split(' ').length>5)return t;const q=t.replace(/^(Il|Lo|La|I|Gli|Le) |^L[’']/,'');return q[0].toUpperCase()+q.slice(1)};
    // quando sopra lo schermo arriva la fila dei numeri pronti la cassa cresce: se la domanda si vedeva, si sposta e resta intera
    const fila=si=>{if(fatti.hidden===!si)return;const d=e.closest('.lz')?.querySelector('.numero-e .dom'),c=d?.closest('.lz-c').getBoundingClientRect(),r=d?.getBoundingClientRect(),vista=si&&d&&r.bottom<=c.bottom&&r.top>=c.top;fatti.hidden=!si;e.classList.toggle('con',si);if(vista)d.scrollIntoView({block:'nearest'})};
    // per tenersi Rally accanto il numero si fa un poco più piccolo, poi più stretto. Se il conto è lungo lui si abbassa e lascia tutto il posto, e all'uguale torna su
    const posto=()=>{const l=testi.clientWidth;if(!l)return;if(sotto.firstChild?.className==='dritta'){sotto.style.setProperty('--z',1);sotto.classList.remove('stretto');e.classList.remove('basso');return}const k=sotto.classList,p=sopra.classList,largo=()=>sotto.offsetWidth+1,con=l-viso.offsetWidth+3;
      // prima si stringe il conto. Se è lungo lui resta giù anche dopo l'uguale: quello che hai scritto si deve poter ricontrollare
      p.remove('stretto');if(sopra.scrollWidth>con)p.add('stretto');const a=sopra.scrollWidth;sotto.style.setProperty('--z',1);k.remove('stretto');
      const min=(avviso?19.800:21)/parseFloat(getComputedStyle(sotto).fontSize),sta=(b,q)=>b*(k.contains('stretto')?min:Math.max(min,.86))<=q;let b=largo(),q=con,su=avviso||a<=con;
      if(su&&!sta(b,q)){k.add('stretto');b=largo();su=sta(b,q)}if(!su){k.remove('stretto');b=largo();q=l-4;if(!sta(b,q)){k.add('stretto');b=largo()}}
      if(su)e.style.setProperty('--da',e.classList.contains('basso')?'112px':'0px');e.classList.toggle('basso',!su);sopra.classList.toggle('taglia',a>q);sotto.style.setProperty('--z',Math.min(1,q/b).toFixed(3));sopra.scrollLeft=9999};
    const FUN=/(ln|rad|exp)\($/;
    /* √x, eˣ e ln prendono il numero appena scritto, come sulla calcolatrice grande: 9 √x è √(9). Vale anche per una parentesi chiusa, e il meno davanti è del numero: −0,05 eˣ.
       Se prima non c'è un numero aprono la parentesi, come sulla carta */
    const veste=t=>{let i=s.length;while(s[i-1]==='%')i--;if(s[i-1]===')'){let n=0;do n+=s[--i]===')'?1:s[i]==='('?-1:0;while(n&&i);i-=/(?:ln|rad|exp)?$/.exec(s.slice(0,i))[0].length}else while(/[\d.]/.test(s[i-1]??''))i--;
      if(s[i-1]==='-'&&(i===1||/[(+\-*/^]/.test(s[i-2])))i--;const q=s.slice(i);return s.slice(0,i)+t+(/^\(.*\)$/.test(q)?q.slice(1,-1):q)+')'};
    // √x apre già la sua parentesi: chi preme anche «(», come sulla carta, non ne trova due. Per averne due davvero si preme un'altra volta
    let nudo='',giaAperta=false;
    const batti=t=>{const senza=nudo,fun=FUN.test(t),doppia=giaAperta&&t==='(';nudo='';giaAperta=false;if(doppia)return;festa=false;avviso='';
      if(t==='C')s='';else if(t==='<')s=senza||(finito&&scritto?scritto:FUN.test(s)?s.replace(FUN,''):s.slice(0,-1)); // appena dopo l'uguale torna il conto, da correggere; dopo una funzione torna il numero
      else if(t==='='){const v=valore();if(s&&enorme(v))avviso=manca();else if(v!=null&&!/^-?[\d.]*$/.test(s)&&!conPerc()){scritto=s;s=cifre(v);letto=intero=false;tieni=[s,...tieni.filter(x=>x!==s)].slice(0,5);finito=festa=true}scrivi();detto.textContent=sotto.textContent;return}
      else{const op=/^[+\-*/^%]$/.test(t);if(finito&&!op&&!fun&&t!==')')s='';if(intero&&/^[\d.]$/.test(t))togli();
        if(t==='.'){const u=/[\d.]*$/.exec(s)[0];if(u.includes('.'))return scrivi();if(!u)s+='0'}
        if(/^[+*/^%)]$/.test(t)&&!s)return scrivi();if(/^[+*/^]$/.test(t)&&/[+\-*/^]$/.test(s))s=s.replace(/[+\-*/^]+$/,'');
        if(/^\d$/.test(t))s=s.replace(/(^|[^\d.])0$/,'$1');if((/^\d$/.test(t)||t==='.')&&/[)%]$/.test(s))s+='*';if(fun&&/[\d.)%]$/.test(s)){nudo=s;s=veste(t)}else{if(t==='('&&/[\d.)%]$/.test(s))s+='*';s+=t;giaAperta=fun}}
      finito=letto=intero=false;scritto='';scrivi()};
    // gli occhi vanno dove tocchi, poi tornano sul conto
    let torna;const guarda=b=>{if(calma)return;const a=viso.getBoundingClientRect(),r=b.getBoundingClientRect(),x=r.left+r.width/2-a.left-a.width/2,y=r.top+r.height/2-a.top-a.height/2,l=Math.hypot(x,y)||1;viso.style.setProperty('--x',(x/l*4).toFixed(1)+'px');viso.style.setProperty('--y',(y/l*4).toFixed(1)+'px');clearTimeout(torna);torna=setTimeout(()=>{viso.style.removeProperty('--x');viso.style.removeProperty('--y')},420)};
    /* il tasto si schiaccia appena lo tocchi e scrive quando alzi il dito; se nel frattempo ne tocchi un altro, il primo scrive subito: con due pollici veloci
       le cifre restano nell'ordine in cui le hai toccate. Il click serve alla tastiera e a chi usa la voce: quello che il browser ricava da un tocco si butta,
       perché sul confine tra due tasti può finire su quello accanto, e si scriverebbero due cifre. Si riconosce dal posto: nasce dove il dito si è appena alzato */
    let primo=null;const dita=[],eco=ev=>ev.isTrusted&&dita.some(([x,y,t])=>performance.now()-t<500&&Math.hypot(ev.clientX-x,ev.clientY-y)<16);
    const tasto=(cl,nome,f,...et)=>{const b=h('button',{type:'button',class:cl,'aria-label':nome},h('span',{class:'et'},...et.flat()));let da=0;
      let ripete;const scatta=()=>{if(primo!==scatta)return;primo=null;f()},su=()=>{clearTimeout(ripete);if(!da)return;const t=80-performance.now()+da;da=0;setTimeout(()=>da||b.classList.remove('giu'),Math.max(0,t))},via=()=>{if(primo===scatta)primo=null;su()};
      b.addEventListener('pointerdown',ev=>{if(ev.button)return;tab=false;primo?.();da=performance.now();primo=scatta;b.classList.add('giu');guarda(b);
        // chi tiene premuto «cancella una cifra» ne cancella una dietro l'altra
        if(nome==='Cancella una cifra'){const ancora=()=>{primo=null;f();ripete=setTimeout(ancora,75)};ripete=setTimeout(ancora,450)}});
      b.addEventListener('pointerup',ev=>{dita.unshift([ev.clientX,ev.clientY,performance.now()]);dita.length=Math.min(dita.length,4);const r=b.getBoundingClientRect();if(ev.clientX<r.left-9||ev.clientX>r.right+9||ev.clientY<r.top-9||ev.clientY>r.bottom+9)return via();scatta();su()});
      b.addEventListener('pointercancel',via);b.addEventListener('pointerleave',via);
      b.addEventListener('click',ev=>eco(ev)||f());b.addEventListener('contextmenu',ev=>ev.preventDefault());return b};
    // la fila accanto allo schermo, poi le quattro righe: funzioni a sinistra, cifre in mezzo, operazioni a destra, come nella calcolatrice completa
    if(info.finanziaria){tasti.append(tasto('v','Calcolatrice finanziaria: N, I/Y, PV, PMT, FV',()=>info.finanziaria(v=>{const n=typeof v==='number'?v:+String(v).replace(',','.');if(isFinite(n))usa(cifre(n))}),h('span',{},'PV'),h('span',{},'FV')))}
    const K=[['C','g c','C','Cancella tutto'],
      ['rad(','f',[segno(RADICE(12),'tas-rad'),'x'],'Radice quadrata'],['7','n'],['8','n'],['9','n'],['/','o','÷'],['<','g',segno(CANCELLA,'seg'),'Cancella una cifra'],
      ['exp(','f',['e',h('sup',{},'x')],'Esponenziale'],['4','n'],['5','n'],['6','n'],['*','o','×'],['(','o'],
      ['ln(','f','ln','Logaritmo naturale'],['1','n'],['2','n'],['3','n'],['-','o','−'],[')','o'],
      ['^','f',['y',h('sup',{},'x')],'Alla potenza'],['0','n'],['.','n',','],['%','o'],['+','o'],['=','u','=','Uguale']];
    for(const[t,cl,et=t,nome=et]of K)tasti.append(tasto(cl,nome,()=>batti(t),et));
    // «Arrotonda solo alla fine.» si vede intera, o non si vede: mai mezza riga che spunta dietro un'etichetta
    const riga=()=>{const a=e.closest('.lz')?.querySelector('.numero-e .arrotonda');if(!a)return;const A=a.getBoundingClientRect(),E=e.getBoundingClientRect();a.classList.toggle('sotto',aperta&&A.bottom>E.top-30&&A.right>E.left)};
    /* aperta, copre mezza pagina: la domanda resta intera, sopra ci stanno più dati che si può, e nessuna riga resta tagliata a metà */
    const inVista=()=>{const L=e.closest('.lz'),c=L?.querySelector('.numero-e'),d=c?.querySelector('.dom');if(!d)return;
      // in fondo ci sono le etichette a cavallo della cassa: la domanda resta sopra anche a loro
      const q=c.scrollTop,B=c.getBoundingClientRect(),C={top:B.top,bottom:B.bottom-24},D=d.getBoundingClientRect(),cima=Math.max(C.top,L.querySelector('.lz-b').getBoundingClientRect().bottom),R=[],W=document.createTreeWalker(c,4);
      while(W.nextNode()){const n=W.currentNode,p=n.parentElement,r=document.createRange();if(!n.data.trim()||p.closest('.katex-mathml'))continue;r.selectNodeContents(n);for(const z of p.closest('svg')?[p.getBoundingClientRect()]:r.getClientRects())if(z.height)R.push([z.top,z.bottom,!!p.closest('.dati,svg')])}
      const da=Math.max(0,q+D.bottom+6-C.bottom),fino=Math.min(da+110,q+D.top-6-cima,c.scrollHeight-c.clientHeight);let meglio=Math.min(da,fino),costo=1e9;
      for(let S=meglio;S<=fino;S+=2){const su=cima+S-q,giu=C.bottom+S-q,k=R.reduce((k,[a,b,dato])=>k+5*(a<su-1&&b>su+1)+2*(a<giu-1&&b>giu+1)+4*(dato&&a<su-1),(S-da)/200);if(k<costo){costo=k;meglio=S}}
      c.scrollTo({top:meglio,behavior:calma?'auto':'smooth'});
      c.onscroll=riga;riga()};
    const vola=b=>{if(calma)return;const a=(b.querySelector?.('text')??b).getBoundingClientRect(),z=(sopra.firstChild?sopra:sotto).getBoundingClientRect(),g=h('span',{class:'vola','aria-hidden':'true',style:`left:${a.left}px;top:${a.top}px`},b.textContent);e.closest('.lz').append(g);
      g.animate([{transform:'none',opacity:1},{opacity:1,offset:.7},{transform:`translate(${z.right-a.right}px,${z.top-a.top}px)`,opacity:0}],{duration:300,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>g.remove()};
    const segna=()=>{const c=e.closest('.lz')?.querySelector('.lz-c');if(!c)return;suoi=segnaNumeri(c);viva=(t,b)=>{if(!e.isConnected||!e.classList.contains('su'))return;saputo=true;guarda(b);b.classList.add('presa');setTimeout(()=>b.classList.remove('presa'),300);usa(t);vola(b)}};
    const apri=su=>{aperta=su;e.classList.toggle('su',su);if(su)segna();campo.setAttribute('aria-expanded',String(su));tasti.hidden=!su;scrivi();if(e.isConnected&&!dentro)su?inVista():riga()};
    const e=h('div',{class:'tast'+(info.finanziaria?' fin':'')},fatti,campo,tasti,detto);new ResizeObserver(posto).observe(campo);
    // chi è al computer usa la tastiera vera. Una calcolatrice chiusa nella pagina non ascolta. Su un tasto raggiunto con Tab, Invio preme quel tasto come ogni bottone
    let tab=false;
    const fisica=ev=>{if(!e.isConnected)return document.removeEventListener('keydown',fisica);if(ev.key==='Tab'){tab=true;return}if(ev.key==='Enter'&&tab&&ev.composedPath()[0]?.tagName==='BUTTON')return;if(ev.ctrlKey||ev.metaKey||ev.altKey||/^(textarea|input)$/i.test(ev.composedPath()[0]?.tagName??'')||dentro&&(!e.closest('details')?.open||ev.key==='Enter'&&!e.contains(ev.composedPath()[0])))return;
      const t=({',':'.','.':'.','x':'*',Backspace:'<',Escape:null})[ev.key]??(/^[\d+\-*/()^%=]$/.test(ev.key)?ev.key:null);if(ev.key==='Enter'){ev.preventDefault();if(/^-?[\d.]*$/.test(s)||finito||conPerc())manda();else batti('=');return}if(t){ev.preventDefault();tab=false;if(!aperta)apri(true);batti(t)}};document.addEventListener('keydown',fisica);
    // il telefono si gira: la domanda torna in vista, e nelle lezioni i tasti
    const giro=matchMedia('(orientation:landscape)'),gira=()=>{if(!e.isConnected)return giro.removeEventListener('change',gira);if(aperta)setTimeout(()=>{if(!e.offsetWidth)return;if(dentro)e.scrollIntoView({block:'end'});else inVista()},260)};giro.addEventListener?.('change',gira);
    apri(aperta);return{e,apri,segna:()=>{segna();scrivi()},valore,letture,noto:(nome,t)=>{if(noti.some(x=>x[1]===t))return;noti=[[nome,t],...noti];scrivi()},svuota:()=>{s='';finito=letto=intero=festa=false;avviso='';scrivi()}}};
  // in una pagina, chiusa è lo schermo con lui e il nome; aperta è la calcolatrice intera
  // va: dove scrivere il risultato, se la domanda ha già il suo campo. Così non si ricopia a mano
  const cassa=({va,manda=()=>{},perc=false}={})=>{const T1=tastiera({cambia:v=>va?.(v==null?'':punti(cifre(v)).replace('-','−')),manda,perc,aperta:true,dentro:true});
    return h('details',{class:'calc nuova',ontoggle:e=>{if(!e.target.open)return;T1.segna();e.target.scrollIntoView({block:'nearest'})}},h('summary',{},h('span',{class:'tas-c'},segno(muso(),'tas-m'),h('b',{class:'tas-d'},'Calcolatrice'),h('i',{'aria-hidden':'true'}))),T1.e)};
  /* un numero scritto in una riga, pronto per la tastiera: «2,40 €» è 2.4, «4,8%» è 4.8%. Se la riga ne ha più di uno non si sa quale serve, e si lascia stare */
  const daRiga=t=>{const N=String(t).replace(/\{,\}/g,',').replace(/\\%/g,'%').match(/[-−]?\d[\d.]*(?:,\d+)?%?/g)??[];if(N.length!==1)return null;const p=N[0].endsWith('%'),v=leggi(N[0].replace('%',''))[0];return v==null?null:cifre(v)+(p?'%':'')};
  // un passo regalato lascia i suoi numeri pronti sulla calcolatrice
  const regala=(T1,P)=>(P[2]??[]).forEach((f,j)=>{const t=f.includes('=')&&daRiga(f.slice(f.lastIndexOf('=')+1));if(t)T1.noto(P[3]?.[j]||P[0],t)});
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
    const passo=()=>{if(visti>=ultimo)return soluzione(true);lista.hidden=false;const P=E.passi[visti++];lista.append(passetto(P));regala(T1,P);adatta(lista);T1.apri(false);piedi();segui(lista.lastChild)};
    const aiuti=()=>[[visti>=ultimo?'Guarda la soluzione':visti?'Un altro passo':'Dammi un passo',passo],errati>1&&visti<ultimo&&['Guarda la soluzione',()=>soluzione(true)]];
    const piedi=()=>{const q=quieti(aiuti());if(q.children[1])q.classList.add('due');b=h('button',{type:'button',class:'cta',onclick:()=>controlla()},'Controlla');metti('tasti',T1.e,q,b);const v=T1.letture()?.[0];b.disabled=v==null;if(v!=null)b.textContent=`Controlla: ${mostra(E,v)}`};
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
      if(E.liv===1){let aiutato=0,b;const lista=h('ol',{class:'passetti stretti',hidden:true}),T1=tastiera({invito:'Calcolatrice',manda:()=>b&&!b.disabled&&b.click(),cambia(){}});
        // la calcolatrice sta nel piede come negli altri esercizi: la domanda resta in vista, e il risultato sullo schermo mentre scorri le risposte
        const piede=x=>{b=x;metti('tasti',T1.e,quieti([aiutato<E.passi.length-1&&[aiutato?'Un altro passo':'Dammi un passo',passo]]),b)},passo=()=>{const P=E.passi[aiutato++];lista.hidden=false;lista.append(passetto(P));regala(T1,P);adatta(lista);T1.apri(false);piede(b);segui(lista.lastChild)};
        const q=quesito({piede,q:E.q,opz:E.opz,giusto:`${E.passi.at(-1)[0]}: ${E.passi.at(-1)[2].at(-1)}`,indizio:E.passi[0][1]},sbagli=>{p.risolto=true;const a=sbagli+aiutato;salva(id,{n:(stato[id]?.n??0)+1,s:a?stato[id]?.s??0:1,p:1});barra(E);const z=prossimo(id);
            return a?['Rifallo con altri numeri',()=>apri(id,true),[['Torna agli esercizi',elenco],['Guarda il conto',()=>soluzione(E)]]]:[z?'Il prossimo':'Torna agli esercizi',()=>z?apri(z.id):elenco(),[['Altri numeri',()=>apri(id,true)],['Guarda il conto',()=>soluzione(E)]]]});
        return schermo('usa numero-e',p,[cornice(),pagina(h('h1',{class:'medio'},E.t),h('p',{class:'dati'},testo(E.x)),q.nodi,lista)],q.attivo)}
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

  return{palestra:allenamento,caso,numero,spiegata,tastiera,cassa,noto,mostra}};
