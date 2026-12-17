// Albero annuale ricombinante a tre periodi. Indice 0 in alto, j = numero di discese.
// Il prezzo di stato q è scontato e indipendente dal contratto. Il peso di un
// percorso sopravvissuto dipende invece dall'eventuale esercizio precedente.
const modello89=(()=>{
 const verifica=(ok,msg)=>{if(!ok)throw new RangeError(msg)};
 const somma=a=>a.reduce((s,v)=>s+v,0);
 const distribuisci=metà=>{
  const esiti=Array(metà.length+1).fill(0);
  metà.forEach((v,j)=>{esiti[j]+=v;esiti[j+1]+=v});
  return esiti;
 };
 function calibra(spot,sigma){
  verifica(Array.isArray(spot)&&spot.length===3&&[...spot].every(x=>Number.isFinite(x)&&x>=0),'Servono tre tassi a pronti annui non negativi in forma decimale.');
  verifica(Number.isFinite(sigma)&&sigma>=0&&Number.isFinite(Math.exp(4*sigma)),'Volatilità fuori dal dominio del modello.');
  const z=spot.map((v,i)=>(1+v)**(-1-i)),r=[],q=[[1]],passi=[];
  for(let i=0;i<3;i++){
   const obiettivo=z[i],massa=somma(q[i]);
   verifica(obiettivo>0&&obiettivo<=massa+1e-14,'Il tratto della curva richiede tassi negativi. Cambia curva o modello.');
   const scala=q[i].map((_,j)=>Math.exp(2*(i-j)*sigma));
   const prezzo=x=>somma(q[i].map((v,j)=>v/(1+x*scala[j])));
   // Un solo incognito per colonna, il tasso più basso. Se tutti i tassi
   // fossero pari al tasso a termine, il prezzo obiettivo sarebbe già centrato.
   const traccia=[];
   let tasso=spot[0];
   if(i>0){
    let lo=0,hi=Math.max(0,massa/obiettivo-1);
    for(let n=0;n<64;n++){
     tasso=(lo+hi)/2;
     const valore=prezzo(tasso);
     traccia.push([lo,hi,tasso,valore]);
     if(Math.abs(valore-obiettivo)<2e-16||lo===tasso||hi===tasso)break;
     if(valore>obiettivo)lo=tasso;
     else hi=tasso;
    }
   }
   const col=scala.map(a=>a*tasso);
   verifica(col.every(Number.isFinite)&&Math.abs(prezzo(tasso)-obiettivo)<1e-12,'La curva non è stata replicata con la precisione richiesta.');
   r.push(col);passi.push(traccia);
   q.push(distribuisci(col.map((x,j)=>q[i][j]/(2*(1+x)))));
  }
  return {r,q,z,spot:spot.slice(),sigma,passi};
 }
 function valuta(tree,{c,k,tipo='fisso',s=0}){
  verifica(['fisso','call','put'].includes(tipo),'Scegli un prestito ordinario, richiamabile o con diritto di vendita.');
  verifica(Number.isFinite(c)&&c>=0&&Number.isFinite(s)&&(tipo==='fisso'||(Number.isFinite(k)&&k>0)),'Controlla cedola, prezzo di esercizio e spread.');
  const livelli=[];
  livelli[3]=Array.from({length:4},()=>({r:null,v:100,m:100,stop:false}));
  for(let i=2;i>=0;i--){
   const dopo=livelli[i+1];
   livelli[i]=tree.r[i].map((r,j)=>{
    verifica(Number.isFinite(1+r+s)&&1+r+s>0,'Il fattore di sconto richiede un denominatore positivo.');
    const v=(c+(dopo[j].m+dopo[j+1].m)/2)/(1+r+s);
    verifica(Number.isFinite(v),'Controlla il valore dei flussi attesi.');
    // La cedola del nodo corrente spetta al creditore anche in caso di esercizio.
    // Alla parità, entro la sola tolleranza numerica, il titolo prosegue.
    const stop=i>0&&((tipo==='call'&&v>k+1e-11)||(tipo==='put'&&v<k-1e-11));
    return {r,v,m:stop?k:v,stop};
   });
  }
  let peso=[1];
  for(const col of livelli){
   peso=distribuisci(col.map((n,j)=>{
    n.peso=peso[j];n.raggiungibile=n.peso>0;
    return n.stop?0:n.peso/2;
   }));
  }
  return {p:livelli[0][0].m,livelli};
 }
 function trova(tree,bond,target){
  verifica(Number.isFinite(target)&&target>0,'Inserisci un prezzo di mercato positivo per 100 di nominale.');
  let lo=-.05,hi=.2;
  const prezzo=s=>valuta(tree,{...bond,s}).p,passi=[];
  const max=prezzo(lo),min=prezzo(hi);
  verifica(target>=min-1e-11&&target<=max+1e-11,'Prezzo fuori dall’intervallo di ricerca dello spread, da −500 a +2000 punti base.');
  for(let n=0;n<64;n++){
   const s=(lo+hi)/2,p=prezzo(s);
   passi.push([lo,hi,s,p]);
   if(Math.abs(p-target)<1e-11)return {s,p,passi};
   if(p>target)lo=s;
   else hi=s;
  }
  throw new RangeError('La bisezione non ha raggiunto il prezzo richiesto.');
 }
 return {calibra,valuta,trova};
})();
