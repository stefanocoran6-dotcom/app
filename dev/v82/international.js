// Le catalogue international conserve ses identifiants de leçons et de parcours.
// Les écrans, la progression par chapitre et l'ordre des révisions sont communs.
const List79=ListChecks,Book79=GraduationCap;
function attiva79(){
 const c=currentCourse()||courseById('basi');
 const caps=misUnits(c).map((u,i)=>({u,n:i+1,q:u.name,corso:{title:misName(c)}}));
 return {id:misGet().goal,title:'intl:'+misGet().goal,name:misName(c),caps};
}
function stato79(r){
 const lessons=r.caps.flatMap(x=>unitLessons(x.u)),total=lessons.length;
 const pending=lessons.filter(l=>!isHad(l.key)),done=total-pending.length;
 const last=s2get().seen?.[lessons[0]?.course.id];
 const next=pending.find(l=>l.key===last)||pending[0];
 return {lessons,total,done,next,active:r.caps.find(x=>x.u===next?.unit),percent:total?Math.round(done/total*100):0};
}
const titolo79=r=>r.name;
const openLesson79=(nav,l)=>nav.go('lezione',{key:l.key});
const apri78=(nav,x)=>nav.go('percorso',{course:unitLessons(x.u)[0].course.id,unit:x.u.id});
const nErr80=n=>plural(n,'mistake','mistakes');
const tail80=a=>a?.at(-1), gruppo80=q=>q.lesson.key,nome80=q=>q.lesson.title;
const extra80=()=>[];
function avvia80(nav,title,qs,opts={}){
 if(!qs.length)return nav.toast('Nothing to review yet.');
 nav.go('pratica',{mode:'review82',questions:qs,...opts});
}
function WelcomeIntl82({guide,choose,rest,setRest}){
 return html`<div class="o-scr page79 craft81 welcome81">
  <div class="o-scroll"><div class="o-col wrap79">
   <${Hero81} title="Where should we start?" pill="Hi, I’m Rally!" action=${guide}
     tools=${html`<${Languages82}/>`}
     cta=${html`${Ico(Compass,21)} Help me choose`}/>
   <section class="o-sheet body79">
     <h2>Choose a path</h2><p class="muted79">You can change it anytime.</p>
     ${GOALS.map(([id,,sub,icon])=>html`<${Item79} key=${id} title=${MIS_PATHS[id].name}
       icon=${icon} color=${MIS_PATHS[id].color} sub=${sub} click=${()=>choose(id)}/>`)}
     <label class="o-link restore81">${rest?.busy?'One moment…':'Restore my backup'}
       <${RestoreInput} busy=${rest?.busy} onBusy=${()=>setRest({busy:true})} onErr=${err=>setRest({err})}/>
     </label>
     ${rest?.err&&html`<p role="alert">${rest.err}</p>`}
   </section>
  </div></div>
 </div>`;
}
function PathIntl82({nav,change=false}){
 useS2();
 const r=attiva79();
 const go=id=>{misSetGoal(id);nav.tab(change?'allenati':'home')};
 return html`<${Page79} nav=${nav} title=${change?'Choose a path':'Your chapters'} pill=${r.name} pose="saluta" color="#85eabe">
  ${!change&&r.caps.map(x=>html`<${Item79} key=${x.u.id} title=${x.q} sub=${chapter81(x.u).done+' / '+unitLessons(x.u).length}
   icon=${icon81(x.u,x.n)} color=${AZ} click=${()=>apri78(nav,x)}/>`)}
  ${!change&&html`<h2 class="gap79">Change path</h2>`}
  ${GOALS.map(([id,,sub,icon])=>html`<${Item79} key=${id} title=${MIS_PATHS[id].name} icon=${icon} selected=${id===r.id}
    color=${MIS_PATHS[id].color} sub=${sub} click=${()=>go(id)}/>`)}
 <//>`;
}
function MenuIntl82({nav,kind,errori}){
 useS2();
 const p=profilo80(),c=currentCourse(),math=kind==='math',sim=kind==='sim',tests=kind==='test';
 const rows=math?PALESTRA.map((v,i)=>[PALESTRA_VISTA[i][2],PALESTRA_VISTA[i][3],()=>nav.go('pratica',{mode:'lab',lab:v.id,palestra:true}),PALESTRA_VISTA[i][0]]):
 sim?p.lessons.filter(l=>l.flow?.some(x=>x.type==='lever'||x.type==='sandbox'||x.model)).map(l=>[l.title,l.unit.name,()=>openLesson79(nav,l),SlidersHorizontal]):
 tests?[
 ['Level test','5 questions',()=>nav.go('testInizio',{kind:'level',course:c.id}),Compass],
 ...testableSections(c).map(sec=>[sec.name,plural(allQuestions(sec.lessons).length,'question','questions'),()=>nav.go('testInizio',{kind:'unit',course:c.id,section:sec.id}),Flag])]:
 [[errori?'Redo your mistakes':'Review mistakes',nErr80(p.err.length),()=>avvia80(nav,'',p.err.slice(0,10)),Target],
 ...(!errori?[
 ['Mixed quiz','Questions from your path',()=>nav.go('pratica',{mode:'mix'}),Shuffle],
 ['Weak spots','Based on your answers',()=>nav.go('deboli'),BarChart3],
 ...p.r.caps.map(x=>[x.q,'',()=>avvia80(nav,'',p.rip.filter(q=>q.lesson.unit===x.u).slice(0,10)),History])
 .filter((_,i)=>p.rip.some(q=>q.lesson.unit===p.r.caps[i].u))
 ]:[])];
 return html`<${Page79} nav=${nav} title=${math?'Do the math':sim?'Simulations':tests?'Tests':'Review'} pill=${p.r.name} pose="allena2" color="#cebcff">
   ${rows.map(([t,sub,go,ico],i)=>html`<${Item79} key=${i} icon=${ico} title=${t} sub=${sub} color=${[AZ,MENTA,LILLA][i%3]} click=${go}/>`)}
   ${sim&&!rows.length&&html`<p class="copy79">No simulations in this path yet.</p>`}
 <//>`;
}
const internationalRoutes82={
 tappe79:p=>html`<${PathIntl82} ...${p}/>`,
 percorso80:p=>html`<${PathIntl82} ...${p} change=${true}/>`,
 conti80:p=>html`<${MenuIntl82} ...${p} kind="math"/>`,
 simula80:p=>html`<${MenuIntl82} ...${p} kind="sim"/>`,
 prove80:p=>html`<${MenuIntl82} ...${p} kind="test"/>`,
 rivedi80:p=>html`<${MenuIntl82} ...${p} kind="review"/>`
};
