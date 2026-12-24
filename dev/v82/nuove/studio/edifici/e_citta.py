# I palazzi della città: condominio, grattacielo, mercato, fabbrica, stazione, biblioteca, teatro, tempio, edicola, officina
from mattoni import *
GIRO=-20
CREMA='#fff0c9'; PANNA='#fff8e6'

def palazzo():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.80,1.50)
        scatola((1.42,1.08,2.02),(0,.06,.13),('#ffd98a','opaco'),.05); scatola((1.48,1.14,.54),(0,.06,.13),('#ff9468','opaco'),.04); scatola((1.54,1.20,.08),(0,.06,.66),('#ffffff','opaco'),.02)
        for r in range(3):
            for c in range(3):
                if (r,c)==(2,1): continue
                finestra(-.45+c*.45,.86+r*.44,.24,.26,-.48,vetro=VETRO if (r+c)%4==1 else ACCESA,croce=False,davanzale=(c==1))
        with gruppo((.71,.06,0),(0,0,90)):
            for r in range(3):
                for c in range(2): finestra(-.26+c*.52,.86+r*.44,.24,.26,-.01,vetro=ACCESA if (r+c)%2 else VETRO,croce=False)
        # balconi con i gerani
        for x,r in((-.45,0),(.45,1),(-.45,2)):
            z=.84+r*.44; scatola((.42,.20,.05),(x,-.58,z-.06),('#ffffff','opaco'),.015,linea=.7); [cilindro(.012,.14,(x-.17+i*.085,-.665,z-.02),('#1f8f69','lucido'),smusso=0,linea=0) for i in range(5)]; tubo([(x-.20,-.665,z+.12),(x+.20,-.665,z+.12)],.018,('#1f8f69','lucido'),dolce=0,linea=.6); [sfera(.05,(x+d,-.665,z+.15),(k,'lucido'),linea=.5) for d,k in((-.11,'#f9504f'),(.02,'#ff7bb0'),(.13,'#f9504f'))]
        porta(0,.16,.36,.44,-.52,'#1f8f69'); [finestra(q*.47,.28,.30,.24,-.52,croce=False,davanzale=False) for q in(-1,1)]
        scatola((1.58,1.24,.13),(0,.06,2.12),('#ffffff','opaco'),.04)
        # sul tetto: l'insegna sui suoi pali, il serbatoio, un'antenna
        [cilindro(.035,.26,(q*.20,-.26,2.24),'ferro',smusso=.01,linea=.6) for q in(-1,1)]; insegna(0,2.80,.37,-.22)
        cilindro(.17,.26,(.48,.28,2.24),('#6fb2fa','lucido'),smusso=.03); cilindro(.20,.12,(.48,.28,2.50),('#ff7f4a','opaco'),r2=.02,smusso=.02)
        cespuglio(-.72,-.62,.62,fiori='rosa'); lampioncino(.76,-.60,h=.62)
    return dict(alza=8)

