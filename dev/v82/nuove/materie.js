// La mappa degli argomenti: cinque aree, 22 materie, 154 argomenti. In italiano è la struttura dell'app: materie.json dice che cosa c'è in ogni argomento.
// Una materia è fatta di pagine, e una pagina è un capitolo: prima quelli di base dei suoi sette argomenti, poi quelli per andare a fondo.
// Ogni capitolo sta in una materia sola e tiene la sigla di sempre (Ba1-3): i progressi sono salvati lì e non si spostano mai.
const MATERIE100=__MATERIE__,materiaDi100=id=>MATERIE100.materie[id-1],memoPagine100={},rottaMateria100=id=>rotta79('m'+id);
function pagine100(id){
 return memoPagine100[id]??=(()=>{const M=mappa().corsi,P=[];
  for(const che of ['cap','su'])materiaDi100(id).argomenti.forEach((a,i)=>(a[che]||[]).forEach(s=>{const [k,n]=s.split('-'),x=M[k]?.caps[n-1];if(x)P.push({id:s,k,n:+n,x,a:i,fondo:che==='su'})}));
  for(const p of P){const F=P.filter(q=>q.a===p.a&&q.fondo===p.fondo);p.j=F.indexOf(p)+1;p.tot=F.length}
  return P})();
}
let dimore100;
const dimora100=(k,n)=>(dimore100??=Object.fromEntries(MATERIE100.materie.flatMap(m=>pagine100(m.id).map(p=>[p.id,m.id]))))[k+'-'+n];
// «Argomento 4 di 7»: a che punto della materia sta un capitolo. Vale la materia che stai studiando, se lo comprende
function luogo100(k,n){
 for(const m of [materia100(),dimora100(k,n)]){const p=pagine100(m).find(x=>x.k===k&&x.n===n);if(p)return `Argomento ${p.a+1} di ${materiaDi100(m).argomenti.length}`+(p.tot>1?` · capitolo ${p.j} di ${p.tot}`:'')}
 return 'Capitolo '+n;
}
// le materie sono percorsi come gli altri: Allenati, il ripasso e Rally le leggono così
const rotteMaterie100=()=>LANG!=='it'?[]:MATERIE100.materie.filter(m=>pagine100(m.id).length).map(m=>({id:'m'+m.id,title:m.nome,goal:m.domanda,caps:pagine100(m.id).map(p=>p.x),materia:m.id}));
const finito100=(p,s=s2get())=>!!(nuovo100(p.k,p.n)?s.tetti100?.[p.id]:capFatto(p.x));
// quanto è colorato un capitolo. Arriva in cima solo quando è finito davvero, prova compresa. Chi l'ha finito tiene il colore anche se poi il capitolo cresce di una lezione
const quota100=(p,s)=>{const nuovo=nuovo100(p.k,p.n);if(nuovo&&s.tetti100?.[p.id])return 1;const righe=lezioni100(mappa().corsi[p.k],p.x),n=righe.filter(e=>statoPasso91(e,s)).length/righe.length;return n<1?n*.92:nuovo?.92:1};
const base100=id=>{const P=pagine100(id),B=P.filter(p=>!p.fondo);return B.length?B:P};
/* La materia che stai studiando. Chi arriva dai corsi o dagli obiettivi di prima riparte dalla materia del suo capitolo */
function materia100(){
 const s=s2get();if(materiaDi100(s.materia100)&&pagine100(s.materia100).length)return s.materia100;
 const q=s.qui100,x=!dimora100(q?.k,q?.c)&&(piano91(attiva79()).prossimo?.x||attiva79().caps.at(-1));
 return x?dimora100(x.corso.code,x.n)||1:dimora100(q.k,q.c);
}
// La prossima cosa da fare in una materia: una lezione, oppure la prova di un capitolo già letto. Vale prima il capitolo che hai davanti, come nella strada;
// un capitolo per andare a fondo conta solo se l'hai già cominciato. Senza niente in sospeso è null: le basi sono finite
function prossima100(id){
 const s=s2get(),P=pagine100(id),q=s.qui100,lezioni=p=>lezioni100(mappa().corsi[p.k],p.x),aperte=base100(id).filter(p=>!finito100(p,s));
 const mia=P.find(p=>p.k===q?.k&&p.n===q?.c&&!finito100(p,s)&&(aperte.includes(p)||lezioni(p).some(e=>statoPasso91(e,s))));
 if(!mia&&!aperte.length)return null;
 const e=piano91(rottaMateria100(id),s).prossimo,p=mia||aperte.find(p=>p.x===e?.x)||aperte[0],L=lezioni(p),ora=L.includes(e)?e:L.find(a=>!statoPasso91(a,s))||null;
 return {p,e:ora,prova:!ora&&nuovo100(p.k,p.n)};
}
// il capitolo che hai davanti in quella materia
function posto100(id=materia100()){
 const q=s2get().qui100,P=pagine100(id);return P.find(p=>p.k===q?.k&&p.n===q?.c)||prossima100(id)?.p||P[0];
}
function scegliMateria100(id){
 s2set({materia100:id});const r=rottaMateria100(id);if(attiva79()!==r)fissa79({tab(){}},r);
}
// Si va in una materia, davanti a un suo capitolo. Senza capitolo si riparte da dove eri, o dal primo ancora da finire
function vaiMateria100(nav,id,p){
 const da=s2get().qui100,suo=pagine100(id).find(x=>x.k===da?.k&&x.n===da?.c);if(p)aperti100??=new Set();
 const v=p||suo&&!finito100(suo)&&suo||prossima100(id)?.p||suo||pagine100(id)[0];if(!v)return;
 qui100(v.k,v.n);scegliMateria100(id);nav.tab('home');
}
const stato100=(id,s)=>{const B=base100(id),q=B.map(p=>quota100(p,s));return {n:pagine100(id).length,q:B.length?q.reduce((a,b)=>a+b,0)/B.length:0,fatta:B.length>0&&B.every(p=>finito100(p,s))}};
// la materia dopo che ha qualcosa da studiare, girando la mappa
function poi100(id,s){const T=MATERIE100.materie.length;for(let i=1;i<T;i++){const m=(id-1+i)%T+1;if(pagine100(m).length&&!stato100(m,s).fatta)return corta100(m)}return null}
/* la mappa: le due schede e a che punto sei in ogni materia */
function mappa100(){
 const s=s2get();return {qui:materia100(),aree:MATERIE100.aree,obiettivi:MATERIE100.obiettivi,argomenti:MATERIE100.materie.reduce((n,m)=>n+m.argomenti.length,0),
  materie:MATERIE100.materie.map(({argomenti,collegate,...m})=>({...m,...stato100(m.id,s)}))};
}
/* una materia: i sette argomenti, con i capitoli che li spiegano e quello che manca ancora */
const corta100=id=>{const {argomenti,collegate,domanda,...m}=materiaDi100(id);return m};
function scheda100(id){
 const s=s2get(),M=materiaDi100(id),e=prossima100(id),tot=MATERIE100.materie.length;
 const capitolo=p=>{const L=lezioni100(mappa().corsi[p.k],p.x);return {id:p.id,k:p.k,n:p.n,q:p.x.q,fondo:p.fondo,nuovo:nuovo100(p.k,p.n),lezioni:L.length,fatte:L.filter(a=>statoPasso91(a,s)).length,min:L.reduce((n,a)=>n+(a.min||a.l?.minutes||0),0),q1:quota100(p,s),fatto:finito100(p,s)}};
 return {...M,qui:materia100()===id,...stato100(id,s),argomenti:M.argomenti.map((a,i)=>({t:a.t,voci:a.voci,no:a.no||[],cap:pagine100(id).filter(p=>p.a===i).map(capitolo),
   // se per ora se ne parla altrove: il nome dell'altra materia, o dell'altro argomento di questa
   vedi:(a.vedi||[]).map(v=>{const [k,n]=v.split('-'),m=dimora100(k,+n);return {k,n:+n,q:mappa().corsi[k].caps[n-1].q,m,nome:m===id?M.argomenti[pagine100(m).find(p=>p.id===v).a].t:materiaDi100(m).nome}})})),
  collegate:M.collegate.map(corta100),prima:corta100((id+tot-2)%tot+1),dopo:corta100(id%tot+1),
  prossima:e&&{k:e.p.k,n:e.p.n,q:e.p.x.q,a:e.p.a,t:e.e?.titolo||'La prova del capitolo',id:e.e?.id,prova:e.prova,min:e.e?(e.e.min||e.e.l?.minutes||0):0,o:e.e?.nuova?[e.p.k,e.p.n,e.e.nuova.i]:[e.p.k,e.p.n]}};
}
