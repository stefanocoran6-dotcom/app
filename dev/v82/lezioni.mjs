import errori82 from './errori.mjs';
import quotidiano from './quotidiano.mjs';
import numeri from './numeri.mjs';
import modelli from './modelli.mjs';

// Ogni blocco contiene metadati, due verifiche autonome, un esempio svolto,
// un calcolo con nuovi dati e una seconda pagina dedicata alla decisione.
// La risposta corretta è la prima nella sorgente. In app la posizione dipende
// dalla chiave, per non invalidare i ripassi quando cambia l'ordine del corso.
function domanda(key,i,[q,ok,b,c,exp]){
 const ans=Array.from(key).reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,i+1)%3;
 const options=[b,c];options.splice(ans,0,ok);
 if(!q||!exp||options.some(x=>!x)||new Set(options).size!==3)throw Error(key+' risposte');
 const note=i===0?[...errori82[key.slice(8)]]:undefined;
 if(note)note.splice(ans,0,'');
 return {type:'mcq',q,options,ans,exp,note};
}
export function lezioni82(){
 const ids=new Set();
 return [quotidiano,numeri,modelli].flatMap((area,area82)=>area.map(([meta,prima,scheda,conto,seconda,ultima])=>{
  const [id,n,liv82,title,fonte82]=meta,key='pratica-'+id;
  const cap82=['basi-u','studio-Nu1-','studio-Nu2-'][area82]+n;
  const [t,intro,name,pairs,spiega]=scheda,[titolo,x,note]=seconda;
  const [q,valore,unit,exp,dec=0,hint]=conto;
  const ans=Number(valore.toFixed(dec));
  const rows=pairs.map(r=>r.split('|'));
  if(!id||ids.has(key)||rows.some(r=>r.length!==2)||!note||!x||!exp||!Number.isFinite(ans)||ans<0||!spiega||!intro)throw Error('Caso incompleto '+key);
  ids.add(key);
  return {key,title,cap82,liv82,area82,fonte82,caso82:true,note,sym:['€','Σ','ƒ'][area82],minutes:7+liv82,
   ex:[domanda(key,0,prima),domanda(key,1,ultima)],
   flow:[{type:'ex',i:0},
    {type:'page',t,x:intro+'\n\n[fig]\n\n'+spiega,fig:{kind:'card',name,sub:'Esempio didattico',rows}},
    {type:'num',q,ans,unit,tol:0,dec,exp,hint},
    {type:'page',t:titolo,x},
    {type:'mission82',id},
    {type:'ex',i:1}]
  };
 }));
}