def grattacielo():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.46,1.36)
        scatola((1.16,1.04,.42),(0,0,.13),('#ffffff','opaco'),.05); scatola((.98,.88,1.98),(0,0,.52),('#35b9ae','lucido'),.05); scatola((1.06,.96,.08),(0,0,2.47),('#ffffff','opaco'),.03); scatola((.72,.66,.50),(0,0,2.53),('#2aa398','lucido'),.05); scatola((.80,.74,.07),(0,0,3.0),('#ffffff','opaco'),.03); scatola((.44,.40,.26),(0,0,3.05),('#ff8d59','lucido'),.05)
        cilindro(.032,.44,(0,0,3.29),('#ffffff','lucido'),smusso=.01,linea=.7); sfera(.075,(0,0,3.76),mat('#ff5c5c','luce',forza=1.5),linea=.7)
        for r in range(3):
            for c in range(3): finestra(-.30+c*.30,.64+r*.30,.20,.20,-.44,vetro=ACCESA if (r*2+c)%3 else VETRO,croce=False,davanzale=False)
        [scatola((.18,.05,.22),(x,-.34,2.66),ACCESA,.02,linea=.5) for x in(-.20,.04,.24)]
        with gruppo((.49,0,0),(0,0,90)):
            for r in range(6):
                for c in range(2): finestra(-.20+c*.40,.64+r*.30,.24,.20,-.005,vetro=ACCESA if (r+c)%3==0 else VETRO,croce=False,davanzale=False)
        for q in(-1,1): scatola((.07,.07,1.98),(q*.47,-.42,.52),('#ffffff','lucido'),.02,linea=.6)
        insegna(0,1.94,.355,-.44)
        # ingresso: porta girevole e tappeto
        scatola((.50,.08,.34),(0,-.52,.14),('#22345c','lucido'),.03,linea=.7); scatola((.035,.03,.32),(0,-.57,.15),ORO,.005,linea=0); scatola((.72,.36,.07),(0,-.64,.50),('#ff8d59','lucido'),.03); [cilindro(.022,.38,(q*.30,-.76,.13),ORO,smusso=.005,linea=.6) for q in(-1,1)]
        cespuglio(-.60,-.56,.5); cespuglio(.60,-.56,.5)
    return dict(alza=7)

