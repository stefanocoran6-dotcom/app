// FinLearn · grafica "In ordine" (FinLearn 2.0)
// Modulo separato dall'app storica: app.js gli passa dati e funzioni con `kit` e lo mostra al posto della vecchia grafica.
// Nessun passaggio di compilazione: i modelli sono scritti con html`...` (libreria htm, inclusa qui sotto).
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, ChevronDown, Check, Calculator, Clock, Timer, Lock, Play, Flag, Crown, SlidersHorizontal, Target, Link2, EyeOff, Wallet, Sprout, Briefcase,
  GraduationCap, Compass, LayoutGrid, FileText, ArrowUp, Plus, TrendingUp, PieChart, Star, Zap, RotateCcw, Table2, Percent, BarChart3, Scale, Coins, Bell, Languages, Download,
  Trash2, LogOut, Info, Shuffle, User, Palette, History, Lightbulb, Share2, Mountain, CalendarDays, ListChecks, Send, Dumbbell, Shield, Tent, Medal, Repeat } from 'lucide-react';

// ---- lingua e paese ----
// LANG: 'it' = app in italiano, 'en' = app in inglese americano. L'inglese si genera con dev/en/compila.mjs (ordine_en.js), che cambia solo questa riga e sostituisce i testi.
const LANG = 'it';
// COUNTRY: il paese decide quali lezioni valgono (le regole cambiano da un paese all'altro) e la valuta. IT = Italia, US = Stati Uniti.
// In italiano è sempre l'Italia; in inglese lo si sceglie all'inizio e dalle Impostazioni (chiave fl_country, letta prima di disegnare).
function guessCountry() {
  try { const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''), lg = (navigator.language || ''); if (/^Europe\/Rome$/.test(tz) || /-IT$/i.test(lg)) return 'IT'; } catch (e) { /* niente */ }
  return 'US';
}
const COUNTRY = (() => { if (LANG !== 'en') return 'IT'; try { const c = localStorage.getItem('fl_country'); if (c === 'US' || c === 'IT') return c; } catch (e) { /* niente */ } return guessCountry(); })();
const LOC = LANG === 'en' ? 'en-US' : 'it-IT';        // formato di numeri e date
const CUR = COUNTRY === 'US' ? '$' : '€';            // simbolo della valuta
const GRP = LANG === 'en' ? ',' : '.', DEC = LANG === 'en' ? '.' : ',';   // 1.331,5 all'italiana · 1,331.5 all'americana
// cambiare lingua o paese ricarica la pagina: le lezioni e i testi dell'altra versione stanno in un altro file
function setLangPref(l) { try { localStorage.setItem('fl_lang', l); localStorage.setItem('fl_lang_chosen', '1'); } catch (e) { /* niente */ } try { document.documentElement.lang = l; location.reload(); } catch (e) { /* niente */ } }
function setCountryPref(c) { try { localStorage.setItem('fl_country', c); } catch (e) { /* niente */ } try { location.reload(); } catch (e) { /* niente */ } }

const useSyncExternalStore = React.useSyncExternalStore || function (sub, get) { const [, f] = useState(0); useEffect(() => sub(() => f(x => x + 1)), [sub]); return get(); };

// ---- htm 3.1.1 · (c) Jason Miller · Apache License 2.0 · https://github.com/developit/htm ----
const htmRun = function (t, s, r, e) { var u; s[0] = 0; for (var h = 1; h < s.length; h++) { var p = s[h++], a = s[h] ? (s[0] |= p ? 1 : 2, r[s[h++]]) : s[++h]; 3 === p ? e[0] = a : 4 === p ? e[1] = Object.assign(e[1] || {}, a) : 5 === p ? (e[1] = e[1] || {})[s[++h]] = a : 6 === p ? e[1][s[++h]] += a + "" : p ? (u = t.apply(a, htmRun(t, a, r, ["", null])), e.push(u), a[0] ? s[0] |= 2 : (s[h - 2] = 0, s[h] = u)) : e.push(a) } return e }, htmCache = new Map;
const htm = function (s) { var r = htmCache.get(this); return r || (r = new Map, htmCache.set(this, r)), (r = htmRun(this, r.get(s) || (r.set(s, r = function (n) { for (var t, s, r = 1, e = "", u = "", h = [0], p = function (n) { 1 === r && (n || (e = e.replace(/^\s*\n\s*|\s*\n\s*$/g, ""))) ? h.push(0, n, e) : 3 === r && (n || e) ? (h.push(3, n, e), r = 2) : 2 === r && "..." === e && n ? h.push(4, n, 0) : 2 === r && e && !n ? h.push(5, 0, !0, e) : r >= 5 && ((e || !n && 5 === r) && (h.push(r, 0, e, s), r = 6), n && (h.push(r, n, 0, s), r = 6)), e = "" }, a = 0; a < n.length; a++) { a && (1 === r && p(), p(a)); for (var l = 0; l < n[a].length; l++)t = n[a][l], 1 === r ? "<" === t ? (p(), h = [h], r = 3) : e += t : 4 === r ? "--" === e && ">" === t ? (r = 1, e = "") : e = t + e[0] : u ? t === u ? u = "" : e += t : '"' === t || "'" === t ? u = t : ">" === t ? (p(), r = 1) : r && ("=" === t ? (r = 5, s = e, e = "") : "/" === t && (r < 5 || ">" === n[a][l + 1]) ? (p(), 3 === r && (h = h[0]), r = h, (h = h[0]).push(2, 0, r), r = 0) : " " === t || "\t" === t || "\n" === t || "\r" === t ? (p(), r = 2) : e += t), 3 === r && "!--" === e && (r = 4, h = h[0]) } return p(), h }(s)), r), arguments, [])).length > 1 ? r : r[0] };

// stile scritto come nel CSS ("display:flex;gap:8px") -> oggetto per React, con memoria
const cssMemo = new Map();
const camel = k => k.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
function cssObj(s) {
  let o = cssMemo.get(s); if (o) return o; o = {};
  for (const d of s.split(';')) { const i = d.indexOf(':'); if (i < 1) continue; const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim(); if (k && v) o[k.startsWith('--') ? k : camel(k)] = v; }
  cssMemo.set(s, o); return o;
}
function hx(type, props, ...kids) {
  if (props) {
    let p = null;
    for (const k in props) {
      const v = props[k]; let nk = k, nv = v;
      if (k === 'style' && typeof v === 'string') nv = cssObj(v);
      else if (k === 'class') nk = 'className';
      else if (k === 'for') nk = 'htmlFor';
      else if (typeof type === 'string' && k.indexOf('-') > 0 && k.slice(0, 5) !== 'aria-' && k.slice(0, 5) !== 'data-') nk = camel(k);
      if (nk !== k || nv !== v) { if (!p) p = Object.assign({}, props); if (nk !== k) delete p[k]; p[nk] = nv; }
    }
    if (p) props = p;
  }
  return React.createElement(type, props, ...kids);
}
const html = htm.bind(hx);

// ---- colori e misure del sistema "In ordine" ----
const INK = '#1A1A1A', MUT = '#4A4F5A', SEP = '#E3E7EF', DIM = '#C4CAD6', DIMT = '#6B7280';
const AZ = '#8EC5FF', MENTA = '#7EE0B5', PESCA = '#FFC9A3', LILLA = '#D6C8FF', ROSA = '#FFB4C8', GIALLO = '#FFD43B';
const T_AZ = '#D5E9FF', T_GR = '#EEF1F6', T_BG = '#F4F6FA', T_PESCA = '#FFE3CF', T_GIALLO = '#FFE98F', T_MENTA = '#D3F4E6', T_ROSA = '#FFDCE6', T_LILLA = '#ECE5FF';
const ROOM = { home: AZ, allenati: MENTA, sfide: PESCA, coach: LILLA, profilo: ROSA };

