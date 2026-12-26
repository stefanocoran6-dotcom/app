// Il conto scritto sulla calcolatrice degli esercizi, letto come lo legge una persona. Solo numeri, nessuna schermata.
// «%» vale per quello che ha davanti: 4 ÷ 8% è 50, non 0,005. E dopo un importo vuol dire «di quell'importo», come su ogni telefono:
// 2 + 3% è 2,06 e 100 − 26% è 74. Tra percentuali invece si somma e basta: 8,2% − 3,5% è 4,7%. E anche dopo l'uno delle formule: (1 + 3% + 1%) è 1,04.
const FUN={ln:Math.log,exp:Math.exp,rad:Math.sqrt};
export const parentesiAperte=s=>[...s].reduce((n,c)=>n+(c==='('?1:c===')'?-1:0),0);
export function leggiConto(s){
  const T=s.match(/\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()%]/g)??[];if(T.join('')!==s)throw Error('non si legge');let p=0;
  // le parentesi lasciate aperte si chiudono da sole in fondo
  const chiudi=()=>{if(T[p]===')')p++;else if(p<T.length)throw Error('manca )')};
  const atomo=()=>{const t=T[p++];if(t==='('){const a=somma();chiudi();return{...a,sola:false}}
    if(FUN[t]){if(T[p++]!=='(')throw Error('manca (');const a=somma();chiudi();return{v:FUN[t](a.v),perc:false,sola:false}}
    if(t==null||!/\d/.test(t))throw Error('manca un numero');return{v:+t,perc:false,sola:true}};
  const dopo=()=>{let a=atomo();while(T[p]==='%'){p++;a={v:a.v*.01,perc:true,sola:a.sola&&!a.perc}}return a};
  const potenza=()=>{const a=dopo();if(T[p]!=='^')return a;p++;const b=segno();return{v:a.v**b.v,perc:a.perc,sola:false}};
  const segno=()=>{if(T[p]!=='-')return potenza();p++;const a=segno();return{...a,v:-a.v,sola:false}};
  const prodotto=()=>{let a=segno();while(T[p]==='*'||T[p]==='/'){const per=T[p++]==='*',b=segno();a={v:per?a.v*b.v:a.v/b.v,perc:a.perc||b.perc,sola:false}}return a};
  const somma=()=>{let a=prodotto();while(T[p]==='+'||T[p]==='-'){const piu=T[p++]==='+',b=prodotto(),di=b.sola&&b.perc&&!a.perc&&Math.abs(a.v)>1,x=di?a.v*b.v:b.v;a={v:piu?a.v+x:a.v-x,perc:!di&&(a.perc||b.perc),sola:false}}return a};
  const r=somma();if(p<T.length)throw Error('resta qualcosa');return r.v}
