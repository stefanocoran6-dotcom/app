// Continua sullo stesso profilo locale. Non mescola account o duplica credenziali.
// La scelta si fissa al primo accesso, anche se si riapre una versione precedente.
function source(){
  try{
    const s=window.localStorage, saved=s.getItem('cc82-source');
    if(saved==='80'||saved==='81')return saved==='81'?'cc81:':'';
    const get=(p,k)=>{try{return JSON.parse(s.getItem(p+k))||{}}catch{return {}}};
    const last=p=>{
      const v=get(p,'fl2_state');
      return Object.values(v.ans||{}).reduce((t,a)=>Math.max(t,Number(a?.[a.length-1]?.[0])||0),Number(v.onboard?.t)||0);
    };
    const u=get('','finlearn_user'), b=get('cc81:','finlearn_user');
    const use81=!!(s.getItem('cc81:finlearn_user')||s.getItem('cc81:fl2_state')) &&
      (!u.uid || (u.uid===b.uid && last('cc81:')>=last('')));
    s.setItem('cc82-source',use81?'81':'80');
    return use81?'cc81:':'';
  }catch{return ''}
}
const prefix=source();
function scope(area){
 const store=()=>window[area];
 const keys=()=>{
   const s=store(), a=[];
   for(let i=0;i<s.length;i++){
     const k=s.key(i);
     if(k?.startsWith(prefix) && (prefix || !/^cc[0-9]+[:-]/i.test(k)))a.push(k.slice(prefix.length));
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
