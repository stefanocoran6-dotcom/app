function Wordmark({size=36}){
 return html`<strong class="name81" style=${{fontSize:size}}>centcraft</strong>`;
}
export function OrdineSplash({onComplete,full=false}){
 const ref=useRef(null);
 useEffect(()=>{
   ordInjectCss();
   const quick=!full && !new URLSearchParams(location.search).has('sigla') && LS.raw('fl_avvio81')==='1';
   return play81(ref.current,quick,()=>{
     try{localStorage.setItem('fl_avvio81','1');}catch{}
     onComplete();
   });
 },[]);
 return html`<div ref=${ref} class="launch81">
   <div class="stage81"></div>
   <button class="skip81" type="button" aria-label=${LANG==='it'?'Salta la sigla':'Skip intro'}></button>
   <audio src="./sigla.mp3" preload="metadata"></audio>
   <button class="audio81" type="button" aria-pressed="false">${LANG==='it'?'Audio off':'Sound off'}</button>
 </div>`;
}
