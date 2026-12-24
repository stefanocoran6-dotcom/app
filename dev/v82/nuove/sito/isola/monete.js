// Le monete. La forma e il colore dicono la materia, il metallo dice il livello, il disegno dice il capitolo.
import {OGG} from '../oggetti.js';
const B='#191b21',P=(a,r)=>[Math.sin(a)*r,-Math.cos(a)*r];
const giro=(f,n=72)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=P(a,f(a));d+=`${i?'L':'M'}${q[0].toFixed(3)} ${q[1].toFixed(3)}`}return d+'Z'};
// una forma per materia: per ora c'è la prima, la moneta battuta a mano e mai del tutto tonda
export const FORME=[giro(a=>.97+.030*Math.sin(a*2+.6)+.022*Math.sin(a*3+1.9))];
export const METALLI=[{n:'rame',a:'#ffc39b',b:'#d07a45',c:'#7a3a17',d:'#6e2f10',l:'#ffcba4'},{n:'argento',a:'#f7faff',b:'#b9c5d6',c:'#5d6b80',d:'#4d5b73',l:'#f5f9ff'},{n:'oro',a:'#ffe680',b:'#efae1c',c:'#8a5a04',d:'#7d4b02',l:'#ffe88a'},{n:'smeraldo',a:'#9af0cf',b:'#1fa57b',c:'#0b5a41',d:'#07432f',l:'#a6f5d6'}];
const SMALTI=['#ffda48'];
let U=0;
const guscio=(d,px,k,st='')=>`<svg viewBox="-1.12 -1.12 2.24 2.34" width="${px}" height="${Math.round(px*2.34/2.24)}" aria-hidden="true" class="mo ${st}">${k}</svg>`;
// nitido: quanto è già uscito il disegno sotto il maglio, da 0 a 1
export function moneta({materia=0,metallo=0,disegno,px=48,nitido=1,classe=''}){
  const M=METALLI[metallo],d=FORME[materia],id='mo'+(U++),[v,s]=OGG[disegno],[w,h]=v.split(' ').map(Number),k=1.0/Math.max(w*.9,h);
  return guscio(d,px,`<path d="${d}" fill="${M.c}" transform="translate(0 .085)" stroke="${B}" stroke-width=".075" stroke-linejoin="round"/><path d="${d}" fill="${M.b}" stroke="${B}" stroke-width=".075" stroke-linejoin="round"/><path d="${d}" fill="${M.a}" transform="translate(-.02 -.025) scale(.93)"/><path d="${d}" fill="${M.b}" transform="scale(.86)"/>
  <path d="${d}" fill="${nitido<1?M.a:SMALTI[materia]}" stroke="${B}" stroke-width=".062" stroke-linejoin="round" transform="scale(.76)"/><clipPath id="${id}"><path d="${d}" transform="scale(.735)"/></clipPath><g clip-path="url(#${id})"><path d="M-1.1 .5L.5-1.1L.86-1.1L-1.1 .86Z" fill="#fff" opacity=".3"/></g>
  <g transform="translate(${-w*k/2} ${-h*k/2}) scale(${k})" fill="none" stroke="${B}" stroke-width="${Math.max(2.6,.036/k)}" stroke-linejoin="round" stroke-linecap="round" class="dis"${nitido<1?` style="opacity:${nitido}"`:''}>${s}</g>`,classe)}
// la moneta ancora da battere: attorno ci sono tanti spicchi quante sono le lezioni
export function tondello({materia=0,disegno,px=48,fatte=0,tot=4,fioche=0,numero,pronta=0,scuro=1,classe=''}){
  const d=FORME[materia],[v,s]=OGG[disegno],[w,h]=v.split(' ').map(Number),k=.92/Math.max(w*.9,h),g=.10,arco=(i,c,sp)=>{const a=i/tot*Math.PI*2+g,b=(i+1)/tot*Math.PI*2-g,p=P(a,.90),q=P(b,.90);return`<path d="M${p[0].toFixed(3)} ${p[1].toFixed(3)}A.90 .90 0 ${b-a>Math.PI?1:0} 1 ${q[0].toFixed(3)} ${q[1].toFixed(3)}" stroke="${c}" stroke-width="${sp}" stroke-linecap="round" fill="none"/>`};
  return guscio(d,px,`<circle r="1.06" fill="${pronta?'#ffda48':scuro?'#1d2858':'#fff'}" stroke="${B}" stroke-width=".07"/>${Array.from({length:tot},(_,i)=>arco(i,i<fatte-fioche?(pronta?'#fff':'#ffda48'):i<fatte?'#ff9f3f':scuro?'#4a5aa8':'#d5dcec',.15)).join('')}
  <circle r=".70" fill="${pronta?'#fff3c2':scuro?'#2b3872':'#eef2fa'}"/>${numero!=null&&!pronta&&!fatte?`<text y=".25" text-anchor="middle" font-family="Bricolage,system-ui,sans-serif" font-weight="800" font-size=".74" fill="${scuro?'#c9d4ff':'#5b6785'}">${numero}</text>`:`<g transform="translate(${-w*k/2} ${-h*k/2}) scale(${k})" fill="none" stroke="${pronta?B:scuro?'#101840':B}" stroke-width="${Math.max(2.6,.036/k)}" stroke-linejoin="round" stroke-linecap="round" class="dis${pronta?'':' ombra'}">${s}</g>`}`,classe)}
// la fiammella di una lezione: accesa, fioca, spenta, viola se è finito anche il livello universitario
export const fiammella=(s='spenta',px=26)=>{const c={accesa:['#ff9a2e','#fff0a0'],fioca:['#ffb879','#ffe3b0'],viola:['#8d6bff','#efe2ff']}[s];return`<svg viewBox="0 0 26 32" width="${px}" height="${Math.round(px*32/26)}" aria-hidden="true" class="fi ${s}">${c?`<path d="M13 ${s==='fioca'?9:2}q2 5 5.400 8.300T21 17a8 7.500 0 0 1-16 0q0-3.800 2.900-6.300.4 2.600 1.900 3.300-.6-6.400 3.200-12z" fill="${c[0]}" stroke="${B}" stroke-width="2.200" stroke-linejoin="round"/><path d="M13.200 13q3.400 3.200 3.400 5.700a3.500 3.500 0 0 1-7 0q0-2.500 3.600-5.700z" fill="${c[1]}"/>`:`<path d="M13 12v7" stroke="${B}" stroke-width="2.200" stroke-linecap="round"/>`}<path d="M3 22h20q-1 6-7 7h-6q-6-1-7-7z" fill="#d9743f" stroke="${B}" stroke-width="2.200" stroke-linejoin="round"/></svg>`};
