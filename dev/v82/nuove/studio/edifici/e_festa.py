# I palazzi della festa e della scienza: tendone, giostra, ruota, stadio, laboratorio, planetario, acquario, osservatorio, serra, cupola
from mattoni import *
GIRO=-20

def tendone():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.70,2.10); R=1.06
        spicchi([(R,0),(R*.98,.92)],16,('#f9504f','#ffffff'),(0,.02,.11),gonfia=.02,da=-101)
        spicchi([(R*1.12,0),(R*1.10,.05),(.62,.42),(.30,.80),(.07,1.16),(0,1.18)],16,('#ffffff','#f9504f'),(0,.02,.98),gonfia=.02,dolce=2,da=-101)
        # la mantovana a festoni e il filo di luci
        for i in range(26): a=i/26*math.tau; sfera(1,(R*1.10*math.cos(a),.02+R*1.10*math.sin(a),.99),('#ffcf3a','stoffa'),scala=(.125,.125,.10),linea=.7)
        for i in range(12): a=math.radians(-170+i*14.5); sfera(.050,(R*1.21*math.cos(a),.02+R*1.21*math.sin(a),1.08),mat('#fff3b0','luce',forza=1.6),linea=.5)
        # l'ingresso con le tende aperte
        lastra('M-34 0V-70L0 -92L34 -70V0Z',.12,.01,(0,-1.02,.11),('#ffcf3a','lucido'),.02,centro=(0,0)); lastra('M-26 0V-64L0 -82L26 -64V0Z',.06,.01,(0,-1.08,.11),('#2a1f5e','opaco'),.01,centro=(0,0),linea=.4)
        for q in(-1,1): tubo([(q*.03,-1.14,.92),(q*.17,-1.16,.56),(q*.23,-1.15,.14)],.075,('#f9504f','stoffa'),raggi=[.4,.9,1.2],linea=.7)
        insegna(0,1.36,.34,-1.06)
        cilindro(.03,.42,(0,.02,2.12),('#ffffff','lucido'),smusso=.01,linea=.7); sfera(.06,(0,.02,2.57),ORO,linea=.6); foglio(.42,.25,(.23,.02,2.26),('#ffcf3a','stoffa'),spessore=.035,r=.02,curva=.05,linea=.8)
        # la palla dell'elefante, il piedistallo, i tiranti
        with gruppo((-.92,-.92,.11)): cilindro(.20,.16,(0,0,0),('#4f97ee','lucido'),r2=.16,smusso=.02); spicchi([(.0,-.15),(.09,-.12),(.15,0),(.09,.12),(0,.15)],8,('#ffcf3a','#f9504f'),(0,0,.32),dolce=4,gonfia=.01,tipo='lucido')
        for q in(-1,1): tubo([(q*1.10,-.38,1.02),(q*1.30,-.62,.12)],.016,('#8a5a30','opaco'),dolce=0,linea=.4); cilindro(.03,.10,(q*1.30,-.62,.10),('#8a5a30','legno'),smusso=.01,linea=.6)
    return dict(alza=10)

def _cavallo(k,sella,q=1):
    """un cavallino da giostra, di lato, che guarda a destra"""
    with gruppo(scala=q):
        sfera(1,(0,0,0),(k,'lucido'),scala=(.25,.13,.135)); tubo([(.17,0,.05),(.27,0,.20),(.31,0,.30)],.075,(k,'lucido'),raggi=[1.2,.95,.85]); tubo([(.29,0,.32),(.40,0,.24)],.062,(k,'lucido'),raggi=[1,.8]); [sfera(1,(.27,q2*.035,.40),(k,'lucido'),scala=(.02,.02,.045),linea=.6) for q2 in(-1,1)]
        tubo([(.24,0,.38),(.17,0,.28),(.12,0,.14)],.045,(sella,'opaco'),raggi=[.6,1,.7],linea=.8); tubo([(-.23,0,.05),(-.34,0,.02),(-.35,0,-.14)],.040,(sella,'opaco'),raggi=[.7,1.1,.4],linea=.8); sfera(1,(-.01,0,.09),(sella,'lucido'),scala=(.13,.135,.07),linea=.7); sfera(.016,(.335,-.06,.31),'nero',linea=0)
        for x,dx in((.14,.10),(.18,.02),(-.14,-.10),(-.18,.00)): tubo([(x,-.05 if dx else .05,-.06),(x+dx*.6,-.05 if dx else .05,-.19),(x+dx*.3,-.05 if dx else .05,-.29)],.034,(k,'lucido'),raggi=[1.2,.9,.9],linea=.8)

