# Gli otto palazzi delle prime strade: sono la misura per tutti gli altri. Una funzione per palazzo, con il nome che ha in mondi.js e citta.js
from mattoni import *
GIRO=-20

def torre():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.42,1.30)
        scatola((1.06,.98,.34),(0,0,.13),('#f0a24b','opaco'),.05); scatola((.84,.80,1.42),(0,0,.42),('#fff0c9','opaco'),.05)
        for z in(.60,.98,1.36): [scatola((.16,.09,.15),(q*.36,-.38,z),('#f3cf8f','opaco'),.02,linea=.5) for q in(-1,1)]
        porta(0,.16,.40,.66,-.47,'#a4522b',gradino=True); finestra(0,1.10,.22,.42,-.40,arco=True,davanzale=True)
        for z,w,h in((1.80,1.04,.12),(1.92,.92,.08)): scatola((w,w*.96,h),(0,0,z),('#e8963e','lucido'),.035)
        scatola((.96,.92,.92),(0,0,2.0),('#5aa9f2','lucido'),.05)
        # il quadrante, grande: è la cosa che si guarda
        cilindro(.45,.08,(0,-.45,2.46),ORO,smusso=.03,rot=(90,0,0)); cilindro(.375,.04,(0,-.525,2.46),('#ffffff','opaco'),smusso=.01,rot=(90,0,0),linea=0)
        for i in range(12): a=i/12*math.tau; r=.31; scatola((.035 if i%3 else .05,.02,.07 if i%3 else .10),(r*math.sin(a),-.57,2.46+r*math.cos(a)),'nero',.008,rot=(0,math.degrees(a),0),linea=0)
        tubo([(0,-.59,2.46),(0,-.59,2.72)],.026,'nero',dolce=0,linea=0); tubo([(0,-.595,2.46),(.155,-.595,2.37)],.034,'nero',dolce=0,linea=0); sfera(.05,(0,-.60,2.46),'rosso',linea=.4)
        with gruppo((.49,0,2.46),(0,0,90)): cilindro(.36,.05,(0,0,0),ORO,smusso=.02,rot=(90,0,0)); cilindro(.29,.03,(0,-.055,0),('#ffffff','opaco'),smusso=.01,rot=(90,0,0),linea=0); tubo([(0,-.09,0),(0,-.09,.21)],.024,'nero',dolce=0,linea=0); tubo([(0,-.09,0),(.12,-.09,-.07)],.03,'nero',dolce=0,linea=0)
        scatola((1.12,1.08,.12),(0,0,2.90),('#e8963e','lucido'),.04); piramide(1.16,.86,3.0,'#ff7f4a',file=4)
        bandiera(0,3.80,'giallo',h=.40,q=.9)
        cespuglio(-.60,-.50,.72,fiori='rosso'); cespuglio(.60,-.52,.6,fiori='giallo')
    return dict(alza=8)

