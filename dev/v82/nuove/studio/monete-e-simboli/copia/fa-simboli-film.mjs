// I disegni per la sequenza dei simboli che si colorano.  node fa-simboli-film.mjs [id,id,…]  → sito/simboli-film.json e sito/simboli.html
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {fresco,gesso,terra} from '../../../sito/mano.js';
const Q=new URL('./',import.meta.url).pathname,{FILE}=JSON.parse(fs.readFileSync(Q+'strade.json','utf8')),T=JSON.parse(fs.readFileSync(Q+'../simboli/testi.json','utf8')),D={};for(const f of FILE)Object.assign(D,(await import(pathToFileURL(f).href)).S);
const vuoi=(process.argv[2]??'').split(',').filter(Boolean),lista=(vuoi.length?vuoi.map(i=>T.find(t=>t.id===i)):T).filter(t=>t&&D[t.id]);let U=0;
const img=(m,d)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${m.box.join(' ')}" width="${m.box[2]*3}" height="${m.box[3]*3}">${terra(...m.terra)}${fresco(d)}</svg>`);
fs.writeFileSync(Q+'sito/simboli-film.json',JSON.stringify(lista.map(t=>{const m=D[t.id]();return{nome:t.nome,dove:t.dove,tinta:t.tinta,box:m.box,bianco:img(m,gesso(m.d)),colore:img(m,m.d)}})));fs.copyFileSync(Q+'pezzi/pagina-simboli.html',Q+'sito/simboli.html');console.log(lista.length,'simboli nella sequenza');
