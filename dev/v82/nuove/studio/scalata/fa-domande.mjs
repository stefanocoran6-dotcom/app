// Prende dal motore dell'app le domande vere e le scrive pronte per la prova: testo, tre risposte, spiegazione con le formule già disegnate.  node fa-domande.mjs → domande.json
import fs from 'node:fs';import {createRequire} from 'node:module';import {api} from './domande.mjs';
const katex=createRequire(import.meta.url)('/home/user/app/dev/v82/nuove/sito/katex/katex.min.js'),{GEN,garaTesto}=api;
const TEMI={tempo:'Il tempo',azioni:'Le azioni',rischio:'Il rischio',obbligazioni:'Le obbligazioni',azienda:'Le aziende',storia:'La storia',mondo:'Il mondo'};
const K=(s,blocco)=>katex.renderToString(s,{displayMode:blocco,throwOnError:true,output:'htmlAndMathml'});
const pulisci=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=s=>{const M=[],tieni=x=>(M.push(x),`\u0001${M.length-1}\u0002`);
  s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,m)=>tieni(`<span class="formula">${K(m.trim(),true)}</span>`)).replace(/\\\(([\s\S]+?)\\\)/g,(_,m)=>tieni(K(m,false)));
  return pulisci(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').split(/\n{2,}/).map(p=>`<p>${p.trim().replace(/\n/g,'<br>')}</p>`).join('').replace(/<p>(\u0001\d+\u0002)<\/p>/g,'$1').replace(/\u0001(\d+)\u0002/g,(_,i)=>M[i])};
// le spiegazioni sono quelle dell'app: qui si mette prima la frase che si capisce a mente, e si dice che cos'è un dividendo o una cedola
const COSE={dividendo:'Il dividendo è la parte dei guadagni che l’azienda versa a chi ha le sue azioni.',totale:'Il dividendo è la parte dei guadagni che l’azienda versa a chi ha le sue azioni.',cedola:'La cedola è quello che un’obbligazione paga ogni anno a chi ce l’ha.'};
const chiara=(t,s)=>{const P=s.split(/\n{2,}/),i=P.findIndex(p=>/^A mente/.test(p.trim()));if(i>1)P.splice(1,0,...P.splice(i,1));if(COSE[t])P[0]=COSE[t]+' '+P[0];return P.join('\n\n')};
const out=[],visti=new Set();let lungo=0;
for(const t of GEN.tipi.filter(x=>!x.lab)){let n=0;for(let s=1;n<9&&s<60;s++){const q=garaTesto(GEN.crea(t.id,s*7919+13));if(!q||q.options?.length!==3)continue;const k=q.q+q.options.join();if(visti.has(k))continue;visti.add(k);n++;lungo=Math.max(lungo,q.q.length);
  out.push({t:t.id,liv:t.liv,tema:TEMI[t.tema]??t.tema,q:html(q.q),o:q.options.map(o=>html(o).replace(/^<p>|<\/p>$/g,'')),g:q.ans,e:html(chiara(t.id,q.exp??'')),n:(q.note??[]).map(x=>x?html(x):''),l:q.q.length})}}
fs.writeFileSync('domande.json',JSON.stringify(out));const T=Object.groupBy(out,x=>x.t);console.log(out.length,'domande',Object.entries(T).map(([k,v])=>k+':'+v.length+'/liv'+v[0].liv+'/max'+Math.max(...v.map(x=>x.l))).join(' '),(JSON.stringify(out).length/1024|0)+'KB','più lunga',lungo);
console.log(out.filter(x=>/quando|raddoppio|cedola/.test(x.t)).filter((_,i)=>i%9===0).map(x=>JSON.stringify({...x,e:x.e.replace(/<[^>]+>/g,'').slice(0,300)})).join('\n'));
