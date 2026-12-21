// I quattro blocchi iniziali della lezione mantengono gli indici esistenti.
// Calcoli, quiz, richiamo, XP e avanzamento restano in LessonScreen.
export function integraLezione95(s,uno,tratto){
 // Con lo scatto originale di 4 anni non si poteva provare l'anno 30.
 tratto('function CompoundWidget()', 'function LessonScreen(', parte=>parte
  .replace('function CompoundWidget()', 'function CompoundWidget({composto95=false}={})')
  .replace('3 * n / 4, n];', '3 * n / 4, n].map(Math.round);')
  .replace('min="4" max="40" step="4"', 'min="4" max="40" step=${composto95?1:4}')
  .replace('background: AZ,', "background: composto95?'#ffdf46':AZ,")
  .replace('background: T_AZ,', "background: composto95?AZ:T_AZ,")
  .replace("[T_AZ, 'Interessi sui", "[composto95?AZ:T_AZ, 'Interessi sui")
  .replace("[AZ, 'Interessi sugli", "[composto95?'#ffdf46':AZ, 'Interessi sugli"));
 uno('if(inizia82)return html`<${PrimaTeoria82}',[
  "if(l.key==='basi-1-3'&&!done&&i<4&&!ask)return html`<${Composto95} key=${i} nav=${nav} l=${l} i=${i} st=${st} res=${res} setRes=${setRes} vai=${setI}/>`;",
  "  if(inizia82&&l.key!=='basi-1-3')return html`<${PrimaTeoria82}"
 ].join('\n'));
}