def mercato():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.56,1.76)
        scatola((2.10,.08,1.20),(0,.60,.13),('#ffd98a','opaco'),.02)
        for i in range(4): scatola((.46,.03,.05),(-.76+i*.5,.545,.95),('#e39a45','legno'),.01,linea=.4); [sfera(.07,(-.90+i*.5+j*.14,.52,1.06),(k,'lucido'),linea=.4) for j,k in enumerate(('#85eabe','#ffab8a','#8fc5ff'))]
        for y in(-.60,.58):
            for x in(-1.04,-.36,.36,1.04) if y<0 else(-1.04,1.04): cilindro(.062,1.16,(x,y,.13),('#ffffff','lucido'),smusso=.01,linea=.8); cilindro(.10,.08,(x,y,.13),('#ff7f4a','lucido'),smusso=.02,linea=.7)
        scatola((2.34,1.40,.12),(0,0,1.28),('#ffffff','opaco'),.03)
        volta(1.32,1.50,(0,0,.72),('#ff7f4a','#fff3dc'),a0=31,a1=149,n=9,spesso=.10)
        # il frontone a mezzaluna con l'insegna
        P=[(125*math.cos(math.radians(a)),-(125*math.sin(math.radians(a))-68)) for a in range(33,148,5)]; lastra(P,1.36,.01,(0,0,1.40),(CREMA,'opaco'),.02,centro=(0,0),linea=.7)
        insegna(0,1.70,.36,-.70)
        # i banchi: frutta a sinistra, formaggi e verdura a destra
        for q,c1,c2,c3 in((-1,'#ff9a2e','#f9504f','#ffda48'),(1,'#5fc25a','#a083ec','#ff7a4d')):
            with gruppo((q*.60,-.46,.13)):
                scatola((.92,.50,.44),(0,0,0),('#d98a3a','legno'),.03); [scatola((.94,.03,.10),(0,-.255,.08+j*.16),('#eab268','legno'),.015,linea=.5) for j in range(2)]
                for i,c in enumerate((c1,c2,c3)): scatola((.29,.40,.10),(-.30+i*.30,-.04,.44),('#b9702c','legno'),.015,linea=.7); [sfera(.085,(-.36+i*.30+.13*(j%2),-.17+.13*(j//2),.57+.02*(j%2)),(c,'lucido'),linea=.6) for j in range(6)]
        with gruppo((-1.10,-.80,.13),(0,0,-8)): cilindro(.13,.20,(0,0,0),('#d98a3a','legno'),r2=.16,smusso=.02,linea=.8); [sfera(.075,(.07*math.cos(a),.07*math.sin(a),.24),('#85d65a','lucido'),linea=.6) for a in(0,1.6,3.1,4.7)]
    return dict(alza=11)

def fabbrica():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.44,1.70)
        # la ciminiera, dietro
        tornio([(0,0),(.21,0),(.155,1.62),(.19,1.64),(.19,1.76),(.11,1.76),(.11,1.60),(0,1.60)],(.78,.40,.90),('#ff7f4a','opaco')); [cilindro(.178-.012*i,.13,(.78,.40,1.62+.40*i),('#ffffff','opaco'),r2=.170-.012*i,smusso=.005,linea=.5) for i in range(2)]
        for x,z,r in((.84,2.84,.15),(1.02,3.04,.20),(.90,3.32,.25)): sfera(r,(x,.40,z),('#ffffff','opaco'),linea=.8)
        scatola((2.02,1.24,1.02),(0,.06,.13),('#ffe2a0','opaco'),.05); scatola((2.08,1.30,.24),(0,.06,.13),('#8fa0bd','opaco'),.03)
        # il tetto a denti di sega, con i vetri
        for i in range(3):
            x=-.67+i*.67; lastra('M-33.500 0L33.500 -44V0Z',1.26,.01,(x,.06,1.13),('#ff7f4a','opaco'),.025,centro=(0,0)); scatola((.04,1.06,.32),(x+.34,.06,1.165),('#9fdcff','lucido'),.01,linea=.6); [scatola((.05,.04,.32),(x+.35,.06+d,1.165),('#ffffff','opaco'),.005,linea=0) for d in(-.26,0,.26)]
        insegna(-.58,.78,.36,-.58)
        [finestra(x,.80,.26,.24,-.56,croce=True,davanzale=True) for x in(.14,.52)]; finestra(.86,.80,.18,.24,-.56,croce=False)
        # il portone a serranda mezzo aperto, con una cassa che esce sul nastro
        scatola((.86,.06,.50),(.40,-.57,.13),('#22264d','opaco'),.02); [scatola((.84,.05,.075),(.40,-.605,.42+j*.075),('#6fb2fa' if j%2 else '#86c0ff','lucido'),.015,linea=.5) for j in range(3)]
        scatola((.62,.44,.10),(.40,-.72,.13),('#5d6880','gomma'),.05,linea=.8); scatola((.24,.24,.22),(.32,-.76,.23),('#e39a45','legno'),.02); scatola((.06,.25,.225),(.32,-.762,.23),('#ffda48','opaco'),.005,linea=0)
        # tubi sul fianco
        with gruppo((1.02,.06,0),(0,0,90)): tubo([(-.34,-.06,.40),(-.34,-.06,.86),(.10,-.06,.86),(.10,-.06,1.10)],.055,('#6fb2fa','lucido'),dolce=3); cilindro(.10,.05,(-.12,-.02,.86),('#f9504f','lucido'),smusso=.01,rot=(90,0,0),linea=.7)
    return dict(alza=10)

def stazione():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.60,1.90)
        scatola((2.10,1.10,.96),(0,.22,.13),('#ffe9b8','opaco'),.05); scatola((2.16,1.16,.20),(0,.22,.13),('#ff9468','opaco'),.03)
        for x in(-.66,.66): finestra(x,.40,.40,.54,-.33,arco=True,croce=True,davanzale=False)
        porta(0,.15,.48,.76,-.33,'#22345c',pomo=False,gradino=False); scatola((.02,.03,.52),(0,-.425,.15),ORO,.005,linea=0)
        for q in(-1,1): scatola((.10,.12,.96),(q*.36,-.33,.13),('#ffffff','opaco'),.02,linea=.6); scatola((.10,.12,.96),(q*1.0,-.33,.13),('#ffffff','opaco'),.02,linea=.6)
        scatola((2.24,1.24,.12),(0,.22,1.08),('#ffffff','opaco'),.03); falde(2.0,1.10,.72,1.20,'#ff7440',file=5,y=.22,sporge=.16,timpano='#fff3cd'); insegna(0,1.52,.31,-.36)
        # il binario davanti e la campanella
        for i in range(8): scatola((.13,.42,.05),(-1.09+i*.31,-.72,.13),('#8a5a30','legno'),.012,linea=.6)
        [tubo([(-1.24,y,.215),(1.24,y,.215)],.028,ARGENTO,dolce=0,linea=.7) for y in(-.84,-.60)]
        lampioncino(1.08,-.42,h=.70); scatola((.36,.16,.05),(-.66,-.46,.28),('#e39a45','legno'),.02,linea=.7); [cilindro(.02,.14,(-.66+d,-.46,.14),'ferro',smusso=0,linea=.5) for d in(-.13,.13)]
        with gruppo((.40,-.40,.13),(0,0,14)): scatola((.24,.14,.20),(0,0,0),('#f9504f','lucido'),.03,linea=.8); tubo([(-.05,0,.20),(-.05,0,.26),(.05,0,.26),(.05,0,.20)],.014,'nero',dolce=0,linea=0)
    return dict(alza=11)

def biblioteca():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.42,1.72)
        for i in range(2): scatola((2.16-i*.14,1.44-i*.12,.12),(0,.08,.13+i*.11),('#ffffff','opaco'),.03)
        z=.35; scatola((1.62,.90,1.24),(0,.18,z),('#ffd27a','opaco'),.04)
        for x in(-.52,.52): finestra(x,z+.40,.22,.56,-.27,arco=True,croce=True,davanzale=False)
        for x in(-.84,-.30,.30,.84): cilindro(.12,.09,(x,-.44,z),('#ffffff','lucido'),smusso=.02); tornio([(0,0),(.092,0),(.10,.4),(.082,1.06),(0,1.06)],(x,-.44,z+.08),('#ffffff','lucido'),dolce=3); scatola((.27,.27,.09),(x,-.44,z+1.13),('#ffffff','lucido'),.02)
        porta(0,z,.36,.46,-.27,'#8a4a24',pomo=True,gradino=False); insegna(0,z+.84,.34,-.50)
        scatola((2.04,1.34,.17),(0,.06,z+1.22),('#ffffff','opaco'),.04)
        # due librone sul tetto, uno di traverso
        def libro(w,d,h,k,pos,rot):
            with gruppo(pos,(0,0,rot)):
                scatola((w-.10,d-.08,h-.10),(.05,0,.05),('#fffaf0','carta'),.02,linea=.5); [scatola((w,d,.06),(0,0,q),(k,'lucido'),.02) for q in(0,h-.06)]; scatola((.08,d,h),(-w/2+.02,0,0),(k,'lucido'),.035)
                for q in(-.30,.30): scatola((.09,.07,h+.01),(-w/2+.01,q*d,-.003),ORO,.02,linea=0)
                for q in(-.12,0,.12): scatola((w-.13,.012,.012),(.06,-d/2+.035,h/2+q*h*.8),('#d9cfae','opaco'),0,linea=0)
        libro(1.30,.82,.27,'#f9504f',(0,.04,z+1.39),5); libro(1.08,.72,.24,'#33b98a',(.04,.04,z+1.66),-9)
        tubo([(.22,-.30,z+1.80),(.22,-.42,z+1.78),(.22,-.44,z+1.58)],.045,('#ffda48','stoffa'),raggi=[1,1,1.1],linea=.6)
        for q in(-1,1): cespuglio(q*1.02,-.66,.60,fiori='giallo')
    return dict(alza=10)

def teatro():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.30,1.70,'#ffe2c4','#e8b98c')
        scatola((1.90,1.16,1.52),(0,.12,.13),('#ff7a5a','opaco'),.05)
        P=[(-95,0),(-95,-6)]+[(95*math.cos(math.radians(180-a)),-(6+46*math.sin(math.radians(a)))) for a in range(0,181,12)]+[(95,0)]; lastra(P,1.18,.01,(0,.12,1.62),('#ffe2a0','opaco'),.03,centro=(0,0))
        # il palco: buio in fondo, sipario, frangia d'oro, pedana e luci
        scatola((1.40,.06,1.16),(0,-.47,.20),('#2a1f5e','opaco'),.02); scatola((1.60,.16,.12),(0,-.50,.13),('#d98a3a','legno'),.03); [scatola((.16,.18,1.34),(q*.80,-.50,.13),('#ffcf4a','lucido'),.03) for q in(-1,1)]; scatola((1.78,.20,.17),(0,-.50,1.45),('#ffcf4a','lucido'),.03)
        for q in(-1,1):
            for i in range(4): t=i/3; tubo([(q*(.68-.13*i),-.52-.02*(i%2),1.44),(q*(.68-.09*i),-.54-.02*(i%2),.92),(q*(.69-.035*i),-.53-.02*(i%2),.62),(q*(.69-.055*i),-.53-.02*(i%2),.26)],.085,('#e5383b' if i%2 else '#f9504f','stoffa'),linea=.5,raggi=[1,.95,.75,1])
            tubo([(q*.72,-.60,.64),(q*.60,-.63,.60)],.045,ORO,linea=.6)
        for i in range(7): sfera(1,(-.60+i*.20,-.585,1.42),('#ffda48','stoffa'),scala=(.115,.05,.12),linea=.6)
        for i in range(7): sfera(.05,(-.72+i*.24,-.62,1.535),mat('#fff3b0','luce',forza=1.7),linea=.6)
        stella(0,-.52,.66,.20); insegna(0,1.86,.30,-.50); bandiera(0,2.16,'#33c48f',h=.40,q=.8,y=-.3)
        # la cassa dei biglietti e la passatoia
        scatola((.46,.32,.03),(0,-.74,.12),('#f9504f','stoffa'),.01,linea=.5); [cilindro(.032,.30,(q*.32,-.78,.13),ORO,smusso=.01,linea=.7) for q in(-1,1)]; [sfera(.05,(q*.32,-.78,.46),ORO,linea=.6) for q in(-1,1)]
        cespuglio(-.96,-.66,.55,fiori='rosso'); cespuglio(.96,-.66,.55,fiori='rosso')
    return dict(alza=9)