const ORD_CSS = `/* IT78 */
.fl78{overflow-wrap:anywhere;line-height:1.28}
.fl78 small,.fl78 strong{display:block}
.fl78 strong{font-size:16px;line-height:1.16;font-weight:800}
.fl78 small{color:#494e59;font-size:13px;font-weight:600;line-height:1.35;margin-top:3px}
.fl78.map78{padding-block:20px}
.o-home-head h2 button{overflow-wrap:anywhere;max-width:100%}
.o-app .o-home-news .o-ntw{height:76px}
.o-app .o-home-news .o-nt{top:15px}
@media(min-width:700px){
 .o-app .o-sheet:has(.fl78){margin:0;padding:24px 30px 0;border-radius:30px 30px 0 0}
 .o-app .o-home-news{margin:10px 0 0}
 .o-app .o-home-news .o-nt{transform:rotate(-1deg)}
 .o-app .o-home-news .o-ntw{border-radius:14px}
}
@media(max-width:365px){
 .o-app .o-home-actions{grid-template-columns:1fr}
}

.fl78 .lab78{padding:16px;margin:18px 0;border-radius:20px;border:2px solid;background:#e0f6ea;box-shadow:3px 3px}
.lab78 label{display:block;font-weight:700;font-size:15px;margin-top:18px}
.lab78 input{display:block;width:100%;margin:2px 0 6px;min-height:44px;accent-color:#1b1b1b}
.lab78 output{display:block;font-size:25px;font-weight:800;margin:3px 0 6px}
.fl78 .source78{display:block;padding:18px 0;text-decoration:underline;font-size:14px;color:inherit}
@media(max-width:375px){.o-app .o-sheet ol .o-tag{display:none}}
@media(min-width:860px) and (max-width:1180px){
 .o-app .o-home-grid .o-home-actions{grid-template-columns:1fr}
 .o-app .o-home-grid{gap:0 25px}
}
.fl78.scope78{border-radius:16px;background:#e4effe;padding:15px;margin-bottom:16px}
.scope78 p{font-size:15px;margin:6px 0}
.fl78 summary{cursor:pointer;font-weight:800;font-size:15px;line-height:21px;padding:12px 0}
.scope78 ul{padding:10px 0 0 18px;font-size:15px}
.scope78 li{margin-top:6px}
.sim78{padding:0 16px;margin:15px 0;border-radius:16px;border:2px solid;box-shadow:3px 3px}
.sim78 summary{font-size:17px}
.sim78 summary small{padding-left:17px}

/* FinLearn 79 */
.page79{--side79:20px;overflow-wrap:anywhere}
.page79.wide79{--ocw:1100px}
.page79 .wrap79{min-height:100%}
.page79 .body79{flex:1 0 auto;padding:22px calc(var(--side79) + 1px) 25px;z-index:1}
.page79 .head79,.page79 .hello79{position:relative;min-height:calc(var(--otop) + 157px);padding:calc(var(--otop) + 6px) var(--side79) 17px;flex:none}
.page79 .hello79{padding-top:calc(var(--otop) + 10px);min-height:calc(var(--otop) + 160px)}
.head79 img,.hello79 img{position:absolute;right:0;bottom:-38px;max-width:45%;height:auto}
.hello79 img{bottom:-74px;right:0;max-width:58%}
.hello79 .stats79{position:absolute;top:calc(var(--otop) + 3px);right:var(--side79)}
.page79 h1{position:relative;font-size:31px;line-height:1.04;font-weight:800;letter-spacing:-.025em;max-width:65%;margin:16px 0 0;text-wrap:balance}
.page79 h1.long79{font-size:26px}
.hello79 h1{font-size:36px;margin:0 0 18px;max-width:53%}
.hello79 h1.long79{font-size:27px}
.head79 .o-pill{position:relative;margin:12px 0 0;max-width:65%;font-size:13px;white-space:normal}
.head79 .pair79{position:relative;max-width:80%;z-index:1}
.page79 h2,.train79 h2,.reserve79 h2{font-size:22px;font-weight:800;line-height:1.19;letter-spacing:-.02em}
.page79 h3,.train79 h3,.reserve79 h3{font-size:18px;font-weight:800}
.grow79{min-width:0;flex:1;overflow-wrap:anywhere}
.pair79,.between79,.item79,.all79{display:flex;align-items:center;gap:10px}
.between79{justify-content:space-between;flex-wrap:wrap;row-gap:5px}
.page79 .o-link.pair79{gap:6px;min-height:40px;padding-inline:0}
.page79 .between79 .o-link{margin-block:-5px;font-size:15px}
.page79 .body79 strong,.page79 b,.train79 strong,.reserve79 b,.reserve79 strong{font-weight:800}
.muted79,.page79 small,.train79 small,.reserve79 small,.item79 small{display:block;color:${MUT};font-weight:600;font-size:14px;line-height:1.3}
.page79 p.muted79{margin-top:7px;font-size:15px}
.page79 .copy79,.reserve79 .copy79{font-size:16px;line-height:1.4;margin:18px 0 13px}
.page79 .center79{margin:28px auto;text-align:center}
.page79 .gap79,.train79 .gap79{margin:24px 0 12px}
.page79 .title79{margin:7px 0 11px;gap:5px 9px}
.page79 .title79 button{font-size:26px;line-height:1.13;font-weight:800;letter-spacing:-.02em;gap:5px;min-width:0;max-width:100%;overflow-wrap:anywhere}
.page79 .title79 small{font-size:13px;white-space:nowrap}
.meter79{width:100%;border:2px solid;border-radius:20px;height:13px;background:#fff;overflow:hidden;margin:12px 0 20px}
.meter79 span{display:block;background:${MENTA};height:100%}
.item79,.all79{gap:12px;width:100%;min-height:67px;padding:10px 4px 10px 0;line-height:1.2}
.item79 strong{font-size:16.5px;font-weight:800;display:block}
.item79 .grow79 small{margin-top:4px;font-size:13.5px}
.small79{min-height:55px;gap:10px}
.small79 strong{font-size:15.5px}
.item79+.item79,.course79 section+section{border-top:1.6px solid ${SEP}}
.icon79,.dot79,.tick79{display:grid;place-items:center;flex:none;background:#fff;border:2px solid;border-radius:13px;height:43px;width:43px;font-weight:800}
.small79 .icon79{height:36px;width:36px;border-radius:11px}
.tick79{width:22px;height:22px;border-radius:50%;background:${INK};border:none;color:white}
.item79.card79,.notice79{background:#fff;border:2.4px solid;box-shadow:3px 3px 0 ${INK};width:calc(100% - 3px);border-radius:17px;padding:13px;min-height:61px}
.item79.chosen79,.notice79{background:${T_AZ}}
.item79.focus79{margin:23px 0 12px;min-height:82px}
.focus79 .icon79{box-shadow:2px 2px ${INK}}
.item79.focus79 strong{font-size:18px}
.item79.focus79 small{color:${INK};font-size:14px}
.all79{margin:12px 0 18px;border-block:2px solid ${SEP};min-height:58px;font-size:16px}
.main79,.extras79,.directory79>div{min-width:0}
.extras79 .o-home-news{margin:16px calc(-1 * var(--side79)) 10px}
.page79 .foot79{display:grid;gap:10px;text-align:center;padding-top:12px}
.foot79 .o-link{justify-self:center}
.choices79{display:grid;gap:13px;margin:21px 0 12px}
.notice79{margin:20px 0 10px;padding:20px;font-size:18px}
.notice79 p{margin-top:10px;font-size:15px}
.stages79{margin:14px 0}
.step79{position:relative}
.step79:not(:last-child)::after,.step79:not(:first-child)::before{position:absolute;content:'';top:0;bottom:50%;width:3px;left:23px;background:${DIM}}
.step79:not(:last-child)::after{top:50%;bottom:0}
.step79 .item79{position:relative;z-index:1;padding-left:8px;min-height:50px;gap:12px}
.step79 .card79{padding-left:6px;margin-block:7px}
.dot79,.course79 .icon79{border-radius:50%;width:33px;height:33px;font-size:14px}
.step79 strong{font-size:15px}
.step79 .chosen79 strong{font-size:17px}
.page79 .search79{padding:0 12px;height:49px;border:2px solid;border-radius:15px;background:${T_GR};margin:0 0 23px}
.search79:focus-within{box-shadow:0 0 0 3px ${AZ}}
.search79 input{flex:1;min-width:0;width:100%;background:transparent;font:inherit;border:0;color:inherit;font-size:16px;outline:none}
.search79 input::placeholder{color:${MUT}}
.search79 input::-webkit-search-cancel-button{display:none}
.search79 button{display:grid;place-items:center;width:34px;height:42px}
.cluster79{margin:0 0 22px}
.category79{padding:10px 12px;border:2px solid;border-radius:15px;min-height:46px;width:100%;font-size:16px}
.subject79+.subject79{margin-top:20px}
.subject79 h2{font-size:19px;margin-bottom:6px}
.subject79 .item79{padding-left:30px}
.train79{margin-bottom:26px;padding-bottom:22px;border-bottom:2px solid ${SEP}}
.reserve79{margin:8px auto 16px}
.slide79{display:block;background:${T_LILLA};border:2.3px solid;border-radius:18px;box-shadow:3px 3px;padding:18px;margin:24px 3px 30px 0}
.slide79 input{width:100%;height:40px;margin:6px 0;accent-color:${INK};cursor:pointer}
.reserve79 strong{font-size:21px}
.split79{display:flex;border:2px solid;border-radius:14px;background:${MENTA};margin:14px 0;overflow:hidden}
.split79 b{flex:1;display:grid;place-items:center;padding:11px 3px;min-width:70px;font-size:17px}
.split79 b:first-child{background:${AZ};border-right:2px solid;flex:none;max-width:calc(100% - 70px)}
.result79{border-top:2px solid ${SEP};padding-top:19px;margin:22px 0 27px;font-size:17px}
.result79 output{font-weight:800}
.tablet79{display:none}
@media(max-width:370px){
 .page79{--side79:14px}
 .page79 h1{font-size:26px}
 .page79 h1.long79{font-size:23px}
 .page79 .title79 button{font-size:23px}
 .head79 .o-pill{font-size:12px}
 .hello79 h1{font-size:31px}
 .hello79 img{bottom:-46px}
 .hello79 .stats79{transform:scale(.88);transform-origin:top right}
 .item79.card79{padding:10px}
 .item79 strong{font-size:15px}
 .item79.focus79 strong{font-size:16px}
 .split79 b{font-size:14px}
 .page79 .o-home-actions,.train79 .o-home-actions{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
}
@media(min-width:600px){
 .page79{--side79:26px}
 .page79 .body79{margin-inline:0;padding:24px var(--side79) 28px}
 .page79 .hello79{min-height:calc(var(--otop) + 182px);padding-top:calc(var(--otop) + 24px)}
 .hello79 h1{font-size:40px}
 .hello79 img{bottom:-52px;right:26px}
 .page79 h1{max-width:61%}
 .page79 .all79{margin-top:19px}
 .o-main .page79 .foot79{padding-bottom:max(18px,env(safe-area-inset-bottom))}
}
@media(min-width:680px){
 .page79 .tablet79{display:block}
 .page79 .mobile79{display:none}
 .page79 .directory79{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:18px}
 .step79 strong{font-size:16.5px}
 .subject79 .small79,.course79 .item79{min-height:62px}
}
@media(min-width:600px) and (max-width:999px){
 .o-main .o-rail{border-radius:27px;top:calc(var(--otop) + 6px);bottom:auto;left:10px;max-height:calc(100% - var(--otop) - 25px);width:73px;padding:6px;gap:4px;scrollbar-width:none}
 .o-main .o-rail .o-rtab{height:clamp(54px,8vh,82px);font-size:11.5px}
}
@media(min-width:960px){
 .page79 .columns79{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:35px}
 .page79 .columns79 .extras79{padding-top:4px}
 .page79 .o-home-actions{grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}
 .page79 .extras79 .o-home-news{margin-inline:0}
}
@media(max-height:500px){
 .page79 .head79{min-height:127px}
 .page79 .head79 h1{margin-top:7px}
 .page79 .foot79{padding-block:7px;gap:0}
 .page79 .foot79 .o-link{padding-block:6px}
}
.intro79{padding-bottom:24px}
.question79{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;min-height:170px;border-bottom:2px solid ${SEP};padding:12px 0}
.question79 img{max-width:43%;flex:none}
.question79 h1{font-size:clamp(24px,7vw,32px);line-height:1.04;font-weight:800;letter-spacing:-.02em;margin-top:22px;max-width:220px}
.question79 .o-pill{font-size:13px;padding:4px 8px;white-space:normal}
.intro79 p{font-size:17px;line-height:1.4;margin:0 0 24px}
.intro79 .o-btn{margin-top:24px}
.intro79 .o-opt{align-items:center;min-height:60px}
.wacc79{background:${T_MENTA};border:2px solid;border-radius:16px;border-collapse:separate;width:100%;margin-bottom:20px;text-align:right;font-size:15px}
.wacc79 th,.wacc79 td{padding:9px}
.wacc79 th{border-bottom:2px solid}
.wacc79 :is(td,th):first-child{text-align:left}
.page79 .meter79+.tablet79{margin-top:16px}
.page79 .head79 .pair79{max-width:100%}
.page79 .head79 h1{max-width:63%}
.page79 .head79 .o-pill{line-height:1.24}
.page79 .hello79 h1{max-width:50%}
.page79 .main79 .item79.focus79+button{border-top:none}
.page79 .extras79{margin-top:5px}
.page79 .stageInfo79 .o-link{margin-block:0}
.page79 .train79 .gap79,.page79 .muted79.center79{margin-top:20px}
@media(min-width:680px){
 .page79 .directory79 .small79{min-height:51px;padding-block:6px}
 .page79 .directory79 .cluster79{margin-bottom:17px}
 .page79 .directory79 .small79 .grow79 small{margin-top:1px}
}
@media(max-width:350px){
 .intro79 .o-pill{font-size:11px}
 .page79 .head79 img{max-width:43%}
 .page79 .head79 .o-pill{max-width:65%;font-size:11px}
 .page79 .title79 small{font-size:12px}
 .hello79 .stats79{right:7px}
}

/* Riserva l'altezza della barra anche quando aumenta la dimensione del testo. */
.page79 .o-tabpad{display:none}
.nav79{flex:none;background:white;height:calc(76px + max(16px,calc(env(safe-area-inset-bottom) - 10px)))}
@media(min-width:600px){.nav79{display:none}}
@media(max-width:599px){
 .o-app.o-main{max-width:none}
 .page79 .body79{padding-bottom:14px}
 .page79 .hello79 h1{max-width:49%}
}
.notice79 .gap79{margin:19px 0}
.intro79 .notice79 p{margin:10px 0 0}
.page79 .head79>img{max-width:40%}
@media(max-height:700px) and (max-width:599px){
 .page79 .hello79{min-height:calc(var(--otop) + 128px)}
 .page79 .hello79 img{bottom:-48px;max-width:52%}
 .page79 .hello79 h1{font-size:28px;margin-bottom:12px}
 .page79 .hello79 h1.long79{font-size:22px}
 .page79 .body79{padding-top:12px}
 .page79 .meter79{margin-bottom:13px}
 .page79 .focus79{margin:13px 0 5px}
 .page79 .all79{margin-block:5px 14px;min-height:47px}
}

.o-app .moreTrain79>.o-pad{padding-inline:0}
.o-app .train79{margin-bottom:20px}
.o-app .train79 .item79{min-height:60px}
.page79 .group79 .item79{min-height:52px;padding-block:6px}
.page79 .group79 .item79 strong{font-size:15px}
.page79 .group79+.o-link{margin-block:8px}
.page79 .group79 .grow79 small{margin-top:2px}
.page79 .group79 .item79 .icon79{width:34px;height:34px}
.page79 .body79:has(.group79) .copy79{margin:12px 0}
.page79 .body79:has(.group79) .meter79{margin-bottom:10px}
.page79 .choices79:has(>button:nth-child(7)){gap:10px}
.page79 .choices79:has(>button:nth-child(7)) .card79{padding-block:8px;min-height:54px}
.o-app .page79 .body79 .o-home-news .o-ntw{height:74px}
@media(min-width:680px) and (max-width:959px){
 .page79 .step79 .item79{padding-block:7px;min-height:48px}
 .page79 .step79 .card79{padding-block:11px}
}

/* Allenati 80 */
.gym80{--ocw:800px}
.h80{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:21px;min-height:calc(var(--otop) + 145px);padding:calc(var(--otop) + 16px) var(--side79) 24px}
.h80>img{position:absolute;bottom:-48px;right:-8px;width:min(56%,230px)}
.page79 .h80 h1{font-size:clamp(35px,10.5vw,43px);margin:0}
.path80{display:flex;align-items:center;gap:8px;max-width:57%;background:#fff;font-size:15px;line-height:1.13;font-weight:800;border:2.4px solid;border-radius:20px;box-shadow:2px 2px;padding:8px 11px 8px 13px;transform:rotate(-2deg)}
.path80 span{min-width:0;overflow-wrap:anywhere}
.gym80 .grid80{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;align-items:start;gap:22px}
.col80{min-width:0}
.piano80{background:white;border:2.5px solid;border-radius:23px;margin-right:4px;padding:16px;box-shadow:4px 4px;position:relative}
.lead80{position:relative;min-height:86px}
.lead80 h2{width:63%;font-size:clamp(24px,6.6vw,29px);line-height:1.04;margin:15px 0 0;text-wrap:balance}
.lead80 .casa80{position:absolute;width:62%;max-width:254px;top:50%;right:-10%;transform:translateY(-49%)}
.tag80{display:inline-block;background:#ffe98f;font-weight:800;font-size:14px;border:2px solid;border-radius:20px;padding:5px 10px;transform:rotate(-2deg)}
.ic80{display:grid;place-items:center;position:absolute;right:4%;top:50%;transform:translateY(-50%) rotate(5deg);width:63px;height:63px;border:2.5px solid;border-radius:19px;box-shadow:3px 3px}
.piano80 p{margin:13px 0 15px;color:#4a4f5a;font-size:16px;line-height:1.3}
.piano80 .o-btn{padding:7px;line-height:1.2}
.quick80{width:100%;margin-top:15px;min-height:43px;display:flex;gap:9px;align-items:center;font-size:16px;font-weight:800;padding:5px 0}
.modes80{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 16px;margin:14px 4px 4px 0}
.modes80 button{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-height:106px;gap:4px;border:2.5px solid;border-radius:19px;box-shadow:4px 4px;padding:12px 14px;line-height:1.14;font-size:14px}
.modes80 button:active,.story80 .offerta80:active{transform:translate(3px,3px);box-shadow:none}
.modes80 strong{font-size:20px;letter-spacing:-.02em}
.modes80 .sym80{display:flex;margin-bottom:8px}
.modes80 .corner80{position:absolute;top:15px;right:14px}
.scores80{margin-top:26px}
.scores80>small{margin:6px 0 10px}
.score80{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 42px;gap:12px;width:100%;align-items:center;min-height:37px;font-size:15px;font-weight:700;line-height:1.13;padding:5px 0}
.score80 b{text-align:right}
.divider80{border-top:2px solid #e3e7ef;margin-top:22px}
.info80,.empty80,.formula80{margin:25px 0 15px;background:#eef1f6;padding:18px;border-radius:18px}
.empty80{display:flex;flex-direction:column;gap:12px}
.info80 p{margin-top:10px;font-size:16px}
.picker80,.search80{position:relative;width:100%;padding:14px 16px;margin:17px 0;display:flex;align-items:center;gap:15px;border-radius:17px;border:2.4px solid;background:#d5e9ff;font-size:17px;line-height:1.3}
.picker80 select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}
.picker80:focus-within{outline:2px solid;outline-offset:3px}
.search80{background:#eef1f6;font-family:inherit;color:inherit;font-weight:600;min-width:0}
.choice80{margin-top:28px}
.choice80>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}
.choice80 button{min-height:46px;font-size:15.5px;font-weight:800;border:2.3px solid;border-radius:14px;text-align:center}
.choice80 button[aria-pressed=true]{box-shadow:2px 2px}
.fold80{border-top:2px solid #e3e7ef;margin-top:18px;padding-bottom:4px}
.fold80 summary{font-size:16px;line-height:1.32;font-weight:800;cursor:pointer;padding:15px 0}
.play80{padding-block:26px 34px;overflow-wrap:anywhere}
.label80{font-size:15px;margin-bottom:25px;font-weight:800}
.ask80{margin:15px 0 22px}
.play80 .o-link{margin-top:15px}
.mesi80,.bill80,.storyTitle80{display:flex;justify-content:space-around;align-items:center;gap:14px;background:#d5e9ff;border:2.5px solid;border-radius:20px;margin:20px 0 24px;padding:18px;position:relative}
.mesi80>div{background:white;border:2px solid;border-radius:13px;width:44%;max-width:145px;padding:10px}
.mesi80 span{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:7px}
.mesi80 i{height:11px;background:#8ec5ff;border:1.6px solid;border-radius:3px}
.mesi80 strong,.bill80 strong{font-size:34px;display:block;text-align:center;line-height:1.1}
.mesi80 small{display:block;font-size:17px}
.tab80{width:100%;border:2.5px solid;border-radius:18px;border-spacing:0;padding:6px 12px;background:#d5e9ff;margin:20px 0;text-align:right;font-size:16px}
.tab80 tr+tr td{border-top:1px solid #1a1a1a42}
.tab80 :is(td,th){padding:11px 2px;font-weight:700}
.tab80 th{font-weight:800}
.tab80 :is(td,th):first-child{text-align:left}
.story80 p,.numero80 p{font-size:18px;line-height:1.32;margin:18px 0 23px;font-weight:700}
.story80 .storyTitle80{justify-content:flex-start;min-height:124px;padding:16px}
.storyTitle80 h1{font-size:24px;line-height:1.05;max-width:52%;font-weight:800}
.storyTitle80 img{position:absolute;right:-9%;width:67%;max-width:290px}
.story80 .offerta80{gap:10px;padding:11px 12px;margin:14px 4px 14px 0;box-shadow:3px 3px;width:calc(100% - 4px);border:2.5px solid;min-height:62px}
.offerta80 b,.result80 b{width:32px;height:32px;display:grid;place-items:center;font-weight:800;border-radius:50%;border:2px solid;flex:none}
.offerta80 strong{flex:1;font-size:17px;font-weight:800}
.offerta80 span{font-size:15px;color:#4a4f5a}
.feedback80 h2{font-size:26px;margin:5px 0 20px}
.feedback80 .o-rich{font-size:17px;line-height:1.42}
.picked80,.sol80,.formula80{padding:12px 16px;border-radius:16px;background:#d3f4e6;margin:14px 0;overflow-wrap:anywhere}
.picked80{background:#ffe3cf}
.formula80{font-size:20px;font-weight:800;line-height:1.35}
.result80{margin:24px 0 30px}
.result80>div{display:flex;align-items:center;gap:10px;font-weight:700}
.result80 strong{margin-left:auto;font-size:18px}
.result80 i{display:block;border:2px solid;border-radius:8px;height:24px;margin-top:11px}
.numero80 label{display:block;margin:27px 0 8px;font-size:18px;font-weight:800}
.numero80 label+div{display:flex;align-items:center;border:2.5px solid;border-radius:15px;padding:6px 12px;gap:8px}
.numero80 input{font-family:inherit;background:white;font-size:27px;font-weight:800;color:inherit;border:none;padding:0;min-width:0;flex:1}
.numero80 b{font-size:15px;color:#4a4f5a}
.numero80 label+div button{height:46px;width:40px;display:grid;place-items:center}
.numero80 small{display:block;margin-top:10px;color:#4a4f5a;font-size:14px}
.keys80{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin:24px 0 4px}
.keys80 button{display:grid;place-items:center;font-size:21px;font-weight:800;border-radius:13px;background:#eef1f6;height:51px}
.keys80 button:last-child{grid-column:span 2}
.keys80 button:active{background:#7ee0b5}
@media(min-width:600px){
 .h80{min-height:calc(var(--otop) + 172px)}
 .h80>img{right:4%;width:252px}
 .piano80{padding:20px 22px}
 .piano80 .lead80 h2{width:100%;font-size:30px}
 .piano80 .lead80{position:static;min-height:0}
 .piano80 .casa80{width:54%;max-width:366px;right:-6%;top:49%}
 .piano80 .ic80{right:12%;width:85px;height:85px}
 .piano80>*{max-width:63%}
 .modes80 button{min-height:88px;padding:12px 23px 12px 61px;gap:5px}
 .modes80 .corner80{top:11px;right:11px}
 .modes80 .sym80{position:absolute;left:17px;top:50%;transform:translateY(-50%)}
 .storyTitle80 img{right:0}
 .offerta80 strong{font-size:18px}
}
@media(min-width:1100px){
 .gym80{--ocw:1050px}
 .gym80 .grid80{grid-template-columns:1fr 1.15fr;gap:36px}
 .gym80 .piano80 .lead80{position:relative}
 .gym80 .piano80>*{max-width:100%}
 .gym80 .piano80 .lead80 h2{width:64%;font-size:27px}
 .gym80 .piano80 .ic80{right:4%;height:60px;width:60px}
 .gym80 .piano80 .casa80{width:63%;right:-10%}
 .gym80 .modes80 button{padding:14px;min-height:112px}
 .gym80 .modes80 .sym80{position:static;transform:none}
}
@media(max-width:370px){
 .h80{min-height:127px;gap:13px}
 .h80>img{bottom:-34px}
 .path80{font-size:13px;max-width:60%;padding-inline:9px}
 .piano80{padding:13px}
 .piano80 .lead80{min-height:75px}
 .piano80 .o-btn{font-size:14px;gap:4px}
 .lead80 h2{font-size:22px}
 .modes80 button{padding:10px 11px;font-size:13px}
 .modes80 strong{font-size:18px}
 .modes80{gap:13px}
 .story80 .offerta80{gap:6px;padding:10px 8px}
 .offerta80 strong{font-size:15px}
 .storyTitle80 h1{font-size:21px}
 .choice80 button,.tab80{font-size:14px}
 .score80{font-size:14px}
}
.gym80 .h80,.gym80 .piano80,.story80 .storyTitle80{overflow:hidden;overflow:clip}
.gym80 .lead80 h2,.score80 span{overflow-wrap:anywhere;hyphens:auto}
@media(max-width:599px){
 .gym80 .h80>img{max-width:min(60vw,220px);bottom:-50px;pointer-events:none}
 .gym80 .h80{padding-block:calc(var(--otop) + 10px) 17px;gap:15px;min-height:calc(var(--otop) + 142px)}
 .gym80 .body79.grid80{padding-top:17px;gap:15px}
 .gym80 .modes80 button{min-height:100px;padding-block:10px}
 .gym80 .modes80 .sym80{margin-bottom:5px}
 .gym80 .quick80{margin-top:9px}
 .gym80 .piano80 p{margin:10px 0 12px}
 .gym80 .lead80 h2{margin-top:11px}
}
@media(max-width:370px){
 .gym80 .h80{min-height:calc(var(--otop) + 130px)}
 .gym80 .h80>img{max-width:56vw;bottom:-38px}
 .gym80 .lead80 h2{font-size:21px}
 .gym80 .lead80 .ic80{right:3%;width:54px;height:54px}
 .gym80 .piano80 .o-btn{font-size:14px}
}
.intro80>img{max-width:49%;pointer-events:none}
.intro80>.o-col:first-of-type{width:63%;max-width:calc(100% - 104px)!important}
.intro80>.o-col:first-of-type h1{font-size:clamp(23px,6.6vw,29px);line-height:1.08;text-wrap:balance}

/* /IT78 */
.o-app{position:fixed;top:0;bottom:0;left:0;right:0;margin:0 auto;max-width:520px;z-index:40;overflow:hidden;background:#fff;color:${INK};
  font-family:'Bricolage Grotesque','Nunito',system-ui,sans-serif;font-size:16px;line-height:1.35;font-weight:600;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;font-variant-numeric:tabular-nums;font-optical-sizing:auto;
  --otop:calc(var(--sat, 0px) + 9px)}
/* iPhone, app installata: sotto l'orologio il sistema sfuma i contenuti per una ventina di punti, quindi testi e pulsanti partono più in basso */
html.fl-ios-app .o-app{--otop:calc(var(--sat, 0px) + 24px)}
/* iPhone, app installata: l'altezza dichiarata è più corta dello schermo (manca in fondo una fascia alta quanto la barra di stato).
   ordFit() misura lo schermo vero e qui l'app viene stesa fino in fondo, dentro una pagina alta quanto lo schermo. */
html.fl-ord-fit,html.fl-ord-fit body{min-height:var(--ord-h)}
html.fl-ord-fit{overscroll-behavior:none}
html.fl-ord-fit .o-app{position:absolute;bottom:auto;height:var(--ord-h)}
html.fl-ord-fit .fixed.inset-0{bottom:calc(-1 * var(--ord-gap, 0px))!important}
:where(.o-app) *,:where(.o-app) *::before,:where(.o-app) *::after{box-sizing:border-box}
:where(.o-app) h1,:where(.o-app) h2,:where(.o-app) h3,:where(.o-app) p,:where(.o-app) ul{margin:0;padding:0}
:where(.o-app) button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border-radius:0}
:where(.o-app) button:disabled{cursor:default}
:where(.o-app) img{display:block;max-width:none;-webkit-user-drag:none;user-select:none;-webkit-user-select:none;pointer-events:none}
html .o-app button:focus-visible,html .o-app input:focus-visible,html .o-app textarea:focus-visible{outline:3px solid ${INK};outline-offset:2px}
html.fl-fig .o-app button:active:not(:disabled){transform:none}
.o-mono{font-family:'IBM Plex Mono',ui-monospace,Menlo,monospace!important}
.o-scr{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff}
.o-scroll{flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;scrollbar-width:none}
.o-scroll::-webkit-scrollbar{display:none}
.o-top{padding-top:var(--otop)}
.o-pad{padding-left:20px;padding-right:20px}
.o-foot{flex:none;padding:12px 20px max(22px,calc(env(safe-area-inset-bottom) + 6px));background:#fff}
.o-h1{font-size:42px;line-height:42px;font-weight:800;letter-spacing:-.02em}
.o-h1m{font-size:34px;line-height:36px;font-weight:800;letter-spacing:-.02em}
.o-h2{font-size:20px;line-height:24px;font-weight:800}
.o-big{font-size:28px;line-height:32px;font-weight:800;letter-spacing:-.02em}
.o-q{font-size:26px;line-height:30px;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
.o-body{font-size:15px;line-height:22px;font-weight:600;text-wrap:pretty}
.o-t{font-size:16px;line-height:20px;font-weight:700}
.o-s{font-size:13px;line-height:18px;font-weight:600;color:${MUT}}
.o-lab{font-size:14px;line-height:20px;font-weight:700;color:${MUT}}
.o-mut{color:${MUT}}
.o-link{display:inline-block;padding:10px 6px;font-size:15px;line-height:20px;font-weight:800;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}
.o-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;padding:6px 18px;background:${AZ};border:2.5px solid ${INK};border-radius:16px;box-shadow:3px 3px 0 ${INK};
  font-size:17px;line-height:22px;font-weight:800;color:${INK};text-align:center;transition:transform .06s ease,box-shadow .06s ease}
html.fl-fig .o-app .o-btn:active:not(:disabled){transform:translate(3px,3px);box-shadow:0 0 0 ${INK}}
.o-btn.lg{min-height:56px;box-shadow:4px 4px 0 ${INK}}
.o-btn.sm{min-height:48px;border-radius:14px;font-size:16px}
.o-btn.ink{background:${INK};color:#fff;box-shadow:none}
.o-btn.flat{box-shadow:none}
.o-btn:disabled{background:${T_GR};border-color:${DIM};color:${DIMT};box-shadow:none}
.o-ib{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid ${INK};border-radius:14px;color:${INK}}
.o-ib.lg{width:56px;height:56px;border-width:2.5px;border-radius:16px}
.o-pill{display:inline-block;padding:5px 12px;background:#fff;border:2px solid ${INK};border-radius:999px;box-shadow:2px 2px 0 ${INK};transform:rotate(-3deg);font-size:14px;line-height:18px;font-weight:800;white-space:nowrap;color:${INK}}
.o-tag{display:inline-flex;align-items:center;padding:1px 9px;background:${GIALLO};border:2px solid ${INK};border-radius:999px;font-size:12px;line-height:16px;font-weight:800;white-space:nowrap}
.o-card{background:#fff;border:2.5px solid ${INK};border-radius:28px;box-shadow:5px 5px 0 ${INK};padding:20px}
.o-card.s{border-radius:24px;box-shadow:4px 4px 0 ${INK}}
.o-tiles{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.o-tile{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-height:150px;padding:12px;border:2.5px solid ${INK};border-radius:20px;box-shadow:4px 4px 0 ${INK};color:${INK};text-align:left;transition:transform .06s ease,box-shadow .06s ease}
html.fl-fig .o-app .o-tile:active:not(:disabled){transform:translate(3px,3px);box-shadow:1px 1px 0 ${INK}}
.o-hero{flex:1 1 0;min-height:300px;position:relative;display:flex;flex-direction:column;align-items:center}
.o-hero-c{position:relative;flex:none;width:min(288px,70vw);aspect-ratio:1;margin-top:auto;margin-bottom:-8px;background:#fff;border:2.5px solid ${INK};border-radius:50%;box-shadow:5px 5px 0 ${INK};display:flex;align-items:flex-end;justify-content:center}
.o-hero-p{position:absolute;left:min(-22px,calc(20.95% - 79.2px));top:clamp(-12px,calc(28.57% - 58px),20px)}
@supports (width:1cqh){.o-hero{min-height:190px;container-type:size}.o-hero-c{width:min(288px,70vw,calc(100cqh - 70px))}}
/* Impara: la lezione corrente è una tappa della stessa lista. */
.o-home-head{gap:12px;margin:-6px 0 12px}
.o-home-head .o-link{flex:none;margin-right:-6px}
.o-home-unit{gap:12px;min-height:46px;width:100%;padding:8px 12px;border-radius:14px;background:${T_GR};font-weight:800;line-height:20px}
.o-home-list{margin-top:7px}
.o-home-track{position:relative;display:flow-root}
.o-home-track:not(:last-of-type)::after,.o-home-track:not(:first-child)::before{content:'';position:absolute;left:23px;width:3px;height:50%;background:${DIM};pointer-events:none}
.o-home-track::before{top:0}
.o-home-track::after{bottom:0}
.o-home-track.passed::after,.o-home-track.passed + .o-home-track::before{background:${INK}}
.o-home-step{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:51px;padding:6px 5px 6px 7px}
.o-home-node{position:relative;z-index:1;flex:none;display:flex;align-items:center;justify-content:center;width:36px}
.o-home-dot{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border:2.5px solid ${INK};border-radius:50%;background:#fff;font-size:15px;font-weight:800;color:${MUT}}
.o-home-step.had .o-home-dot{background:${MENTA};color:${INK}}
.o-home-step.had .o-t{color:${MUT}}
.o-home-step > .o-s{flex:none;max-width:30%;text-align:right}
.o-home-step.current{width:calc(100% + 14px);margin:2px -7px;min-height:66px;padding:9px 16px 9px 12px;background:${T_AZ};border:2.5px solid ${INK};border-radius:18px;box-shadow:3px 3px 0 ${INK};z-index:1}
.o-home-step.current .o-home-dot{width:36px;height:36px;background:${AZ};box-shadow:2px 2px 0 ${INK};color:${INK}}
.o-home-step.current .o-t{font-size:17px;font-weight:800}
.o-home-step.current .o-s{color:${INK}}
.o-home-step .o-t,.o-home-unit .o-grow,.o-home-head .o-h2{overflow-wrap:anywhere}
.o-home-today{border-top:2px solid ${SEP};margin-top:7px;padding-top:18px}
.o-home-actions{margin-top:15px;gap:12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.o-home-actions .o-btn{padding:6px 4px;gap:7px;font-size:clamp(13px,3.8vw,15px);line-height:18px;text-align:center}
.o-home-news{display:flow-root;margin:10px -20px 0}
.o-sheet{position:relative;background:#fff;border:2.5px solid ${INK};border-bottom:0;border-radius:32px 32px 0 0;margin:0 -3px;padding:20px 23px 0}
.o-row{display:flex;align-items:center;gap:14px;width:100%;min-height:66px;padding:8px 0;border-bottom:2px solid ${SEP}}
.o-row.last,.o-row:last-child{border-bottom:0}
.o-ibox{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid ${INK};border-radius:14px;font-size:20px;line-height:1;font-weight:800;overflow:hidden}
.o-grow{flex:1 1 0;min-width:0}
.o-col{display:flex;flex-direction:column}
.o-rowf{display:flex;align-items:center}
.o-bar{height:12px;border:2px solid ${INK};border-radius:99px;background:#fff;overflow:hidden}
.o-bar>i{display:block;height:100%;background:${AZ};border-right:2px solid ${INK}}
.o-seg{flex:1 1 0;min-width:0;display:grid;gap:6px}
.o-seg>i{height:10px;background:#fff;border:2px solid ${INK};border-radius:99px}
.o-seg>i.d{background:${INK}}
.o-seg>i.c{background:${AZ}}
.o-opt{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:9px 12px;background:#fff;border:2.5px solid ${INK};border-radius:18px;color:${INK}}
.o-opt>.l{width:36px;height:36px;flex:none;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid ${INK};border-radius:11px;font-size:15px;line-height:1;font-weight:800}
.o-opt>.x{flex:1 1 0;min-width:0;font-size:16px;line-height:22px;font-weight:700;overflow-wrap:anywhere}
.o-opt.num>.x{font-size:20px;line-height:24px;font-weight:800}
.o-opt .n{flex:none;font-size:13px;line-height:18px;font-weight:700}
.o-opt.sel{background:${T_AZ}}
.o-opt.sel>.l,.o-opt.ok>.l,.o-opt.ko>.l{background:${INK};color:#fff}
.o-opt.ok{background:${MENTA}}
.o-opt.ko{background:${ROSA}}
.o-opt.dim{border-color:${DIM};color:${DIMT}}
.o-opt.dim>.l{border-color:${DIM}}
.o-test .o-opt.sel{background:${T_MENTA}}
.o-duel .o-opt.sel{background:${T_PESCA}}
.o-tabs{position:absolute;left:16px;right:16px;bottom:max(16px,calc(env(safe-area-inset-bottom) - 10px));height:64px;padding:6px;display:flex;gap:2px;background:${INK};border-radius:24px;z-index:6}
.o-tab{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:18px;font-size:11px;line-height:14px;font-weight:700;color:#fff;text-align:center}
.o-tab.on{font-weight:800;color:${INK}}
.o-tabpad{height:calc(64px + max(16px,calc(env(safe-area-inset-bottom) - 10px)) + 20px)}
.o-note{padding:12px 16px;background:${T_GR};border-radius:16px;font-size:15px;line-height:21px;font-weight:700}
.o-deep{margin-top:18px;background:${T_LILLA};border:2.5px solid ${INK};border-radius:18px;overflow:hidden}
.o-chip{flex:none;display:inline-flex;align-items:center;height:36px;padding:0 14px;background:#fff;border:2px solid ${INK};border-radius:999px;font-size:14px;line-height:18px;font-weight:800;white-space:nowrap}
.o-chip.on{background:${INK};color:#fff}
.o-rich{font-size:16px;line-height:25px;font-weight:500;color:${INK};overflow-wrap:anywhere}
html .o-app .o-rich .fl-rich{line-height:inherit}
html .o-app .o-rich .fl-p{margin:0 0 4px}
html .o-app .o-rich .fl-li{margin:0 0 6px;padding-left:1.15em;text-indent:-1.15em}
html .o-app .o-rich .fl-strong{font-weight:800;color:${INK};background:${T_AZ};padding:0 3px;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
html .o-app .o-rich .fl-tex-d{display:block;margin:10px 0;padding:12px 10px;background:${T_BG};border:2px solid ${INK};border-radius:14px;box-shadow:none;font-size:1.02em;overflow-x:auto;overflow-y:hidden;text-align:center}
html .o-app .o-rich .fl-table-wrap{margin:10px 0;border:2px solid ${INK};border-radius:14px;overflow-x:auto;box-shadow:none}
html .o-app .o-rich .fl-table{width:100%;border-collapse:collapse;font-size:13.5px;line-height:18px;font-weight:600}
html .o-app .o-rich .fl-table th{background:${AZ};text-align:left;padding:8px 10px;font-weight:800;white-space:nowrap}
html .o-app .o-rich .fl-table td{padding:7px 10px;border-top:2px solid ${SEP};white-space:nowrap}
html .o-app .o-rich .fl-table .fl-cw{white-space:normal;min-width:132px}
html .o-app .o-rich .fl-table.fl-t4{font-size:13px}
html .o-app .o-rich .fl-table.fl-t4 th,html .o-app .o-rich .fl-table.fl-t4 td{padding-left:7px;padding-right:7px}
html .o-app .o-rich .fl-table.fl-t4 th:first-child,html .o-app .o-rich .fl-table.fl-t4 td:first-child{padding-left:10px}
html .o-app .o-coach button{text-align:center}
html .o-app .o-coach div[style*="position: fixed"]{bottom:calc(max(92px, env(safe-area-inset-bottom) + 66px) - var(--ord-gap, 0px))!important}
.o-rich.sm{font-size:15px;line-height:22px;font-weight:600}
.o-rich.q{font-size:17px;line-height:25px;font-weight:700}
.o-ovl{position:absolute;inset:0;z-index:41;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(26,26,26,.45)}
.o-bs{position:relative;max-height:92%;display:flex;flex-direction:column;border:2.5px solid ${INK};border-bottom:0;border-radius:28px 28px 0 0;margin:0 -3px;padding:18px 23px max(20px,calc(env(safe-area-inset-bottom) + 6px));background:#fff}
.o-toast{position:absolute;left:20px;right:20px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:42;padding:12px 16px;background:${INK};color:#fff;border-radius:16px;font-size:15px;line-height:20px;font-weight:700;text-align:center}
.o-inp{width:100%;height:54px;padding:0 16px;background:#fff;border:2.5px solid ${INK};border-radius:16px;font:inherit;font-size:16px;font-weight:700;color:${INK}}
.o-sw{position:relative;width:50px;height:30px;flex:none;border:2px solid ${INK};border-radius:99px;background:#fff;transition:background .15s}
.o-sw>i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:${INK};transition:transform .15s}
.o-sw.on{background:${MENTA}}
.o-sw.on>i{transform:translateX(20px)}
.o-range{-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;padding:0;background:transparent;touch-action:pan-y;cursor:pointer}
.o-range:focus{outline:none}
.o-range::-webkit-slider-runnable-track{box-sizing:border-box;height:14px;background:linear-gradient(to right,${AZ} var(--p,0%),#fff var(--p,0%));border:2.5px solid ${INK};border-radius:999px}
.o-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;box-sizing:border-box;width:38px;height:38px;margin-top:-14.5px;background:#fff;border:2.5px solid ${INK};border-radius:50%;box-shadow:2px 2px 0 ${INK}}
.o-range::-moz-range-track{box-sizing:border-box;height:14px;background:linear-gradient(to right,${AZ} var(--p,0%),#fff var(--p,0%));border:2.5px solid ${INK};border-radius:999px}
.o-range::-moz-range-thumb{box-sizing:border-box;width:38px;height:38px;background:#fff;border:2.5px solid ${INK};border-radius:50%;box-shadow:2px 2px 0 ${INK}}
.o-range:disabled{opacity:.55}
.o-stepb{width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;background:#fff;border:2.5px solid ${INK};border-radius:50%;color:${INK}}
.o-stepb:disabled{border-color:${DIM};color:${DIM}}
.o-bign{font-size:44px;line-height:50px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.o-keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.o-key{height:48px;display:flex;align-items:center;justify-content:center;background:#fff;border:2.5px solid ${INK};border-radius:14px;font-size:22px;line-height:1;font-weight:800;color:${INK}}
.o-key:active{background:${T_AZ}}
.o-numd{display:flex;align-items:baseline;justify-content:center;gap:8px;min-height:60px;padding:8px 16px;background:${T_BG};border:2.5px solid ${INK};border-radius:16px;font-size:34px;line-height:40px;font-weight:800;font-variant-numeric:tabular-nums}
.o-bucket{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:6px;min-height:136px;padding:10px;background:#fff;border:2.5px solid ${INK};border-radius:20px;box-shadow:4px 4px 0 ${INK};color:${INK};transition:background .15s}
.o-bucket.ok{background:${MENTA}}
.o-bucket.ko{background:${ROSA}}
.o-bucket:disabled{box-shadow:none}
.o-chip2{display:block;padding:5px 9px;background:${T_GR};border-radius:10px;font-size:13px;line-height:17px;font-weight:700;text-align:left;overflow-wrap:anywhere;-webkit-hyphens:auto;hyphens:auto;hyphenate-limit-chars:7 3 3}
.o-goal{display:flex;align-items:center;gap:12px;padding:12px 14px;background:${T_GIALLO};border:2.5px solid ${INK};border-radius:18px}
.o-goal.ok{background:${MENTA}}
.o-term{text-decoration:underline dotted ${INK};text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer}
.o-fig{display:flex;flex-direction:column;gap:14px;margin:16px 0;padding:14px 16px 16px;background:#fff;border:2.5px solid ${INK};border-radius:20px;box-shadow:4px 4px 0 ${INK}}
.o-figbar{display:flex;height:24px;min-width:26px;border:2.5px solid ${INK};border-radius:99px;overflow:hidden;transition:width .75s cubic-bezier(.2,.8,.2,1)}
.o-bub{position:relative;margin-bottom:22px;padding:9px 13px;background:#fff;border:2.5px solid ${INK};border-radius:16px 16px 16px 4px;font-size:15px;line-height:19px;font-weight:700}
@keyframes oShake{0%,100%{transform:none}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.o-shake{animation:oShake .36s ease-in-out}
@keyframes oIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes oUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes oFade{from{opacity:0}to{opacity:1}}
@keyframes oPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06);opacity:1}100%{transform:scale(1)}}
.o-in{animation:oIn .22s ease-out both}
.o-up{animation:oUp .26s cubic-bezier(.22,1,.36,1) both}
.o-fade{animation:oFade .2s ease-out both}
.o-pop{animation:oPop .32s cubic-bezier(.22,1,.36,1) both}
.o-ntw{position:relative;z-index:1;flex:none;height:64px;margin:12px 0;overflow:hidden}
.o-nt{position:absolute;left:-14px;right:-14px;top:9px;height:42px;overflow:hidden;background:${GIALLO};border-top:2.5px solid ${INK};border-bottom:2.5px solid ${INK};box-shadow:0 4px 0 ${INK};transform:rotate(-2deg);white-space:nowrap}
.o-nt-run{display:inline-flex;align-items:center;height:100%;animation:oNastro 30s linear infinite;will-change:transform}
.o-nt-g{display:inline-flex;align-items:center;flex:none;padding-left:18px}
.o-nt-chip{flex:none;margin-right:12px;padding:2px 7px;background:${INK};border-radius:6px;color:${GIALLO};font-family:'IBM Plex Mono',ui-monospace,Menlo,monospace;font-size:10px;line-height:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.o-nt-i{display:inline-flex;align-items:center;gap:12px;flex:none;height:37px;padding-right:12px;font-size:15.5px;line-height:20px;font-weight:800;color:${INK};white-space:nowrap}
.o-nt-l{display:inline-flex;align-items:center;gap:4px;font-family:'IBM Plex Mono',ui-monospace,Menlo,monospace;font-size:10px;line-height:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
@keyframes oNastro{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.o-hl{background:linear-gradient(transparent 40%,${GIALLO} 40%,${GIALLO} 93%,transparent 93%);padding:0 4px;margin:0 -4px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.o-rich.art{font-size:17px;line-height:27px;font-weight:500}
.o-art-src{display:flex;align-items:flex-start;gap:10px;padding:11px 0;border-bottom:2px solid ${SEP};color:${INK};text-decoration:none}
.o-art-src:last-of-type{border-bottom:0}
@media (prefers-reduced-motion: reduce){.o-in,.o-up,.o-fade,.o-pop,.o-shake{animation:none}.o-figbar{transition:none}.o-nt{overflow-x:auto}.o-nt-run{animation:none}}
@media (min-width:521px){body{background:#DDE3EC!important}}
/* ---- schermi larghi: l'app guarda la larghezza e cambia forma da sola, anche girando l'iPad o allargando la finestra ----
   fino a 599 px: telefono, com'era. Da 600: iPad, le schede in una colonna di icone a sinistra e il contenuto in una colonna leggibile.
   Da 860: la home in due colonne. Da 1000: computer, la barra laterale con nomi e logo. Da 1100: accanto alla lezione, la scaletta e le parole della pagina.
   Valgono solo per l'app aperta (.o-main): il benvenuto resta una colonna da telefono al centro. */
.o-rail,.o-laside{display:none}
.o-lesson{position:absolute;inset:0}
@media (min-width:600px){
.o-app.o-main{max-width:none;--rail:92px}
.o-main .o-layer{left:var(--rail)!important}
.o-main .o-tabs{display:none}
.o-main .o-tabpad{height:32px}
.o-rail{display:flex;flex-direction:column;gap:6px;position:absolute;left:0;top:0;bottom:0;width:var(--rail);padding:calc(var(--otop) + 4px) 10px 16px;background:${INK};z-index:7;overflow-y:auto}
.o-rtab{flex:none;height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:18px;font-size:11px;line-height:14px;font-weight:700;color:#fff;text-align:center}
.o-rtab.on{font-weight:800;color:${INK}}
.o-rail-logo,.o-rail-keys{display:none}
.o-main .o-scroll>*{width:100%;max-width:var(--ocw,760px);margin-left:auto;margin-right:auto}
.o-main .o-scr>.o-top,.o-main .o-scr>.o-foot{padding-left:max(20px,calc((100% - var(--ocw,760px))/2 + 20px));padding-right:max(20px,calc((100% - var(--ocw,760px))/2 + 20px))}
.o-main .o-bs{width:100%;max-width:620px;margin-left:auto;margin-right:auto}
}
@media (min-width:860px){
.o-main .o-wide{--ocw:1120px}
.o-home-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:0 40px;align-items:start}
.o-home-b .o-home-today{border-top:0;margin-top:-6px;padding-top:0}
.o-home-b .o-home-news{margin:10px 0 0}
}
@media (min-width:1000px){
.o-app.o-main{--rail:236px}
.o-rail{padding:calc(var(--otop) + 14px) 16px 18px}
.o-rtab{flex-direction:row;justify-content:flex-start;gap:12px;height:52px;padding:0 16px;font-size:16px;line-height:20px}
.o-rail-logo{display:flex;align-items:center;gap:10px;margin:0 4px 18px;color:#fff;font-size:24px;line-height:28px;font-weight:800;letter-spacing:-.02em}
.o-rail-logo img{width:40px;height:40px;border-radius:11px}
}
@media (min-width:1000px) and (hover:hover) and (pointer:fine){.o-rail-keys{display:block;margin-top:auto;padding:12px 14px;border:2px solid #3A3A3A;border-radius:16px;color:#C9D0DC;font-size:13px;line-height:19px;font-weight:600}}
@media (min-width:1100px){
.o-main .o-lesson>.o-scr{right:330px}
.o-main .o-laside{display:flex;flex-direction:column;gap:10px;position:absolute;top:0;right:0;bottom:0;width:330px;overflow-y:auto;padding:calc(var(--otop) + 18px) 22px 24px;background:${T_BG};border-left:2.5px solid ${INK}}
}
.o-laside-step{display:flex;align-items:center;gap:10px;min-height:40px;font-size:15px;line-height:19px;font-weight:700}
.o-laside-step .o-home-dot{width:28px;height:28px;font-size:13px}
.o-laside-step.is-had .o-home-dot{background:${MENTA};color:${INK}}
.o-laside-step.is-now{margin:2px -10px;padding:6px 10px;background:${T_AZ};border:2px solid ${INK};border-radius:14px;font-weight:800}
.o-laside-step.is-now .o-home-dot{background:${AZ};color:${INK};box-shadow:2px 2px 0 ${INK}}
.o-laside-word{padding:11px 13px;background:#fff;border:2px solid ${INK};border-radius:14px;font-size:14px;line-height:19px;font-weight:500}
@media (hover:hover) and (pointer:fine){.o-main button{cursor:pointer}.o-main .o-opt:not([disabled]):not(.sel):not(.ok):not(.ko):hover{background:${T_BG}}}
`;
function ordInjectCss() {
  if (typeof document === 'undefined') return;
  let st = document.getElementById('ord-css');
  if (!st) { st = document.createElement('style'); st.id = 'ord-css'; document.head.appendChild(st); }
  if (st.textContent !== ORD_CSS) st.textContent = ORD_CSS;
  if (!document.getElementById('ord-font')) {
    const lk = document.createElement('link'); lk.id = 'ord-font'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@500;600;700&family=Nunito:wght@900&display=swap';
    document.head.appendChild(lk);
  }
}

