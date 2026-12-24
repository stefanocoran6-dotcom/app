# Gli oggetti delle notizie: prezzi, viaggi, industria, feste
from studio import *
import random
R,G,B,V,W=[(k,'lucido') for k in('rosso','giallo','cielo','smeraldo','bianco')]; N=('notte','gomma'); O=('#ffd02e','oro'); A=('#cfd8e6','argento'); L=('legno','legno')

def _ruota(x,y,z,r,l=.18,k=N,mozzo=O):
    """una ruota con il cerchione, girata verso chi guarda. y = il lato davanti"""
    cilindro(r,l,(x,y+l,z),k,rot=(90,0,0),smusso=.05); cilindro(r*.58,l+.03,(x,y+l,z),A,rot=(90,0,0),smusso=.02,linea=.7); cilindro(r*.24,l+.07,(x,y+l,z),mozzo,rot=(90,0,0),smusso=.02,linea=.5)

def pompaBenzina():
    with gruppo(rot=(0,0,-18)):
        scatola((1.90,1.16,.18),(.10,0,0),('#dfe4ee','opaco'),.06); scatola((1.26,.80,2.26),(-.10,0,.18),R,.16); scatola((1.32,.86,.24),(-.10,0,.18),W,.07,linea=.8); scatola((1.36,.90,.26),(-.10,0,2.36),W,.10)
        scatola((.98,.12,.70),(-.10,-.38,1.50),W,.08); scatola((.80,.08,.50),(-.10,-.43,1.60),('notte','lucido'),.05,linea=.6)
        for z,w in((1.93,.52),(1.76,.36)): scatola((w,.04,.075),(-.10-(.52-w)/2,-.475,z),('#8dffd0','luce'),.02,linea=0)
        lastra('M0 -22C12 -5 16 3 16 9A16 16 0 0 1 -16 9C-16 3 -12 -5 0 -22Z',.12,.0165,(-.10,-.41,.98),G,.03,centro=(0,0)); sfera(.05,(-.21,-.485,.90),('bianco','lucido'),scala=(.8,.4,1.3),linea=0)
        # la pistola e il tubo
        scatola((.20,.46,.56),(.60,0,1.30),('notte','lucido'),.05)
        with gruppo((.80,-.02,1.28),(0,12,0)): scatola((.24,.26,.70),(0,0,0),G,.08); tubo([(0,0,.62),(.03,0,.84),(.20,0,1.02),(.44,0,1.00)],.065,A); tubo([(-.02,-.02,.10),(-.17,-.02,.24),(-.15,-.02,.50)],.035,('notte','lucido'),linea=.7)
        tubo([(.80,-.02,1.30),(1.02,-.05,.92),(1.00,-.10,.48),(.82,-.12,.30),(.66,-.08,.42),(.54,-.02,.62)],.075,N)

def barile():
    with gruppo(rot=(0,0,-10)):
        tornio([(0,0),(.90,0),(.96,.06),(.94,.14),(.90,.18),(.90,.80),(.90,1.70),(.90,2.32),(.94,2.36),(.96,2.44),(.90,2.50),(.82,2.50),(.80,2.42),(0,2.42)],m=('#33415f','lucido'),angolo=40)
        for z in(.80,1.62): tornio([(.86,z),(.98,z+.03),(1.0,z+.10),(.98,z+.17),(.86,z+.20)],m=O,angolo=60)
        cilindro(.17,.10,(-.34,-.30,2.42),A,smusso=.03); cilindro(.10,.08,(.38,-.10,2.42),G,smusso=.03,linea=.8)
        lastra('M0 -22C12 -5 16 3 16 9A16 16 0 0 1 -16 9C-16 3 -12 -5 0 -22Z',.10,.0135,(0,-.90,1.30),G,.03,centro=(0,0)); sfera(.04,(-.09,-.965,1.21),W,scala=(.8,.4,1.3),linea=0)
    # la goccia caduta
    sfera(.40,(1.12,-.62,.02),('#33415f','lucido'),scala=(1.25,.75,.13)); sfera(.14,(1.46,-.96,.02),('#33415f','lucido'),scala=(1.2,.8,.25),linea=.8)

