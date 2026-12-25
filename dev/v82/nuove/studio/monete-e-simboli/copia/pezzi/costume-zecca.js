
// Il maestro della zecca: fascia di cuoio con la lente da collezionista alzata, grembiule di cuoio, una moneta che spunta dalla tasca
C.zecchiere=(()=>{const fascia='M33 28Q80 -4 127 28L125 40Q80 14 35 40Z',L=el(104,9,15.500),V=['#D6F1FF','#9BD0F5','#fff'];
  return fronte(fascia,5)+vol(fascia,'legno',{luce:[2.600,3.400],lampo:[53,20,11,2.300,-19]})+tr('M47 27l1.500 7M61 21.500l1 7',T.legno[1],2.400)+
    tr('M80 13L92 11',T.oro[1],7)+tr('M79.500 12L92 10',T.oro[0],4.200)+su(L,fascia,'legno',2,3,.5)+vol(L,V,{luce:[3,3]})+tr('M96 11L105 1M102 16L112 5','#fff',3.200)+tr(L,T.oro[1],6.600)+g('translate(-.8 -.9)',tr(L,T.oro[0],4.600))+
    grembiule('legno',{lacci:'bruno',poi:tr('M52 121Q54 116 62 115Q80 121 98 115Q106 116 108 121',T.legno[2],1.800)})+moneta(90,115,10.500,-12)+tasca(63,117,36,20,['#B5673A','#8A4826','#D98F5C'])+tr('M66 121H96',T.legno[2],1.800)})();
