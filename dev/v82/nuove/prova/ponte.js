// Solo per la pagina di prova: l'app è quella vera, compresa l'AI con OpenRouter, che qui non si tocca.
{
  // se il telefono non lascia salvare dentro questa pagina, i progressi restano in memoria finché è aperta
  const memoria=()=>{const m=new Map();return{getItem:k=>m.get(String(k))??null,setItem(k,v){m.set(String(k),String(v))},removeItem(k){m.delete(String(k))},clear(){m.clear()},key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
  for(const area of['localStorage','sessionStorage'])try{window[area].setItem('prova-spazio','1');window[area].removeItem('prova-spazio')}catch{try{Object.defineProperty(window,area,{value:memoria(),configurable:true})}catch{}}
  // qui dentro c'è solo la versione italiana
  try{window.localStorage.setItem('fl_lang','it')}catch{}
  // la prima volta si apre già sulla materia da guardare (la sceglie genera.mjs), senza la domanda d'ingresso. I progressi già fatti in questa pagina restano
  const PARTENZA=null;
  if(PARTENZA)try{const chiave='prova-partenza-'+PARTENZA.materia,L=window.localStorage;
    if(!L.getItem(chiave)){const t=Date.now();let s=null;try{s=JSON.parse(L.getItem('fl2_state'))}catch{}
      s={v:1,name:'',started:[],basi:[],tests:{},seen:{},gold:{},xp:{},...(s||{})};
      s.onboard={goal:'zero',start:'zero',level:true,t,...(s.onboard||{})};s.mis={goal:'zero',level:'zero',known:[],more:[],add:[],t,go:null,...(s.mis||{})};s.cur='basi';
      Object.assign(s,{rotta78:PARTENZA.nome,materia100:PARTENZA.materia,qui100:{k:PARTENZA.k,c:PARTENZA.c}});
      if(!L.getItem('finlearn_user')){const uid='guest_'+t;L.setItem('finlearn_user',JSON.stringify({uid,email:null,displayName:'',photoURL:null,guest:true}));L.setItem('finlearn_data_'+uid,JSON.stringify({stats:{xp:0,coins:0,level:1,streak:0,quizzes:0,correct:0,cards:0},completedLessons:[],activeLesson:1,settings:{timerEnabled:false}}))}
      L.setItem('fl2_state',JSON.stringify(s));L.setItem(chiave,'1')}}catch{}

  // da questa pagina non si può uscire verso altri siti: chi prova a collegare OpenRouter deve saperlo, invece di trovarsi lo schermo bianco
  let detto=false;
  const avviso=()=>{detto=true;document.getElementById('avviso-prova')?.remove();
    const d=document.createElement('div'),t=document.createElement('span'),k=document.createElement('button');d.id='avviso-prova';d.setAttribute('role','alert');
    d.style.cssText="position:fixed;left:12px;right:12px;top:12px;z-index:2147483000;max-width:496px;margin:0 auto;box-sizing:border-box;padding:14px;display:flex;flex-direction:column;align-items:flex-start;gap:10px;background:#fff;color:#1A1A1A;border:2.5px solid #1A1A1A;border-radius:18px;box-shadow:4px 4px 0 #1A1A1A;font:700 15px/1.4 'Bricolage Grotesque',Nunito,system-ui,sans-serif";
    t.textContent='Qui Rally non può rispondere: questa pagina di prova non riesce a collegarsi a OpenRouter. Nell’app l’AI è rimasta quella di prima.';
    k.type='button';k.textContent='Ho capito';k.style.cssText='height:44px;padding:0 18px;border:2.5px solid #1A1A1A;border-radius:14px;background:#1A1A1A;color:#fff;font:inherit;font-weight:800';k.onclick=()=>d.remove();
    d.append(t,k);document.body.append(d)};
  addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!/^(Collega OpenRouter|Ho una chiave o un codice)$/.test(b.textContent.trim()))return;e.preventDefault();e.stopImmediatePropagation();avviso()},true);
  addEventListener('securitypolicyviolation',e=>{if(!detto&&/^https:\/\/openrouter\.ai/.test(e.blockedURI))avviso()});
}
