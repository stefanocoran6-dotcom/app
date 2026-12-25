// Fa zone.json: le cinque città, i loro argomenti e i disegni dei monumenti (gli stessi della città di prima).
import fs from 'node:fs';
const D=JSON.parse(fs.readFileSync('/home/user/app/dev/v82/nuove/studio/monumenti-prima/monumenti.json','utf8')),A=Object.fromEntries(D.A.map(a=>[a.k,a]));
// davanti e dietro: [corso, dove sta (0-1 della larghezza), quanto è grande rispetto alla sua fila]
const Z=[
 {id:'basi',simbolo:'Ba1',scarto:72,nome:'Basi',sotto:'Da qui si comincia',tinta:'#96e9cb',davanti:[['Ba1',.195,.94],['Nu1',.835,1.22]],dietro:[['Ba2',.56,.98]]},
 {id:'mercati',simbolo:'Az1',acqua:1,nome:'Mercati',sotto:'Dove si compra e si vende',tinta:'#a5d8ff',davanti:[['Az1',.25,1],['Fo1',.755,1]],dietro:[['Ob1',.165,1],['De1',.5,1],['Al1',.83,1]]},
 {id:'aziende',simbolo:'Fi1',alto:1.1,scarto:98,nome:'Aziende',sotto:'Come si legge un’impresa',tinta:'#ffc4d6',davanti:[['Bi1',.27,.93],['Fi1',.735,1]],dietro:[]},
 {id:'portafoglio',simbolo:'Po1',acqua:1,nome:'Portafoglio',sotto:'Come dividere i soldi che investi',tinta:'#d6c6ff',davanti:[['Po1',.47,1]],dietro:[]},
 {id:'economia',simbolo:'Ec1',nome:'Economia e regole',sotto:'Il mondo intorno ai tuoi soldi',tinta:'#ffe08a',davanti:[['Ec1',.25,1],['Ca1',.75,.94]],dietro:[['As1',.165,1.04],['IT1',.5,.96],['Et1',.83,1]]}];
// l'ordine in cui conviene farli, dentro ogni città
const ORDINE={basi:['Ba1','Ba2','Nu1'],mercati:['Az1','Fo1','Ob1','De1','Al1'],aziende:['Bi1','Fi1'],portafoglio:['Po1'],economia:['Ec1','Ca1','As1','IT1','Et1']},NOMI={Fi1:'Decisioni d’impresa',Po1:'Il tuo portafoglio',Ca1:'Cambi e valute'};
const P=Object.fromEntries(D.M.righe.flatMap(r=>r.chi).map(o=>[o.n,o]));
for(const z of Z)z.arg=ORDINE[z.id].map(k=>{const{n,notte,tinta,...a}=A[k],o=P[a.id];return{...a,cartello:NOMI[k]??a.cartello,c:o.c,box:o.box,terra:o.terra??null}});
fs.writeFileSync(process.argv[2]??'zone.json',JSON.stringify({Z,CARTA:D.CARTA}));console.log(((fs.statSync(process.argv[2]??'zone.json').size/1024)|0)+' KB',Z.map(z=>z.nome+': '+z.arg.map(a=>a.cartello).join(', ')).join(' | '));
