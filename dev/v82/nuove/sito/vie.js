// Tutta la città: ogni corso è una strada, ogni capitolo un edificio. Quello che hai studiato è a colori, il resto è ancora da colorare.
import {mondo,dipinto,rally} from './mondi.js';
import {QUARTIERI} from './mappa.js';
import {h,raw,ico} from './strada.js';
const DI={basi:'da qui si comincia',mercati:'dove si compra e si vende',aziende:'come si legge un’impresa',portafoglio:'mettere insieme i pezzi',economia:'tutto quello che sta intorno'};
export function citta(ospite,{leggi,azioni}){
  const radice=ospite.shadowRoot;let S=leggi(),vivo=true;const tutti=()=>S.aree.flatMap(a=>a.corsi);
  const campo=h('input',{type:'search',placeholder:'Cerca: mutuo, ETF, opzioni…','aria-label':'Cerca in tutta la città',enterkeyhint:'search',autocomplete:'off',oninput:()=>{clearTimeout(attesa);attesa=setTimeout(trova,140)}}),via=h('button',{type:'button',class:'via-x',hidden:true,'aria-label':'Cancella la ricerca',onclick:()=>{campo.value='';trova();campo.focus()}},'×');
  const zone=h('nav',{class:'zone','aria-label':'Le zone della città'}),corpo=h('div',{class:'corpo'}),esito=h('div',{class:'corpo esito',hidden:true});
  const pagina=h('div',{class:'vie'},h('header',{},h('div',{class:'riga-t'},h('button',{type:'button',class:'tasto','aria-label':'Indietro',onclick:()=>azioni.indietro()},raw(ico('sx',24,3))),h('h1',{},'La città')),h('label',{class:'campo'},raw(ico('lente',21,2.6)),campo,via),zone),corpo,esito);
  let attesa;radice.querySelector('.vie')?.remove();radice.append(pagina);azioni.tinta?.(getComputedStyle(pagina.querySelector('header')).backgroundColor,getComputedStyle(pagina).backgroundColor);

  // una strada vista di fianco. Si disegna quando sta per entrare nello schermo e si toglie quando è lontana: 269 palazzi tutti insieme sarebbero troppi
  const occhio=new IntersectionObserver(v=>{for(const x of v)if(!x.isIntersecting)x.target.replaceChildren();else if(!x.target.firstChild)disegna(x.target)},{root:pagina,rootMargin:'700px 0px'});
  function disegna(e){const c=tutti().find(x=>x.k===e.dataset.k),n=c.q.length,qui=Math.max(0,c.q.findIndex(q=>q<1)),w=mondo(c.k,qui+1);e.style.background=w.css['--tinta'];e.classList.toggle('notte',!!w.notte);
    e.innerHTML=w.fondale(true)+`<span class="case">${c.q.map((q,i)=>`<i>${dipinto(mondo(c.k,i+1).edificio,q,{alto:n>10?66:n>8?74:n>6?84:98})}</i>`+(c.k===S.qui&&i===qui?rally('calmo',w.costume,n>8?44:52):'')).join('')}</span>`}
  const scheda=c=>{const n=c.q.filter(q=>q>=1).length,p=c.q.some(q=>q>0),e=h('span',{class:'scena','data-k':c.k,'aria-hidden':'true'});e.style.background=mondo(c.k,1).css['--tinta'];occhio.observe(e);
    return h('button',{type:'button',class:'strada'+(c.k===S.qui?' qui':''),onclick:()=>azioni.strada(c.k)},e,h('span',{class:'nome'},h('span',{},h('small',{},QUARTIERI[c.k]),h('b',{},c.t)),h('em',{class:n===c.q.length?'si':p?'parte':''},n===c.q.length?'A colori':p?`${n} su ${c.q.length}`:`${c.q.length} posti`)))};
  function mostra(){
    zone.replaceChildren(...S.aree.map((a,i)=>h('button',{type:'button',onclick:()=>{campo.value='';trova();const e=corpo.children[i];pagina.scrollTo({top:e.offsetTop-pagina.querySelector('header').offsetHeight-6,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}},a.nome.split(' ')[0])));
    corpo.replaceChildren(...S.aree.map(a=>h('section',{},h('h2',{},a.nome),h('p',{},`${a.corsi.length} strade: ${DI[a.id]??''}`),h('div',{class:'elenco'},a.corsi.map(scheda)))),
      h('button',{type:'button',class:'filo',onclick:()=>azioni.obiettivo()},'Cambia il tuo obiettivo'))}
  function trova(){
    const q=campo.value.trim();via.hidden=!q;corpo.hidden=!!q;esito.hidden=!q;if(!q)return;
    const R=azioni.cerca(q)??{corsi:[],lezioni:[]},tot=R.corsi.length+R.lezioni.length;
    esito.replaceChildren(h('p',{role:'status'},tot?`${tot===1?'Un risultato':(R.lezioni.length>=40?'Più di ':'')+tot+' risultati'}`:'Niente con questa parola. Prova «mutuo», «ETF» o «inflazione».'),
      h('div',{class:'elenco'},R.corsi.map(k=>scheda(tutti().find(c=>c.k===k)))),
      h('div',{class:'trovate'},R.lezioni.map(x=>{const w=mondo(x.k,x.c),e=h('span',{class:'mini','aria-hidden':'true'});e.style.background=w.css['--tinta'];e.innerHTML=dipinto(w.edificio,1,{alto:44});
        return h('button',{type:'button',onclick:x.apri},e,h('span',{},h('b',{},x.t),h('small',{},x.s)),raw(ico('dx',19,3)))})));pagina.scrollTop=0}
  const metro=new ResizeObserver(()=>pagina.style.setProperty('--mezzo',pagina.clientWidth/2+'px'));metro.observe(pagina);
  mostra();
  // si arriva davanti alla propria strada
  requestAnimationFrame(()=>{const e=corpo.querySelector('.strada.qui');if(!e||!vivo)return;const y=x=>x.getBoundingClientRect().top-pagina.getBoundingClientRect().top,su=y(e)-pagina.clientHeight*.36,titolo=y(e.closest('section').firstChild)-pagina.querySelector('header').offsetHeight-18;
    // se il titolo della zona sta per finire sotto la testata, si parte da lui
    pagina.scrollTop=Math.max(0,su>titolo&&su-titolo<90?titolo:su)});
  return{aggiorna(){const N=leggi();if(JSON.stringify(N)===JSON.stringify(S))return;S=N;const y=pagina.scrollTop;mostra();pagina.scrollTop=y},ferma(){},chiudi(){vivo=false;occhio.disconnect();metro.disconnect();clearTimeout(attesa);pagina.remove()}}}
