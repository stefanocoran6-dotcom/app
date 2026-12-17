const tutte84=[...corso84.casi,...corso84.critiche];
const gruppi84={CC:'Caso Centcraft',R:'Trova l’errore',I:'Livello I',II:'Livello II',III:'III · Nucleo comune',PM:'III · Portfolio Management',MP:'III · Private Markets',PW:'III · Private Wealth'};
const aree84={basi:'Fondamenta',mercati:'Mercati e investimenti',aziende:'Aziende',portafoglio:'Portafoglio',economia:'Economia e regole'};
const perId84=new Map(tutte84.map(x=>[x.id,x]));
const normalizza84=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const etichette84=tutte84.map(x=>normalizza84([x.id,x.t,x.focus,x.c,x.k,x.q,...x.altri,corso84.corsi[x.c][0],x.base].join(' ')));
function visibili84(r,f,ora){
 const text=normalizza84(f.testo).trim();
 const esatto=text.includes('-')&&tutte84.some(x=>x.id.toLowerCase()===text);
 return tutte84.filter((x,i)=>{
  const stato=r[x.id];
  return (!f.lezione||x.k===f.lezione)&&(esatto?x.id.toLowerCase()===text:!text||etichette84[i].includes(text))&&(!f.codice||x.c===f.codice)&&(!f.gruppo||x.g===f.gruppo)
   &&(!f.area||corso84.corsi[x.c][1]===f.area)&&(!f.stato||
    ({nuovi:!stato?.tot,oggi:stato?.quando<=ora,errori:stato?.voto===0||stato?.voto===1||stato?.scelta>0,
      rec:stato?.tot>0&&!Number.isInteger(stato.voto),liberi:stato?.modo==='libero',assistiti:stato?.modo==='opzioni',indizi:stato?.modo==='indizio'})[f.stato]);
 });
}
function ordine84(id,turno){
 const hash=Array.from(id).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,73);
 return [[0,2,1],[1,0,2],[2,1,0],[0,1,2],[2,0,1],[1,2,0]][(hash+turno)%6];
}
function registra84(prima,modo,scelta,adesso){
 const aiuto=modo==='opzioni',tot=(prima?.tot||0)+1;
 const r={tot,modo,scelta:aiuto?scelta:null,liberi:(prima?.liberi||0)+Number(modo==='libero'),indizi:(prima?.indizi||0)+Number(modo==='indizio'),giuste:(prima?.giuste||0)+Number(aiuto&&scelta===0),data:adesso,
  passoPrima:prima?.passo??-1,passo:prima?.passo??-1,quando:adesso+86400000};
 return r;
}
function giudizio84(rec,voto,adesso){
 const atteso=rec.modo==='opzioni',pieno=voto===2&&(!atteso||rec.scelta===0);
 const passo=pieno?Math.min(rec.modo==='libero'?5:1,rec.passo+1):0;
 const data=new Date(adesso);
 data.setDate(data.getDate()+[1,3,7,14,30,60][passo]);data.setHours(0,0,0,0);
 return {...rec,voto,passo,quando:data.getTime()};
}
function prossimo84(r,x){
 const list=tutte84.filter(y=>y.c===x.c&&y.id!==x.id);
 const punti=y=>(r[y.id]?.tot?0:100)+(y.k===x.k?18:0)+(y.mod&&y.mod===x.mod&&x.g===y.g?8:0)+(x.g===y.g?1:0);
 return list.sort((a,b)=>punti(b)-punti(a)||(r[a.id]?.data||0)-(r[b.id]?.data||0))[0];
}
function risposte84(s){return s.prove84&&typeof s.prove84==='object'?s.prove84:{}}
function giorno84(ms){return new Date(ms).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'})}
function salva84(id,rec){
 s2set(s=>({prove84:{...risposte84(s),[id]:rec}}));
}
function leggi84(s){
 const t=String(s).trim().replace('−','-').replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t))return null;
 const n=Number(t);return Number.isFinite(n)?n:null;
}

