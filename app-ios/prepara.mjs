// Centcraft per iPhone · prepara la cartella www: le pagine che stanno DENTRO l'app (Capacitor le copia nel progetto iOS con "cap sync").
// Sono gli stessi file del sito (index.html, app.js, ordine.js, ordine_en.js, Rally, notizie), con tre differenze:
// 1. quello che il sito prende da altri siti (React, Tailwind, KaTeX, i caratteri) qui sta dentro l'app, nella cartella vendor:
//    così l'app si apre anche senza rete e per partire non chiama nessun altro sito;
// 2. niente service worker: nell'app i file sono già sul telefono;
// 3. config-app.js scrive l'indirizzo del sito (FL_WEB): da lì arrivano le notizie del giorno, lì c'è l'arbitro delle sfide dal vivo
//    e lì portano i link mandati agli amici.
// Uso:  FL_WEB=https://indirizzo-del-sito node prepara.mjs   (l'app vera)
//       node prepara.mjs --prova                             (simulatore: arbitro di prova su 127.0.0.1:8787 e il copione delle prove)
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import * as esbuild from 'esbuild';

const QUI = dirname(fileURLToPath(import.meta.url)), APP = join(QUI, '..'), WWW = join(QUI, 'www'), VEN = join(WWW, 'vendor');
const require = createRequire(import.meta.url);
const PROVA = process.argv.includes('--prova');
const ferma = m => { console.error('prepara: ' + m); process.exit(1); };

// ---- 1. l'indirizzo del sito ----
const FL_WEB = PROVA ? 'http://127.0.0.1:8787' : String(process.env.FL_WEB || 'https://finlearn-sfide.27financelearn.workers.dev').trim().replace(/\/+$/, '');
if (!/^https?:\/\/[^/\s]+$/.test(FL_WEB)) ferma("manca FL_WEB, l'indirizzo del sito (per esempio FL_WEB=https://nome.workers.dev)");
if (!PROVA && (!FL_WEB.startsWith('https://') || new URL(FL_WEB).origin !== FL_WEB)) ferma('FL_WEB deve cominciare con https://');

// ---- 2. Genera la stessa versione di produzione del sito, incluse la sigla e le lezioni. ----
await import('../sfide/prepara-sito.mjs');
const SITO = join(APP, 'sfide', 'sito');
const TOLTI = new Set(['sw.js', 'manifest.webmanifest', '_headers', 'v80', 'v81']);
rmSync(WWW, { recursive: true, force: true });
mkdirSync(VEN, { recursive: true });
for (const f of readdirSync(SITO)) {
  if (!TOLTI.has(f)) cpSync(join(SITO, f), join(WWW, f), { recursive: true });
}

