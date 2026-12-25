// Il banco: la mappa vera con i dati veri dell'app. ?stato=nuovo|meta|mercati|tutto  &da=<stato di prima>  &fai=<codice>
import {zone} from './zone.js';
const P=new URLSearchParams(location.search),leggi0=await(await fetch('leggi.json')).json(),dati=await(await fetch('zone.json')).json(),tel=document.getElementById('tel');
const STATI={nuovo:{qui:'Ba1',q:{}},ba1:{qui:'Ba1',q:{Ba1:[1,1,1,1,1,1,.6]}},meta:{qui:'Ba2',q:{Ba1:1,Ba2:[1,1,1,.4]}},basi:{qui:'Nu1',q:{Ba1:1,Ba2:1,Nu1:1}},quasi:{qui:'Nu1',q:{Ba1:1,Ba2:1,Nu1:[1,1,1,1,1,1,1,1,1,.5]}},mercati:{qui:'Fo1',q:{Ba1:1,Ba2:1,Nu1:[1,1,1,1],Az1:1,Fo1:[1,1,1,1,.5]}},tutto:{qui:'Ba1',q:null}};
const fai=n=>{const s=STATI[n],d=structuredClone(leggi0);d.qui=s.qui;for(const c of d.aree.flatMap(a=>a.corsi)){const v=s.q?s.q[c.k]:1;c.q=c.q.map((_,i)=>v===1?1:v?.[i]??0)}return d};
let ora=fai(P.get('stato')??'nuovo'),visti=null;
if(P.get('da')){const d=fai(P.get('da')),m=q=>q.reduce((a,b)=>a+b,0)/q.length;visti={z:Object.fromEntries(d.aree.flatMap(a=>a.corsi).map(c=>[c.k,m(c.q)]))}}
const barra=await(await fetch('../barra.html')).text(),osp=document.createElement('div');osp.style.cssText='position:absolute;inset:0';tel.append(osp);tel.insertAdjacentHTML('beforeend',barra);
const om=osp.attachShadow({mode:'open'}),ins=document.createElement('div');ins.style.cssText='position:absolute;inset:0';om.append(ins);const dentro=ins.attachShadow({mode:'open'}),css=document.createElement('link');css.rel='stylesheet';css.href='zone.css';await new Promise(ok=>{css.onload=ok;css.onerror=ok;dentro.append(css)});
const log=(...a)=>{(window.fatti??=[]).push(a.join(' '))};
window.M=zone(osp,dentro,dati,{leggi:()=>ora,azioni:{indietro:()=>log('indietro'),barra:v=>tel.classList.toggle('giu',!v),visti:()=>visti,segnaVisti:v=>{visti=v},strada:(k,n)=>log('strada',k,n),cerca:q=>log('cerca',q),obiettivo:()=>log('obiettivo'),tinta:(a,b)=>log('tinta',a,b),guasta:()=>log('GUASTA')}});
window.cambia=n=>{ora=fai(n);M.aggiorna()};
const aspetta=async()=>{for(let i=0;i<200&&!M.prova.pronta;i++)await new Promise(r=>setTimeout(r,20))};await aspetta();
if(P.get('apri'))M.prova.apri(M.prova.Z.findIndex(z=>z.id===P.get('apri')));if(P.get('k'))M.prova.scegli(P.get('k'));if(P.get('fai'))await eval(P.get('fai'));window.pronto=1;