def bottega():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.36,1.62)
        scatola((1.94,1.20,1.36),(0,.10,.13),('#fff0c9','opaco'),.05); scatola((1.98,1.24,.22),(0,.10,.13),('#e39a45','legno'),.03)
        # la vetrina con il pane e le arance
        scatola((1.06,.08,.66),(-.36,-.50,.50),('#ffffff','opaco'),.03); scatola((.94,.05,.55),(-.36,-.53,.555),('#bfe6ff','lucido'),.02,linea=.5)
        scatola((1.16,.30,.10),(-.36,-.64,.42),('#d98a3a','legno'),.03)
        for x in(-.72,-.50): sfera(.13,(x,-.66,.60),('#e8a24b','opaco'),scala=(1.25,.9,.72),linea=.7); [scatola((.025,.03,.10),(x+d,-.775,.62),('#fff0c9','opaco'),.005,rot=(0,30,0),linea=0) for d in(-.05,.03)]
        for x,z in((-.20,.60),(0,.60),(-.10,.76)): sfera(.105,(x,-.66,z),('#ff9a2e','lucido'),linea=.7); sfera(.03,(x+.01,-.68,z+.10),('foglia','opaco'),linea=0)
        porta(.62,.16,.44,.92,-.50,'#ff7f4a',arco=False,vetrata=True); scatola((.26,.03,.13),(.62,-.62,.62),('#ffffff','carta'),.015,linea=.4)
        tenda(2.12,1.44,-.44,'#33b98a',n=8,sporge=.50,cala=.26)
        scatola((2.12,1.34,.16),(0,.10,1.46),('#e39a45','legno'),.04); scatola((2.20,1.42,.07),(0,.10,1.61),('#f6c684','opaco'),.03)
        # l'insegna sul tetto
        for x in(-.40,.40): cilindro(.035,.24,(x,-.30,1.66),'ferro',smusso=.01,linea=.6)
        scatola((1.36,.14,.56),(0,-.32,1.84),('#ffffff','lucido'),.13); moneta(.19,(-.38,-.42,1.94)); [scatola((w,.03,.075),(x,-.405,z),('#33b98a','lucido'),.03,linea=0) for w,x,z in((.60,.22,2.20),(.44,.14,2.03))]
        # la cassetta di mele e il vaso
        with gruppo((-.86,-.86,.13),(0,0,12)): scatola((.40,.28,.20),(0,0,0),('#d98a3a','legno'),.03,linea=.8); [sfera(.085,(-.12+.12*(i%3),-.05+.12*(i//3),.23),('#f9504f','lucido'),linea=.6) for i in range(6)]
        cespuglio(1.0,-.62,.7,fiori='rosa')
    return dict(alza=10)

def ufficio():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.66,1.46)
        scatola((1.30,1.08,2.30),(0,.04,.13),('#6fb2fa','lucido'),.05)
        for q in(-1,1): scatola((.10,.10,2.26),(q*.61,-.48,.13),('#4c93ea','lucido'),.03,linea=.6)
        for r in range(4):
            for c in range(3): finestra(-.37+c*.37,.80+r*.40,.23,.25,-.51,vetro=(('#ffffff','lucido') if (r,c) in((0,1),(2,0)) else VETRO if (r,c)==(3,2) else ACCESA),croce=False,davanzale=False)
        with gruppo((.65,.04,0),(0,0,90)):
            for r in range(4):
                for c in range(2): finestra(-.24+c*.48,.80+r*.40,.24,.25,-.01,vetro=(ACCESA if (r+c)%3 else VETRO),croce=False,davanzale=False)
        scatola((1.44,1.22,.13),(0,.04,2.42),('#ffffff','opaco'),.04); scatola((1.30,1.08,.06),(0,.04,2.53),('#dfe5ef','opaco'),.02)
        # l'ingresso a vetri con la pensilina
        scatola((.62,.12,.52),(0,-.50,.13),('#ffffff','opaco'),.03); [scatola((.24,.05,.43),(q*.135,-.56,.15),('#22345c','lucido'),.015,linea=.5) for q in(-1,1)]; [scatola((.03,.04,.16),(q*.04,-.60,.28),ORO,.01,linea=0) for q in(-1,1)]
        scatola((.86,.42,.08),(0,-.68,.68),('#ff7f4a','lucido'),.03); [cilindro(.025,.55,(q*.36,-.82,.13),ARGENTO,smusso=.01,linea=.6) for q in(-1,1)]
        # sul tetto il foglio della busta paga, enorme
        with gruppo((-.12,-.02,2.58),(-6,0,8)):
            lastra('M0 0V-92L18 -110H84V0Z',.09,.0086,(0,0,0),('carta','carta'),.02); lastra('M0 -92H18V-110Z',.05,.0086,(-.283,-.07,.79),('#cfe0f5','carta'),.01,centro=(9,-92),linea=.6)
            [scatola((w,.02,.055),(x,-.055,z),(k,'opaco'),.02,linea=0) for w,x,z,k in((.34,.05,.66,'#6fb2fa'),(.48,0,.50,'#aab8d2'),(.48,0,.37,'#aab8d2'),(.26,-.11,.16,'#33b98a'))]
        cespuglio(-.66,-.60,.62); cespuglio(.66,-.60,.62)
    return dict(alza=8)

def banca():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.62,1.86)
        for i,(w,d) in enumerate(((2.30,1.56),(2.14,1.42),(1.98,1.28))): scatola((w,d,.12),(0,.08,.13+i*.115),('#ffffff' if i%2 else '#f3f0ff','opaco'),.03)
        z=.48; scatola((1.66,.86,1.10),(0,.18,z),('#a58bf0','opaco'),.04); porta(0,z,.40,.80,-.26,'#22264d',cornice='#e5dbff',pomo=True,gradino=False)
        for x in(-.80,-.40,.40,.80):
            cilindro(.145,.10,(x,-.44,z),('#ffffff','lucido'),smusso=.03); tornio([(0,0),(.105,0),(.118,.35),(.095,.88),(0,.88)],(x,-.44,z+.09),('#ffffff','lucido'),dolce=3)
            for a in range(5): tubo([(x+.108*math.sin(a*.55-1.1),-.44-.108*math.cos(a*.55-1.1),z+.16),(x+.098*math.sin(a*.55-1.1),-.44-.098*math.cos(a*.55-1.1),z+.90)],.010,('#cfc4ee','opaco'),dolce=0,linea=0)
            scatola((.32,.32,.10),(x,-.44,z+.95),('#ffffff','lucido'),.03)
        for x in(-.80,.80): tornio([(0,0),(.10,0),(.115,.35),(.09,.88),(0,.88)],(x,.52,z+.09),('#ffffff','lucido'),dolce=3)
        scatola((2.10,1.38,.18),(0,.06,z+1.04),('#ffffff','opaco'),.04); scatola((2.20,1.46,.07),(0,.06,z+1.20),('#e5dbff','opaco'),.03)
        lastra('M-108 0L0 -62L108 0Z',1.34,.01,(0,.06,z+1.26),('#c3aefb','opaco'),.03,centro=(0,0)); lastra('M-84 0L0 -47L84 0Z',.04,.01,(0,-.63,z+1.31),('#a58bf0','opaco'),.01,centro=(0,0),linea=.5)
        moneta(.205,(0,-.70,z+1.31),spessore=.08)
        for q in(-1,1):
            with gruppo((0,.06,z+1.90),(0,q*29.9,0)): scatola((1.30,1.52,.09),(q*.62,0,-.03),('#8a6be0','opaco'),.035)
        bandiera(0,z+1.92,'#33c48f',h=.56)
        for q in(-1,1):
            with gruppo((q*1.10,-.72,.13)): cilindro(.13,.18,(0,0,0),('#ffb332','lucido'),r2=.16,smusso=.03,linea=.8); sfera(.19,(0,0,.32),('foglia','opaco'),linea=.8)
        # la passatoia
        scatola((.44,.10,.02),(0,-.60,.475),('#f9504f','stoffa'),.005,linea=0); [scatola((.44,.10,.125),(0,-.60-i*.075,.36-i*.115),('#f9504f','stoffa'),.01,linea=.4) for i in range(2)]
    return dict(alza=10)

def ponte():
    with gruppo(rot=(0,0,-14)):
        # il fiume che ci passa sotto, con le sponde
        scatola((2.90,1.50,.16),(0,0,0),('#4fa6f7','lucido'),.24)
        for q in(-1,1): scatola((.66,1.62,.24),(q*1.16,0,0),('#7fd08a','opaco'),.14)
        for x,y,w in((-.30,-.60,.34),(.28,-.66,.24),(.02,-.44,.30)): tubo([(x-w/2,y,.17),(x-w/4,y-.03,.175),(x,y,.17),(x+w/4,y-.03,.175),(x+w/2,y,.17)],.018,('#ffffff','opaco'),linea=0)
        # l'arco di pietra
        lastra('M-122 0V-48Q0 -104 122 -48V0H78C66 -50 -66 -50 -78 0Z',.92,.01,(0,0,.16),('#ffdc91','opaco'),.03,centro=(0,0))
        for i in range(9):
            a=math.radians(18+i*18); lastra([(-8,0),(8,0),(9.5,-17),(-9.5,-17)],.98,.01,(.80*math.cos(a),0,.12+.47*math.sin(a)),('#f3b14f' if i%2 else '#ffc76b','opaco'),.015,centro=(0,0),rot=(0,90-math.degrees(a),0),linea=.6)
        lastra('M-126 -44Q0 -100 126 -44V-55Q0 -111 -126 -55Z',1.04,.01,(0,0,.16),('#fff0c9','opaco'),.02,centro=(0,0),linea=.8)
        # la ringhiera, davanti e dietro
        f=lambda x:.16+.55+.28*(1-(x/1.26)**2)
        for y in(-.46,.46):
            tubo([(x/10,y,f(x/10)+.34) for x in range(-12,13,2)],.055,('#ff6f4a','lucido')); tubo([(x/10,y,f(x/10)+.17) for x in range(-12,13,2)],.030,('#ff6f4a','lucido'),linea=.7)
            for x in(-.9,-.6,-.3,0,.3,.6,.9): cilindro(.032,.34,(x,y,f(x)),('#ff6f4a','lucido'),smusso=.005,linea=.7)
            for q in(-1,1): scatola((.24,.24,.74),(q*1.20,y,.24),('#fff0c9','opaco'),.05); scatola((.32,.32,.08),(q*1.20,y,.96),('#f3b14f','lucido'),.03); sfera(.135,(q*1.20,y,1.15),mat('#ffdf5a','luce',forza=1.15))
        # una barchetta che passa
        with gruppo((.10,-.62,.13),(0,0,14)): lastra('M-20 -12H22L15 0H-14Z',.18,.01,(0,0,0),('#f9504f','lucido'),.02,centro=(0,0),linea=.8); cilindro(.014,.34,(0,0,.08),('cuoio','legno'),smusso=0,linea=.4); lastra('M2 -34V-10H20Z',.025,.01,(0,0,.02),('#ffffff','stoffa'),.005,centro=(0,0),linea=.6)
    return dict(alza=12)

def casa():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.36,1.86,.12),(0,0,0),('#7fd08a','opaco'),.26); scatola((.46,.56,.03),(0,-.66,.12),('#f3e3c4','opaco'),.05,linea=.6)
        scatola((1.62,1.12,.98),(0,.08,.12),('#ff9fb2','opaco'),.05); scatola((1.68,1.18,.14),(0,.08,.12),('#ffffff','opaco'),.03)
        falde(1.62,1.12,.80,1.10,'#ff7440',file=5,y=.08,sporge=.20,timpano='#ffb7c4')
        porta(0,.16,.42,.70,-.48,'#a4522b')
        for q in(-1,1):
            finestra(q*.55,.50,.28,.32,-.48,vetro=VETRO); scatola((.46,.16,.12),(q*.55,-.60,.36),('#e39a45','legno'),.03,linea=.8)
            for i,k in enumerate(('#f9504f','#ffda48','#ff7bb0')): sfera(.075,(q*.55-.14+i*.14,-.62,.53+.02*(i%2)),(k,'lucido'),linea=.6)
        # la finestra tonda, accesa
        cilindro(.21,.06,(0,-.49,1.38),('#ffffff','opaco'),smusso=.02,rot=(90,0,0)); cilindro(.155,.03,(0,-.545,1.38),ACCESA,smusso=.01,rot=(90,0,0),linea=.5); scatola((.03,.02,.31),(0,-.585,1.225),('#ffffff','opaco'),.005,linea=0); scatola((.31,.02,.03),(0,-.585,1.365),('#ffffff','opaco'),.005,linea=0)
        comignolo(.50,1.44,.62,y=.18,w=.26)
        # la staccionata e la cassetta della posta
        for x in(-1.0,-.80,-.60,.42,.62): lastra('M-6 0V-24L0 -31L6 -24V0Z',.05,.01,(x,-.80,.12),('#ffffff','opaco'),.01,centro=(0,0),linea=.6)
        for a,b in((-1.08,-.52),(.34,.70)): scatola((b-a,.03,.05),((a+b)/2,-.765,.25),('#ffffff','opaco'),.01,linea=.5)
        cilindro(.03,.34,(.92,-.78,.12),('cuoio','legno'),smusso=.01,linea=.6); scatola((.20,.28,.17),(.92,-.78,.45),('#5aa9f2','lucido'),.06,linea=.8); scatola((.02,.05,.13),(1.03,-.72,.54),'rosso',.005,linea=.4)
        with gruppo((-1.0,.44,.10)): cilindro(.07,.42,(0,0,0),('cuoio','legno'),smusso=.02,linea=.7); sfera(.34,(0,0,.66),('foglia','opaco'),scala=(1,1,1.12)); sfera(.20,(.20,-.18,.52),('#5fc25a','opaco'),linea=.7)
    return dict(alza=11)

