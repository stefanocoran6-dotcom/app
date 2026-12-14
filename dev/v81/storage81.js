// Copia una volta i progressi di questo dispositivo. Non copiare chat, account di terzi e chiavi AI.
// Gli strumenti di backup e ripristino enumerano soltanto i dati di questa edizione.
const prefix='cc81:';
function scope(area){
 const store=()=>window[area];
 const keys=()=>{
   const s=store(), a=[];
   for(let i=0;i<s.length;i++){
     const k=s.key(i);
     if(k?.startsWith(prefix))a.push(k.slice(prefix.length));
   }
   return a;
 };
 return {
   get length(){return keys().length;},
   key:i=>keys()[i]??null,
   getItem:k=>store().getItem(prefix+k),
   setItem:(k,v)=>store().setItem(prefix+k,v),
   removeItem:k=>store().removeItem(prefix+k)
 };
}
export const localStorage=scope('localStorage'),sessionStorage=scope('sessionStorage');
function seed(){
 const raw=window.localStorage;
 if(raw.getItem('cc81-seeded'))return;
 const keys=['fl_lang','fl_country','finlearn_user','fl2_state','finlearn_los_progress',
   'finlearn_album','finlearn_album_v1','finlearn_activity','finlearn_quiz_stats'];
 let user;
 try{user=JSON.parse(raw.getItem('finlearn_user'));}catch{}
 if(typeof user?.uid==='string' && user.uid)keys.push('finlearn_data_'+user.uid);
 const added=[];
 try{
   for(const k of keys){
     const old=raw.getItem(k);
     if(old!=null && localStorage.getItem(k)===null){
       localStorage.setItem(k,old);
       added.push(k);
     }
   }
   raw.setItem('cc81-seeded','1');
 }catch(e){
   for(const k of added)localStorage.removeItem(k);
   throw e;
 }
}
try{seed();}catch(e){console.warn('Centcraft 81, memoria non disponibile',e);}
