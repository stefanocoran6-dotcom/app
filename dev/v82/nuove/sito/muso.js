// Rally affacciato allo schermo della calcolatrice. Le forme sono quelle dei suoi disegni (rally/*.svg), con la testa sola e le zampe sul davanzale.
// Il bordo dello schermo gli passa davanti (97,85 è dove comincia), e le zampe stanno sopra il bordo.
// Le facce stanno tutte qui dentro: quale si vede lo dice data-f (calmo, pensa, felice, triste), gli occhi vanno dove dicono --x e --y.
let n=0;
export const muso=()=>{const q='mu'+(++n);
  // una forma con la sua luce: l'ombra è la forma, la luce le sta sopra e non esce mai
  const vol=(k,d,ombra,luce)=>`<clipPath id="${q+k}"><path d="${d}"/></clipPath><path d="${d}" fill="${ombra}"/><g clip-path="url(#${q+k})">${luce}</g>`;
  const e=(x,y,a,b,c,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${o}/>`,tr=(d,c,s,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const occhio=(k,x,lato)=>`<clipPath id="${q+k}">${e(x,46,12,13.4,'#fff')}</clipPath>${e(x,46,12,13.4,'#fff')}<g clip-path="url(#${q+k})">${e(x,32,15,5,'#EBEFF5')}<g class="sguardo"><circle cx="${x}" cy="46" r="7.8" fill="#4A2A15"/><circle cx="${x+.4}" cy="46.4" r="5.4" fill="#1A0F08"/><circle cx="${x+2.7}" cy="43" r="2.9" fill="#fff"/><circle cx="${x-2.5}" cy="48.7" r="1.25" fill="#fff"/></g></g><clipPath id="${q+k}p">${e(x,46,12.9,14.3,'#fff')}</clipPath><g clip-path="url(#${q+k}p)"><g class="palpebra ${lato}"><rect x="${x-18}" y="4" width="36" height="27.700" fill="#F6A730"/></g></g>`;
  const zampa=(k,x)=>`<g class="zampa">${vol(k,`M${x-12} 99C${x-12} 90.500 ${x+12} 90.500 ${x+12} 99C${x+12} 107.500 ${x-12} 107.500 ${x-12} 99Z`,'#33231B',e(x-2,97,10.5,7.2,'#563C2F')+e(x-4.4,94.6,4.2,1.5,'#7B5A48'))}${tr(`M${x} 98V103`,'#33231B',2.2)}</g>`;
  return`<svg class="muso" viewBox="0 -4 160 112" aria-hidden="true"><clipPath id="${q}d"><path d="M-20-20H180V99.500H-20z"/></clipPath><g clip-path="url(#${q}d)"><g class="testa">
    ${vol('t','M80 78C112 78 132 92 134 112H26C28 92 48 78 80 78Z','#D57E1A',e(70,100,46,20,'#F6A730'))}
    ${vol('ol','M43 47C33 39 17 40 8 50.500C17 60.500 33 59.500 44 55Z','#D57E1A',e(25,47.5,18,6.5,'#F6A730'))}<path d="M39 49.500C31 44.600 20.500 45.400 14 50.600C21 55.400 31 55.400 39 53Z" fill="#EF8A78"/>
    ${vol('or','M117 47C127 39 143 40 152 50.500C143 60.500 127 59.500 116 55Z','#D57E1A',e(135,47.5,18,6.5,'#F6A730'))}<path d="M121 49.500C129 44.600 139.500 45.400 146 50.600C139 55.400 129 55.400 121 53Z" fill="#EF8A78"/>
    ${vol('cl','M51 31C40 32 27 28.500 20.500 18.500C16.400 12 17 4.600 21.200 1.200C24 9.400 30.400 15.400 38.400 18.200C44.400 20.300 50.600 21.400 57 22.400Z','#E2C690',e(37,19,21,5.8,'#FFF4DE','transform="rotate(27 37 19)"')+`<circle cx="19.400" cy="5" r="7.600" fill="#B98F5A"/>`)}
    ${vol('cr','M109 31C120 32 133 28.500 139.500 18.500C143.600 12 143 4.600 138.800 1.200C136 9.400 129.600 15.400 121.600 18.200C115.600 20.300 109.400 21.400 103 22.400Z','#E2C690',e(123,19,21,5.8,'#FFF4DE','transform="rotate(-27 123 19)"')+`<circle cx="140.600" cy="5" r="7.600" fill="#B98F5A"/>`)}
    ${vol('h','M80 16C111 16 129 34 129 58C129 80 111 95 80 95C49 95 31 80 31 58C31 34 49 16 80 16Z','#D57E1A',e(73,51,51,40,'#F6A730')+e(58,31,17,7.5,'#FFC45C','transform="rotate(-22 58 31)"'))}
    ${vol('c','M65 25C61 17 65 8.500 71.500 8C70.800 12 73.400 14.400 76 12.600C76 6.400 82 3 87.600 6C84.600 9 86.400 12.200 89.400 12.400C92.400 9.200 97.600 10.600 98.400 14.600C96.600 20.400 92.400 24.200 86 25.400C79 22.600 71.600 22.600 65 25Z','#B8640F',e(79,13,17,9,'#D9821F'))}
    <g class="f calmo pensa triste">${occhio('l',63,'l')}${occhio('r',97,'r')}</g>
    <g class="f felice">${tr('M53 50Q63 37.500 73 50M87 50Q97 37.500 107 50','#1A0F08',4.8)}</g>
    <g class="f calmo felice">${tr('M54 27.500Q63 21.500 72 26.500M88 26.500Q97 21.500 106 27.500','#A9570C',4.6)}</g>
    <g class="f pensa">${tr('M53 25.500Q62 18.500 72 24.500M88 30Q97 27 106 31.500','#A9570C',4.6)}</g>
    <g class="f triste">${tr('M52 32Q62 31 71 25M89 25Q98 31 108 32','#A9570C',4.6)}</g>
    ${e(45,72,7.5,4.2,'#FF8A73','opacity=".5"')}${e(115,72,7.5,4.2,'#FF8A73','opacity=".5"')}
    ${vol('m','M80 58C99 58 111 66 111 77C111 89 98 96 80 96C62 96 49 89 49 77C49 66 61 58 80 58Z','#EDB37E',e(77,73,30,16,'#FFD7A6')+e(70,63.5,15,3.4,'#FFEBCB'))}
    <path d="M68.500 68C72.500 67.600 75 71 74.400 74.800C73.900 78 68.600 78.600 66.800 76C65 73 65.600 68.300 68.500 68ZM91.500 68C87.500 67.600 85 71 85.600 74.800C86.100 78 91.400 78.600 93.200 76C95 73 94.400 68.300 91.500 68Z" fill="#7A3418"/>
    ${tr('M75 79.500A5 5 0 1 0 85 79.500','#C4931C',3.8)}${tr('M75 79.500A5 5 0 1 0 85 79.500','#F7CF55',2)}
    <path class="f calmo" d="M67 87.500Q80 99 93 87.500Q80 92.800 67 87.500Z" fill="#5C1A0E" stroke="#5C1A0E" stroke-width="2" stroke-linejoin="round"/>
    <g class="f pensa">${tr('M72.500 89.400Q80 93.400 88.500 88.200','#5C1A0E',3)}</g>
    <g class="f felice">${vol('b','M65 86.500Q80 105 95 86.500Q80 90 65 86.500Z','#5C1A0E',e(80,99.5,8.5,5,'#FF7B7B'))}</g>
    <g class="f triste">${tr('M70.500 92Q75.200 88.400 80 91.800Q84.800 95.200 89.500 91.800','#5C1A0E',3)}</g>
    <g class="f triste"><path d="M147 16C140.600 25.500 139.400 31.600 147 34.400C154.600 31.600 153.400 25.500 147 16Z" fill="#5BB8EE"/>${e(144.8,28,1.8,2.9,'#fff','opacity=".9"')}</g>
  </g></g><clipPath id="${q}filo"><path d="M30 97.850H130V120H30z"/></clipPath><path class="bordo" clip-path="url(#${q}filo)" d="M35 97.850H125"/>${zampa('zl',35)}${zampa('zr',125)}</svg>`};