def pane():
    with gruppo(rot=(0,0,-12)):
        scatola((3.05,1.75,.15),(0,0,0),L,.07); cilindro(.10,.03,(1.32,0,.14),('cuoio','legno'),linea=.6)
        X,Y,Z,C=1.18,.70,.72,.60; su=lambda x,y,k=0: C+(Z+k)*math.sqrt(max(0,1-(x/X)**2-(y/Y)**2)); sfera(1,(-.16,0,C),('#dd9440','opaco'),scala=(X,Y,Z))
        for i in range(4):
            x=-.72+i*.44; P=[(x+t*.20,-.42+.70*(t+1)/2) for t in(-1,-.5,0,.5,1)]; tubo([(a-.16,b,su(a,b,-.02)) for a,b in P],.10,('#ffe2a8','opaco'),raggi=[.35,.95,1.1,.95,.35],linea=.8)
        # due spighe di grano
        for dx,g in((.0,-10),(.24,10)):
            with gruppo((1.12+dx,-.42,.16),(0,g,0)):
                tubo([(0,0,0),(.02,0,.7),(0,0,1.45)],.028,('#d9a22e','opaco'),linea=.7)
                for j in range(5): [sfera(.105,(s*.10,0,1.02+j*.17),('#ffc93a','opaco'),scala=(.72,.62,1.25),rot=(0,s*28,0),linea=.7) for s in(-1,1)]
                sfera(.10,(0,0,1.92),('#ffc93a','opaco'),scala=(.7,.62,1.35),linea=.7)

def aereo():
    nuvola((-.35,.55,.62),.92)
    with gruppo((0,0,1.50),(0,-13,-20)):
        tornio([(0,-1.72),(.09,-1.70),(.20,-1.2),(.36,-.5),(.43,.1),(.43,.8),(.35,1.25),(.18,1.50),(0,1.55)],m=W,rot=(0,90,0),angolo=70,lati=64)
        sfera(.30,(1.10,0,.20),('#8fd6ff','lucido'),scala=(1.05,.95,.70),linea=.8)
        for i in range(6): cilindro(.085,.05,(-.62+i*.27,-.385,.10),('#5bb8f5','lucido'),rot=(90,0,0),smusso=.02,linea=.6)
        lastra([(-34,0),(34,0),(-26,-168),(-52,-168)],.11,.01,(.12,-.22,-.14),R,.03,rot=(90,0,0),centro=(0,0)); lastra([(-34,0),(34,0),(-26,-168),(-52,-168)],.11,.01,(.12,.22,-.14),R,.03,rot=(-90,0,0),centro=(0,0))
        lastra([(-26,0),(34,0),(-20,-86),(-48,-86)],.11,.01,(-1.40,0,.16),R,.03,centro=(0,0))
        for a in(90,-90): lastra([(-16,0),(20,0),(-10,-66),(-30,-66)],.08,.01,(-1.46,0,.06),R,.025,rot=(a,0,0),centro=(0,0))
        for y in(-.86,.86): cilindro(.17,.52,(-.02,y,-.32),('#dfe5f0','lucido'),rot=(0,90,0),smusso=.05); cilindro(.12,.06,(.48,y,-.32),('notte','lucido'),rot=(0,90,0),smusso=.01,linea=0)

def trenino():
    with gruppo(rot=(0,0,-22)):
        for i in range(8): scatola((.20,1.16,.09),(-1.40+i*.40,0,0),L,.03,linea=.8)
        for s in(-1,1): scatola((3.25,.08,.09),(0,s*.40,.09),A,.02,linea=.8)
        scatola((2.62,.74,.24),(0,0,.56),('#33415f','lucido'),.06); lastra([(0,0),(34,0),(0,-34)],.80,.01,(1.30,0,.22),R,.03,centro=(0,0))
        cilindro(.47,1.52,(-.20,0,1.24),G,rot=(0,90,0),smusso=.06); cilindro(.38,.12,(1.30,0,1.24),('#33415f','lucido'),rot=(0,90,0),smusso=.03); cilindro(.17,.12,(1.38,0,1.24),('#fff0b4','luce'),rot=(0,90,0),smusso=.03)
        for x in(.18,.80): cilindro(.485,.09,(x,0,1.24),O,rot=(0,90,0),smusso=.02,linea=.7)
        scatola((.96,1.00,1.30),(-.74,0,.76),R,.07); scatola((1.22,1.20,.17),(-.74,0,2.04),('#33415f','lucido'),.07); scatola((.56,.07,.50),(-.74,-.50,1.34),('#cfeeff','lucido'),.06,linea=.8)
        tornio([(0,0),(.15,0),(.14,.34),(.25,.52),(.25,.62),(.17,.62),(.16,.56),(0,.56)],(1.0,0,1.64),('#33415f','lucido'),angolo=45); sfera(.19,(.48,0,1.70),O)
        for x,y,z,r in((1.02,0,2.52,.18),(.84,.04,2.80,.24),(.52,.06,3.00,.19)): sfera(r,(x,y,z),('#eef2fa','opaco'),linea=.9)
        for y in(-.54,.36): _ruota(-.78,y,.58,.40,k=V); [_ruota(x,y,.47,.29,k=V) for x in(.10,.82)]
        tubo([(-.78,-.62,.50),(.82,-.62,.44)],.045,A,dolce=0,linea=.8)