def giostra():
    with gruppo(rot=(0,0,GIRO)):
        cilindro(1.28,.10,(0,0,0),('#cdb8ff','opaco'),smusso=.03); cilindro(1.18,.14,(0,0,.09),('#ffffff','lucido'),smusso=.03); cilindro(1.10,.05,(0,0,.22),('#ff9fba','opaco'),smusso=.01,linea=.6)
        for i in range(20): a=i/20*math.tau; sfera(.042,(1.185*math.cos(a),1.185*math.sin(a),.165),mat('#ffe27a' if i%2 else '#5fe3e0','luce',forza=1.5),linea=.5)
        spicchi([(.34,0),(.34,1.28)],10,('#ffcf3a','#ff7bb0'),(0,0,.26),gonfia=.02); cilindro(.40,.08,(0,0,.26),ORO,smusso=.02,linea=.8)
        # i cavallini sui pali d'oro: due davanti, uno di fianco, uno dietro
        for a,h,k,s in((-128,.74,'#ffffff','#f9504f'),(-58,.88,'#bfe0ff','#ffb332'),(10,.70,'#ffe2a0','#a083ec'),(170,.86,'#ffffff','#33b98a')):
            x,y=.80*math.cos(math.radians(a)),.80*math.sin(math.radians(a)); cilindro(.030,1.32,(x,y,.24),ORO,smusso=.005,linea=.7)
            with gruppo((x,y,h),(0,0,6 if a<-90 else -4)): _cavallo(k,s,1.22)
        z=1.52; cilindro(1.20,.20,(0,0,z),('#ffffff','lucido'),smusso=.03)
        for i in range(24): a=i/24*math.tau; sfera(1,(1.19*math.cos(a),1.19*math.sin(a),z+.01),('#ff7bb0' if i%2 else '#ffcf3a','stoffa'),scala=(.13,.13,.12),linea=.7)
        spicchi([(1.22,0),(1.18,.05),(.70,.38),(.28,.66),(.09,.82),(0,.83)],16,('#ff7bb0','#fff3dc'),(0,0,z+.18),gonfia=.02,dolce=2,da=-101)
        insegna(0,z+.36,.33,-1.02); sfera(.12,(0,0,z+1.06),ORO); cilindro(.026,.34,(0,0,z+1.14),('#ffffff','lucido'),smusso=.01,linea=.7); foglio(.36,.21,(.20,0,z+1.27),('#33c48f','stoffa'),spessore=.03,r=.02,curva=.05,linea=.8)
    return dict(alza=11)