def faro():
    with gruppo(rot=(0,0,-12)):
        # lo scoglio, con l'onda che ci sbatte
        scatola((1.90,1.60,.12),(0,0,0),('#4fa6f7','lucido'),.30)
        for x,y,r,h in((-.42,.10,.44,.24),(.44,.14,.42,.22),(0,-.06,.56,.30),(.05,.30,.46,.26)): tornio([(0,0),(r,0),(r*.96,h*.45),(r*.72,h*.86),(r*.35,h),(0,h)],(x,y,.10),('#a9b6cf','opaco'),dolce=4)
        for a in(-150,-110,-70,-30): x,y=.86*math.cos(math.radians(a)),.70*math.sin(math.radians(a)); sfera(.12,(x,y,.13),('#ffffff','opaco'),scala=(1.5,1,.6),linea=.5)
        z=.34; H=2.05; R=lambda t:.42-.155*t
        for i in range(5):
            a,b=i/5,(i+1)/5; cilindro(R(a),H/5+.005,(0,0,z+H*a),('#ff5c5c' if i%2 else '#ffffff','lucido'),r2=R(b),smusso=.012)
        porta(0,z+.02,.24,.42,-.41,'#22345c',cornice='#ffffff',pomo=False,gradino=True); finestra(0,z+.92,.13,.20,-.345,arco=True,davanzale=False,croce=False); finestra(0,z+1.55,.12,.18,-.30,arco=True,davanzale=False,croce=False)
        z+=H; cilindro(.40,.09,(0,0,z),('#22345c','lucido'),smusso=.03)
        for i in range(10): a=i/10*math.tau; cilindro(.018,.20,(.36*math.cos(a),.36*math.sin(a),z+.08),('#22345c','lucido'),smusso=0,linea=.4)
        tubo([(.36*math.cos(i/24*math.tau),.36*math.sin(i/24*math.tau),z+.28) for i in range(24)],.024,('#22345c','lucido'),chiuso=True,linea=.5)
        cilindro(.21,.40,(0,0,z+.08),mat('#ffe27a','luce',forza=1.5),smusso=.02); [cilindro(.018,.40,(.215*math.cos(a),.215*math.sin(a),z+.08),('#22345c','lucido'),smusso=0,linea=0) for a in[i/6*math.tau+.3 for i in range(6)]]
        tornio([(0,0),(.32,0),(.30,.05),(.17,.22),(.05,.32),(0,.33)],(0,0,z+.47),('#ff5c5c','lucido'),dolce=3); sfera(.075,(0,0,z+.85),ORO)
        with gruppo((.62,-.42,.34),(0,0,-20)): tubo([(0,0,.02),(.10,0,.02)],.045,('#ffffff','opaco'),raggi=[1,.5]); sfera(.07,(-.02,0,.09),('#ffffff','opaco'),linea=.6); sfera(.045,(-.07,-.01,.17),('#ffffff','opaco'),linea=.6); tubo([(-.10,-.02,.165),(-.15,-.02,.16)],.014,('#ffb332','lucido'),raggi=[1,.3],linea=0)
    return dict(alza=8)

