// Una pagina di prova con l'app intera, per vedere la versione nuova sul telefono prima di pubblicarla.
// È lo stesso codice dell'app, AI compresa: cambiano solo le librerie (servite da qui) e ponte.js, che tiene i progressi in memoria se il telefono non lascia salvare.
// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs:
//   node dev/v82/nuove/prova/genera.mjs <cartella di uscita> <cartella delle librerie: react.js jsx.js dom.js lucide.js tw.css> [numero della materia da cui aprire]
// I disegni degli oggetti (centinaia di file) viaggiano in un file solo, lezioni/resi-pacco.js: è l'unica differenza nelle lezioni.
import {readFileSync,writeFileSync,cpSync,mkdirSync,rmSync,existsSync,readdirSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,resolve} from 'node:path';
const [,,uscita,librerie,materia='1']=process.argv;if(!uscita||!librerie)throw Error('Servono la cartella di uscita e quella delle librerie');
const fuori=resolve(uscita),qui=f=>fileURLToPath(new URL(f,import.meta.url)),sito=qui('../../../../sfide/sito/');
if(existsSync(fuori)&&!existsSync(join(fuori,'ponte.js'))&&readdirSync(fuori).length)throw Error('La cartella di uscita contiene altro: '+fuori);
rmSync(fuori,{recursive:true,force:true});mkdirSync(join(fuori,'lib'),{recursive:true});
// la versione italiana, le notizie, Rally e le lezioni nuove. Restano fuori le altre lingue e le versioni precedenti
// (rally/espressioni non la usa nessuna schermata)
for(const f of['app.js','ordine.js','storage82.js','sigla.js','sigla.mp3','moneta.svg','coppa.svg','stelle.svg','menta.svg','lilla.svg','favicon.svg','icon-192.png','notizie.json','notizie','rally','lezioni'])cpSync(join(sito,f),join(fuori,f),{recursive:true});
rmSync(join(fuori,'rally/espressioni'),{recursive:true,force:true});
{const M=JSON.parse(readFileSync(qui('../materie.json'),'utf8')).materie.find(m=>m.id===+materia);if(!M)throw Error('Non c\'è la materia '+materia);
 const [k,c]=M.argomenti.flatMap(a=>a.cap??[])[0].split('-'),P=readFileSync(qui('ponte.js'),'utf8'),a='const PARTENZA=null';if(P.split(a).length!==2)throw Error('ponte.js è cambiato');
 writeFileSync(join(fuori,'ponte.js'),P.replace(a,'const PARTENZA='+JSON.stringify({materia:M.id,nome:M.nome,k,c:+c})))}
// i disegni in un file solo: il testo degli SVG, trasformato in immagine la prima volta che serve
{const cart=join(fuori,'lezioni/resi'),P={};for(const f of readdirSync(cart))if(f.endsWith('.svg'))P[f.slice(0,-4)]=readFileSync(join(cart,f),'utf8');rmSync(cart,{recursive:true,force:true});
 writeFileSync(join(fuori,'lezioni/resi-pacco.js'),'// I disegni degli oggetti, tutti insieme: li scrive prova/genera.mjs\nexport const PACCO={\n'+Object.entries(P).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\n');
 const f=join(fuori,'lezioni/oggetti.js'),o=readFileSync(f,'utf8'),a="export const reso=id=>RESI[id]&&{src:`${QUI}resi/${id}.svg`,piccolo:`${QUI}resi/p/${id}.webp`,";if(o.split(a).length!==2)throw Error('oggetti.js è cambiato');
 writeFileSync(f,o.replace(a,()=>"import {PACCO} from './resi-pacco.js';\nconst fatti={},dato=id=>fatti[id]??='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(PACCO[id])));\nexport const reso=id=>RESI[id]&&{src:dato(id),piccolo:dato(id),"));
 for(const id of Object.keys((await import('data:text/javascript;base64,'+Buffer.from(readFileSync(join(fuori,'lezioni/resi.js'))).toString('base64'))).RESI))if(!P[id])throw Error('manca il disegno '+id)}
for(const f of['react.js','jsx.js','dom.js','lucide.js'])writeFileSync(join(fuori,'lib',f),readFileSync(join(librerie,f),'utf8').replace("'https://esm.sh/react@18.3.1'","'./react.js'"));
cpSync(join(librerie,'tw.css'),join(fuori,'lib/tw.css'));
let s=readFileSync(join(sito,'index.html'),'utf8');
const uno=(a,b)=>{if(typeof a==='string'?s.split(a).length!==2:(s.match(a)||[]).length!==1)throw Error('index.html è cambiato: '+a);s=s.replace(a,()=>b)};
const M1=JSON.parse(readFileSync(qui('../materie.json'),'utf8')).materie.find(m=>m.id===+materia);
uno('<title>Centcraft</title>',`<title>Centcraft: ${M1.nome}</title>
  <meta name="claude:search" content="Prova giocabile della versione nuova di Centcraft, app italiana per imparare la finanza da zero. Si apre sulla materia ${M1.nome}, con ${M1.argomenti.length} argomenti. Ogni lezione parte da una domanda, spiega passo per passo con disegni e conti, fa provare con cursori e figure animate e si chiude con un esercizio. Dalla mappa si raggiungono le altre materie; ci sono anche giochi, notizie, coach e profilo.">`);
uno(', viewport-fit=cover','');
uno('  <link rel="manifest" href="manifest.webmanifest" />\n','');
uno('  <link rel="apple-touch-icon" href="icon-180.png" />\n','');
uno('<script defer src="https://cdn.tailwindcss.com"></script>','<link rel="stylesheet" href="lib/tw.css" />');
uno('"https://esm.sh/react@18.3.1/jsx-runtime"','"./lib/jsx.js"');
uno('"https://esm.sh/react-dom@18.3.1/client?deps=react@18.3.1"','"./lib/dom.js"');
uno('"https://esm.sh/lucide-react@0.263.1?deps=react@18.3.1"','"./lib/lucide.js"');
uno('"https://esm.sh/react@18.3.1"','"./lib/react.js"');
uno('risolti da esm.sh','serviti da lib/');
uno(/  <script>\n    if \('serviceWorker' in navigator\) \{[\s\S]*?<\/script>\n/,'');
uno('  <script id="avvio82">','  <script src="ponte.js"></script>\n  <script id="avvio82">');
writeFileSync(join(fuori,'index.html'),s);
const conta=d=>readdirSync(d).reduce(([n,b],f)=>{const p=join(d,f),t=statSync(p);if(!t.isDirectory())return[n+1,b+t.size];const[x,y]=conta(p);return[n+x,b+y]},[0,0]),[n,b]=conta(fuori);
console.log(`Prova pronta in ${fuori}: ${n} file, ${(b/1e6).toFixed(1)} MB`);