def ruota():
    with gruppo(rot=(0,0,-16)):
        marciapiede(2.10,1.40,'#ffe2c4','#e8b98c'); Z=1.86; R=1.24
        for y in(-.30,.30):
            for q in(-1,1): tubo([(q*.70,y*1.3,.13),(0,y*.8,Z)],.070,('#ffffff','lucido'),dolce=0)
        scatola((1.70,.18,.10),(0,-.42,.13),('#ff7440','lucido'),.03); scatola((1.70,.18,.10),(0,.42,.13),('#ff7440','lucido'),.03)
        for y in(-.15,.15): tubo([(R*math.cos(i/48*math.tau),y,Z+R*math.sin(i/48*math.tau)) for i in range(48)],.048,('#6f8fd6','lucido'),chiuso=True,dolce=2,linea=.9)
        K=('#f9504f','#ffcf3a','#33b98a','#4f97ee','#a083ec','#ff7bb0','#ff9a2e','#35b9ae')
        for i in range(8):
            a=i/8*math.tau+math.tau/16; c,s=math.cos(a),math.sin(a)
            for y in(-.15,.15): tubo([(.16*c,y,Z+.16*s),(R*c,y,Z+R*s)],.026,('#ffffff','lucido'),dolce=0,linea=.7)
            tubo([(R*c,-.18,Z+R*s),(R*c,.18,Z+R*s)],.034,('#6f8fd6','lucido'),dolce=0,linea=.6); b=(a+math.tau/16)
            with gruppo((R*c,-.02,Z+R*s-.08)):
                tubo([(-.10,0,-.18),(0,0,.06),(.10,0,-.18)],.018,'nero',dolce=0,linea=0); sfera(1,(0,0,-.19),(K[i],'lucido'),scala=(.185,.20,.07)); tornio([(0,0),(.13,.0),(.175,.06),(.18,.17),(0,.17)],(0,0,-.46),(K[i],'lucido'),dolce=3); [cilindro(.012,.12,(q*.15,-.08,-.32),('#ffffff','lucido'),smusso=0,linea=0) for q in(-1,1)]; cilindro(.155,.10,(0,0,-.30),('#fff3c4','lucido'),smusso=.01,linea=0)
            sfera(.040,(R*math.cos(b),-.20,Z+R*math.sin(b)),mat('#fff3b0','luce',forza=1.6),linea=.5)
        cilindro(.42,.12,(0,-.20,Z),('#ff7440','lucido'),rot=(90,0,0),smusso=.03); insegna(0,Z,.345,-.32)
        # la biglietteria
        with gruppo((-.62,-.52,.13)): scatola((.34,.26,.34),(0,0,0),('#33b98a','lucido'),.03,linea=.8); scatola((.20,.03,.14),(0,-.135,.15),ACCESA,.02,linea=.5); piramide(.42,.18,.34,'#ff7440',file=2)
        cespuglio(.80,-.46,.5,fiori='rosa')
    return dict(alza=7)

