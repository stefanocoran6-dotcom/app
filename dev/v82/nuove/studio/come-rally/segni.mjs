// La moneta del percorso e la coppa delle altre lingue, nello stile di Rally.  node segni.mjs → dev/v82/moneta.svg, coppa.svg
import {writeFileSync,copyFileSync} from 'node:fs';import {T,moneta,taglio,terra,svg,g,vol,el,tr,p} from '../../sito/mano.js';
const V=new URL('../../../',import.meta.url).pathname;
// di tre quarti: il bordo spesso dietro, la faccia davanti
const m=svg('0 0 100 100',g('rotate(-14 50 50)',vol(el(54,54,38,42),['#EFA92B','#C97F14','#FFD55A'],{luce:[2,2]}),[...Array(9)].map((_,i)=>{const a=(-38+i*20)*Math.PI/180;return tr(`M${(54+33*Math.cos(a)).toFixed(1)} ${(54+38*Math.sin(a)).toFixed(1)}L${(54+38*Math.cos(a)).toFixed(1)} ${(54+42*Math.sin(a)).toFixed(1)}`,'#B96F0F',2.4)}).join(''),
  vol(el(46,48,37,41),'oro',{luce:[4,4],lampo:[29,24,9,3.4,-42]}),tr(el(46,48,29,33),'#F0B429',3),tr('M58 36C50 27 32 33 32 48C32 63 50 69 58 60','#C98311',9),tr('M57 35C49 26.500 31 32 31 47C31 61.500 49 68 57 59','#8A4F06',7)));
writeFileSync(V+'moneta.svg',m.replace(/<svg [^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">'));
copyFileSync(new URL('../../sito/resi/coppa.svg',import.meta.url).pathname,V+'coppa.svg');console.log('ok');
