// Esempio di lotto: due pezzi semplici, per vedere la forma del file.
import {T,R,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,ciuffo,fiore} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};
// un masso con l'erba: poggia a y=0, centro x=0
Z.masso=()=>({box:[-62,-66,124,74],d:terra(4,1,58,7)+vol(tondo([[-54,0],[-46,-38],[-14,-62],[26,-56],[50,-28],[56,0]],16),['#C9C1DC','#9F95BC','#E9E4F4','#7F749F'],{luce:[9,7],lampo:[-18,-46,14,6,-24]})+tr('M8 -30L20 -18L16 -8','#9F95BC',4)+ciuffo(-50,2,.8)+ciuffo(48,2,.7)});
Z.masso.fondo='roccia';
// un paletto con due stati
Z.paletto=(acceso)=>({box:[-22,-92,60,100],d:terra(2,1,16,4)+vol(rr(-5,-80,10,80,5),'legno',{luce:[4,0]})+vol('M4 -78C16 -84 24 -70 34 -76V-52C24 -46 16 -60 4 -54Z',acceso?'oro':'bianco',{luce:[3,3]})+moneta(0,-84,7)});
Z.paletto.prova=[[false],[true]];
