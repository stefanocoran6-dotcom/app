// Segnaposto: servono solo finché i disegnatori non consegnano i pezzi veri.
import {T,R,rr,el,tondo,p,tr,g,vol,terra,moneta} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};
Z.asse=n=>({box:[-4,-6,100*n+8,34],d:vol(rr(0,0,100*n,18,8),['legno','corallo','oro'][n-1],{luce:[4,4]})});
Z.bersaglio=t=>({box:[-6,-70,84,84],d:vol(rr(0,-4,30,9,4),'acciaio')+vol(rr(26,-66,7,66,3),'legno')+vol(rr(31,-64,44,32,6),t,{luce:[3,3]})});
Z.covone=()=>({box:[-118,-112,236,120],d:terra(0,2,112,9)+vol(tondo([[-112,0],[-92,-62],[-40,-100],[40,-100],[92,-62],[112,0]],26),'oro',{luce:[8,8]})});
Z.razzo=(n,f)=>({box:[-46,-100,92,240],d:(f?vol(tondo([[-20,60],[0,130],[20,60]],8),'oro'):'')+vol(tondo([[-28,60],[-28,-40],[0,-98],[28,-40],[28,60]],14),'bianco',{luce:[6,0]})+R(3,i=>vol(el(0,-20+i*26,8),i<n?'oro':'acciaio'))});
Z.ombrello=(t,a)=>a?({box:[-98,-200,196,210],d:tr('M0 0V-170','#8A4B2A',7)+vol('M-95 -120C-90 -210 90 -210 95 -120C70 -134 50 -134 32 -120C14 -134 -14 -134 -32 -120C-50 -134 -70 -134 -95 -120Z',t,{luce:[6,6]})}):({box:[-16,-150,32,160],d:vol(rr(-10,-140,20,120,9),t)+tr('M0 0V-30','#8A4B2A',7)});
Z.sacchetto=()=>({box:[-56,-132,112,136],d:terra(0,0,50,6)+vol(tondo([[-50,0],[-46,-60],[-16,-92],[16,-92],[46,-60],[50,0]],20),'iuta',{luce:[6,6]})+moneta(0,-104,14)});
Z.busta=(t,a)=>({box:[-75,a?-70:-52,150,a?124:106],d:(a?vol(rr(-56,-66,112,90,8),'bianco'):'')+vol(rr(-72,-48+(a?20:0),144,96-(a?16:0),12),t,{luce:[4,4]})});
Z.polvere=()=>({box:[-85,-50,170,54],d:vol(el(-40,-20,38,22),'bianco')+vol(el(30,-22,44,24),'bianco')});
