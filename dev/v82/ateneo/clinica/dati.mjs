import {readFileSync} from 'node:fs';
const get=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const parti=['metodi','bilanci','azioni','obbligazioni','strumenti','mandati','centcraft'];
function rows(f,len=8){
 return get(f+'.psv').trim().split(/\r?\n/).filter(t=>t.trim()).map((line,i)=>{
  const cells=line.split('|').map(t=>t.trim());
  if(cells.length!==len||cells.some(t=>!t||t.includes('${')))throw Error('Campi in '+f+' alla riga '+(i+1));
  return cells;
 });
}
export function catalogo84(){
 const corsi=JSON.parse(get('corsi.json')),idx=rows('indice'),db=new Map(),ids=new Set(),domande=new Set();
 for(const nome of parti)for(const [k,...x] of rows(nome)){
  if(db.has(k)||new Set([x[1],x[3],x[5]].map(v=>v.toLowerCase())).size!==3||domande.has(x[0]))throw Error('Controllare caso '+k);
  db.set(k,x);domande.add(x[0]);
 }
 const altri=JSON.parse(get('collegamenti.json'));
 const focus=[0,1,2].flatMap(i=>get('focus'+i+'.txt').trim().split(/\r?\n/)).map((r,i)=>{
  const [numero,testo,...extra]=r.split('|');
  if(+numero!==i+1||!testo?.trim()||extra.length)throw Error('Titolo da verificare '+numero);
  return testo.trim();
 });
 if(focus.length!==idx.length)throw Error('Numero di decisioni inatteso');
 const casi=idx.map(([n,id,c,k,t,g,mod,base],i)=>{
  if(!db.has(n)||ids.has(id)||!corsi[c])throw Error('Controllare collegamento '+id);
  ids.add(id);
  const [q,a,why,b,wb,d,wd]=db.get(n);
  return {id,c,k,t,focus:focus[i],altri:altri[id]||[],g,mod:+mod,base,q,r:[[a,why],[b,wb],[d,wd]]};
 });
 if(casi.length!==1065||db.size!==casi.length||Object.keys(corsi).length!==35)throw Error('Verificare il catalogo');
 const chiavi=rows('chiavi',5),righe=[0,1,2,3,4,5].flatMap(i=>rows('critica'+i,6));
 const viste=new Set(casi.map(x=>x.k));
 if(chiavi.length!==369||righe.length!==369||viste.size!==720)throw Error('Copertura delle attività da verificare');
 const critiche=chiavi.map(([n,c,k,t,base],i)=>{
  const [indice,focus,q,indizio,soluzione,limite]=righe[i];
  if(indice!==n||+n!==i+1||!corsi[c]||domande.has(q)||viste.has(k)||q===soluzione||indizio===soluzione||limite===soluzione)throw Error('Correzione aperta da verificare '+n);
  domande.add(q);viste.add(k);
  return {id:'R-'+n.padStart(3,'0'),k,c,t,base,g:'R',mod:0,altri:[],focus,q,indizio,soluzione,limite};
 });
 return {casi,corsi,critiche};
}
export function integra84(s,swap){
 const dati=catalogo84();
 s=swap(s,'const aula83=', 'const corso84='+JSON.stringify(dati)+';\n'+get('motore.js')+'\n'+get('calcoli.js')+'\n'+get('modelli.js')+'\n'+get('percorsi85.js')+'\nconst aula83=');
 s=swap(s,'const SCREENS = {',get('casi.js')+'\n'+get('laboratori.js')+'\nconst SCREENS = {\n casi84:p=>html`<${Casi84} ...${p}/>`,scelta84:p=>html`<${Scelta84} ...${p}/>`,lab84:p=>html`<${Laboratori84} ...${p}/>`,');
 s=swap(s,'`;\nfunction ordInjectCss()',get('stile.css')+'\n`;\nfunction ordInjectCss()');
 s=swap(s,'<${InvitoScritto83} c=${c} nav=${nav}/>', '<${InvitoScritto83} c=${c} nav=${nav}/><${Invito84} code=${code} nav=${nav}/>');
 s=swap(s,'<${Oggi83} nav=${nav} ancheVuoto=${true}/>', '<${Invito84} nav=${nav}/><${Oggi83} nav=${nav} ancheVuoto=${true}/>');
 s=swap(s,'${wq && html`<button type="button" class="o-link"', '<${DopoLezione84} nav=${nav} l=${l}/>${wq && html`<button type="button" class="o-link"');
 return s;
}

