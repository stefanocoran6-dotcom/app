// I nodi sono ordinati dal tasso (o prezzo) più alto al più basso.
// La quota attiva percorre l'albero in avanti. Il prezzo lo risale in senso opposto.
const reticolo89=(()=>{
 const T=tex84,n=n84,t=t84;
 const euro=x=>n(x,2)+' €',percent=x=>n(x*100,3)+'%';
 const nome=(i,j)=>i===0?'Oggi':'A'.repeat(i-j)+'B'.repeat(j);
 const stringa=(i,j)=>i===0?'Oggi':i===1?(j?'Basso':'Alto'):j===0?'Alto':j===i?'Basso':i===2?'Centro':j===1?'Medio alto':'Medio basso';
 const descrivi=(i,j)=>i?'Anno '+i+' · '+stringa(i,j):'Oggi';
 const media=(a,b,q,r)=>T`\frac{${t(q,8)}\cdot ${t(a,7)}+${t(1-q,8)}\cdot ${t(b,7)}}{1+${par84(r)}}`;
 function popola(livelli,q){
  let pesi=[1];
  for(const col of livelli){
   const dopo=Array(col.length+1).fill(0);
   col.forEach((v,j)=>{
    v.peso=pesi[j];v.raggiungibile=v.peso>0;
    if(!v.stop){dopo[j]+=q*v.peso;dopo[j+1]+=(1-q)*v.peso}
   });
   pesi=dopo;
  }
 }
 function obbligazione(id,d,tipo='call'){
  let tr,s=0,c=d.c,k=d.k,cal=id==='calibra',ricerca=null;
  if(id==='albero'||id==='bivio'){
   const x=(d.x||0)/10000;
   tr={r:[[(d.a0??(id==='bivio'?4:3))/100+x],[(d.alto??(id==='bivio'?6:8))/100+x,(d.b??2)/100+x]]};
  }else{
   tr=modello89.calibra([.03,.035,cal?d.z/100:.04],(d.sigma??20)/100);
   if(cal){tipo='fisso';c=0;k=100}
   else if(id==='spread'){
    c=6;k=101;tipo='call';
    ricerca=modello89.trova(tr,{c,k,tipo},d.prezzo);s=ricerca.s;
   }else s=d.s/10000;
  }
  const fine=tr.r.length;
  const valuta=stile=>{
   if(fine===3)return modello89.valuta(tr,{tipo:stile,s,c,k}).livelli;
   const medio=tr.r[1].map(r=>{
    const v=(100+c)/(1+r),stop=stile==='call'?v>k+1e-10:stile==='put'?v<k-1e-10:false;
    return {r,v,m:stop?k:v,stop};
   });
   const r=tr.r[0][0],p=(c+(medio[0].m+medio[1].m)/2)/(1+r);
   return [[{r,m:p,v:p,stop:false}],medio,Array.from({length:3},()=>({m:100,v:100,r:null,stop:false}))];
  };
  const livelli=valuta(tipo),p=livelli[0][0].m,libero=valuta('fisso')[0][0].m;
  popola(livelli,.5);
  const nodo=(i,j)=>{
   const a=livelli[i][j],scade=i===fine,call=tipo==='call';
   const cond=a.raggiungibile?'':'Il debito è già estinto lungo ogni strada che arriva qui. Il numero mostra quanto varrebbe se il contratto fosse ancora in vita. ';
   const label=scade?'Incasso':a.stop?call?'Richiama':'Vende':!i?'Prezzo':cal?'Valore':tipo==='fisso'?'Prosegue':'Attende';
   const output={...a,label,top:scade?'Scadenza':percent(a.r),val:scade?100+c:a.m};
   if(scade)return {...output,testo:cond+(cal?'Lo zero coupon rimborsa 100 €. Il prezzo di oggi deve coincidere con il valore attuale alla scadenza triennale.':'Chi ha ancora il titolo riceve il capitale e l’ultima cedola, indipendentemente dal ramo.'),formule:[T`F_{${i}}=100+${t(c)}=${t(100+c)}`]};
   const next=livelli[i+1],A=next[j].m,B=next[j+1].m;
   const fattore=x=>x<0?'('+t(x,9)+')':t(x,9);
   const sconto=T`1+${fattore(a.r)}${s!==0?('+'+fattore(s)):''}`;
   const gen=T`V_t=\frac{C+(M_{A}+M_{B})/2}{1+r_t${s!==0?'+s':''}}`;
   const sub=T`V_{${i}}\approx\frac{${t(c)}+\frac{${t(A,7)}+${t(B,7)}}{2}}{${sconto}}\approx ${t(a.v,5)}`;
   const fs=[gen,sub];
   let testo=cond+(i===0?'Il primo pagamento arriva fra un anno. ':'Qui la cedola di questa data è già stata staccata. ');
   if(cal)testo='Il tasso breve di questo nodo vale per il prossimo anno. Lo zero coupon paga solo alla fine. Qui C vale zero. Sconta la media dei due valori futuri M. ';
   else testo+='Somma la prossima cedola C alla media dei due valori residui M. Sconta per un anno al tasso del nodo'+(s?' più lo spread s. ':'. ');
   if(!cal&&i===fine-1)testo+='Nel pagamento di '+euro(100+c)+' la cedola è già inclusa. Per questo nella formula usi solo il capitale di 100 € per ciascun M e aggiungi '+euro(c)+' una volta sola. ';
   if(i&&tipo!=='fisso'){
    fs.push(T`M_{${i}}=${call?'\\min':'\\max'}(K,V_{${i}})\approx${call?'\\min':'\\max'}(${t(k)},${t(a.v,6)})\approx ${t(a.m,5)}`);
    testo+=Math.abs(a.v-k)<1e-9?'In parità il contratto prosegue per convenzione.':a.stop?(call?'Velonda preferisce pagare ':'La banca preferisce ricevere ')+euro(k)+' subito. Con la cedola di questa data la banca incassa '+euro(c+k)+' in totale.':(call?'Continuare costa meno di un richiamo a ':'Il titolo vale più della vendita a ')+euro(k)+'. Il contratto prosegue.';
   }
   if(cal){
    const q=tr.q[i][j],parent=tr.q[i-1];
    if(i){
     const termini=[j-1,j].filter(h=>h>=0&&h<parent.length).map(h=>T`\frac{${t(parent[h],8)}}{2(1+${t(tr.r[i-1][h],8)})}`);
     fs.push(T`Q_{${i},${j}}\approx ${termini.join('+')}\approx ${t(q,7)}`);
     testo+='Il prezzo di stato Q misura quanto vale oggi un euro pagato solo qui. Somma i contributi dei nodi precedenti che portano qui.';
    }else{
     fs.push(T`P_0=\frac{100}{(1+${t(d.z/100)})^3}\approx ${t(p,6)}`);
     testo+='Confronta il risultato con il prezzo ottenuto direttamente dal tasso a pronti a tre anni.';
    }
   }
   return {...output,testo,formule:fs};
  };
  return {id,tipo,livelli,p,libero,k,c,s,q:.5,fine,nodo,ricerca,
   sintesi:cal?'Zero coupon · 100 € tra tre anni':(tipo==='fisso'?'Ordinario':(tipo==='call'?'Richiamo':'Vendita')+' a '+euro(k))+' · Cedola '+euro(c)+(ricerca?' · Prezzo '+euro(d.prezzo):s!==0?' · Spread '+n(s*10000,3)+' pb':''),
   titolo:cal?'Il prezzo dello zero coupon':'Il valore dell’obbligazione',
   chiave:'Tasso annuo in alto, valore in euro sotto. '+(cal?'Ogni nodo mostra il valore del titolo in quello stato.':'Il valore esclude la cedola appena staccata. A scadenza leggi invece l’incasso totale.')};
 }
 function azione(m,d,tipo='put',americana=true){
  const {p,q,livelli}=m.albero(d,tipo,americana);popola(livelli,q);
  const put=tipo==='put',r=d.r/100;
  const nodo=(i,j)=>{
   const a=livelli[i][j],scade=i===2;
   const output={...a,label:scade?'Incasso':a.stop?'Esercita':americana?'Attende':'Opzione',top:euro(a.s),val:a.m};
   const E=T`E=\max(${put?'K-S':'S-K'},0)=\max(${put?t(d.k)+'-'+t(a.s):t(a.s)+'-'+t(d.k)},0)\approx ${t(a.e,4)}`;
   if(scade)return {...output,testo:(a.raggiungibile?'':'Se il diritto fosse ancora attivo, questo sarebbe il suo incasso teorico. ')+'Alla scadenza puoi '+(put?'vendere':'comprare')+' per '+euro(d.k)+'. Se esercitare è svantaggioso, il diritto scade senza valore.',formule:[E]};
   const fs=[T`q=\frac{1+r-d}{u-d}=\frac{1+${t(r)}-0{,}8}{1{,}25-0{,}8}\approx ${t(q,7)}`,T`V=\frac{qM_A+(1-q)M_B}{1+r}\approx ${media(livelli[i+1][j].m,livelli[i+1][j+1].m,q,r)}\approx ${t(a.v,5)}`];
   if(americana)fs.push(E,T`M=\max(E,V)\approx\max(${t(a.e,5)},${t(a.v,5)})\approx ${t(a.m,5)}`);
   return {...output,testo:'Il prezzo S si moltiplica per u = 1,25 in rialzo o per d = 0,80 in ribasso. I pesi q e 1 − q servono a dare un prezzo ai due valori futuri M. Con questi pesi il titolo cresce in media al tasso privo di rischio r. K è il prezzo di esercizio. '+(americana?'Confronta il guadagno immediato E con il valore di attesa V. '+(a.stop?'Esercita ora. Il diritto si estingue.':'Attendi. A parità lasciamo aperto il contratto.'):'Per un’opzione europea occorre attendere la scadenza. Oggi conta il valore scontato dei due possibili esiti.'),formule:fs};
  };
  return {id:'azioni',p,q,livelli,nodo,fine:2,titolo:'Azione e opzione',sintesi:(put?'Put':'Call')+(americana?' americana':' europea')+' · Strike '+euro(d.k)+' · Tasso '+n(d.r)+'%',chiave:'In alto il prezzo dell’azione, sotto il valore del diritto. Il titolo si muove anche quando l’opzione è stata esercitata.'};
 }
 function caplet(m,d,tipo='caplet'){
  const {p,livelli}=m.albero(d,tipo);popola(livelli,.5);
  const nodo=(i,j)=>{
   const a=livelli[i][j],cap=tipo==='caplet';
   const output={...a,top:percent(a.r),label:i===2?'Fissaggio':'Valore',val:a.m};
   if(i===2)return {...output,testo:'Il tasso viene fissato ora, ma il pagamento di '+euro(a.f)+' arriva alla fine dell’anno 3. Scontalo ancora per un anno al tasso di questo nodo. La frazione d’anno vale uno.',formule:[T`F_3=10000\cdot\max(${cap?'r-K':'K-r'},0)\cdot1=10000\cdot\max(${cap?t(a.r)+'-'+t(d.k/100):t(d.k/100)+'-'+t(a.r)},0)\cdot1\approx ${t(a.f,5)}`,T`V_2=\frac{F_3}{1+r}=\frac{${t(a.f,5)}}{1+${t(a.r)}}\approx ${t(a.m,5)}`]};
   return {...output,testo:'Ogni ramo ha peso di valutazione pari a metà. Prima del fissaggio non ci sono pagamenti. Sconta la media dei valori futuri per un solo periodo.',formule:[T`V_t=\frac{V_A+V_B}{2(1+r_t)}\approx\frac{${t(livelli[i+1][j].m,7)}+${t(livelli[i+1][j+1].m,7)}}{2(1+${t(a.r)})}\approx ${t(a.m,6)}`]};
  };
  return {id:'caplet',p,livelli,nodo,fine:2,q:.5,titolo:'Dal tasso al pagamento',sintesi:(tipo==='caplet'?'Caplet':'Floorlet')+' · Strike '+n(d.k)+'% · 10.000 €',chiave:'In alto il tasso breve annuo, sotto il valore del diritto in euro. Al secondo anno conosci il pagamento, che arriva l’anno successivo.'};
 }
 function crea(m,d,modo){
  if(m.id==='azioni')return azione(m,d,modo?.includes('call')?'call':'put',!modo?.includes('eur'));
  if(m.id==='caplet')return caplet(m,d,modo||'caplet');
  return obbligazione(m.id,d,modo||'call');
 }
 return {crea,descrivi,stringa,nome,euro,percent};
})();