def stadio():
    with gruppo(rot=(0,0,GIRO)):
        def ovale(profilo,k,tipo='opaco',linea=1,pos=(0,0,0),sy=.74):
            with gruppo(pos): o=tornio(profilo,(0,0,0),(k,tipo),dolce=0,lati=96,linea=linea); o.scale=(1,sy,1)
        ovale([(0,0),(1.52,0),(1.52,.08),(0,.08)],'#e9edf5')
        ovale([(1.24,0),(1.34,.10),(1.42,.74),(1.40,.82),(1.26,.82),(.98,.42),(.84,.24),(.84,0)],'#fff0c9',pos=(0,0,.08)); ovale([(1.44,0),(1.46,.04),(1.46,.13),(1.42,.16),(1.24,.16),(1.24,0)],'#ff7440','lucido',pos=(0,0,.86))
        # le gradinate piene di gente e il campo
        g=random.Random(4)
        for j,(r,z) in enumerate(((.93,.40),(1.03,.55),(1.13,.70))): 
            for i in range(30+j*4): a=(i+.5*(j%2))/(30+j*4)*math.tau; sfera(.052,(r*math.cos(a),.74*r*math.sin(a),z+.10),(('#f9504f','#ffcf3a','#4f97ee','#ffffff','#33b98a')[g.randrange(5)],'opaco'),linea=.35)
        ovale([(0,0),(.86,0),(.86,.05),(0,.05)],'#5fc25a',pos=(0,0,.28)); 
        for i in range(-2,3): scatola((.16,1.08*math.sqrt(1-(i*.32/.9)**2),.012),(i*.32,0,.33),('#74d46c','opaco'),0,linea=0)
        tubo([(.22*math.cos(i/24*math.tau),.17*math.sin(i/24*math.tau),.35) for i in range(24)],.014,('#ffffff','opaco'),chiuso=True,linea=0); scatola((.022,.98,.012),(0,0,.342),('#ffffff','opaco'),0,linea=0)
        # gli archi della facciata
        for a in(-152,-134,-46,-28): x,y=1.375*math.cos(math.radians(a)),1.375*.74*math.sin(math.radians(a)); lastra('M-10 0V-30A10 10 0 0 1 10 -30V0Z',.07,.01,(x,y,.16),(('#ffe27a'),'lucido'),.015,centro=(0,0),rot=(0,0,math.degrees(math.atan2(.74*math.sin(math.radians(a)),.55*math.cos(math.radians(a))))+90),linea=.8)
        scatola((1.10,.24,.86),(0,-.98,.08),('#ff7440','lucido'),.06); [scatola((.20,.05,.40),(q*.38,-1.11,.08),('#22345c','lucido'),.02,linea=.6) for q in(-1,1)]; insegna(0,.74,.36,-1.10); scatola((.30,.05,.24),(0,-1.11,.08),('#22345c','lucido'),.02,linea=.5)
        # le torri dei fari
        for x,y in((-1.22,.62),(1.22,.62)):
            cilindro(.045,1.70,(x,y,.08),('#6f8fd6','lucido'),smusso=.01,linea=.8)
            with gruppo((x,y,1.70),(12,0,14 if x<0 else -14)): scatola((.62,.10,.38),(0,0,0),('#5d6880','lucido'),.05); [sfera(1,(-.19+.19*(i%3),-.07,.11+.17*(i//3)),mat('#fffbe0','luce',forza=1.9),scala=(.075,.035,.07),linea=.4) for i in range(6)]
        [bandiera(q*.42,.94,'#33c48f' if q<0 else '#ffcf3a',h=.34,q=.62,y=-.98) for q in(-1,1)]
    return dict(alza=16)

def laboratorio():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(1.90,1.60)
        cilindro(.86,.10,(0,0,.13),('#5d6880','lucido'),smusso=.03)
        # la beuta gigante: sotto il liquido, sopra il vetro chiaro
        tornio([(0,0),(.74,0),(.82,.05),(.83,.14),(.60,.70),(.485,.98),(0,.98)],(0,0,.23),('#2fc6a8','lucido'),dolce=3); cilindro(.485,.05,(0,0,1.19),('#7ff0d4','lucido'),r2=.465,smusso=.01,linea=0)
        tornio([(0,0),(.482,0),(.30,.44),(.235,.62),(.225,1.02),(0,1.02)],(0,0,1.22),('#dff6ff','lucido'),dolce=2); tornio([(.0,0),(.30,0),(.33,.05),(.30,.11),(0,.11)],(0,0,2.22),('#ff7440','lucido'),dolce=2)
        tubo([(-.36,-.22,1.44),(-.22,-.17,1.80),(-.185,-.13,2.06)],.030,('#ffffff','opaco'),raggi=[.4,1,.5],linea=0); tubo([(-.62,-.38,.50),(-.50,-.33,.86)],.040,('#c9fff0','opaco'),raggi=[.5,1],linea=0)
        for x,y,z,r in((.10,-.40,1.30,.075),(.26,-.26,1.46,.055),(-.02,-.22,1.62,.06),(.06,-.05,2.46,.11),(-.12,-.05,2.66,.085),(.14,-.05,2.84,.065)): sfera(r,(x,y,z),('#9df5de','lucido'),linea=.8)
        insegna(0,.80,.36,-.70)
        for i in range(3): scatola((.16 if i!=1 else .22,.03,.03),(.45,-.33+.05*i,.62+.18*i),('#ffffff','opaco'),0,linea=0,rot=(0,0,38))
        # la porticina, la scala e la provetta accanto
        with gruppo((-.70,-.58,.13)):
            scatola((.36,.20,.10),(0,0,0),('#d98a3a','legno'),.02,linea=.8); [(tornio([(0,0),(.05,.0),(.065,.05),(.065,.40),(0,.40)],(d,0,.08),(k,'lucido'),dolce=2,linea=.8),cilindro(.075,.035,(d,0,.46),('#ffffff','lucido'),smusso=.01,linea=.6)) for d,k in((-.09,'#ff7bb0'),(.09,'#ffcf3a'))]
        with gruppo((.74,-.56,.13)): cilindro(.10,.30,(0,0,0),('#6f8fd6','lucido'),smusso=.03,linea=.8); sfera(1,(0,0,.40),mat('#4fa6f7','luce',forza=1.2),scala=(.075,.075,.14),linea=.8); sfera(1,(0,-.05,.36),mat('#dff6ff','luce',forza=1.6),scala=(.035,.035,.07),linea=0)
        scatola((.30,.30,.24),(.62,.34,.13),('#8fc5ff','lucido'),.03,linea=.8); tubo([(.62,.34,.36),(.62,.34,.60),(.46,.20,.60)],.045,('#ff7440','lucido'),dolce=3,linea=.8)
    return dict(alza=9)

def planetario():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.30,1.70,'#3a2f78','#271f58')
        lastra('M-62 0L-48 -46H48L62 0Z',1.10,.01,(0,.06,.13),('#ffffff','lucido'),.04,centro=(0,0)); porta(0,.13,.36,.40,-.52,'#22264d',cornice='#cdb8ff',gradino=False,pomo=False); [scatola((.16,.05,.18),(q*.36,-.51,.26),ACCESA,.02,linea=.6) for q in(-1,1)]
        z=1.52; sfera(.92,(0,.06,z),('#a083ec','lucido')); 
        for a,b,k,w in((-.50,.10,'#8a6be0',.13),(-.18,.0,'#bfa8ff',.10),(.52,.0,'#8a6be0',.12)): r=.925*math.cos(a); tubo([(r*math.cos(i/40*math.tau),.06+r*math.sin(i/40*math.tau),z+.925*math.sin(a)) for i in range(40)],w*.36,(k,'lucido'),chiuso=True,linea=0)
        for x,h,r in((-.44,.46,.12),(.50,.36,.09),(.34,-.52,.10)): y=-math.sqrt(max(0,.92**2-x*x-h*h)); sfera(1,(x,.06+y,z+h),('#7d5fd6','lucido'),scala=(r,.05,r),linea=0)
        # l'anello inclinato, d'oro
        with gruppo((0,.06,z),(14,-17,0)):
            for r,k,t in((1.30,'#ffcf3a',.060),(1.43,'#ff9a5e',.050)): tubo([(r*math.cos(i/56*math.tau),r*math.sin(i/56*math.tau),0) for i in range(56)],t,(k,'lucido'),chiuso=True,dolce=2)
        insegna(0,z+.02,.38,-.93)
        for x,h,q in((-1.02,2.36,.15),(.98,2.52,.12),(1.18,.92,.10),(-1.20,.86,.09)): stella(x,-.10,h,q)
        for q in(-1,1): lampioncino(q*.98,-.62,h=.44)
    return dict(alza=10)

def acquario():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.70,1.60)
        scatola((2.36,1.24,.20),(0,.04,.13),('#ff7440','lucido'),.05)
        scatola((2.16,1.06,1.42),(0,.06,.31),('#3f9cf2','lucido'),.08); scatola((2.18,1.08,.14),(0,.06,1.66),('#dff6ff','lucido'),.03,linea=.7)
        for i in range(7): sfera(1,(-.92+i*.307,-.46,1.67),('#8fd0ff','lucido'),scala=(.17,.06,.055),linea=.5)
        # le cornici di vetro agli spigoli e il coperchio con la luce
        [scatola((.09,.09,1.52),(q*1.06,-.46,.31),('#ffffff','lucido'),.03,linea=.8) for q in(-1,1)]; scatola((.09,.09,1.52),(1.06,.58,.31),('#ffffff','lucido'),.03,linea=.8); scatola((2.40,1.28,.20),(0,.04,1.82),('#ff7440','lucido'),.05); scatola((1.10,.50,.14),(0,.04,2.0),('#ffcf3a','lucido'),.05); [cilindro(.05,.05,(-.30+i*.30,-.215,2.07),('#ffffff','lucido'),rot=(90,0,0),smusso=.01,linea=.5) for i in range(3)]
        # sul davanti: sabbia, coralli, alghe, pesci
        scatola((2.02,.14,.16),(0,-.50,.31),('#ffe2a0','opaco'),.05,linea=.7)
        for x,h,k in((-.90,.62,'#33b98a'),(-.76,.40,'#5fc25a'),(.90,.52,'#33b98a')): tubo([(x,-.53,.42),(x+.06,-.55,.42+h*.4),(x-.05,-.55,.42+h*.7),(x+.04,-.55,.42+h)],.045,(k,'lucido'),raggi=[1.1,1,.8,.3],linea=.8)
        for d,h in((-.10,.26),(0,.38),(.10,.24)): tubo([(.60,-.54,.42),(.60+d,-.56,.44+h)],.045,('#ff7bb0','lucido'),dolce=0,linea=.8)
        def pesce(x,z,k,k2,q,verso):
            with gruppo((x,-.60,z),scala=q): sfera(1,(0,0,0),(k,'lucido'),scala=(.21,.085,.14)); lastra('M0 0L16 -13V13Z',.05,.01,(-verso*.16,0,0),(k2,'lucido'),.015,centro=(0,0),rot=(0,180 if verso>0 else 0,0),linea=.9); sfera(.034,(verso*.11,-.075,.035),('#ffffff','opaco'),linea=.5); sfera(.017,(verso*.12,-.10,.035),'nero',linea=0); scatola((.045,.02,.20),(-verso*.02,-.075,-.10),('#ffffff','opaco'),.01,linea=0)
        pesce(-.66,1.24,'#ffcf3a','#ff9a2e',1.12,1); pesce(.70,1.06,'#ff7440','#f9504f',1.18,-1); pesce(-.52,.70,'#ff7bb0','#a083ec',.80,1)
        for x,z,r in((-.36,1.46,.05),(-.28,1.32,.035),(.42,1.44,.045),(.50,1.30,.03)): sfera(r,(x,-.52,z),('#dff6ff','lucido'),linea=.6)
        insegna(0,1.02,.37,-.56)
    return dict(alza=10)

def osservatorio():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.60,2.0); cilindro(.98,.12,(0,.04,.11),('#ffffff','opaco'),smusso=.03); cilindro(.90,.92,(0,.04,.20),('#fff0c9','opaco'),smusso=.03); cilindro(1.02,.14,(0,.04,1.10),('#ffffff','lucido'),smusso=.03)
        # la cupola a spicchi con la fessura buia e il telescopio
        spicchi([(.94,0),(.90,.26),(.74,.56),(.46,.80),(.14,.92),(0,.93)],14,('#6f7fe8','#8b9bff'),(0,.04,1.22),gonfia=.015,dolce=4,da=-103,tipo='lucido')
        with gruppo((0,.04,1.22),(0,0,24)):
            for i in range(9): a=math.radians(4+i*10.5); scatola((.36,.10,.18),(0,-.935*math.cos(a),.935*math.sin(a)-.09),('#1b2050','opaco'),.02,rot=(-math.degrees(a),0,0),linea=0)
            for q in(-1,1): tubo([(q*.20,-.965*math.cos(math.radians(a)),.955*math.sin(math.radians(a))) for a in range(2,96,10)],.040,('#ffffff','lucido'),linea=.8)
            with gruppo((0,-.42,.44),(48,0,0)): cilindro(.17,.86,(0,0,0),('#ffffff','lucido'),smusso=.03); cilindro(.21,.14,(0,0,.78),('#ff7440','lucido'),smusso=.03); cilindro(.185,.10,(0,0,.20),ORO,smusso=.02,linea=.8); cilindro(.16,.03,(0,0,.91),VETRO,smusso=.01,linea=.4)
        porta(.36,.13,.36,.60,-.86,'#22345c',arco=True); 
        with gruppo((0,.04,0),(0,0,-26)): insegna(0,.68,.32,-.90)
        for a in(18,50): 
            with gruppo((0,.04,0),(0,0,a+22)): finestra(0,.52,.20,.32,-.90,arco=True,croce=False,davanzale=False)
        for x,h,q in((-1.02,2.20,.14),(-.72,2.56,.09),(1.12,2.44,.12)): stella(x,-.1,h,q,'#ffe27a')
        cespuglio(-1.04,-.62,.55,z=.10); cespuglio(1.06,-.60,.48,fiori='lilla',z=.10)
    return dict(alza=10)

def serra():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.50,1.80); scatola((2.16,1.40,.34),(0,.06,.13),('#ff9468','opaco'),.04); scatola((2.22,1.46,.09),(0,.06,.45),('#ffffff','opaco'),.03); scatola((2.0,1.24,.04),(0,.06,.52),('#8a5a30','opaco'),.01,linea=0)
        z=.54; R=1.04
        # la volta di vetro: doghe celesti con le nervature bianche, davanti aperta
        P=[(R*math.cos(math.radians(a)),-R*1.10*math.sin(math.radians(a))) for a in range(0,181,8)]; lastra([(x*100,y*100) for x,y in P],.05,.01,(0,.66,z),('#c4efff','lucido'),.01,centro=(0,0),linea=.7)
        volta(R,1.16,(0,.08,z),('#d8f6ff','#bfeaff'),a0=0,a1=180,n=10,spesso=.05,schiaccia=1.10,tipo='lucido',linea=.5)
        for y in(-.52,.08,.66): tubo([(R*1.03*math.cos(math.radians(a)),y,z+R*1.13*math.sin(math.radians(a))) for a in range(0,181,10)],.052 if y<0 else .036,('#ffffff','lucido'),dolce=3,linea=.9)
        for a in(40,90,140): tubo([(R*1.04*math.cos(math.radians(a)),-.52,z+R*1.14*math.sin(math.radians(a))),(R*1.04*math.cos(math.radians(a)),.66,z+R*1.14*math.sin(math.radians(a)))],.036,('#ffffff','lucido'),dolce=0,linea=.8)
        # le piante: pomodori, un girasole, foglie grandi
        def foglia(x,y,h,ang,q,k='foglia'): 
            with gruppo((x,y,h),(0,ang,0)): sfera(1,(0,0,.17*q),(k,'lucido'),scala=(.10*q,.035*q,.18*q),linea=.7)
        for x,h,k in((-.66,.62,'#f9504f'),(.66,.58,'#ff9a2e')):
            tubo([(x,-.24,z),(x+.03,-.24,z+h)],.034,('foglia','opaco'),linea=.7); [foglia(x+.01,-.24,z+.10+.13*i,(64 if i%2 else -64),1.0,'foglia' if i%2 else '#5fc25a') for i in range(4)]; foglia(x+.02,-.24,z+h-.05,4,1.0); [sfera(.085,(x+d,-.34,z+j),(k,'lucido'),linea=.8) for d,j in((-.14,.20),(.13,.34),(-.05,.46))]
        for d,h in((-.26,.40),(.26,.46)): tubo([(d,.10,z),(d,.10,z+h)],.034,('foglia','opaco'),linea=.7); [foglia(d,.10,z+.06+.12*i,(58 if i%2 else -58),1.0,'#5fc25a') for i in range(3)]; [sfera(1,(d+.12*math.cos(a),.06,z+h+.08+.12*math.sin(a)),('#ffcf3a','opaco'),scala=(.062,.04,.062),linea=.6) for a in[i/8*math.tau for i in range(8)]]; sfera(1,(d,.03,z+h+.08),('#8a4a24','opaco'),scala=(.085,.05,.085),linea=.6)
        insegna(0,z+R*1.10,.34,-.58)
        with gruppo((.94,-.74,.13),(0,0,-18)): cilindro(.12,.20,(0,0,0),('#4f97ee','lucido'),smusso=.03,linea=.8); tubo([(-.11,0,.06),(-.26,0,.24)],.030,('#4f97ee','lucido'),dolce=0,linea=.8); tubo([(.10,0,.18),(.22,0,.16),(.12,0,.03)],.022,('#4f97ee','lucido'),linea=.7)
        [(cilindro(.09,.14,(-.92+i*.24,-.76,.13),('#ff7440','opaco'),r2=.115,smusso=.02,linea=.8),sfera(.10,(-.92+i*.24,-.76,.34),('foglia' if i else '#5fc25a','opaco'),linea=.7)) for i in range(2)]
    return dict(alza=11)