def auto():
    with gruppo(rot=(0,0,-20)):
        lastra('M4 62V46Q5 39 16 37L31 17Q35 11 42 11H78Q85 11 89 17L102 36L116 41Q121 43 121 50V62Z',1.14,.0225,(0,0,.24),G,.09); a=.0225; q=lambda P:[(x-62.5,y-62) for x,y in P]
        for P in([(38,36),(48,18.5),(62,18.5),(62,36)],[(68,36),(68,18.5),(80,18.5),(91,36)]): lastra(q(P),.08,a,(0,-.56,.24),('#d3f0ff','lucido'),.03,centro=(0,0),linea=.8)
        lastra(q([(98,36),(87,17)]+[(85.5,18),(96.5,37)]),.90,a,(0,0,.24),('#d3f0ff','lucido'),.01,centro=(0,0),linea=0)
        scatola((2.52,1.18,.16),(0,0,.24),('#33415f','lucido'),.06,linea=.8)
        for s in(-1,1): scatola((.10,.24,.18),(1.30,s*.36,.72),('#fff6cf','luce'),.04,linea=.8); scatola((.08,.20,.16),(-1.33,s*.38,.70),R,.03,linea=.8)
        scatola((.20,.05,.06),(.02,-.60,.72),A,.02,linea=.6)
        for x in(-.62,.80): _ruota(x,-.66,.31,.31); _ruota(x,.48,.31,.31)

def regalo():
    with gruppo(rot=(0,0,-24)):
        P=('#a98bf0','carta'); S=('rosso','stoffa'); scatola((1.66,1.66,1.30),(0,0,0),P,.05); scatola((1.84,1.84,.38),(0,0,1.26),('#c3adff','carta'),.06)
        scatola((.34,1.70,1.30),(0,0,0),S,.02,linea=.7); scatola((1.70,.34,1.30),(0,0,0),S,.02,linea=.7); scatola((.36,1.88,.42),(0,0,1.25),S,.03,linea=.7); scatola((1.88,.36,.42),(0,0,1.25),S,.03,linea=.7)
        for s in(-1,1): tubo([(0,0,1.74),(s*.34,-.02,2.16),(s*.82,-.02,2.34),(s*.92,0,1.98),(s*.46,0,1.76)],.15,S,chiuso=True,raggi=None); tubo([(0,-.04,1.72),(s*.30,-.42,1.76),(s*.52,-.80,1.70)],.10,S,raggi=[1,1.1,.7])
        sfera(.22,(0,-.03,1.86),S)

def naveCargo():
    with gruppo(rot=(0,0,-14)):
        scatola((3.55,1.62,.18),(0,0,0),('#39a4ef','lucido'),.09)
        lastra('M-2 40L10 84H122Q134 70 146 34L128 40Z',1.02,.0235,(0,0,.12),R,.06); lastra('M-3 34H131L147 28L143 42L126 47H0Z',1.08,.0235,(0,0,1.14),W,.03,linea=.8)
        K=[V,G,B,('arancio','lucido'),('lilla','lucido'),R]
        for i in range(4):
            for j in range(2 if i<3 else 1): k=K[(i*2+j*3)%6]; x,z=-.42+i*.50,1.32+j*.42; scatola((.48,.90,.40),(x,0,z),k,.03); [scatola((.035,.03,.30),(x-.15+n*.10,-.46,z+.05),(scuro(k[0],.16),'lucido'),.005,linea=0) for n in range(4)]
        scatola((.62,.86,1.12),(-1.12,0,1.30),W,.06); scatola((.74,.98,.13),(-1.12,0,2.40),('#33415f','lucido'),.04); [scatola((.13,.05,.15),(-1.30+n*.18,-.44,z),('#33415f','lucido'),.03,linea=0) for n in range(3) for z in(2.08,1.76)]
        cilindro(.17,.48,(-1.20,0,2.50),R,smusso=.04); cilindro(.18,.12,(-1.20,0,2.84),('#33415f','lucido'),smusso=.03,linea=.7)
        for x in(-1.45,-.70,.10,.90): sfera(.20,(x,-.62,.20),W,scala=(1.5,.7,.42),linea=.7)
        tubo([(1.10,-.555,1.02),(1.10,-.575,.72)],.03,('#33415f','lucido'),dolce=0,linea=0); tubo([(.98,-.575,.80),(1.10,-.58,.70),(1.22,-.575,.80)],.03,('#33415f','lucido'),linea=0)

