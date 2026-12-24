// «Come Rally»: le regole del suo disegno, scritte una volta sola.
// Ogni volume = tinta d'ombra sotto + la stessa forma in luce spostata verso il sole (in alto a sinistra) + un lampo piccolo. Niente contorno, niente sfumature.
let N=0; const id=()=>'q'+(N++); const f=x=>+(+x).toFixed(2);
export const T={ // luce, ombra, lampo, segno
  arancio:['#F6A730','#D57E1A','#FFC45C','#A9570C'], crema:['#FFF1D6','#E6C48E','#FFFFFF','#C79F62'], avorio:['#FFF4DE','#E2C690','#FFFFFF','#CFAE76'],
  bruno:['#6A4A3A','#40291F','#916C57','#2A1812'], legno:['#C97640','#96502A','#E9A56C','#6E3518'], corallo:['#FF7F68','#DB5341','#FFB3A2','#A63A2C'],
  rosa:['#FF9DA6','#E77482','#FFC9C8','#B34B5E'], rosino:['#FFC3C3','#F0939D','#FFE0DC','#B34B5E'], vino:['#A34860','#772C42','#C76F85','#561B2D'],
  oro:['#FFCF3F','#E09A1E','#FFF0A6','#A86E0E'], sabbia:['#FFC93C','#EE9A22','#FFE58E','#B86F0E'], menta:['#62DBAF','#37B088','#A9F5D8','#1E7F5E'],
  verde:['#74CE7E','#439E5E','#A9E8A6','#2A6F45'], viola:['#9C7DF0','#7450CE','#C3ACFF','#4B2E9A'], lilla:['#D6C6FF','#B39DF0','#EEE7FF','#8D74D6'],
  notte:['#3D437A','#272B57','#5F67A6','#171A3A'], bianco:['#FFFFFF','#DCD5F1','#FFFFFF','#B5AAD6'], vetro:['#DDF3FF','#A6D3F6','#FFFFFF','#6FA9DA'],
  iuta:['#F5D49C','#D5A262','#FFEBC8','#A87536'], luce:['#FFE27A','#F8B93C','#FFF6C8','#C07F16'], mattone:['#E88F60','#BA6239','#F9BB95','#8A4220'] };
export const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return `M${f(x+r)} ${f(y)}H${f(x+w-r)}A${r} ${r} 0 0 1 ${f(x+w)} ${f(y+r)}V${f(y+h-r)}A${r} ${r} 0 0 1 ${f(x+w-r)} ${f(y+h)}H${f(x+r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y+h-r)}V${f(y+r)}A${r} ${r} 0 0 1 ${f(x+r)} ${f(y)}Z`};
export const el=(x,y,a,b=a)=>`M${f(x-a)} ${f(y)}A${a} ${b} 0 1 1 ${f(x+a)} ${f(y)}A${a} ${b} 0 1 1 ${f(x-a)} ${f(y)}Z`;
export const arco=(x,y,w,h)=>`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z`;
export const tondo=(P,r)=>{const n=P.length;let s='';P.forEach((v,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],R=Array.isArray(r)?r[i]:r,k=(p)=>{const l=Math.hypot(p[0]-v[0],p[1]-v[1]),t=Math.min(R,l/2)/l;return [v[0]+(p[0]-v[0])*t,v[1]+(p[1]-v[1])*t]},A=k(a),B=k(b);s+=`${i?'L':'M'}${f(A[0])} ${f(A[1])}Q${v[0]} ${v[1]} ${f(B[0])} ${f(B[1])}`});return s+'Z'};
export const ell=([x,y,a,b=a,g=0],k,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${k}"${g?` transform="rotate(${g} ${x} ${y})"`:''}${o<1?` opacity="${o}"`:''}/>`;
export const p=(d,k,o=1)=>`<path d="${d}" fill="${k}"${o<1?` opacity="${o}"`:''}/>`;
export const tr=(d,k,w,o=1)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
export const g=(t,...x)=>`<g transform="${t}">${x.join('')}</g>`;
export const dentro=(d,...x)=>{const c=id();return `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">${x.join('')}</g>`};
export const vol=(d,t,{luce=[5,4.5],lampo,poi=''}={})=>{const [L,O,P]=T[t]||t,lu=luce.length===2?`<path d="${d}" transform="translate(${-luce[0]} ${-luce[1]})" fill="${L}"/>`:ell(luce,L),la=lampo?(Array.isArray(lampo[0])?lampo:[lampo]).map(e=>ell(e,P)).join(''):'';return p(d,O)+dentro(d,lu,la,poi)};
export const su=(d,chi,k,dx=3.2,dy=1.8,o=.5)=>dentro(chi,`<path d="${d}" transform="translate(${dx} ${dy})" fill="${k}" opacity="${o}"/>`);   // l'ombra di un pezzo sull'altro, come il braccio di Rally sulla pancia
export const terra=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#000" opacity=".18"/>`;
// la moneta che Rally tiene in mano, con la C
export const moneta=(x,y,r,a=0)=>g(`translate(${x} ${y}) rotate(${a}) scale(${f(r/8.4)})`,`<circle cx="1.3" cy=".7" r="8.4" fill="#B0780F"/><circle r="8.4" fill="#DE9A1E"/><circle cx="-.6" cy="-.6" r="7.3" fill="#FFCF3F"/><circle r="5.7" fill="none" stroke="#E7A526" stroke-width="1.1"/>`,tr('M2.3 -2.1A3.1 3.1 0 1 0 2.3 2.1','#B0700E',1.8),tr('M-5.4 -3.2C-4.4 -5.4 -2.6 -6.4 -.8 -6.6','#FFF4C2',1.4));
export const taglio=(x,y,w=50,h=14)=>vol(rr(x,y,w,h,h/2),'oro',{luce:[x+w*.44,y+h*.36,w*.56,h*.52],lampo:[x+w*.24,y+h*.3,w*.13,h*.12]})+tr(`M${x+w*.42} ${y+h*.62}v${h*.16}M${x+w*.58} ${y+h*.62}v${h*.16}M${x+w*.74} ${y+h*.6}v${h*.16}`,T.oro[3],1.8,.7);
// gli occhi di Rally, presi dal suo disegno
export const occhio=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,p(el(0,0,12,13.4),'#fff'),dentro(el(0,0,12,13.4),ell([0,-14,15,5],'#EBEFF5'),ell([1,.8,7.8],'#4A2A15'),ell([1.4,1.2,5.4],'#1A0F08'),ell([3.7,-2.2,2.9],'#fff'),ell([-1.5,3.5,1.25],'#fff')));
export const foglia=(x,y,r,a)=>g(`translate(${x} ${y}) rotate(${a})`,p(`M0 0C${r*.5} ${-r*.5} ${r*.5} ${-r*1.2} 0 ${-r*1.7}C${-r*.5} ${-r*1.2} ${-r*.5} ${-r*.5} 0 0Z`,T.verde[1]),p(`M0 0C${-r*.5} ${-r*.5} ${-r*.5} ${-r*1.2} 0 ${-r*1.7}Z`,T.verde[0]));
export const svg=(box,x)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${x}</svg>`;
