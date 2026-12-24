// la visiera e il papillon del cassiere, senza contorno: le tre tinte di Rally
import {T,vol,dentro,su,ell,tr,rr} from './mano.mjs'; import {writeFileSync,readFileSync} from 'node:fs';
const fascia='M34 25Q80 -3 126 25L124 35Q80 13 36 35Z',tesa='M29 32Q80 6 131 32Q138 43.500 125 43.500Q80 23 35 43.500Q22 43.500 29 32Z',testa='M80 16C111 16 129 34 129 58C129 80 111 95 80 95C49 95 31 80 31 58C31 34 49 16 80 16Z';
const occhi='M20 40Q80 14 140 40V60H20Z';
const x='<g stroke="none">'+vol(fascia,['#46C79B','#2FA57D','#8CF0CB'],{luce:[2,3]})+su(tesa,testa,'#A9570C',1,5,.4)+vol(tesa,['#8CF0CB','#46C79B','#D3FFEC'],{luce:[2.5,3.4],lampo:[54,26.5,14,2.5,-15]})+
 vol('M79 113C72 104 62 101 60 107V121C62 127 72 124 79 115Z','viola',{luce:[2,2.4]})+vol('M81 113C88 104 98 101 100 107V121C98 127 88 124 81 115Z','viola',{luce:[2.6,2.4]})+vol(rr(75.5,107.5,9,13,4),'viola',{luce:[2,2]})+'</g>';
const s=readFileSync('/home/user/app/sfide/sito/lezioni/mondi.js','utf8'),m=s.match(/cassiere:CAP\(`([\s\S]*?)`\)/); if(!m) throw 'manca cassiere';
writeFileSync('pronti/cambi.json',JSON.stringify([{file:'lezioni/mondi.js',da:m[1],a:x}]));
writeFileSync('prove/costume.html',`<body style="margin:0;background:#cfbcff"><div style="position:relative;width:560px;height:580px"><img src="/home/user/app/dev/v82/nuove/sito/rally/pensa.svg" style="position:absolute;height:580px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 -44 228 236" style="position:absolute;height:580px;left:0;top:0">${x}</svg></div></body>`);
