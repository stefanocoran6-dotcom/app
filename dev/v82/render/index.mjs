import {readFileSync} from 'node:fs';
import {integraCaffe95} from './caffe.mjs';
import {integraLezione95} from './lezione.mjs';
import {integraScalata95} from './scalata.mjs';
const get=f=>readFileSync(new URL(f,import.meta.url),'utf8');

export function integra95(s){
 const uno=(a,b)=>{
   const i=s.indexOf(a);
   if(i<0||s.indexOf(a,i+a.length)!==-1)throw Error('Città · riferimento da aggiornare '+a.slice(0,80));
   s=s.slice(0,i)+b+s.slice(i+a.length);
 };
 const tratto=(a,b,fn)=>{
   const i=s.indexOf(a),j=s.indexOf(b,i+a.length);
   if(i<0||j<0)throw Error('Città · sezione da aggiornare '+a);
   uno(s.slice(i,j),fn(s.slice(i,j)));
 };
 integraCaffe95(s,uno,tratto);
 integraLezione95(s,uno,tratto);
 integraScalata95(s,uno,tratto);
 const moduli=['citta','caffe','lezione','scalata','famiglia','sfida'];
 const js=['edifici',...moduli].map(k=>get(k+'.js')).join('\n');
 const css=moduli.map(k=>get(k+'.css')).join('\n');
 uno('`;\nfunction ordInjectCss()',css+'\n`;\nfunction ordInjectCss()');
 uno('const SCREENS = {',js+'\nconst SCREENS = {\n'+[
   ' edificio95:p=>html`<${Festa95} ...${p}/>`,',
   ' ripasso95:p=>html`<${Ripasso95} ...${p}/>`,',
   ' famiglia95:p=>html`<${Famiglia95} ...${p}/>`,',
   ' sfida95:p=>html`<${Sfida95} ...${p}/>`,',
   ' caffe95:p=>html`<${Caffe95} riprova=${true} completa=${p.nav.back}/>`,'
 ].join('\n'));
 uno('    setDone({ xp, okN, qn: qi.length, first, wrong:', '    s2set({lezione95:dayKey()});\n    setDone({ xp, okN, qn: qi.length, first, wrong:');
 uno('  <h2 class="section82">Allenamento libero</h2>', '  <h2 class="section82">Allenamento libero</h2>\n  <${ProvaFamiglia95} nav=${nav}/>');
 uno('  <h2 class="o-h2" style="margin-top:26px;margin-bottom:4px">Uno contro uno</h2>',
   '  <h2 class="o-h2" style="margin-top:26px;margin-bottom:4px">Uno contro uno</h2>\n  <${Row82} icon=${Timer} color="#cdbbff" title="Stima del giorno" sub="Sfida un amico in dieci secondi" click=${()=>nav.go("sfida95")}/>');
 uno("   if(location.hash==='#materie'){",String.raw`   const destinazioni95=new Map([
     ['#citta',['home','corso79',()=>{const r=attiva79(),x=piano91(r).prossimo?.x||r.caps.at(-1);return {code:x.corso.code,vista:'citta'}}]],
     ['#caffe',['home','caffe95']],['#stima',['sfide','sfida95']],
     ['#scalata',['sfide','pratica',()=>({mode:'a_scalata'})]],['#tre-mesi',['allenati','famiglia95']],
     ['#interesse-composto',['home','lezione',()=>({key:'basi-1-3'})]]
   ]);
   if(destinazioni95.has(location.hash)){
     const [t,n,param]=destinazioni95.get(location.hash);
     try{history.replaceState(null,'',location.pathname+location.search)}catch{}
     nav.tab(t);nav.go(n,param?.());return;
   }
   if(location.hash==='#materie'){`);
 return s;
}
