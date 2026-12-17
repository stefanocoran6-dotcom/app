// Tutte le nuove attività entrano nelle stesse API di ricerca, mappa e completamento.
const etica83=MAPPA.mat.find(m=>m.s==='Et');
etica83.corsi.push({k:'Et1',g:1,t:'Decisioni e responsabilità',fine:'riconosci i conflitti, documenti le decisioni e difendi gli interessi del cliente',pre:[['Ba1',1,1]],ch:aula83.titoli.map(t=>[t])});
function nuova83(n,key,r,sym){
 const [title,previsione,base,teoria,esempio,errore,q,ok,b,eb,c,ec]=r;
 const [a,exp]=ok.split('~~'),ans=(n*17+title.length)%3;
 const options=[b,c],note=[eb,ec];options.splice(ans,0,a);note.splice(ans,0,'');
 const flow=[{type:'page',t:title,x:base},{type:'page',t:'Come funziona',x:teoria},{type:'page',t:'Un caso svolto',x:esempio,deep:{t:'Dove si può sbagliare',x:errore}},{type:'ex',i:0}];
 if(n===546)flow.splice(3,0,{type:'page',t:'Scegli il tasso del progetto',x:'Prima fai una previsione. Prova a rendere il progetto sostenibile, poi togli il beneficio fiscale. Cambia la conclusione?',widget:'beta83'});
 return {key,title,sym,minutes:Math.max(5,Math.round(r.join('').length/700)+3),flow,ex:[{type:'mcq',q,options,note,ans,exp}],campus83:{n,previsione,base,teoria,esempio,errore}};
}
function ultimo83(code){
 const [title,...dati]=aula83.prove[code];
 return {key:'finale-'+code,title:'Prova finale · '+title,minutes:15,esame83:code,sym:code.replace(/\d/g,''),flow:[{type:'scritto83',dati}],ex:[]};
}
function aggiunta83(r,sym){
 const [numero,id,pre,title,previsione,metodo,esempio,errore,prova,soluzione]=r;
 const orale=[metodo,errore,prova,soluzione];
 const flow=[
  {type:'page',t:title,x:metodo},
  {type:'page',t:'Un caso svolto',x:esempio,deep:{t:'L’errore da evitare',x:errore}},
  {type:'richiamo83',dati:orale}
 ];
 return {key:'studio27-'+id,title,sym,minutes:Math.max(6,Math.round(r.join('').length/620)+4),flow,ex:[],appro83:{numero,id,pre,previsione,esempio,orale}};
}
function schedaRipasso83(l){
 if(l?.campus83){
  const a=l.campus83;
  return [a.base,a.errore,a.previsione,a.teoria+' '+a.esempio];
 }
 return l?.aula83?.orale||l?.appro83?.orale;
}
function preparaAula83(lista){

 for(const c of lista)for(const u of c.units)for(const s of u.sections)for(const l of [...s.lessons]){
   const info=aula83.byKey[l.key];
   if(!info)continue;

   l.aula83=info;
   l.minutes+=2;
   const {n,code,ch,chiude}=info;
   if(n>=402){
     const [idea,regola,legenda,esempio,svolto,soluzione]=info.guida;
     const guida=[l.title,idea,regola==='-'?'':inChiaro82(regola),esempio];
     if(regola!=='-')modelliTeoria82.set(guida,{regola,legenda,esempio:svolto});
     l.schedaMercato82=guida;
     if(soluzione!=='-')l.contoCaso82=soluzione;
     l.minutes+=2;
     s.lessons.push(nuova83(n,'aula-'+code+'-'+ch,aula83.lezioni[n],l.sym));
   }
   if(n===221)for(const k of [544,545,546])s.lessons.push(nuova83(k,'aula-Az2-3-'+(k-543),aula83.extra[k],'Az'));
   if(chiude)s.lessons.push(ultimo83(code));
 }
 MAPPA_APP.Et1='studio-Et1';
 const [color,ico]=CAT_STILE.economia;
 const et=etica83.corsi[0];
 const units=et.ch.map(([name],i)=>{
   const key='studio-Et1-'+(i+1),lessons=[0,1].map(j=>{
     const n=528+i*2+j;return nuova83(n,'aula-Et1-'+(i+1)+'-'+(j+1),aula83.lezioni[n],'Et');
   });
   if(i===et.ch.length-1)lessons.push(ultimo83('Et1'));
   return {id:key+'-u',num:i+1,name,pre:[],sections:[{id:key+'-s',name,lab:null,lessons}]};
 });
 lista.push({id:MAPPA_APP.Et1,name:etica83.n,badge:'Et',ico,color,group:'economia',ready:true,pace:75,chapters:true,tagline:et.t,learn:[et.fine],units});
 // L'ordine interno e le chiavi di tutte le attività pubblicate restano stabili.
 for(const c of lista)for(const u of c.units){
   const origine=u.sections.flatMap(s=>s.lessons).find(l=>l.aula83)?.aula83;
   const dest=c.id===MAPPA_APP.Et1?'Et1.'+u.num:origine&&origine.code+'.'+origine.ch;
   const rr=aula83.approfondimenti[dest];
   if(!rr)continue;
   const lez=u.sections.at(-1).lessons;
   lez.splice(lez.length-(lez.at(-1)?.esame83?1:0),0,...rr.map(r=>aggiunta83(r,lez[0]?.sym||c.badge)));
 }
}
function passiAula83(l){
 const steps=lessonSteps(l);
 if(l.campus83?.n>=544)steps.push({k:"autonomia83"});
 if(l.aula83)steps.push({k:'richiamo83',dati:l.aula83.orale});
 return steps;
}
function ricordaPasso83(key,i,res){
 s2set(s=>{
  const passi83={...s.passi83};
  if(i==null||i===0)delete passi83[key];
  else passi83[key]={i,res};
  return {passi83};
 });
}
const giorni83=[1,3,7,14,30,60];
function programma83(key,ok,now=Date.now()){
 s2set(s=>{
  const prima=s.ripassi83?.[key];
  const livello=ok?Math.min(giorni83.length-1,(prima?.livello??-1)+1):0;
  const data=new Date(now);
  data.setDate(data.getDate()+giorni83[livello]);data.setHours(0,0,0,0);
  return {ripassi83:{...s.ripassi83,[key]:{livello,quando:data.getTime()}}};
 });
}
function scaduti83(s,ora=Date.now()){
 return Object.entries(s.ripassi83||{}).filter(([k,v])=>v?.quando<=ora&&schedaRipasso83(lessonByKey(k))).sort((a,b)=>a[1].quando-b[1].quando).map(([k])=>k);
}
