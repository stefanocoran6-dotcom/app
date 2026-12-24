// Le pose di Rally che portano qualcosa (bandana, cuffie, tocco, corona, maschera) avevano ancora il contorno nero.
// Qui Rally resta identico: dal suo file in rally/ si tolgono solo gli accessori vecchi e al loro posto, nello stesso gruppo, vanno quelli disegnati come lui.
//   node accessori.mjs   → scrive le otto pose in dev/v82/rally/ (build.mjs le mette sopra a quelle di prima)
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {C,bandana} from '../../sito/costumi1.js';
import {T,el,rr,p,tr,vol,su,tondo,dentro,fresco} from '../../sito/mano.js';
const QUI=new URL('./',import.meta.url).pathname,DA=QUI+'../../../../../rally/',A=QUI+'../../../rally/';mkdirSync(A,{recursive:true});
const TESTA='M80 16C111 16 129 34 129 58C129 80 111 95 80 95C49 95 31 80 31 58C31 34 49 16 80 16Z',BUSTO='M80 82C107 82 123 99 123 118C123 135 105 145 80 145C55 145 37 135 37 118C37 99 53 82 80 82Z',PELLE='#A9570C';
const fascia=()=>bandana(tr('M30 35Q80 7 130 35','#fff',4.6)),cuffie=()=>C.cuffie,tocco=()=>C.laureato.slice(0,C.laureato.lastIndexOf('<g transform="translate(24 121)'));
const corona=()=>{const i=C.re.indexOf('M-34 192V58H31');return C.re.slice(0,C.re.lastIndexOf('<clipPath',i))};
const cravatta=()=>{const sx='M61 83L54 98L69 108L80 97Z',dx='M99 83L106 98L91 108L80 97Z',k='M75.500 104L70 123L80 134L90 123L84.500 104Z';
  return su(k,BUSTO,PELLE,2.6,2,.4)+vol(k,'corallo',{luce:[2.6,1.6]})+su(sx+dx,BUSTO,PELLE,2,2.4,.35)+vol(sx,'bianco',{luce:[2,2.2]})+vol(dx,'bianco',{luce:[2.6,2.2]})+su(TESTA,sx+dx,'bianco',1.5,4.5,.6)+vol(tondo([[73,97],[87,97],[84.5,107],[75.5,107]],2.6),'corallo',{luce:[2,1.8]})};
const mantello=t=>vol(tondo([[48,86],[112,86],[143,167],[80,177],[17,167]],[4,4,9,60,9]),t,{luce:[7,-3],poi:tr('M52 112L41 170M108 112L119 170M66 140L62 176M94 140L98 176',T[t][1],4)});
// la maschera ha due buchi per gli occhi (girati al contrario, così restano aperti)
const maschera=()=>{const d='M35 36Q80 20 125 36Q131 47 123 58Q104 66 88 58Q80 53 72 58Q56 66 37 58Q29 47 35 36ZM50 46a12.500 10.500 0 1 0 25 0a12.500 10.500 0 1 0 -25 0ZM85 46a12.500 10.500 0 1 0 25 0a12.500 10.500 0 1 0 -25 0Z';
  return vol('M36 42C26 38 18 40 9 33Q6 44 15 49C23 53 31 50 38 50Z','azzurro',{luce:[2,3]})+vol('M37 48C30 53 23 61 22 71Q32 71 37 64C41 59 42 55 41 51Z','azzurro',{luce:[2,2]})+su(d,TESTA,PELLE,1,4,.35)+vol(d,'azzurro',{luce:[2.6,3.4],lampo:[52,31.5,9,1.8,-9]})+vol(el(36,47,6.500,7.500),'azzurro',{luce:[2,2]})};
const stemma=()=>su(el(80,113,14.5),BUSTO,PELLE,2.4,2.4,.35)+vol(el(80,113,14.5),'oro',{luce:[2.8,2.8],lampo:[73,104.5,3.4,1.6,-34]})+tr('M74.500 119L85.500 107',T.oro[3],3)+[[75.2,108.4],[84.8,117.6]].map(([x,y])=>tr(el(x,y,2.5),T.oro[3],2.6)).join('');
const POSE={
 allena:[[/<path d="M34 30 Q80 14[^>]*\/><path d="M34 36 L18 46[^>]*\/>/,fascia]],
 allena2:[[/<path d="M34 30 Q80 14[^>]*\/><path d="M34 36 L18 46[^>]*\/>/,fascia]],
 coach:[[/<path d="M34 50 Q36 4 80 4[^>]*\/><rect x="24"[^>]*\/><rect x="122"[^>]*\/><path d="M30 60 Q34 82[^>]*\/><circle cx="60" cy="80"[^>]*\/>/,cuffie],[/<path d="M66 84 L80 92[^>]*\/><path d="M76 93h8[^>]*\/>/,cravatta]],
 coach2:[[/<path d="M34 50 Q36 4 80 4[^>]*\/><rect x="24"[^>]*\/><rect x="122"[^>]*\/><path d="M30 60 Q34 82[^>]*\/><circle cx="60" cy="80"[^>]*\/>/,cuffie]],
 'festa-grad':[[/<path d="M30 14 L80 -4[^>]*\/><rect x="58" y="16"[^>]*\/><path d="M118 18 V40"[^>]*\/><circle cx="118" cy="42"[^>]*\/>/,tocco]],
 re:[[/<path d="M50 18 L54 -8[^>]*\/><rect x="48" y="14"[^>]*\/>(<circle[^>]*\/>){3}/,corona],[/<path d="M48 86 Q80 98 112 86 L142 168[^>]*\/><path d="M48 86[^>]*\/><g fill="#1A1A1A">(<circle[^>]*\/>){3}<\/g>/,()=>mantello('vino')]],
 re2:[[/<path d="M50 18 L54 -8[^>]*\/><rect x="48" y="14"[^>]*\/>(<circle[^>]*\/>){3}/,corona]],
 sfida:[[/<path fill-rule="evenodd" d="M38 36[^>]*\/><path d="M38 40 L22 32[^>]*\/>/,maschera],[/<circle cx="80" cy="112" r="13"[^>]*\/><text[^>]*>%<\/text>/,stemma],[/<path d="M50 86 Q80 96 110 86 L140 170[^>]*\/><path d="M60 110 L48 168[^>]*\/>/,()=>mantello('corallo')]]};
for(const n in POSE){let s=readFileSync(DA+n+'.svg','utf8');for(const[r,f]of POSE[n]){if(!r.test(s))throw Error(n+': non trovo '+r);s=s.replace(r,()=>fresco(f()))}
  if(/#1A0F08" stroke-width="2|<text/.test(s))throw Error(n+': è rimasto un accessorio vecchio');writeFileSync(A+n+'.svg',s);console.log(n,(s.length/1024).toFixed(1)+' KB')}
