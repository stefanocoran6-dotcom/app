// Inserite da build82 nella sigla originale. Rally, moneta e lettere condividono
// l'asse del viewBox 393 × 852, anche alla riapertura con il font ancora in arrivo.
function logoFrame82(s,t){
 const [axis,y,width]=s.target;
 const scale=mix(1,width/288,ease(t,4160,4590));
 const half=-s.letters[0].x*scale;
 const gap=11*shutter(t,3440,3630,3790,3960);
 const center=axis+half*(1-ease(t,3490,3950))+gap*.5;
 return {scale,center,y:mix(523,y,ease(t,4224,4620))+5*pulse(t,4100,4260),
   coin:center-half-gap-59*pulse(t,3355,3670)};
}

function homeTransition(s,t){
 if(t<=3520){alpha(s.word,0);return}
 const {center,y,scale}=logoFrame82(s,t);
 transform(s.word,shift(center,y)+' '+size(scale));
 const c=ease(t,3830,3980);
 s.letters.forEach(({node,x},i)=>{
   const arrive=3520+(i-1)*39,land=ease(t,arrive,arrive+207);
   const hop=pulse(t,arrive+107,arrive+320);
   alpha(node,i?land:c);
   transform(node,i?
     shift(x+10*(1-c),42*(1-land)-hop*9)+' rotate('+((1-land)*16)+') '+size(land+.027*hop):
     shift(x,0)+' '+size(.84+.16*c));
 });
 alpha(s.word,1);
}

export function centerSplash(source,mark,swap,range,firstScene,sound){
 if((mark.match(/data-x="/g)||[]).length!=='centcraft'.length)throw Error('Marchio incompleto');
 let code=range(source,'  </svg>\n  <div class="cc-word">',"  root.classList.add('isLaunching')",()=>mark+'  </svg>`;\n');
 code=swap(code,"const word=g('.cc-word');","const word=g('.word82');");
 code=swap(code,"letters:all('.cc-word span')","letters:all('.word82 path').map(node=>({node,x:Number(node.getAttribute('data-x'))}))");
 code=swap(code,'w:word.offsetWidth,h:word.offsetHeight,','');
 code=range(code,'     if(!scene.w||now<3550){','     splashFrame(scene,now);',()=>'');
 code=range(code,'function homeTransition(s,t){','function splashFrame(s,ms) {',()=>logoFrame82.toString()+'\n'+homeTransition.toString()+'\n');
 code=swap(code,'const left=(393-s.w)/2+s.letters[0].offsetWidth/2-13*(1-ease(t,3830,3980));','const left=logoFrame82(s,t).coin;');
 code=swap(code,'xx=mix(196.5,left,c);','xx=mix(196.5,logoFrame82(s,h).coin,c);');
 code=swap(code,'x=68+(42+h*98)','x=logoFrame82(s,t).coin+(42+h*98)');
 code=swap(code,'(start===958?196:97)','s.target[0]');
 // Il primo ingresso ha una scena e una traccia proprie. La riapertura
 // e la sigla lunga continuano ad usare i fotogrammi originali.
 code=swap(code,'function play81(root, quick, onDone) {',
   'function play81(root, quick, onDone, first=false) {\n const opening=first && !quick, end=opening?FIRST_END:END;');
 code=swap(code,'if(now>=END)', 'if(now>=end)');
 code=swap(code,'splashFrame(scene,now);','if(opening) firstFrame(scene,now); else splashFrame(scene,now);');
 code=swap(code,'1-ease(now,5470,5720)','1-ease(now,end-250,end)');
 code=swap(code,"scene=makeSplash(stage,'avvio');",
   "scene=makeSplash(stage,'avvio');\n   if(opening){prepareFirst(scene); firstFrame(scene,0); audio.src='data:audio/mpeg;base64,"+sound+"';}");
 return code+'\n'+firstScene;
}
