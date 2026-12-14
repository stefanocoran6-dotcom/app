// La chiave della prima lezione identifica un capitolo anche se compare in più percorsi.
function chapter81(u){
 const list=unitLessons(u), state=s2get();
 const id=list[0]?.key;
 const saved=state.chapter81?.[id] || state.seen?.[list[0]?.course.id];
 const seen=list.find(l=>l.key===saved);
 const pending=list.filter(l=>!isHad(l.key));
 const done=list.length-pending.length;
 const next=pending.includes(seen)?seen:pending[0];
 return {list,id,done,next,started:Boolean(seen || done),complete:list.length>0&&!next};
}
function remember81(l,s){
 const {id,next,started}=chapter81(l.unit);
 // Ripassare una lezione già acquisita non sposta il segnalibro di quella in corso.
 const saved={...s.chapter81};
 const previous=lessonByKey(s.seen?.[l.course.id]);
 if(previous){
   const oldId=unitLessons(previous.unit)[0].key;
   if(!saved[oldId])saved[oldId]=previous.key;
 }
 saved[id]=isHad(l.key)&&started&&next?next.key:l.key;
 return saved;
}
function Coin81({size=38}){
 return html`<img class="coin81" width=${size} height=${size} style=${{width:size,height:size}}
   src="./moneta.svg" alt=${LANG==='it'?'In corso':'In progress'}/>`;
}
function icon81(u,n){
 const c=chapter81(u);
 return c.complete?Check:c.started?Coin81:n;
}
function badge81(u,n){
 const icon=icon81(u,n);
 return typeof icon==='number'?icon:Ico(icon,icon===Check?20:34);
}
function Rail81({u,open}){
 const {list,next,started}=chapter81(u);
 return html`<div class="track81" aria-label=${LANG==='it'?'Lezioni del capitolo':'Chapter lessons'}>
   ${list.map((l,i)=>{
     const done=isHad(l.key), current=l===next;
     const status=LANG==='it'?(done?'Acquisita':started&&current?'Riprendi':'Inizia'):(done?'Done':started&&current?'Resume':'Start');
     return html`<button key=${l.key} type="button" aria-current=${current?'step':undefined}
       aria-label=${(i+1)+'. '+l.title+' · '+status} title=${l.title} onClick=${()=>open(l)}
       class=${done?'done81':current&&started?'current81':''}>
       ${current&&started?html`<${Coin81} size=${48}/>`:html`<span>${done?Ico(Check,21,3):i+1}</span>`}
     </button>`;
   })}
 </div>`;
}
