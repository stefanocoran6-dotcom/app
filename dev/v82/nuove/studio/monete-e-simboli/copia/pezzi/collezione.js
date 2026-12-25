// Il medagliere: i vassoi di legno e velluto dove stanno le monete, e la scheda di ogni moneta. Vive nel browser.
import {giocosa,nellAnello} from './scena.js';
const img=s=>'data:image/svg+xml,'+encodeURIComponent(s);
// il livello dice da quanto tempo te la ricordi. Sale soltanto: nessuna moneta torna indietro
export const LIVELLI=[['Coniata','Hai finito la strada'],['Anello d’argento','Te la ricordi dopo più di un mese'],['Anello d’oro','La sai ancora dopo quasi quattro mesi']],CHE=['','argento','oro'];
// cassetti: [{nome, sotto, tinta, caselle:[{id, livello:0|1|2, prova?}|{ombra:'<path…>', nome}]}] · M: le monete per nome
export function collezione(ospite,{M,A,cassetti,rally,titolo='Le mie monete',conta,ico,indietro=()=>{},lucida=()=>{},apri:subito}){
  const casella=c=>{if(!c.id)return`<div class="cl-n vuota"><span class="cl-buco">${c.ombra?`<svg viewBox="-122 -122 248 246">${c.ombra}</svg>`:''}</span><b>${c.nome??''}</b></div>`;const m=M[c.id];
    return`<button type="button" class="cl-n l${c.livello??0}" data-id="${c.id}" data-l="${c.livello??0}" data-prova="${c.prova?1:''}"><span class="cl-buco"><img alt="" src="${img(c.livello?nellAnello(m.fdc,A[CHE[c.livello]],m.scala,m.perni):m.fdc)}"></span><b>${m.corto??m.nome}</b>${c.prova?'<i class="cl-tag">Prova pronta</i>':''}</button>`};
  ospite.innerHTML=`<div class="cl"><header><button type="button" class="cl-t" aria-label="Indietro">${ico('sx',24,3)}</button><div><h1>${titolo}</h1><p>${conta}</p></div><span class="cl-ral">${rally('calmo')}</span></header>
    ${cassetti.map(k=>`<section><h2>${k.nome}</h2><p>${k.sotto}</p><div class="cl-legno"><div class="cl-velluto" style="--v0:${k.tinta[0]};--v1:${k.tinta[1]};--v2:${k.tinta[2]}">${k.caselle.map(casella).join('')}</div><span class="cl-maniglia"></span></div></section>`).join('')}</div>`;
  const r=ospite.querySelector('.cl');let gioco;
  const apri=(id,l=0,prova)=>{const m=M[id],e=document.createElement('div'),[n,x]=LIVELLI[l];e.className='cl-s l'+l;e.style.setProperty('--tm',m.tinta??'#d6c6ff');
    e.innerHTML=`<button type="button" class="cl-t" aria-label="Chiudi">${ico('giu',24,3)}</button><div class="cl-grande">${l?nellAnello(m.giro,A[CHE[l]],m.scala,m.perni):m.giro}</div><p class="cl-aiuto">Trascinala col dito per girarla</p>
      <div class="cl-f"><h1>${m.nome}</h1><p class="cl-r">${m.riga}</p>
      <div class="cl-stato"><span class="cl-tacche">${[0,1,2].map(i=>`<i class="t${i} ${i<=l?'si':''}"></i>`).join('')}</span><b>${n}</b><small>${x}</small>${prova?`<button type="button" class="cl-cta">Prova l’${CHE[l+1]}: 10 domande</button>`:''}</div>
      <h2>La sua storia</h2><p class="cl-storia">${m.storia??''}</p>${m.insegna?`<div class="cl-insegna">${rally('insegna')}<p><b>Che cosa insegna</b>${m.insegna}</p></div>`:''}${m.vera?`<dl>${[...(m.strada?[['Strada',m.strada]]:[]),...m.vera].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}</div>`;
    ospite.append(e);gioco=giocosa(e.querySelector('.cl-grande'));e.querySelector('.cl-t').onclick=()=>{gioco.chiudi();e.remove()};e.querySelector('.cl-cta')?.addEventListener('click',()=>lucida(id));return e};
  r.addEventListener('click',e=>{const b=e.target.closest('.cl-n[data-id]');if(b)apri(b.dataset.id,+b.dataset.l,!!b.dataset.prova)});r.querySelector('.cl-t').onclick=indietro;if(subito)apri(...subito);
  return{apri}}
