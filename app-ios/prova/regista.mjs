// FinLearn per iPhone · il regista delle prove sul simulatore (gira sul Mac di GitHub: vedi .github/workflows/ios-simulatore.yml).
// Accende un iPhone simulato, installa l'app, la apre e ascolta il copione (prova/prova.js) su 127.0.0.1:9999:
// a ogni richiesta fa una foto dello schermo e scrive quello che il copione gli racconta.
// Uso: node prova/regista.mjs <percorso di App.app> <cartella dei risultati>
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [APP, OUT] = process.argv.slice(2);
if (!APP || !OUT) { console.error('uso: node prova/regista.mjs <App.app> <cartella>'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const righe = [];
const scrivi = m => { const r = new Date().toISOString().slice(11, 19) + ' ' + m; console.log(r); righe.push(r); fs.writeFileSync(path.join(OUT, 'prova.log'), righe.join('\n') + '\n'); };
const sim = (...a) => execFileSync('xcrun', ['simctl', ...a], { encoding: 'utf8' });

// 1. l'iPhone: il modello "normale" più recente, con la versione di iOS più recente che c'è su questo Mac
const versione = rt => (rt.match(/iOS-(\d+)-(\d+)/) || [0, 0, 0]).slice(1).map(Number);
const prima = (a, b) => a[0] - b[0] || a[1] - b[1];
let scelto = null;
for (const [rt, lista] of Object.entries(JSON.parse(sim('list', 'devices', 'available', '-j')).devices)) {
  if (!/iOS/.test(rt)) continue;
  for (const d of lista) {
    const m = d.name.match(/^iPhone (\d+)$/); if (!m) continue;
    const v = versione(rt), n = +m[1];
    if (!scelto || prima(v, scelto.v) > 0 || (prima(v, scelto.v) === 0 && n > scelto.n)) scelto = { udid: d.udid, nome: d.name, v, n };
  }
}
if (!scelto) { scrivi('NO  nessun iPhone simulato su questo Mac'); process.exit(1); }
scrivi(`iPhone: ${scelto.nome}, iOS ${scelto.v.join('.')}`);
try { sim('boot', scelto.udid); } catch (e) { /* già acceso */ }
sim('bootstatus', scelto.udid, '-b');
sim('install', scelto.udid, APP);
const bundle = execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Print :CFBundleIdentifier', path.join(APP, 'Info.plist')], { encoding: 'utf8' }).trim();

// 2. il canale con il copione
let finisci; const finito = new Promise(r => { finisci = r; });
let partito = false;
const foto = nome => { const f = path.join(OUT, String(nome).replace(/[^\w-]/g, '') + '.png'); sim('io', scelto.udid, 'screenshot', f); scrivi('foto ' + path.basename(f)); };
http.createServer((q, r) => {
  let b = ''; q.on('data', c => { b += c; }); q.on('end', () => {
    let d = {}; try { d = JSON.parse(b || '{}'); } catch (e) { /* niente */ }
    const cosa = q.url.replace(/^\//, '');
    try {
      if (cosa === 'inizio') { partito = true; scrivi('copione partito · ' + d.ua); }
      else if (cosa === 'log') scrivi(String(d.riga || ''));
      else if (cosa === 'foto') foto(d.nome || 'foto');
      else if (cosa === 'fine') finisci(d);
    } catch (e) { scrivi('NO  regista: ' + e.message); }
    r.writeHead(200, { 'access-control-allow-origin': '*', 'content-type': 'text/plain' }); r.end('ok');
  });
}).listen(9999, '127.0.0.1');

// 3. si apre l'app (quello che scrive l'app va in console.txt) e si aspetta: il copione deve partire entro 2 minuti e finire entro 10
sim('launch', `--stdout=${path.join(OUT, 'console.txt')}`, `--stderr=${path.join(OUT, 'console.txt')}`, scelto.udid, bundle);
scrivi('app aperta: ' + bundle);
setTimeout(() => { if (!partito) { try { foto('0-niente'); } catch (e) { /* niente */ } finisci({ scaduto: 'il copione non è partito' }); } }, 120000);
setTimeout(() => finisci({ scaduto: 'il copione non è finito' }), 600000);
const esito = await finito;
try { foto('9-ultima'); } catch (e) { /* niente */ }
const no = righe.filter(r => / NO  /.test(r)).length;
scrivi(esito.scaduto ? 'FINE: ' + esito.scaduto : no ? `FINE: ${no} controlli non passati` : 'FINE: TUTTO BENE');
try { sim('terminate', scelto.udid, bundle); } catch (e) { /* niente */ }
process.exit(0);