def sediaDondolo():
    with gruppo(rot=(0,0,-38)):
        for s in(-.52,.52):
            tubo([(-1.22,s,.34),(-.62,s,.10),(0,s,.06),(.62,s,.12),(1.10,s,.36)],.075,L); tubo([(.52,s,.10),(.50,s,.98),(.56,s,1.44)],.07,L); tubo([(-.44,s,.10),(-.52,s,.98),(-.82,s,2.55)],.07,L); tubo([(-.62,s,1.50),(.10,s,1.54),(.70,s,1.46)],.075,L); sfera(.10,(-.83,s,2.62),L)
        scatola((1.16,1.16,.12),(0,0,.92),L,.04); scatola((1.02,1.00,.20),(.03,0,1.02),('corallo','stoffa'),.09)
        for y in(-.30,-.10,.10,.30): tubo([(-.55,y,1.04),(-.80,y,2.36)],.045,L,dolce=0,linea=.8)
        tubo([(-.80,-.52,2.40),(-.88,0,2.58),(-.80,.52,2.40)],.09,L); tubo([(.52,-.52,.50),(.52,.52,.50)],.045,L,dolce=0,linea=.8)
        with gruppo((-.50,0,1.52),(0,-14,0)): scatola((.20,.84,.62),(.06,0,-.10),('giallo','stoffa'),.09)

def banca():
    with gruppo(rot=(0,0,-20)):
        for i,(w,d,k) in enumerate(((3.0,1.9,'#b9c3d6'),(2.72,1.66,'#d3dae8'))): scatola((w,d,.17),(0,0,i*.17),(k,'opaco'),.04)
        scatola((2.20,1.10,1.36),(0,.10,.34),('#ffe39a','plastica'),.04); scatola((.50,.10,.90),(0,-.46,.34),('#33415f','lucido'),.03); sfera(.045,(.14,-.53,.76),O,linea=.6)
        for x in(-.98,-.50,.50,.98): scatola((.34,.34,.11),(x,-.56,.34),W,.03,linea=.8); cilindro(.13,1.06,(x,-.56,.45),W,smusso=.02); scatola((.36,.36,.12),(x,-.56,1.50),W,.03,linea=.8)
        scatola((2.62,1.62,.18),(0,-.02,1.62),('#fff4dc','plastica'),.04); lastra([(-131,0),(131,0),(0,-74)],1.62,.01,(0,-.02,1.80),('#fff4dc','plastica'),.05,centro=(0,0)); lastra([(-100,-9),(100,-9),(0,-65)],.05,.01,(0,-.83,1.80),('#ffe39a','plastica'),.01,centro=(0,0),linea=0)
        moneta(.27,(0,-.88,1.88))

def gru():
    G2=('giallo','lucido'); F=('#33415f','lucido')
    with gruppo(rot=(0,0,-16)):
        scatola((1.10,1.00,.30),(-.45,0,0),('#aab4c8','opaco'),.05); q=.24; X=-.45
        for a in(-q,q): [tubo([(X+a,b,.28),(X+a,b,2.36)],.055,G2,dolce=0) for b in(-q,q)]
        for i in range(4): z=.34+i*.50; s=1 if i%2 else -1; [tubo([(X-q*s,b,z),(X+q*s,b,z+.50)],.034,G2,dolce=0,linea=.7) for b in(-q,q)]; tubo([(X-q,-q,z),(X+q,-q,z)],.034,G2,dolce=0,linea=.7)
        scatola((.66,.66,.12),(X,0,2.32),F,.03); scatola((.44,.50,.50),(X+.40,-.16,1.90),('corallo','lucido'),.06); scatola((.30,.06,.26),(X+.42,-.42,2.05),('#d3f0ff','lucido'),.03,linea=.7)
        # il braccio a traliccio, il contrappeso, i tiranti
        for z,y in((2.48,-.16),(2.48,.16),(2.80,0)): tubo([(-1.55,y,z),(1.85,y,z)],.045,G2,dolce=0)
        for i in range(12): x=-1.50+i*.28; [tubo([(x,y,2.48),(x+.14,0,2.80),(x+.28,y,2.48)],.026,G2,dolce=0,linea=.6) for y in(-.16,.16)]
        scatola((.50,.52,.56),(-1.42,0,2.02),('#8d98b0','opaco'),.05); tubo([(X,0,2.80),(X,0,3.36)],.06,G2,dolce=0); sfera(.09,(X,0,3.40),('#ff6b5a','luce')); [tubo([(X,0,3.34),(x,0,2.82)],.024,F,dolce=0,linea=.5) for x in(-1.45,1.45)]
        # il gancio porta una cassa
        scatola((.30,.40,.12),(1.22,0,2.36),F,.03,linea=.8); tubo([(1.22,0,2.36),(1.22,0,1.30)],.026,F,dolce=0,linea=.5); [tubo([(1.22,0,1.32),(1.22+s*.38,0,.98)],.024,F,dolce=0,linea=.5) for s in(-1,1)]
        scatola((.92,.62,.50),(1.22,0,.50),('#e0a05a','legno'),.03); [scatola((.10,.66,.54),(1.22+s*.30,0,.48),('cuoio','legno'),.02,linea=.7) for s in(-1,1)]