def balera():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.46,1.66,'#3a2f78','#271f58')
        scatola((2.0,1.22,1.12),(0,.08,.13),('#ff6fba','opaco'),.05)
        lastra('M-104 0V-8Q0 -86 104 -8V0Z',1.28,.01,(0,.08,1.40),('#ff6fba','lucido'),.04,centro=(0,0))
        scatola((2.18,1.40,.20),(0,.08,1.24),('#ffffff','lucido'),.05)
        for i in range(9): sfera(.062,(-.92+i*.23,-.65,1.34),mat('#ffe27a' if i%2 else '#5fe3e0','luce',forza=1.8),linea=.6)
        porta(0,.13,.72,.88,-.53,'#2a1f5e',cornice='#ffda48',pomo=False,gradino=False); scatola((.03,.03,.80),(0,-.625,.14),mat('#5fe3e0','luce',forza=1.6),.005,linea=0); [sfera(.04,(q*.10,-.63,.50),ORO,linea=.4) for q in(-1,1)]
        for q in(-1,1): sfera(1,(q*.70,-.53,.74),('#ffffff','opaco'),scala=(.20,.06,.29)); sfera(1,(q*.70,-.58,.74),mat('#ffe27a','luce',forza=1.25),scala=(.145,.045,.235),linea=.5)
        # la palla specchiata sopra il tetto, con i suoi quadretti
        cilindro(.05,.50,(0,-.05,1.82),ARGENTO,smusso=.01,linea=.7); cilindro(.13,.07,(0,-.05,1.845),('#ffffff','lucido'),smusso=.02,linea=.7); sfera(.33,(0,-.05,2.58),('#d8ecff','argento'))
        for i in range(-2,3):
            for j in range(-4,5):
                a,b=math.radians(j*20),math.radians(i*26); r=.335; x,y,w=r*math.cos(b)*math.sin(a),-r*math.cos(b)*math.cos(a),r*math.sin(b)
                scatola((.10*math.cos(b)+.01,.02,.115),(x,-.05+y,2.58+w-.05*math.cos(b)),((('#ffffff','#9fe9ff','#ffc4ea','#fff0a8')[(i*3+j*5)%4]),'lucido'),.012,rot=(-math.degrees(b),0,j*20),linea=0)
        for a,b,q in((-.52,2.84,.10),(.56,2.70,.13),(.40,3.02,.07)): lastra('M0 -10L2.400 -2.400L10 0L2.400 2.400L0 10L-2.400 2.400L-10 0L-2.400 -2.400Z',.03,q/10,(a,-.1,b),mat('#fff6c9','luce',forza=1.4),.004,centro=(0,0),linea=.6)
        [cilindro(.045,.42,(q*.62,-.74,.13),ORO,smusso=.02,linea=.7) for q in(-1,1)]; [sfera(.07,(q*.62,-.74,.60),ORO,linea=.7) for q in(-1,1)]; tubo([(.62,-.74,.50),(.80,-.70,.38),(1.0,-.62,.50)],.035,('#f9504f','stoffa'),linea=.7); tubo([(-.62,-.74,.50),(-.80,-.70,.38),(-1.0,-.62,.50)],.035,('#f9504f','stoffa'),linea=.7); [cilindro(.045,.42,(q*1.0,-.62,.13),ORO,smusso=.02,linea=.7) for q in(-1,1)]
    return dict(alza=9)