// ---- 3. le sostituzioni: ognuna deve trovare esattamente quello che cerca ----
// Se il sito cambia (una versione di React, un indirizzo), ci si ferma qui invece di costruire un'app che chiama ancora altri siti.
function cambia(file, pezzi) {
  const p = join(WWW, file); let s = readFileSync(p, 'utf8');
  for (const [da, a, volte = 1] of pezzi) {
    const n = typeof da === 'string' ? s.split(da).length - 1 : (s.match(new RegExp(da.source, 'g')) || []).length;
    if (n !== volte) ferma(`${file}: «${String(da).slice(0, 70)}» c'è ${n} volte invece di ${volte}`);
    s = typeof da === 'string' ? s.split(da).join(a) : s.replace(new RegExp(da.source, 'g'), a);
  }
  writeFileSync(p, s);
}
cambia('index.html', [
  ['  <link rel="manifest" href="manifest.webmanifest" />\n', ''],
  ['<script defer src="https://cdn.tailwindcss.com"></script>', '<link rel="stylesheet" href="vendor/tailwind.css" />'],
  // Percorsi relativi espliciti, anche su WKWebView senza import map.
  [/  <!-- Moduli ES:[^\n]*\n\s*<script type="importmap">[\s\S]*?<\/script>/, ''],
  ['<style>', `<style>
    html body .o-app :is(input,textarea,select){font-size:max(16px,1em)}
    html body .o-app [aria-label="Language · Lingua"]{top:calc(var(--otop) + 5px)!important}
    html body .o-main .o-tabs{bottom:max(12px,env(safe-area-inset-bottom))}
    html body .o-main .o-tab, html body .o-app .audio81 {min-height:44px}
    html body .o-app .o-scroll{overscroll-behavior-y:contain}
  `],
  // i caratteri dentro l'app; gli id rly-font e ord-font fermano i caricatori che li chiederebbero a Google (in app.js e in ordine.js)
  ['  <script type="module" src="app.js"></script>', '  <script src="config-app.js"></script>\n' +
    '  <link id="rly-font" rel="stylesheet" href="vendor/fonts.css" />\n  <link id="ord-font" rel="stylesheet" href="vendor/fonts.css" />\n' +
    (PROVA ? '  <script src="prova.js"></script>\n' : '') + '  <script type="module" src="app.js"></script>'],
  // nell'app non c'è il service worker
  [/  <script>\s*if \('serviceWorker' in navigator\)[\s\S]*?<\/script>\n/, ''],
]);
const react = ["from 'react'", "from './vendor/react.mjs'"];
const lucide = ["from 'lucide-react'", "from './vendor/lucide.mjs'"];
cambia('app.js', [
  react, lucide, ["from 'react-dom/client'", "from './vendor/dom.mjs'"],
  ['https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/', 'vendor/katex/', 3],
  ["@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&display=swap');", ''],
]);
// Solo la copia iOS usa il server remoto. I progressi e le lezioni restano sul dispositivo.
for (const file of ['ordine.js','ordine_en.js']) {
  cambia(file, [
    react, [...lucide, file === 'ordine.js' ? 2 : 1],
    [/const newsJson = u => fetch\(u,[^\n]+/, `const newsJson = async u => {
  const local = async () => { const r = await fetch(u); return r.ok ? r.json() : null; };
  if (!u.startsWith('./notizie')) return local();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const r = await fetch(window.FL_APP.web + u.slice(1), {cache:'no-cache',signal:controller.signal});
    if (r.ok) {
      const data = await r.json();
      if (data && typeof data === 'object') return data;
    }
  } catch { /* Offline o risposta incompleta. */ }
  finally { clearTimeout(timer); }
  return local();
};`],
    [/const casaApp = \(\) => [^\n]+/, "const casaApp = () => window.FL_APP.web + '/';"],
    ["location.origin + location.pathname + '#sfida='", "casaApp() + '#sfida='"],
    [/const SFIDE_HOST = [^\n]+/, "const SFIDE_HOST = new URL(window.FL_APP.web).host;"],
    [/const SFIDE_LOCALE = [^\n]+/, 'const SFIDE_LOCALE = false;'],
    [/const SFIDE_WS = [^\n]+/, "const SFIDE_WS = window.FL_APP.web.replace(/^http/, 'ws');"],
    [/const SFIDE_ON = [^\n]+/, 'const SFIDE_ON = !!window.FL_APP.web;'],
    ["navigator.standalone === true && typeof File", "typeof navigator.share === 'function' && typeof File"]
  ]);
}
writeFileSync(join(WWW, 'config-app.js'), "// Scritto da app-ios/prepara.mjs: l'indirizzo del sito per l'app per iPhone.\n" +
  `window.FL_APP = Object.freeze({ web: ${JSON.stringify(FL_WEB)} });\n`);
if (PROVA) cpSync(join(QUI, 'prova/prova.js'), join(WWW, 'prova.js'));

// ---- 4. React, ReactDOM e le icone: un solo file (una sola copia di React) e quattro facciate con i nomi che l'app importa ----
await esbuild.build({
  stdin: { contents: "import * as React from 'react'; import * as JSX from 'react/jsx-runtime'; import * as DOM from 'react-dom/client'; import * as L from 'lucide-react'; export { React, JSX, DOM, L };", resolveDir: QUI, loader: 'js' },
  bundle: true, format: 'esm', minify: true, legalComments: 'eof', define: { 'process.env.NODE_ENV': '"production"' }, outfile: join(VEN, 'all.mjs'), logLevel: 'error',
});
const nomi = m => Object.keys(require(m)).filter(x => x !== 'default' && /^[A-Za-z_$][\w$]*$/.test(x));
for (const [file, chi, mod] of [['react.mjs', 'React', 'react'], ['jsx.mjs', 'JSX', 'react/jsx-runtime'], ['dom.mjs', 'DOM', 'react-dom/client'], ['lucide.mjs', 'L', 'lucide-react']])
  writeFileSync(join(VEN, file), `import { ${chi} as M } from "./all.mjs";\nconst D = M.default || M;\nexport default D;\nexport const { ${nomi(mod).join(', ')} } = D;\n`);

// ---- 5. Tailwind: al posto del programma che sul sito scrive le regole mentre l'app gira, un foglio di stile già pronto ----
// (le classi si cercano nei file dell'app: è la stessa versione 3 che usa il sito)
const tmp = mkdtempSync(join(tmpdir(), 'fl-tw-')), twIn = join(tmp, 'in.css');
writeFileSync(twIn, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
const tw = spawnSync(process.execPath, [require.resolve('tailwindcss/lib/cli.js'), '-i', twIn, '-o', join(VEN, 'tailwind.css'), '--minify',
  '--content', ['app.js', 'ordine.js', 'ordine_en.js'].map(f => join(WWW, f)).join(',')], { encoding: 'utf8' });
rmSync(tmp, { recursive: true, force: true });
if (tw.status !== 0) ferma('tailwind: ' + (tw.stderr || tw.stdout));

// ---- 6. i caratteri (Nunito, IBM Plex Mono, Bricolage Grotesque), solo alfabeto latino ----
mkdirSync(join(VEN, 'fonts'));
let fonts = '';
for (const [pk, varianti] of [['@fontsource/nunito', ['500', '600', '700', '800', '900']], ['@fontsource/ibm-plex-mono', ['500', '600', '700']], ['@fontsource-variable/bricolage-grotesque', ['opsz']]]) {
  const dir = dirname(require.resolve(pk + '/package.json'));
  for (const v of varianti) for (const b of readFileSync(join(dir, v + '.css'), 'utf8').split('/* ').slice(1)) {
    const nome = b.slice(0, b.indexOf(' */'));
    if (!/-latin(-ext)?-/.test(nome)) continue;
    let ff = b.slice(b.indexOf('@font-face')).trim();
    ff = ff.replace(/src: url\(\.\/files\/([^)]+\.woff2)\) format\('(woff2(?:-variations)?)'\)(, url\([^)]+\) format\('woff'\))?;/, (x, f, fmt) => { cpSync(join(dir, 'files', f), join(VEN, 'fonts', f)); return `src: url(fonts/${f}) format('${fmt}');`; });
    if (!ff.includes('url(fonts/')) ferma('caratteri: non capisco ' + nome);
    fonts += ff.replace("'Bricolage Grotesque Variable'", "'Bricolage Grotesque'") + '\n';
  }
}
writeFileSync(join(VEN, 'fonts.css'), fonts);