def tempio():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.64,1.96)
        for i,(w,d) in enumerate(((2.30,1.62),(2.14,1.46),(1.98,1.30))): scatola((w,d,.12),(0,.06,.11+i*.115),('#fffaf0' if i%2 else '#f6e7c6','opaco'),.025)
        z=.46; scatola((1.36,.72,1.0),(0,.16,z),('#ffcf7a','opaco'),.03); porta(0,z,.38,.72,-.22,'#8a4a24',cornice='#fff3cd',gradino=False)
        for x in(-.80,-.40,.40,.80):
            cilindro(.14,.08,(x,-.42,z),('#fffaf0','opaco'),smusso=.02); tornio([(0,0),(.105,0),(.115,.35),(.092,.86),(0,.86)],(x,-.42,z+.07),('#fffaf0','opaco'),dolce=3)
            for a in range(6): b=a*.5-1.25; tubo([(x+.112*math.sin(b),-.42-.112*math.cos(b),z+.15),(x+.098*math.sin(b),-.42-.098*math.cos(b),z+.88)],.011,('#e6d3a8','opaco'),dolce=0,linea=0)
            cilindro(.10,.07,(x,-.42,z+.92),('#fffaf0','opaco'),r2=.14,smusso=.01,linea=.7); scatola((.30,.30,.07),(x,-.42,z+.98),('#fffaf0','opaco'),.02)
        for x in(-.80,.80): tornio([(0,0),(.10,0),(.115,.35),(.09,1.0),(0,1.0)],(x,.48,z),('#fffaf0','opaco'),dolce=3)
        scatola((2.06,1.30,.16),(0,.04,z+1.04),('#fffaf0','opaco'),.03); [scatola((.10,.04,.12),(-.90+i*.30,-.615,z+1.06),('#ff9468','opaco'),.01,linea=.4) for i in range(7)]
        lastra('M-106 0L0 -66L106 0Z',1.26,.01,(0,.04,z+1.19),('#ff9468','opaco'),.03,centro=(0,0)); insegna(0,z+1.45,.225,-.60)
        for q in(-1,1):
            with gruppo((0,.04,z+1.87),(0,q*31.9,0)): scatola((1.30,1.44,.09),(q*.62,0,-.03),('#ff7440','opaco'),.03)
        sfera(.09,(0,-.62,z+1.96),ORO)
        # due bracieri accesi e i cipressi
        for q in(-1,1):
            with gruppo((q*1.10,-.72,.12)): cilindro(.05,.28,(0,0,0),('#fffaf0','opaco'),smusso=.01,linea=.7); cilindro(.07,.09,(0,0,.27),ORO,r2=.13,smusso=.02,linea=.8); sfera(1,(0,0,.44),mat('#ff9a2e','luce',forza=1.3),scala=(.085,.085,.12),linea=.7); sfera(1,(0,-.05,.41),mat('#ffe27a','luce',forza=1.5),scala=(.045,.045,.07),linea=0)
            with gruppo((q*1.14,.54,.10)): cilindro(.04,.14,(0,0,0),('cuoio','legno'),linea=.6); sfera(1,(0,0,.56),('foglia','opaco'),scala=(.17,.17,.50))
    return dict(alza=10)