// Misura se in fondo allo schermo resta una fascia scoperta (iPhone, app aperta dalla schermata Home) e in quel caso
// stende l'app sull'altezza vera dello schermo. Una volta trovata la misura resta valida finché l'app è aperta.
let ordFitDone = false;
function ordFit() {
  try {
    if (ordFitDone || typeof document === 'undefined' || !document.body) return;
    if (window.navigator.standalone !== true || window.innerHeight < window.innerWidth) return;
    const p = document.createElement('div'); p.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:1px;visibility:hidden;pointer-events:none';
    document.body.appendChild(p); const h = p.getBoundingClientRect().height; p.remove();
    const full = Math.max(window.screen.height, window.screen.width), gap = Math.round(full - h);
    if (h > 300 && gap > 20 && gap < 110) { const de = document.documentElement; de.style.setProperty('--ord-h', full + 'px'); de.style.setProperty('--ord-gap', gap + 'px'); de.classList.add('fl-ord-fit'); ordFitDone = true; }
  } catch (e) {}
}
function ordFitOff() { try { const de = document.documentElement; de.classList.remove('fl-ord-fit'); de.style.removeProperty('--ord-h'); de.style.removeProperty('--ord-gap'); ordFitDone = false; } catch (e) {} }
function useOrdFit(on = true) {   // on: false per una schermata che vive dentro l'app già aperta (che lo tiene acceso lei)
  useEffect(() => {
    if (!on) return;
    ordFit(); const t1 = setTimeout(ordFit, 250), t2 = setTimeout(ordFit, 1200);
    window.addEventListener('resize', ordFit); window.addEventListener('pageshow', ordFit);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', ordFit); window.removeEventListener('pageshow', ordFit); ordFitOff(); };
  }, []);
}