// ---- 7. KaTeX (le formule) ----
const KT = join(dirname(require.resolve('katex/package.json')), 'dist');
mkdirSync(join(VEN, 'katex/fonts'), { recursive: true });
for (const f of ['katex.min.js', 'katex.min.css']) cpSync(join(KT, f), join(VEN, 'katex', f));
for (const f of readdirSync(join(KT, 'fonts'))) if (f.endsWith('.woff2')) cpSync(join(KT, 'fonts', f), join(VEN, 'katex/fonts', f));

// ---- 8. controlli finali ----
const pagina = readFileSync(join(WWW, 'index.html'), 'utf8');
if (!readFileSync(join(WWW,'sigla.js'),'utf8').includes('logoFrame82')) ferma('manca la sigla centrata');
if (!PROVA && /prova\.js|127\.0\.0\.1/.test(pagina)) ferma('copione di prova nella build reale');
if (/serviceWorker|importmap/.test(pagina)) ferma('è rimasto il caricatore del sito');
if (/https?:\/\//.test(pagina.replace(/<!--[\s\S]*?-->/g, ''))) ferma('index.html chiede ancora qualcosa a un altro sito');
const tutti = []; const giro = d => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) giro(p); else tutti.push(p); } }; giro(WWW);
const peso = tutti.reduce((s, p) => s + statSync(p).size, 0);
console.log(`www pronta${PROVA ? ' (prova)' : ''}: ${tutti.length} file, ${(peso / 1048576).toFixed(1)} MB · sito: ${FL_WEB}`);
