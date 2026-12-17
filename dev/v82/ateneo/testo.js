// Rappresentazione testuale per la notazione usata nelle lezioni.
// Analizza i gruppi annidati prima di rimuovere i comandi tipografici.
function inChiaro82(tex){
 const op={in:' ∈ ',lceil:'⌈',rceil:'⌉',times:' × ',cdot:' · ',approx:' ≈ ',Delta:'Δ',Gamma:'Γ',pi:'π',mu:'μ',sigma:'σ',Sigma:'Σ',sum:'Σ',prod:'Π',rho:'ρ',alpha:'α',beta:'β',delta:'δ',gamma:'γ',tau:'τ',lambda:'λ',theta:'θ',phi:'φ',omega:'ω',varepsilon:'ε',epsilon:'ε',Pi:'Π',infty:'∞',pm:'±',mp:'∓',mid:'|',ge:'≥',geq:'≥',le:'≤',leq:'≤',neq:'≠',ne:'≠',to:'→',Rightarrow:'⇒',rightarrow:'→',div:' ÷ ',ldots:'…',dots:'…',cdots:'…',lvert:'|',rvert:'|',quad:'  ',qquad:'  ','%':'%','!':'',',':' ',':':' ',';':' ',' ':' ',left:'',right:'',big:'',Big:'',bigl:'',bigr:'',Bigl:'',Bigr:'',displaystyle:'',vphantom:'',min:'min',max:'max',log:'log',ln:'ln',exp:'exp'};
 const raw=String(tex||'').replaceAll('{,}',',').replace(/\\vphantom\{x\}/g,'').replace(/\\\\/g,'\n');
 let i=0;
 function term(){
  while(raw[i]===' ')i++;
  if(i>=raw.length)return '';
  const c=raw[i++];
  if(c==='{')return group();
  if(c!=='\\')return c;
  const name=/^[A-Za-z]+/.exec(raw.slice(i))?.[0]||raw[i]||'';
  i+=name.length;
  if(['frac','tfrac','dfrac'].includes(name))return '(('+term()+') ÷ ('+term()+'))';
  if(['text','mathrm','operatorname','mathbf','textit','mathit','mathbb'].includes(name))return term();
  if(name==='sqrt')return '√('+term()+')';
  if(name==='bar'||name==='overline')return 'media('+term()+')';
  if(name==='hat')return 'stima('+term()+')';
  return Object.prototype.hasOwnProperty.call(op,name)?op[name]:name;
 }
 function group(){
  let t='';
  while(i<raw.length){
   if(raw[i]==='}'){i++;break}
   if(raw[i]===' '){i++;t+=' ';continue}
   const bracket=raw[i]==='{',v=term();
   t+=bracket&&v.length>1?'('+v+')':v;
  }
  return t;
 }
 return group().replace(/ +/g,' ').replace(/\^2(?!\d)/g,'²').replace(/\^3(?!\d)/g,'³').replaceAll('-', '−').trim();
}
