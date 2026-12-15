// Localise les textes au moment du build. Ni les clés d'état, ni les
// expressions interpolées, ni les données utilisateur ne sont traduites.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const require=createRequire(new URL('../../../sfide/package.json',import.meta.url));
const {parse}=require('acorn'), {ancestor}=require('acorn-walk');
const data=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8'));
const quote=t=>JSON.stringify(t);
const escapeTemplate=t=>t.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
const sections=new Set(['MAPPA','BASI_UNITS','GLOSS_DEF','GLOSS_ALIAS']);
export function localize(src,dict,{app=false,collect,course}={}){
 const changes=[];
 function add(a,b,text){changes.push({a,b,text})}
 function lookup(s,kind,line){
   if(!s.trim())return s;
   const key=s.trim();
   if(collect)collect(key,kind,line);
   if(!Object.hasOwn(dict,key))return s;
   return s.replace(key,()=>dict[key]);
 }
 const ast=parse(src,{sourceType:'module',ecmaVersion:'latest',locations:true});
 const skip=(n,parents)=>parents.some(p=>p.type==='VariableDeclarator'&&(sections.has(p.id.name)||p.id.name==='ORD_CSS')||p.type==='Property'&&['it','gridTemplateColumns','transform','className','background','display','style'].includes(p.key.name)||p.type==='ImportDeclaration'||p.type==='TaggedTemplateExpression'&&p.tag.type!=='Identifier'&&p.tag.object?.name!=='String');
 const allowed=a=>!app||a.some((p,i)=>p.type==='CallExpression'&&p.callee.name==='L'&&p.arguments[1]===a[i+1]||p.type==='VariableDeclarator'&&p.id.name==='FL_AI_QUICK'&&a.includes(p.init.consequent));
 ancestor(ast,{
   VariableDeclarator(n){
     if(!app&&course&&sections.has(n.id.name))add(n.init.start,n.init.end,quote(course[n.id.name]));
   },
   Literal(n,p,a){
     if(typeof n.value!=='string'||skip(n,a)||!allowed(a))return;
     const parent=a.at(-2);
     if(parent.type==='Property'&&(parent.key===n||['kind','where','key','id','model','type','mode','unitId','corso','code','uid','className','style','format','role','speaker'].includes(parent.key.name)))return;
     if(parent.type==='BinaryExpression'&&['===','!==','==','!='].includes(parent.operator))return;
     if(parent.type==='CallExpression'&&/^set[A-Z]/.test(parent.callee.name))return;
     if(['step','after','for','on','correct','name','done','passed','year','month','in','to','at','live','course'].includes(n.value)&&
       !(parent.type==='CallExpression'&&parent.callee.name==='plural'))return;
     if(n.value==='News'&&a.some(v=>v.type==='ConditionalExpression'&&v.consequent===n))return;
     const t=lookup(n.value,'js',n.loc.start.line);
     if(t!==n.value)add(n.start,n.end,app?'(FL_FR?'+quote(t)+':'+quote(n.value)+')':quote(t));
   },
   TemplateLiteral(n,p,a){
     if(skip(n,a)||!allowed(a))return;
     const parent=a.at(-2);
     if(parent.type==='TaggedTemplateExpression'&&parent.tag.name!=='html')return;
     const html=parent.type==='TaggedTemplateExpression';
     let tag=false;
     for(const q of n.quasis){
       const at=q.loc.start.line;
       if(!html){
         const s=q.value.cooked;if(s==null)continue;
         const t=lookup(s,'tpl',at);
         if(t!==s)add(q.start,q.end,app?'${FL_FR?'+quote(t)+':'+quote(s)+'}':escapeTemplate(t));
         continue;
       }
       // Les éventuelles expressions JS entre deux fragments sont déjà visitées à part.
       const raw=q.value.raw;
       let start=0;
       function piece(end){
         const s=raw.slice(start,end);
         if(!s)return;
         const t=tag?s.replace(/\b(alt|label|aria-label|placeholder|title|sub|text|hint|note|msg|caption|eyebrow|desc|pill|head|cta)="([^"]*)"/g,(_,k,v)=>k+'="'+lookup(v,'attr',at).replace(/"/g,'”')+'"'):lookup(s,'html',at);
         if(t!==s)add(q.start+start,q.start+end,t.replace(/`/g,'\\`').replace(/\$\{/g,'\\${'));
       }
       for(let i=0;i<raw.length;i++){
          if(raw[i]===(tag?'>':'<')){piece(i);tag=!tag;start=i+1}
       }
       piece(raw.length);
     }
   }
 });
 changes.sort((a,b)=>a.a-b.a);
 let out='',pos=0;
 for(const {a,b,text} of changes){if(pos>a)throw Error('Overlapping French text at '+a);out+=src.slice(pos,a)+text;pos=b}
 return out+src.slice(pos);
}
export function translateUI(src,app=false){
 return localize(src,data('interface.json'),{app,course:app?null:data('cours.json')});
}