def edicola():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.96,1.60)
        scatola((1.36,.96,1.36),(0,.08,.13),('#33b98a','opaco'),.05); scatola((1.42,1.02,.16),(0,.08,.13),('#1f8f69','opaco'),.03)
        # la vetrina piena di giornali
        scatola((1.16,.06,.86),(0,-.41,.62),('#ffffff','opaco'),.03)
        K=['#ff7a4d','#ffda48','#8fc5ff','#ff9fba','#ffffff','#a083ec','#85eabe','#f9504f']
        for r in range(2):
            for c in range(4): x=-.42+c*.28; z=.70+r*.38; scatola((.23,.04,.31),(x,-.455,z),(K[(r*4+c*3)%8],'carta'),.012,linea=.6); scatola((.15,.01,.035),(x,-.48,z+.235),('#ffffff' if (r*4+c*3)%8!=4 else '#33456d','opaco'),.005,linea=0); scatola((.15,.01,.10),(x,-.48,z+.09),(scuro(K[(r*4+c*3)%8],.22),'opaco'),.005,linea=0)
        scatola((1.44,.40,.09),(0,-.56,.50),('#ffffff','lucido'),.03)
        for i,(x,k) in enumerate(((-.48,'#ffffff'),(-.16,'#ffda48'),(.16,'#ffffff'),(.48,'#8fc5ff'))): [scatola((.26,.28,.028),(x+.008*(j%2),-.57,.59+j*.03),(k if j==3 else '#f3f0e6','carta'),.008,linea=.6 if j==3 else .3) for j in range(4)]; scatola((.17,.03,.012),(x,-.60,.705),('#33456d','opaco'),0,linea=0)
        tenda(1.64,1.62,-.38,'#ff7f4a',n=7,sporge=.46,cala=.22); scatola((1.54,1.12,.14),(0,.08,1.58),('#ff7f4a','opaco'),.04); spicchi([(.66,0),(.60,.10),(.42,.24),(.12,.32),(0,.33)],8,('#ff9468','#ff7f4a'),(0,.08,1.72),gonfia=.02,da=22)
        [cilindro(.035,.42,(q*.16,-.20,1.80),'ferro',smusso=.01,linea=.6) for q in(-1,1)]; insegna(0,2.44,.36,-.16)
        # un pacco di giornali legato, a terra
        with gruppo((.74,-.66,.13),(0,0,-12)): [scatola((.34,.24,.034),(0,0,j*.036),('#ffffff' if j%2 else '#efe9d8','carta'),.008,linea=.6) for j in range(6)]; scatola((.03,.25,.222),(0,0,-.002),('#f9504f','opaco'),0,linea=0); scatola((.35,.03,.222),(0,0,-.002),('#f9504f','opaco'),0,linea=0)
        cespuglio(-.78,-.62,.55)
    return dict(alza=10)

