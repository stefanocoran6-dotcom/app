// Miniature della città. Le coordinate del casco sono quelle della posa calmo.svg.
function Operaio95({}){
 return html`<svg width="100%" height="100%" viewBox="6 -4 148 174" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" style="display:block">
  <image href="./rally/calmo.svg" x="-34" y="-44" width="228" height="236"/>
  <g stroke="#191d2c" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M32 33Q35 4 80 4Q124 4 128 33Z" fill="#ffda40"/>
    <path d="M94 7Q114 12 111 32H126Q122 13 94 7" fill="#ffae32" stroke="none"/>
    <path d="M48 18Q53 13 63 12" fill="none" stroke="#fff9cd" stroke-width="3.6"/>
    <path d="M69 30L71 6L74 0H86L89 6L91 30Z" fill="#ffe478"/>
    <circle cx="80" cy="18" r="10.2" fill="#fff"/>
    <path d="M84 14A5.6 5.6 0 1 0 84 22" fill="none" stroke-width="4.3"/>
    <path d="M19 34Q80 23 141 34Q147 36 142 44Q139 47 131 44Q80 35 29 44Q21 47 18 42Q15 37 19 34Z" fill="#ffb332"/>
  </g>
 </svg>`;
}
function sigillo95(x,y,r){
 return html`<g transform=${'translate('+x+' '+y+') scale('+r/10+')'} stroke="#191d2c" stroke-width="2.1" stroke-linecap="round">
   <circle r="10" fill="#ffda40"/>
   <path d="M4 -4A5.6 5.6 0 1 0 4 4" stroke-width="3.5" fill="none"/>
 </g>`;
}
// Tutti gli edifici poggiano su y=196. L'inquadratura si adatta alla sagoma.
function facciata95(tipo,notte){
 const oro='#ffeb8c',vetro=notte?oro:'#bce6ff',scuro='#161c2d';
 const vista=(x,y,w,corpo)=>({x,y,w,h:204-y,corpo});
 const porta=html`<g><path d="M58 196V167a14 14 0 0 1 28 0v29Z" fill="#ad5732"/><circle cx="80" cy="181" r="2.3" stroke="none" fill="#ffdc54"/></g>`;
 switch(tipo){
 case 1:return vista(25,0,94,html`<g><path d="M72 22V4L90 10L72 15" fill="#ffda40"/>
   <path d="M46 98H98V196H46Z" fill="#fff3cd"/>
   <path d="M84 98H97V194H84Z" fill="#ffdf95" stroke="none"/>
   <path d="M37 196V178H107V196ZM42 107V97H102V107Z" fill="#f3a64b"/>
   <path d="M43 97V53H101V97Z" fill="#8fc6ff"/>
   <path d="M88 96V54H100V96Z" fill="#65a8ee" stroke="none"/>
   <path d="M37 54L72 20L107 54Z" fill="#ff8d59"/>
   <path d="M72 23L80 52H102Z" stroke="none" fill="#e66c35"/>
   <circle cx="72" cy="75" r="17.5" fill=${notte?'#fff8dd':'white'}/>
   <path d="M72 63V75L80 81M72 59V61M56 75H58M72 91V89M88 75H86" fill="none"/>
   <path d="M65 145V134a7 7 0 0 1 14 0V145ZM72 128V145" fill=${notte?oro:'#ffedaf'}/>
   <g transform="translate(18 39.2) scale(.75 .8)" stroke-width="3.6">${porta}</g>
 </g>`);
 case 2:return vista(5,68,134,html`<g>
   <rect x="17" y="106" width="110" height="90" fill="#fff3cd"/>
   <rect x="25" y="74" width="75" height="30" rx="6" fill="white" transform="translate(9 -1)"/>
   ${sigillo95(51,88,9)}
   <path d="M68 84H96M68 92H86" stroke-width="3.3"/>
   <path d="M24 147H80V183H24Z" fill=${vetro}/>
   <path d="M21 182H84V187H21Z" fill="#eca24b"/>
   <path d="M93 196V147H117V196Z" fill="#ff8e5e"/>
   <rect x="97" y="153" width="16" height="15" rx="2" fill=${oro}/>
   <circle cx="112" cy="176" r="2" stroke="none" fill=${scuro}/>
   <g fill="#ffb840" stroke-width="2.3">
    <ellipse cx="42" cy="176" rx="9" ry="5.8" transform="rotate(10 42 176)"/>
    <ellipse cx="60" cy="176" rx="9" ry="5.8" transform="rotate(10 60 176)"/>
    <path d="M40 172L43 176M58 172L61 176"/>
   </g>
   <path d="M10 103H134V113H10Z" fill="#eca24b"/>
   ${Array.from({length:6},(_,i)=>html`<path key=${i} transform=${'translate('+(9+21*i)+' 121)'} d="M0 0H21V22A10.5 10.5 0 0 1 0 22Z" fill=${i%2?'#fff':'#46c49d'}/>`)}
 </g>`);
 case 3:return vista(14,8,116,html`<g>
   <path d="M53 51V19L59 13H91V51Z" fill="white"/>
   <path d="M62 23H82M62 31H82M62 39H74"/>
   <path d="M25 51H119V196H25Z" fill="#8fc6ff"/>
   <path d="M97 52H117V194H97Z" fill="#64a8ee" stroke="none"/>
   <path d="M20 48H124V58H20Z" fill="#fff"/>
   ${Array.from({length:12},(_,i)=>html`<rect key=${i} x=${36+i%3*26} y=${67+25*Math.floor(i/3)} width="19" height="16" rx="2.7" fill=${!notte&&(i===1||i===7)?'#ecf6ff':oro}/>`)}
   <path d="M57 196V168H87V196Z" fill=${scuro}/>
   <path d="M72 167V195" stroke="#bce6ff" stroke-width="2"/>
   <path d="M50 163H94V170H50Z" fill="white"/>
 </g>`);
 case 4:return vista(0,51,144,html`<g>
   <path d="M72 77V56L91 62L72 68" fill="#49c49e"/>
   <path d="M22 116H122V189H22Z" fill="#a88beb"/>
   <path d="M60 181V151a12 12 0 0 1 24 0V181Z" fill=${scuro}/>
   ${[24,46,87,109].map(x=>html`<rect key=${x} x=${x} y="122" width="11" height="55" fill="white"/>`)}
   <path d="M12 114H132V125H12ZM11 176H133V188H11Z" fill="white"/>
   <path d="M4 196V186H140V196ZM7 114L72 77L137 114Z" fill="#cfbaff"/>
   ${sigillo95(72,101,10)}
 </g>`);
 case 5:return vista(0,116,144,html`<g>
   <path d="M21 200L52 167H92L123 200" stroke="none" fill="#68baff"/>
   <path d="M49 193Q56 189 63 193T77 193" stroke="white" stroke-width="2" fill="none"/>
   <path d="M15 163V138Q72 113 129 138V163M34 134V150M53 127V149M72 126V148M91 127V149M110 134V150" fill="none"/>
   <path d="M12 136Q72 109 132 136V141Q72 114 12 141Z" fill="#ff935e"/>
   <path d="M9 196V156Q72 129 135 156V196H117C110 164 34 164 27 196Z" fill="#ffdf93"/>
   <path d="M29 188C38 160 106 160 115 188C98 166 46 166 29 188" fill="#eda14f" stroke="none"/>
   ${[11,133].map(x=>html`<g key=${x}>
    <rect x=${x-6} y="148" width="12" height="48" fill="#fff5cf"/>
    <circle cx=${x} cy="144" r="7" fill=${oro}/>
    <path d="M-10 196Q-9 183 -2 189Q2 181 10 196" transform=${'translate('+x+' 0)'} fill="#208d72" stroke="none"/>
   </g>`)}
 </g>`);
 case 6:return vista(6,66,132,html`<g>
   <path d="M95 114V73H111V114Z" fill="#fff5cf"/><path d="M92 79H114V72H92Z" fill="#eca24b"/>
   <path d="M24 196V128H120V196Z" fill="#ffc0c1"/>
   <path d="M92 129H118V194H92Z" fill="#ff93ac" stroke="none"/>
   <path d="M14 135L72 83L130 135Z" fill="#ff8e5e"/>
   <path d="M73 87L83 133H124Z" fill="#e6673c" stroke="none"/>
   <circle cx="72" cy="118" r="9" fill=${oro}/>
   <path d="M63 118H81M72 109V127" stroke-width="2"/>
   ${porta}
   ${[42,102].map(x=>html`<g key=${x} transform=${'translate('+x+' 0)'}>
     <rect x="-10" y="149" width="20" height="22" rx="2" fill=${vetro}/>
     <path d="M-10 160H10M0 149V171M-12 174H12" fill="none" stroke-width="2.1"/>
     <g stroke="none"><circle cx="-6" cy="171" r="4" fill="#ff6464"/><circle cy="170" r="4" fill=${oro}/><circle cx="6" cy="171" r="4" fill="#ef5482"/></g>
   </g>`)}
 </g>`);
 case 7:return vista(10,12,124,html`<g>
   ${notte&&[1,.9,.8,.7,.6,.5,.4,.3,.2,.1].map(r=>html`<path key=${r} transform=${'translate(72 50) scale('+r+')'} d="M0 0L-126 -34V34ZM0 0L126 -34V34Z" fill="#fff7ae" opacity=".1" stroke="none"/>`)}
   <path d="M47 176L56 61H88L97 176Z" fill="#fff"/>
   <path d="M54 91L56 67H88L90 91ZM51 114H93L95 140H49Z" fill="#ff6669"/>
   <path d="M58 69V41H86V69Z" fill=${oro}/><path d="M72 42V67"/>
   <path d="M50 71V62H94V71ZM64 176V157a8 8 0 0 1 16 0V176Z" fill=${scuro}/>
   <path d="M53 42L72 22L91 42Z" fill="#ff696b"/>
   <circle cx="72" cy="19" r="4" fill=${oro}/>
   <path d="M14 196Q18 170 46 173H98Q126 170 130 196Z" fill="#a8bcd5"/>
 </g>`);
 case 8:return vista(8,30,128,html`<g>
   <path d="M22 196V88H40V48H105V88H122V196Z" fill="#79debd"/>
   <path d="M87 49H103V90H120V194H87Z" fill="#41c59d" stroke="none"/>
   <path d="M34 48V39H110V48ZM16 88V79H128V88ZM14 196V186H130V196Z" fill="#fff"/>
   <rect x="34" y="101" width="76" height="46" rx="4" fill=${scuro}/>
   <path d="M42 135L55 120L70 131L96 112M85 112H96V123" fill="none" stroke="#ffdc49" stroke-width="4"/>
   <path d="M52 186V159H92V186M72 159V186" fill=${vetro}/>
   ${sigillo95(72,63,11)}
 </g>`);
 case 9:return vista(0,55,144,html`<g>
   <path d="M72 74V60" fill="none"/>
   <circle cx="72" cy="61" r="4" fill=${oro}/>
   <path d="M35 113A37 37 0 0 1 109 113ZM17 186V119H127V186Z" fill="#ffb267"/>
   <path d="M93 112Q92 82 72 77Q104 80 107 112Z" fill="#ef8e47" stroke="none"/>
   <path d="M11 112H133V122H11ZM7 185H137V196H7Z" fill="#ffedcd"/>
   ${[31,51,71,91,111].map(x=>html`<path key=${x} transform=${'translate('+x+' 0)'} d="M-7 185V142a7 7 0 0 1 14 0V185Z" fill=${x===71?scuro:vetro}/>`)}
   <path d="M19 157H59M85 157H125" stroke="#fff1d2" stroke-width="4"/>
 </g>`);
 case 10:return vista(0,33,144,html`<g>
   <path d="M72 63V39L94 46L72 53" fill="#ffda40"/>
   <path d="M9 196V97H135V196Z" fill="#eb857c"/>
   <path d="M4 108V98H140V108ZM3 196V186H141V196Z" fill="#fff6da"/>
   ${[19,106].flatMap(x=>[123,155].map(y=>html`<rect key=${x+'-'+y} x=${x} y=${y} width="19" height="21" rx="3" fill=${vetro}/>`))}
   <path d="M47 196V93H97V196Z" fill="#fff2cb"/>
   <path d="M38 96L72 63L106 96Z" fill="#69a7f6"/>
   <path d="M55 114Q64 111 72 116Q80 111 89 114V135Q80 132 72 137Q64 132 55 135ZM72 116V137" fill="#fff" stroke-width="2.6"/>
   ${porta}
 </g>`);
 case 11:return vista(0,73,144,html`<g>
   <path d="M14 196V121H130V196Z" fill="#8fc8ff"/>
   <path d="M4 124Q24 78 72 78T140 124Z" fill="#96e6c6"/>
   <circle cx="72" cy="103" r="15" fill="#fff"/>
   <path d="M72 93V103H80M46 196L61 163H83L98 196Z" fill="none"/>
   <rect x="46" y="118" width="52" height="67" rx="14" fill="#ff8060"/>
   <rect x="52" y="127" width="40" height="33" rx="6" fill=${vetro}/>
   <path d="M72 128V160M54 186V190M90 186V190"/>
   ${[59,85].map(x=>html`<circle key=${x} cx=${x} cy="172" r="5" fill=${oro}/>`)}
 </g>`);
 default:return vista(0,39,144,html`<g>
   <path d="M19 125A53 53 0 1 1 125 125Z" fill="#bba6ff"/>
   <path d="M55 124Q55 77 72 73Q89 77 89 124Z" fill=${scuro}/>
   <path d="M25 196V123H119V196Z" fill="#fff4d8"/>
   <path d="M15 118H129V129H15Z" fill="#8ec6fe"/>
   ${[35,92].map(x=>html`<rect key=${x} x=${x} y="151" width="17" height="21" fill=${vetro}/>`)}
   ${porta}
   <g transform="translate(70 101) rotate(-35)">
    <path d="M-5 -9H65V9H-5Z" fill="#ffdc54"/>
    <path d="M50 -15H62V15H50Z" fill="#c9e6ff"/>
    <circle r="10" fill="#ff915b"/>
   </g>
 </g>`);
 }
}
function Edificio95({n,stato,progresso=0,notte=false}){
 const indice=Math.max(1,Math.trunc(n)||1);
 const tipo=(indice-1)%12+1;
 const penna='#191d2c';
 const svg=(vista,contenuto)=>html`<svg width="100%" height="100%" preserveAspectRatio="xMidYMax meet" viewBox=${vista} style=${notte&&tipo===7&&stato==='finito'?'display:block;overflow:visible':'display:block'} aria-hidden="true" focusable="false" stroke=${penna} stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" fill="none">${contenuto}</svg>`;
 if(stato==='lotto')return svg('0 0 140 204',html`<g>
    <path d="M8 199L23 177H132L117 199Z" stroke="#16785d" stroke-width="2.6" fill="#3fbc98" stroke-dasharray="6 7"/>
    <path d="M70 188V163" stroke-width="4"/>
    <circle cx="70" cy="159" r="18" stroke-width="3.5" fill="#fff"/>
    <text x="70" y="166" fill=${penna} stroke="none" text-anchor="middle" font-size="21" font-family="inherit" font-weight="850">${indice}</text>
  </g>`);
 const {x,y,w,h,corpo}=facciata95(tipo,notte);
 const vista=[x,y,w,h].join(' ');
 if(stato!=='cantiere')return svg(vista,html`<g>
   <ellipse cx="72" cy="198" rx=${(w-7)/2} ry="5" fill="#145846" stroke="none" opacity=".29"/>
   ${corpo}
 </g>`);
 // Il progetto rimane in trasparenza sopra i piani già costruiti. Due viewport SVG
 // annidati ritagliano il disegno senza condividere id fra le mappe di più corsi.
 const p=Math.min(1,Math.max(0,Number(progresso)||0));
 const altezza=Math.min(145,h*108/w);
 const quota=Math.round(200-altezza*(.29+.71*p));
 const gancio=44+17*(1-p);
 const tavola=html`<svg x="3" y="55" width="108" height="145" viewBox=${vista} preserveAspectRatio="xMidYMax meet">${corpo}</svg>`;
 return svg('0 0 158 204',html`<g>
   <ellipse cx="57" cy="198" rx="54" ry="5" fill="#145846" stroke="none" opacity=".29"/>
   <g opacity=".23">${tavola}</g>
   <svg x="0" y=${quota} width="115" height=${202-quota} viewBox=${'0 '+quota+' 115 '+(202-quota)} overflow="hidden">${tavola}</svg>
   <g stroke-width="2.2">
     <path d="M123 193V16H136V193Z" fill="#ffda40"/>
     <path d="M123 32L136 19M123 50L136 37M123 68L136 55M123 86L136 73M123 104L136 91M123 122L136 109M123 140L136 127M123 158L136 145M123 176L136 163M123 193L136 180"/>
     <path d="M119 196V188H141V196Z" fill=${penna}/>
     <path d="M49 10H151V18H49Z" fill="#ffda40"/>
     <path d="M121 4H138V20H121Z" fill="#bce6ff"/>
     <path d="M142 22H155V33H142Z" fill="#939baa"/>
     <path d=${'M60 18V'+gancio} stroke-width="2.4"/>
     ${[9,41,73,105].map(x=>html`<rect key=${x} x=${x-2} y="55" width="4" height="142" rx="2" fill="#ffb84f" stroke-width="1.8"/>`)}
     ${[75,110,145,180].map(y=>html`<rect key=${y} x="4" y=${y} width="106" height="6" fill="#eea247"/>`)}
   </g>
   ${sigillo95(60,gancio,12)}
 </g>`);
}
