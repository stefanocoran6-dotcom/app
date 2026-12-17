import {readFileSync} from 'node:fs';
import {integraMix86} from './mix.mjs';
const get=f=>readFileSync(new URL(f,import.meta.url),'utf8');
export const materie86=['conto','fabbrica','banca','leva','futures'];
export function correggi86(s){
 for(const [a,b] of JSON.parse(get('rettifiche.json'))){
   if(s.split(a).length!==2)throw Error('Rivedere la correzione '+a.slice(0,70));
   s=s.replace(a,()=>b);
 }
 return s;
}
export function integra86(s,swap){
 s=correggi86(s);
 const tassi=['raccolta','curva','eve','swap','copertura'];
 for(const [a,b] of JSON.parse(get('revisioni87.json'))){
   if(s.split(a).length!==2)throw Error('Rivedere la correzione di rischio '+a.slice(0,70));
   s=s.replace(a,()=>b);
 }
 const rimborsi=['richiamo','mutui','albero','profilo','ribilancia'];
 for(const [a,b] of JSON.parse(get('revisioni88.json'))){
   if(s.split(a).length!==2)throw Error('Rivedere la correzione sui rimborsi '+a.slice(0,70));
   s=s.replace(a,()=>b);
 }
 for(const [a,b] of JSON.parse(get('revisioni90.json'))){
   if(s.split(a).length!==2)throw Error('Rivedere la correzione sui titoli '+a.slice(0,70));
   s=s.replace(a,()=>b);
 }
 const alberi=['calibra','percorsi','spread','azioni','caplet'];
 const modelli=['const moduli86=[];',...materie86.map(n=>get(n+'.js')),get('finale.js'),"const tassi87=[];","{const moduli86=tassi87;",...tassi.map(n=>get(n+'.js')),"}",get('comitato.js'),"const rimborsi88=[];","{const moduli86=rimborsi88;",...rimborsi.map(n=>get(n+'.js')),"}",get('bivio.js'),get('modello.js'),get('reticolo.js'),"const alberi89=[];","{const moduli86=alberi89;",...alberi.map(n=>get(n+'.js')),"}",get('offerte.js'),get('motore.js'),'const elenco90='+get('obbligazioni.json')+';'].join('\n');
 s=swap(s,'const aula83=',modelli+'\nconst aula83=');
 const ui=get('aula.js')+'\n'+get('sfida.js')+'\n'+get('ponte.js')+'\n'+get('carte.js')+'\n'+get('sala.js')+'\n'+get('diagramma.js')+'\n'+get('gioco.js')+'\n'+get('atlante.js')+'\n'+get('flussi.js');
 s=swap(s,'const SCREENS = {',ui+'\nconst SCREENS = {\n atlante90:p=>html`<${Atlante90} ...${p}/>`,titolo90:p=>html`<${Titolo90} ...${p}/>`,flussi90:p=>html`<${Flussi90} ...${p}/>`,confronto90:p=>html`<${Confronto90} ...${p}/>`,alberi89:p=>html`<${Ingresso86} ...${p} banca="alberi"/>`,banco89:p=>html`<${Banco89} ...${p}/>`,nodo89:p=>html`<${Gioco89} ...${p}/>`,offerte89:p=>html`<${Offerte89} ...${p}/>`,rimborsi88:p=>html`<${Ingresso86} ...${p} banca="rimborsi"/>`,bivio88:p=>html`<${Sala88} ...${p}/>`,carte87:p=>html`<${Carte87} ...${p}/>`,tassi87:p=>html`<${Ingresso86} ...${p} banca=${true}/>`,riva87:p=>html`<${Consiglio87} ...${p}/>`,margini86:p=>html`<${Ingresso86} ...${p}/>`,studio86:p=>html`<${Studio86} ...${p}/>`,prova86:p=>html`<${Prova86} ...${p}/>`,comitato86:p=>html`<${Comitato86} ...${p}/>`,');
 s=swap(s,'`;\nfunction ordInjectCss()',get('stile.css')+'\n`;\nfunction ordInjectCss()');
 const link='<${Porta86} nav=${nav}/>';
 const short='<${Porta86} nav=${nav} breve=${true}/>';
 const lesson='<${Porta86} nav=${nav} l=${l}/>';
 const sezione='<h2 class="section82">Allenamento libero</h2>';
 const sfide='<h2 class="o-h2" style="margin-top:26px;margin-bottom:4px">Uno contro uno</h2>';
 s=swap(s,sezione,sezione+'\n  '+link);
 s=swap(s,sfide,short+'\n  '+sfide);
 const corso='<${Invito84} code=${code} nav=${nav}/>';
 s=swap(s,corso,'<${Porta86} nav=${nav} code=${code}/>'+corso);
 const iniziale='<div class="o-pad primaIdea82"><${Avvio83} l=${l}/>';
 s=swap(s,iniziale,iniziale+lesson);
 const ancora='${i === firstTermPage && html`';
 s=swap(s,ancora,'${i===firstTermPage&&html`'+lesson+'`}\n      '+ancora);
 const end='<${DopoLezione84} nav=${nav} l=${l}/>';
 s=swap(s,end,lesson+end);
 s=swap(s,"if(location.hash!=='#mercati'||location.search.includes('code='))return;",`if(location.search.includes('code='))return;
   const atlante=new Map([['#obbligazioni','atlante90'],['#flussi','flussi90'],['#confronto','confronto90']]).get(location.hash);
   const tipo=location.hash.startsWith('#titolo-')?location.hash.slice(8):'';
   if(atlante||titoli90.some(m=>m.id===tipo)){
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab('allenati');
     nav.go('atlante90',{});
     if(!atlante)entra90(nav,tipo);
     else if(atlante!=='atlante90')nav.go(atlante,{});
     return;
   }
   const laboratorio=new Map([['#nodi','albero'],['#calibrazione','calibra'],['#percorsi','percorsi'],['#oas','spread'],['#opzioni','azioni'],['#caplet','caplet']]).get(location.hash);
   if(laboratorio){
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab('allenati');
     nav.go('alberi89');
     nav.go('banco89',{id:laboratorio});
     return;
   }
   const sezione=new Map([['#alberi','alberi89'],['#nodo','nodo89'],['#offerte','offerte89'],['#rimborsi','rimborsi88'],['#bivio','bivio88'],['#albero','studio86'],['#margini','margini86'],['#tassi','tassi87'],['#comitato','riva87'],['#tris','trisMix86']]).get(location.hash);
   if(sezione){
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab('allenati');
     if(sezione==='nodo89'||sezione==='offerte89')nav.go('alberi89');
     if(sezione==='riva87')nav.go('tassi87');
     if(sezione==='bivio88'||sezione==='studio86')nav.go('rimborsi88');
     if(sezione==='studio86')nav.go(sezione,{id:'albero'});
     else nav.go(sezione);
     return;
   }
   if(location.hash!=='#mercati')return;`);
 return integraMix86(s,swap);
}

