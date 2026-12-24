// La sigla con le figure nello stile di Rally. Qui cambiano solo i disegni (sigla-disegni.json, fatti da studio/come-rally/apertura.mjs):
// tempi e movimenti restano quelli di v81/sigla.js, che trova ogni pezzo per nome (.leaf, .penny, .seal, .inspect, .asset-mix…).
import {readFileSync} from 'node:fs';
const DISEGNI=readFileSync(new URL('./sigla-disegni.json',import.meta.url),'utf8').trim();
function bookArt(){
 const side=()=>'<g class="leaf">'+['#384AA8','#6378DE','#E8D2A2'].map(c=>shape('M0 0',c,0)).join('')+seq(3,()=>shape('M0 0','none',1.8,'#CDB27C'))+['#F1DFB6','#F8ECCD','#FFFDF3','#EFE0BC'].map(c=>shape('M0 0',c,0)).join('')+'</g>';
 return '<g class="volume">'+side()+side()
 +'<g class="flaps">'+seq(3,i=>shape('M0 0',i%2?'#F6E7C4':'#FFFFFF',0))+'</g>'
 +'<g class="wrap">'+shape('M0 0','#4153B8',0)+shape('M0 0','#6378DE',0)+'</g>'
 +'<g class="leatheredge">'+shape('M0 0','#2F3E96',0)+line('M0 0','#8393EC',2.6)+'</g>'
 +'<g class="binding">'+shape('M0 0','#384AA8',0)+line('M0 0','#D9C08C',2.4)+'</g>'
 +'<g class="bookmark">'+DISEGNI.segnalibro+'</g></g>';
}
function roadArt(){
 const pathLayer=(stroke,thickness,dashed=false)=>seq(stops.length,i=>shape('M0 0','none',thickness,stroke,'class="step-path p'+i+'"'+(dashed?' stroke-dasharray="1 9"':'')));
 const marker=i=>DISEGNI.numero+'<text fill="#6B4406" x="-.6" y="5.8" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="18" text-anchor="middle">'+(i+1)+'</text>';
 return '<g class="lesson-route">'+pathLayer('#1E9C73',11.5)+pathLayer('#4FD6A5',7.6)+pathLayer('#E9FFF6',2.2,true)
 +group(el(0,0,15,4,'#7A5C2E'),'class="coin-contact"')+group(DISEGNI.partenza,'class="start-dot"')
 +['maialino','titolo','bilancio','portafoglio'].map((nome,i)=>group(group(el(1,0,50,8,'#7A5C2E'),'opacity=".2" class="under"')
 +group(DISEGNI[nome],'class="sculpt"')+group(marker(i),'class="numbered"')
 +group(el(0,0,23,23,'none',3,'#FFC01E'),'class="ringlet"')
 +group(seq(7,()=>group(gleam)),'class="sparkles"'),'class="step-'+i+'"')).join('')+'</g>';
}
// il cielo è una tinta sola, i raggi sono quelli di fine lezione
function ambient(){
 return group(box(-400,-200,1200,1260,0,'#85e2bc',0),'class="sky"')
 +'<g class="halo">'+el(0,0,236,252,'#9DEDCF')+group(seq(16,i=>at(0,0,shape('M0 0L-88 -730H88Z','#F6F3B4',0),1,i*22.5)),'class="beams"')+el(0,0,142,152,'#C4F5DC')+'</g>';
}
export function sigla100(s){
 const uno=(a,b)=>{if(s.split(a).length!==2)throw Error('Sigla · riferimento da aggiornare '+a);s=s.replace(a,()=>b)};
 const tratto=(da,a,b)=>{const i=s.indexOf(da),j=s.indexOf(a,i+1);if(i<0||j<0||s.indexOf(da,i+1)>=0)throw Error('Sigla · tratto da aggiornare '+da);s=s.slice(0,i)+b+s.slice(j)};
 // la sigla resta ferma sull'ultimo fotogramma finché la casa sotto non è pronta (al massimo un secondo e mezzo)
 uno('export function play81(root, quick, onDone) {','export function play81(root, quick, onDone, attendi) {\n let fino,sfuma=false;attendi?.then(()=>{attendi=null});\n const sfumata=()=>{if(!sfuma){sfuma=true;window.dispatchEvent(new Event(\'sfuma100\'))}};');
 uno('   now=time-start;\n','   now=time-start;\n   if(attendi&&now>5440){if(time<(fino??=time+1500)){start=time-5440;now=5440}else attendi=null}\n   if(now>=5470)sfumata();\n');
 uno('const finish=()=>{if(!closed){dispose();onDone();}};','const finish=()=>{if(!closed){sfumata();dispose();onDone();}};');
 // le figure
 tratto('function paintSet(u){','function bookArt(u){','');
 tratto('function bookArt(u){','// I quattro livelli del piano.',bookArt.toString()+'\n');
 tratto('// I quattro livelli del piano.','const stops=','');
 tratto('function roadArt(uid){','function ambient(uid){',roadArt.toString()+'\n');
 tratto('function ambient(uid){','function makeSplash(root,unique){',ambient.toString()+'\n');
 uno('const urlColor=(n,u)=>\'url(#\'+n+\'-\'+u+\')\';\n','const DISEGNI='+DISEGNI+';\n');
 uno('<defs>${paintSet(unique)}<symbol','<defs><symbol');
 tratto(' <g stroke="#191b21" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(60.5 61) rotate(34)">','</symbol>','${DISEGNI.moneta}');
 tratto('   <radialGradient id="aura-${unique}">','   <clipPath id="curtain-${unique}">','');
 uno("${el(0,0,96,12,'#148b70',3.3,'#fff797')}${el(0,1.3,87,8,'#156452')}",'${DISEGNI.anelloDietro}');
 uno("${shape('M-96 0H96C96 16 -96 16 -96 0Z','#28be8d',0)}${line('M-96 0C-96 16 96 16 96 0','#fffcc9',3.2)}${line('M-72 13Q-41 19 -8 19','#f9ffec',2.45)}",'${DISEGNI.anelloDavanti}');
 uno("${el(0,0,107,132,'url(#aura-'+unique+')')}${el(0,0,33,33,'#fffed9')}","${el(0,0,100,112,'#FFF7C4')}${el(0,0,50,52,'#FFFFFF')}");
 tratto('    <g class="edge3d"','    <use href="#coin"','    <g class="edge3d">${DISEGNI.taglio}</g>\n');
 // l'ombra della piega accanto alla cucitura
 uno('trace(6,7),trace(3,3),trace()];',"trace(6,7),trace(3,3),trace(),'M0 0L15 '+(15*(back-3)/(.4*far))+'L15 '+(h+15*(front-1-h)/(.46*near))+'L0 '+h+'Z'];");
 tratto('const tinyC=','const line=','');
 const resti=s.replace(/^const (ORIGINAL_RALLY|DISEGNI) ?= ?[\s\S]*?;\n/gm,'').match(/.{0,50}(urlColor|flatToken|tinyC|fill="url\(|stroke="#191b21").{0,50}/g);
 if(resti)throw Error('Sigla · è rimasto un pezzo del disegno vecchio: '+resti.join(' … '));
 return s;
}