def cupola():
    with gruppo(rot=(0,0,GIRO)):
        marciapiede(2.66,1.76)
        for i in range(2): scatola((2.40-i*.14,1.44-i*.12,.10),(0,.08,.13+i*.095),('#ffffff','opaco'),.025)
        z=.32
        for q in(-1,1): scatola((.70,.92,.86),(q*.82,.14,z),('#fff0c9','opaco'),.04); finestra(q*.82,z+.24,.24,.42,-.32,arco=True,davanzale=False); scatola((.80,1.02,.10),(q*.82,.14,z+.86),('#ff7440','lucido'),.03); [scatola((.10,.05,.12),(q*.82-.24+i*.16,-.36,z+.95),('#ffffff','opaco'),.02,linea=.5) for i in range(4)]
        scatola((1.12,1.06,1.10),(0,.10,z),('#ffe2a0','opaco'),.04); porta(0,z,.38,.48,-.43,'#22345c',cornice='#ffffff',gradino=False)
        for x in(-.46,.46): tornio([(0,0),(.075,0),(.082,.3),(.066,.98),(0,.98)],(x,-.48,z),('#ffffff','lucido'),dolce=3,linea=.8)
        scatola((1.26,1.20,.12),(0,.08,z+1.08),('#ffffff','opaco'),.03); insegna(0,z+.80,.275,-.46)
        cilindro(.58,.30,(0,.08,z+1.19),('#fff0c9','opaco'),smusso=.02); [cilindro(.035,.26,(.585*math.cos(a),.08+.585*math.sin(a),z+1.21),('#ffffff','lucido'),smusso=0,linea=.6) for a in[i/14*math.tau for i in range(14)]]; cilindro(.65,.08,(0,.08,z+1.48),('#ffffff','lucido'),smusso=.02)
        spicchi([(.62,0),(.60,.18),(.48,.44),(.28,.62),(.12,.68),(0,.69)],12,('#ff7440','#ff9468'),(0,.08,z+1.55),gonfia=.03,dolce=4,da=-105,tipo='lucido')
        cilindro(.13,.20,(0,.08,z+2.20),('#ffffff','lucido'),smusso=.02,linea=.8); cilindro(.17,.12,(0,.08,z+2.39),ORO,r2=.02,smusso=.01,linea=.8); cilindro(.024,.40,(0,.08,z+2.48),('#ffffff','lucido'),smusso=.01,linea=.7); foglio(.40,.23,(.22,.08,z+2.64),('#33c48f','stoffa'),spessore=.03,r=.02,curva=.05,linea=.8)
        for q in(-1,1): cespuglio(q*1.12,-.68,.55,fiori='rosso' if q<0 else 'giallo'); lampioncino(q*.46,-.74,h=.46)
    return dict(alza=9)
