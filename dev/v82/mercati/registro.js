// I casi esistenti mantengono le chiavi studio-*. Per Azioni 1 si aggiunge
// alla parte finale del capitolo, senza spostare lezioni o verifiche.
function preparaCasoMercato82(l){
 const r=schedeMercato82[l.key];
 if(!r)return;
 const [idea,regola,legenda,esempio,svolto,soluzione,senso]=r;
 const scheda=r.length===2?[l.title,idea,'',r[1]]:[l.title,idea,inChiaro82(regola),esempio,senso||''];
 if(svolto)modelliTeoria82.set(scheda,{regola,legenda,esempio:svolto});
 l.schedaMercato82=scheda;
 if(l.breve){
   l.minutes=soluzione?4:3;
   l.contoCaso82=soluzione;
 }
}
for(const l of RACCOLTA82)if(l.mercato82)preparaCasoMercato82(l);
for(const u of AZIONI_UNITS){
 const parts=u.parts||[u];
 parts[parts.length-1].lessons.push(...aggiunte82('studio-Az1-'+u.num));
}
const mostraTotale82=c=>c.mat.cat==='mercati'||corsiBase82.includes(c.code);

// Il link all'area non cambia il percorso scelto. Torna indietro alla
// schermata precedente, senza riaprire l'area al riavvio successivo.
function collegaMercati82(nav){
 const apri=()=>{
   if(location.hash!=='#mercati'||location.search.includes('code='))return;
   try{history.replaceState(null,'',location.pathname+location.search)}catch{}
   nav.go('area79',{id:'mercati'});
 };
 apri();
 window.addEventListener('hashchange',apri);
 return ()=>window.removeEventListener('hashchange',apri);
}
