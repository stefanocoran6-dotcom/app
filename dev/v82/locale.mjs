import {localize,translateUI} from './fr/translate.mjs';
import {readFileSync} from 'node:fs';
const src=f=>readFileSync(new URL(f,import.meta.url),'utf8');
function swap(s,a,b){
 if(!s.includes(a))throw Error('Missing language anchor: '+a.slice(0,68));
 return s.replace(a,()=>b)
}
function between(s,a,b){
 const i=s.indexOf(a), j=s.indexOf(b,i+a.length);
 if(i<0||j<0)throw Error('Missing shared component: '+a);
 return s.slice(i,j)
}
const select=`function Languages82(){
 const names={it:'Italiano',en:'English',fr:'Français'};
 return html\`<label class="locale82">\${Ico(Languages,18)}\${LANG.toUpperCase()} \${Ico(ChevronDown,14)}
  <select value=\${LANG} onChange=\${e=>setLangPref(e.currentTarget.value)}
    aria-label="Lingua · Language · Langue">
    \${Object.keys(names).map(k=>html\`<option key=\${k} lang=\${k} value=\${k}>\${names[k]}</option>\`)}
  </select></label>\`;
}
`;
export function chooser(s){
 s=swap(s,"['Français', null]","['Français', 'fr']");
 s=swap(s,"LANG === 'en' ? 'English' : 'Italiano'", "({en:'English',it:'Italiano',fr:'Français'})[LANG]");
 s=swap(s,'function setLangPref(l)',select+'function setLangPref(l)');
 return s.replace(/<button [^\n]*?aria-label="(?:Lingua · Language|Language · Lingua)"[^\n]*?<\/button>/g,'<${Languages82}/>');
}
export function application(s){
 s=swap(s,between(s,"// Lingua dell'app:","// L(italiano, english)"),src('languages.js'));
 s=swap(s,"const FL_CUR = FL_COUNTRY === 'IT'", "const FL_CUR = FL_FR || FL_COUNTRY === 'IT'");
 s=swap(s,'- ALWAYS answer in English',"- ALWAYS answer in ${FL_FR?'French (use the informal second person, tu)':'English'}");
 s=swap(s,"${FL_COUNTRY === 'IT' ? 'The student lives", "${FL_FR ? 'Use euros unless a different currency appears in the exercise. The course includes Italian examples. Do not assume where the learner lives. Ask for the country if the answer depends on local rules.' : FL_COUNTRY === 'IT' ? 'The student lives");
 s=swap(s,'write numbers the American way: 10.5% and ${FL_CUR}1,000', "${FL_FR?'use French number formats such as 10,5 % and 1 000 €':'write numbers the American way: 10.5% and '+FL_CUR+'1,000'}");
 return translateUI(s,true);
}
export function international(s,it){
 // Share the actual 82 components with Italy. Only the data adapter and
 // secondary menus differ for the smaller international course catalogue.
 const css=between(it,'.page79{--side79:','.item79.focus79{')+between(it,'.scores80{margin-top:','\n.score80 b{')+'\n.score80 b{text-align:right}\n';
 s=swap(s,'const ORD_CSS = `','const ORD_CSS = `\n'+css);
 const shared=between(it,'function Item79(','function Oggi79(')+between(it,'function Hero81(','function Welcome81(')+
   between(it,'function sparse80(','function piano80(')+between(it,'function Risultati80(','function Allenati80(')+src('study.js');
 const ui=localize(shared,JSON.parse(src('study-en.json')));
 s=swap(s,'const SCREENS = {',ui+'\n'+src('international.js')+'\nconst SCREENS = {\n  ...internationalRoutes82,\n  results82:p=>html`<${Results82} nav=${p.nav}/>`, why82:p=>html`<${Results82} nav=${p.nav} why=${true}/>`,');
 s=swap(s,'<${HomeScreen} nav=${nav}/>','<${Learn82} nav=${nav}/>');
 s=swap(s,'<${AllenatiScreen} nav=${nav}/>','<${Gym82} nav=${nav}/>');
 s=swap(s,"useState('year');", "useState('month');");
 s=swap(s,'const route=it82?attiva79():null;', 'const route=attiva79();');
 s=swap(s,"'Esplora i percorsi':'The map'","'Esplora i percorsi':'Explore paths'");
 s=swap(s,"if (!STEPS_ALL.includes(step)) body =",`if (!STEPS_ALL.includes(step)&&!inv) body = html\`<\${WelcomeIntl82} guide=\${()=>setStep(welcomeFirst())} rest=\${rest} setRest=\${setRest}
      choose=\${id=>{pickGoal(id);setStep(welcomeFirst()==='country'?'country':'start')}}/>\`;
  else if (!STEPS_ALL.includes(step)) body =`);
 // Preserve a path picked before choosing the English currency and country.
 s=swap(s,"[goal, setGoal] = useState('zero')",`[goal, setGoal] = useState(()=>{
    try{const id=sessionStorage.getItem('cc82_path');sessionStorage.removeItem('cc82_path');if(Object.hasOwn(MIS_PATHS,id))return id}catch{}
    return 'zero'
  }), [direct, setDirect] = useState(false)`);
 s=swap(s,"guide=${()=>setStep(welcomeFirst())}", "guide=${()=>{setDirect(false);setStep(welcomeFirst())}}");
 s=swap(s,"choose=${id=>{pickGoal(id);", "choose=${id=>{setDirect(true);pickGoal(id);");
 s=swap(s,"if (cty === COUNTRY) { setStep('goal'); return; } try { sessionStorage.setItem('fl_resume', 'goal'); }",`const afterCountry=direct?'start':'goal';
   if(cty===COUNTRY){setStep(afterCountry);return}
   try{if(direct)sessionStorage.setItem('cc82_path',goal);sessionStorage.setItem('fl_resume',afterCountry)}`);
 s=swap(s,'function PracticeQuiz({ nav, mode, section }) {','function PracticeQuiz({ nav, mode, section, questions, daily82 }) {');
 s=swap(s,'useMemo(() => buildPractice(mode, section), [mode, section])','useMemo(() => questions?questions.map(q=>({q,l:q.lesson})):buildPractice(mode, section), [mode, section,questions])');
 s=swap(s,"const titles = { ravviva:", "const titles = { review82:'Review complete', ravviva:");
 s=swap(s,'const ok = sel === q.ans; recordAnswer(q, ok); after(ok);',`const ok = sel === q.ans; recordAnswer(q, ok); after(ok);
    if(daily82&&i===items.length-1)s2set(s=>({daily82:{...s.daily82,[daily82]:{date:dayKey(),correct:okN+Number(ok),total:items.length}}}));`);
 return s;
}
export function french(english){
 let s=swap(english,"const LANG = 'en';","const LANG = 'fr';");
 s=swap(s,"const LOC = LANG === 'en' ? 'en-US' : 'it-IT';","const LOC = 'fr-FR';");
 s=swap(s,"const GRP = LANG === 'en' ? ',' : '.', DEC = LANG === 'en' ? '.' : ',';", "const GRP = '\\u202f', DEC = ',';");
 s=swap(s,"LANG === 'en' ? ' and ' : ' e '","' et '");
 // Use the translated international set for identical game seeds.
 s=swap(s,"const L = LINGUE.indexOf(lingua) >= 0 ? lingua : 'it'", "const L = lingua==='fr'?'en':LINGUE.indexOf(lingua) >= 0 ? lingua : 'it'");
 s=swap(s,'r.lang = L;', "r.lang = lingua==='fr'?'fr':L;");
 s=swap(s,"G = en ? ',' : '.', D = en ? '.' : ','","G = '\\u202f', D = ','");
 s=swap(s,'return en ? sim + t : t + NB + sim;', 'return t + NB + sim;');
 s=swap(s,"const NEWS_MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']","const NEWS_MESI = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']");
 // Keep the plan IDs used for local purchases. Only format the price for France.
 s=swap(s,"const PRO_YEAR = CUR + '34.99', PRO_MONTH = CUR + '2.99';", "const PRO_YEAR = '34,99 €', PRO_MONTH = '2,99 €';");
 s=swap(s,"CUR + '2.92 a month'","'2,92 € par mois'");
 s=swap(s,"const PRO_TRIAL_LINE = `7-day trial, then ${PRO_YEAR} a year.`;", "const PRO_TRIAL_LINE = `7 jours d’essai, puis ${PRO_YEAR} par an.`;");
 // Reuse the English live protocol. For every international question the
 // server sends the same options as in the lessons, in the same order.
 const index={},direct=JSON.parse(english.match(/const BASI_UNITS = (.+);/)[1]);
 for(const u of direct)for(const l of u.lessons)l.ex.filter(q=>q.type==='mcq').forEach((q,i)=>{
   index[q.q]=[l.key,i];
 });
 s=swap(s,"v: SFIDE_V, lang: LANG","v: SFIDE_V, lang: 'en'");
 s=swap(s,"if (m.t === 'domanda') { this.dollari",`if(m.t==='domanda'){
        const pair=liveQuestionsFR[m.q];
        this.questionFR=pair&&lessonQuestions(lessonByKey(pair[0]))[pair[1]];
        if(this.questionFR){m.q=this.questionFR.q;m.o=this.questionFR.options;m.l='fr'}
      }
      if(m.t==='esito'&&this.questionFR)m.e=this.questionFR.exp;
      if (m.t === 'domanda') { this.dollari`);
 s=translateUI(s);
 // Localised questions reuse the original formatting expressions in order.
 const templates=JSON.parse(src('fr/quiz.json'));
 for(const [key,question] of Object.entries(templates)){
   const i=s.indexOf('    '+key+': {',s.indexOf('const STAMPI ='));
   const a=s.indexOf('q: (p, W) => `',s.indexOf('      en: {',i)),b=s.indexOf('`,',a+15);
   const fields=s.slice(a,b).match(/\$\{[^}]+\}/g)||[];
   if(i<0||a<0||b<0||fields.length!==question.split('#').length-1)throw Error('Quiz FR: '+key);
   s=s.slice(0,a)+'q: (p, W) => `'+question.replace(/#/g,()=>fields.shift())+s.slice(b);
 }
 return s+'\nconst liveQuestionsFR='+JSON.stringify(index)+';\n';
}
