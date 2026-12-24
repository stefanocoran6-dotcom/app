// La moneta del percorso, la coppa delle altre lingue e la casa del mutuo, nello stile di Rally.  node segni.mjs → dev/v82/moneta.svg, coppa.svg, rally/casa80.webp
import {createRequire} from 'node:module';import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';import {T,moneta,taglio,terra,svg,g,vol,el,tr,p} from '../../sito/mano.js';
const V=new URL('../../../',import.meta.url).pathname;
// di tre quarti: il bordo spesso dietro, la faccia davanti
const m=svg('0 0 100 100',g('rotate(-14 50 50)',vol(el(54,54,38,42),['#EFA92B','#C97F14','#FFD55A'],{luce:[2,2]}),[...Array(9)].map((_,i)=>{const a=(-38+i*20)*Math.PI/180;return tr(`M${(54+33*Math.cos(a)).toFixed(1)} ${(54+38*Math.sin(a)).toFixed(1)}L${(54+38*Math.cos(a)).toFixed(1)} ${(54+42*Math.sin(a)).toFixed(1)}`,'#B96F0F',2.4)}).join(''),
  vol(el(46,48,37,41),'oro',{luce:[4,4],lampo:[29,24,9,3.4,-42]}),tr(el(46,48,29,33),'#F0B429',3),tr('M58 36C50 27 32 33 32 48C32 63 50 69 58 60','#C98311',9),tr('M57 35C49 26.500 31 32 31 47C31 61.500 49 68 57 59','#8A4F06',7)));
writeFileSync(V+'moneta.svg',m.replace(/<svg [^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">'));
copyFileSync(new URL('../../sito/resi/coppa.svg',import.meta.url).pathname,V+'coppa.svg');
// la casa con le chiavi e le monete (schermate del mutuo): tre oggetti già disegnati, uno accanto all'altro
const {chromium}=createRequire('/')('playwright'),RESI=new URL('../../sito/resi/',import.meta.url).pathname,b=await chromium.launch(),q=await b.newPage();
const pezzi=[['chiavi',150,96,104],['pila',404,100,104],['casetta',220,2,212]].map(([n,x,y,h])=>[readFileSync(RESI+n+'.svg','utf8'),x,y,h]);
const u=await q.evaluate(async pezzi=>{const c=document.createElement('canvas');c.width=650;c.height=217;const k=c.getContext('2d');for(const[s,x,y,h]of pezzi){const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await i.decode();k.drawImage(i,x,y,h*i.width/i.height,h)}return c.toDataURL('image/webp',.92)},pezzi);
writeFileSync(V+'rally/casa80.webp',Buffer.from(u.split(',')[1],'base64'));await b.close();console.log('ok');