def officina():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.56,1.76)
        scatola((2.14,1.24,1.18),(0,.12,.13),('#ffe2a0','opaco'),.05); scatola((2.20,1.30,.16),(0,.12,.13),('#8fa0bd','opaco'),.03); scatola((2.30,1.40,.17),(0,.12,1.30),('#ff7f4a','lucido'),.04); scatola((2.34,1.44,.06),(0,.12,1.455),('#ffffff','opaco'),.02)
        # la serranda a metà e l'auto che spunta
        scatola((1.18,.06,.98),(.38,-.51,.13),('#ffffff','opaco'),.03); scatola((1.06,.05,.90),(.38,-.54,.13),('#22264d','opaco'),.02); [scatola((1.05,.06,.092),(.38,-.565,.70+j*.092),('#dfe5ef' if j%2 else '#ffffff','lucido'),.02,linea=.6) for j in range(4)]
        with gruppo((.38,-.58,.13)):
            scatola((.82,.40,.24),(0,0,.12),('#f9504f','lucido'),.09); scatola((.62,.30,.20),(0,.08,.34),('#f9504f','lucido'),.08,linea=.8); scatola((.50,.03,.13),(0,-.075,.38),VETRO,.03,linea=.5)
            [sfera(1,(q*.29,-.20,.26),mat('#fff3b0','luce',forza=1.5),scala=(.075,.04,.065),linea=.6) for q in(-1,1)]; scatola((.30,.03,.07),(0,-.205,.17),'nero',.02,linea=0); [cilindro(.12,.12,(q*.31,-.10,.12),('#2b2f3d','gomma'),smusso=.03,rot=(90,0,0),linea=.7) for q in(-1,1)]
        insegna(-.66,.86,.33,-.50)
        # la pila di gomme, la chiave inglese gigante sul tetto
        for j in range(3): tubo([(-.72+.02*(j%2)+.17*math.cos(i/24*math.tau),-.72+.17*math.sin(i/24*math.tau),.20+j*.135) for i in range(24)],.068,('#33384a','gomma'),chiuso=True)
        with gruppo((-.10,.0,1.90),(0,-62,0)):
            tubo([(0,0,-.52),(0,0,.42)],.085,ARGENTO,dolce=0); lastra('M-24 0A24 24 0 1 1 24 0L10 -2A10 10 0 1 0 -10 -2ZM-24 0L-9 22H9L24 0L10 -4H-10Z',.16,.01,(0,0,.62),ARGENTO,.03,centro=(0,0),rot=(0,180,0)); tubo([(.13*math.cos(i/20*math.tau),0,-.62+.13*math.sin(i/20*math.tau)) for i in range(20)],.062,ARGENTO,chiuso=True)
        [scatola((.14,.30,.30),(x,.0,1.50),('#ff7f4a','lucido'),.03,linea=.8) for x in(-.52,.34)]
        with gruppo((1.08,-.66,.13)): scatola((.22,.22,.42),(0,0,0),('#33b98a','lucido'),.04,linea=.9); scatola((.14,.03,.10),(0,-.115,.26),('#ffffff','opaco'),.01,linea=0); tubo([(.12,0,.34),(.22,0,.30),(.20,0,.06),(.12,-.04,.12)],.02,'nero',linea=0)
    return dict(alza=11)