// ---- memoria locale della nuova grafica (una sola chiave, il resto usa le chiavi storiche dell'app) ----
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
};
const S2_KEY = 'fl2_state';
const S2_DEF = { v: 1, name: '', onboard: null, mis: null, started: [], cur: null, basi: [], expl: { d: '', n: 0 }, tests: {}, ans: {}, duel: { w: 0, l: 0, last: null }, serie: { best: 0, n: 0, last: 0 }, labs: {}, arena: {}, xp: {}, gold: {}, seen: {},
  settings: { goalMin: 10, remind: false, remindAt: '19:30', lang: 'Italiano', examEn: true } };
let s2 = null; const s2subs = new Set();
// dati salvati con una forma sbagliata (versioni vecchie, memoria rovinata): si torna al valore di partenza di quel campo
const sameKind = (a, b) => Array.isArray(a) === Array.isArray(b) && typeof a === typeof b && (a === null) === (b === null);
function s2get() {
  if (!s2) {
    let sv = LS.get(S2_KEY, {}); if (!sv || typeof sv !== 'object' || Array.isArray(sv)) sv = {};
    const clean = {}; for (const k in sv) { if (!(k in S2_DEF) || S2_DEF[k] === null || sameKind(sv[k], S2_DEF[k]) || (S2_DEF[k] === '' && typeof sv[k] === 'string')) clean[k] = sv[k]; }
    if (clean.duel && (typeof clean.duel.w !== 'number' || typeof clean.duel.l !== 'number')) delete clean.duel;
    if (clean.expl && typeof clean.expl.n !== 'number') delete clean.expl;
    // le risposte date (ans): per ogni domanda un elenco di coppie [momento, 0 o 1]. Quello che ha un'altra forma si scarta,
    // così un salvataggio rovinato (o scritto apposta) non blocca il ripasso né le lezioni
    if (clean.ans) { const a = {}; Object.keys(clean.ans).slice(0, 6000).forEach(k => { const v = clean.ans[k]; if (k === '__proto__' || k.length > 90 || !Array.isArray(v)) return;
      const r = v.filter(x => Array.isArray(x) && typeof x[0] === 'number' && isFinite(x[0])).slice(-8).map(x => [x[0], x[1] ? 1 : 0]); if (r.length) a[k] = r; }); clean.ans = a; }
    s2 = Object.assign({}, S2_DEF, clean, { settings: Object.assign({}, S2_DEF.settings, clean.settings || {}) });
  }
  return s2;
}
function s2set(patch) { const cur = s2get(); s2 = Object.assign({}, cur, typeof patch === 'function' ? patch(cur) : patch); LS.set(S2_KEY, s2); s2subs.forEach(f => f()); }
const s2sub = cb => { s2subs.add(cb); return () => s2subs.delete(cb); };
function useS2() { return useSyncExternalStore(s2sub, s2get); }
// ridisegna quando cambiano album o attività (eventi lanciati dalle funzioni storiche dell'app)
function useTick() {
  const [, f] = useState(0);
  useEffect(() => { const h = () => f(x => x + 1); window.addEventListener('fl-album', h); window.addEventListener('fl-activity', h); return () => { window.removeEventListener('fl-album', h); window.removeEventListener('fl-activity', h); }; }, []);
}
// `K` = il kit passato da app.js (dati del curriculum, funzioni dell'album, stato dell'utente). Aggiornato a ogni disegno.
let K = null;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAY = 864e5;
const fmtInt = n => Math.round(n).toLocaleString(LOC);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
