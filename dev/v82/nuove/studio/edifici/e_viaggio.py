# I palazzi che viaggiano: treno, nave, sottomarino, mongolfiera, funivia, hangar, porto, isola, antenna, diga
from mattoni import *
GIRO=-20

def treno():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.86,1.20,.12),(0,0,0),('#cdb892','opaco'),.20)
        for i in range(9): scatola((.15,.98,.06),(-1.24+i*.31,0,.11),('#8a5a30','legno'),.015,linea=.6)
        [tubo([(-1.40,y,.20),(1.40,y,.20)],.032,ARGENTO,dolce=0,linea=.8) for y in(-.34,.34)]
        z=.23
        # il telaio, le ruote, la biella
        scatola((2.20,.62,.16),(0,0,z+.24),('#22345c','lucido'),.04)
        for x,r in((-.72,.33),(.06,.23),(.52,.23)): ruotina(x,-.40,z+r,r); cilindro(r*.9,.08,(x,.42,z+r),('#e0b030','lucido'),smusso=.02,rot=(90,0,0))
        tubo([(-.72,-.52,z+.22),(.06,-.52,z+.14),(.52,-.52,z+.14)],.036,ARGENTO,dolce=0)
        # la caldaia, la cabina, il muso con il fanale
        cilindro(.42,1.42,(-.42,0,z+.80),('#33b98a','lucido'),rot=(0,90,0),smusso=.03); [cilindro(.435,.07,(x,0,z+.80),ORO,rot=(0,90,0),smusso=.01,linea=.5) for x in(-.16,.72)]; cilindro(.40,.12,(.99,0,z+.80),('#22345c','lucido'),rot=(0,90,0),smusso=.05); cilindro(.17,.10,(1.09,0,z+.80),ORO,rot=(0,90,0),smusso=.03,linea=.8); cilindro(.125,.04,(1.18,0,z+.80),mat('#fff3b0','luce',forza=1.6),rot=(0,90,0),smusso=.01,linea=0)
        scatola((.80,.86,1.12),(-.74,0,z+.36),('#ff7440','lucido'),.05); scatola((.98,1.04,.13),(-.74,0,z+1.47),('#22345c','lucido'),.06)
        scatola((.50,.05,.42),(-.74,-.42,z+.90),('#ffffff','opaco'),.05,linea=.7); scatola((.40,.05,.32),(-.74,-.445,z+.95),VETRO,.04,linea=.5); scatola((.82,.04,.05),(-.74,-.43,z+.74),('#ffda48','lucido'),.01,linea=0)
        # il fumaiolo con gli sbuffi, la campana, il duomo
        tornio([(0,0),(.12,0),(.10,.30),(.19,.42),(.19,.50),(.12,.50),(0,.46)],(.62,0,z+1.16),('#22345c','lucido')); sfera(1,(.12,0,z+1.18),ORO,scala=(.17,.17,.16))
        for x,h,r in((.60,.68,.15),(.42,.90,.20),(.14,1.10,.26)): sfera(r,(x,0,z+1.16+h),('#ffffff','opaco'),linea=.8)
        insegna(.28,z+.82,.30,-.41)
        # il cacciapietre
        for i in range(5): tubo([(1.02,-.30+i*.15,z+.34),(1.34,-.36+i*.18,z-.0)],.040,('#ffda48','lucido'),dolce=0,linea=.8)
        tubo([(1.34,-.38,z+.0),(1.34,.38,z+.0)],.046,('#ffda48','lucido'),dolce=0)
    return dict(alza=10)

def nave():
    with gruppo(rot=(0,0,GIRO)):
        base_acqua(2.90,1.50,schiuma=((-1.0,-.60,.40),(.9,-.64,.44),(0,-.68,.5)))
        z=.10
        # lo scafo: sezioni che si stringono a prua e a poppa
        me=bpy.data.meshes.new('scafo'); bm=bmesh.new(); S=[]; N=17
        for i in range(N):
            t=i/(N-1); x=-1.18+2.42*t; b=.50*(1-max(0,(t-.55)/.45)**2.2)*(.80+.20*min(1,t/.18)); su=.74+.20*max(0,(t-.55)/.45)**1.6+.05*(1-min(1,t/.25)); fondo=.62+.10*max(0,(t-.5)/.5)
            S.append([bm.verts.new((x*(.93+.07*q),b*(1-(1-q)*.45)*s,su*q)) for s,q in((-1,1),(-1,.6),(-1,.0),(1,.0),(1,.6),(1,1))])
        for A,B in zip(S,S[1:]):
            for j in range(6): bm.faces.new((A[j],A[(j+1)%6],B[(j+1)%6],B[j]))
        bm.faces.new(S[0][::-1]); bm.faces.new(S[-1]); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.001); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
        import studio; studio._metti(bpy.data.objects.new('scafo',me),(0,0,z),(0,0,0),('#f9504f','lucido'),1,.03,3,angolo=50)
        # la fascia bianca, i ponti, il fumaiolo
        scatola((1.90,.86,.12),(-.20,0,z+.74),('#ffffff','lucido'),.05); scatola((1.40,.66,.38),(-.28,0,z+.85),('#ffffff','lucido'),.06); [cilindro(.085,.04,(-.80+i*.26,-.325,z+1.05),VETRO,rot=(90,0,0),smusso=.01,linea=.7) for i in range(5)]
        scatola((1.50,.76,.07),(-.28,0,z+1.22),('#8fc5ff','lucido'),.03); scatola((.86,.52,.30),(-.10,0,z+1.28),('#ffffff','lucido'),.05); [scatola((.17,.04,.14),(-.40+i*.23,-.26,z+1.36),ACCESA,.02,linea=.6) for i in range(4)]; scatola((.96,.62,.06),(-.10,0,z+1.57),('#8fc5ff','lucido'),.03)
        with gruppo((-.42,0,z+1.62),(0,-7,0)): cilindro(.18,.50,(0,0,0),('#ff7f4a','lucido'),smusso=.02); cilindro(.19,.13,(0,0,.22),('#ffffff','lucido'),smusso=.01,linea=.6); cilindro(.19,.08,(0,0,.46),('#22345c','lucido'),smusso=.02)
        for x,h,r in((-.52,2.30,.13),(-.72,2.48,.18),(-1.0,2.62,.23)): sfera(r,(x,0,z+h),('#ffffff','opaco'),linea=.8)
        cilindro(.028,.52,(.62,0,z+.84),('#ffffff','lucido'),smusso=.01,linea=.7); foglio(.30,.20,(.78,0,z+1.14),('#ffda48','stoffa'),spessore=.03,r=.02,curva=.04,linea=.7)
        insegna(.30,z+.44,.27,-.50)
        # il salvagente e l'ancora
        tubo([(-.52+.10*math.cos(i/20*math.tau),-.50,z+.50+.10*math.sin(i/20*math.tau)) for i in range(20)],.040,('#ffffff','lucido'),chiuso=True,linea=.8)
        for i in range(8): sfera(1,(-1.16+i*.33,-.52,.17),('#8fd0ff','lucido'),scala=(.19,.10,.07),linea=.7)
    return dict(alza=11)

def sottomarino():
    with gruppo(rot=(0,0,GIRO)):
        # il fondo del mare: sabbia, alghe, una stella
        scatola((2.80,1.50,.14),(0,0,0),('#ffd98a','opaco'),.26); sfera(1,(-.9,.2,.15),('#ffe2a6','opaco'),scala=(.5,.4,.14),linea=.6)
        for x,y,h,k in((-1.14,-.34,.60,'#33b98a'),(-.98,-.40,.42,'#5fc25a'),(1.10,.30,.72,'#33b98a'),(1.22,.18,.46,'#5fc25a')): tubo([(x,y,.10),(x+.07,y,.10+h*.35),(x-.05,y,.10+h*.7),(x+.05,y,.10+h)],.050,(k,'lucido'),raggi=[1.1,1,.8,.3],linea=.8)
        lastra([(16*math.sin(i/10*math.tau)*(1 if i%2==0 else .5),-16*math.cos(i/10*math.tau)*(1 if i%2==0 else .5)) for i in range(10)],.08,.0105,(.62,-.50,.16),('#ff7a4d','opaco'),.03,centro=(0,0),rot=(-78,0,20),linea=.8)
        z=1.02
        for q in(-.44,.44): scatola((.10,.40,.62),(q,0,.10),('#e39a2e','lucido'),.03)
        scatola((1.24,.52,.10),(0,0,.12),('#e39a2e','lucido'),.05)
        sfera(1,(0,0,z),('#ffcc33','lucido'),scala=(1.12,.62,.62))
        for x in(-.62,.62): tubo([(x,.605*math.sqrt(1-(x/1.12)**2)*math.cos(a),z+.605*math.sqrt(1-(x/1.12)**2)*math.sin(a)) for a in[i/30*math.tau for i in range(30)]],.035,('#e39a2e','lucido'),chiuso=True,linea=.6)
        # torretta e periscopio
        scatola((.62,.42,.40),(-.06,0,z+.50),('#ffcc33','lucido'),.12); scatola((.70,.50,.09),(-.06,0,z+.84),('#ff7440','lucido'),.04); tubo([(.02,0,z+.90),(.02,0,z+1.36),(.32,0,z+1.36)],.060,('#5d6880','lucido'),dolce=4); cilindro(.085,.06,(.30,0,z+1.36),VETRO,rot=(0,90,0),smusso=.02,linea=.7)
        # gli oblò: quello grande in mezzo è l'insegna
        for x in(-.66,.66): cilindro(.165,.10,(x,-.42,z+.04),('#ff7440','lucido'),rot=(90,0,0),smusso=.03); cilindro(.115,.05,(x,-.50,z+.04),VETRO,rot=(90,0,0),smusso=.02,linea=.4); sfera(1,(x-.04,-.555,z+.09),('#ffffff','opaco'),scala=(.03,.01,.022),linea=0)
        insegna(0,z+.02,.35,-.54)
        # il timone e l'elica
        lastra('M0 -10L34 -46V46L0 10Z',.10,.01,(-1.02,0,z),('#ff7440','lucido'),.03,centro=(0,0),rot=(0,180,0)); cilindro(.09,.24,(-1.34,0,z),ORO,rot=(0,90,0),smusso=.03)
        for a in(20,140,260): sfera(1,(-1.38,.19*math.cos(math.radians(a)),z+.19*math.sin(math.radians(a))),ORO,scala=(.04,.09,.17),rot=(a-90,0,0),linea=.8)
        for x,h,r in((1.26,1.66,.07),(1.18,1.96,.10),(1.32,2.26,.065)): sfera(r,(x,-.1,h),('#d6f3ff','lucido'),linea=.8)
    return dict(alza=10)

def mongolfiera():
    with gruppo(rot=(0,0,GIRO)):
        prato(1.90,1.60); z=1.34
        # il pallone a spicchi
        spicchi([(.17,0),(.30,.18),(.62,.62),(.86,1.10),(.88,1.50),(.66,1.92),(.30,2.12),(.02,2.16)],12,('#ff7440','#fff3dc','#ffcf3a','#fff3dc'),(0,0,z),gonfia=.045,dolce=4,da=-105,tipo='lucido')
        tubo([(.912*math.cos(i/40*math.tau),.912*math.sin(i/40*math.tau),z+1.24) for i in range(40)],.045,('#33b98a','lucido'),chiuso=True,linea=.7); sfera(.075,(0,0,z+2.20),ORO,linea=.8)
        insegna(0,z+1.34,.40,-.90)
        # la gonna, le corde, la fiamma, il cesto
        cilindro(.19,.14,(0,0,z-.10),('#33b98a','lucido'),r2=.21,smusso=.02)
        for a in(45,135,225,315): c,s=math.cos(math.radians(a)),math.sin(math.radians(a)); tubo([(.17*c,.17*s,z-.06),(.27*c,.27*s,.92)],.022,('#8a4a24','opaco'),dolce=0,linea=.6)
        sfera(1,(0,0,1.10),mat('#ff9a2e','luce',forza=1.5),scala=(.06,.06,.11),linea=.6)
        scatola((.56,.52,.44),(0,0,.48),('#d98a3a','legno'),.07); [scatola((.58,.54,.045),(0,0,.54+j*.11),('#b9702c','legno'),.03,linea=0) for j in range(3)]; scatola((.64,.60,.09),(0,0,.89),('#8a4a24','lucido'),.04)
        for q in(-1,1): tornio([(0,0),(.06,.01),(.08,.10),(.05,.19),(.02,.22),(0,.22)],(q*.34,-.10,.56),('#ffda48','stoffa'),dolce=3,linea=.8); tubo([(q*.34,-.10,.78),(q*.31,-.10,.92)],.012,'nero',dolce=0,linea=0)
        # la scaletta di partenza
        scatola((.74,.70,.10),(0,0,.11),('#ffffff','opaco'),.04); scatola((.60,.56,.28),(0,0,.20),('#e39a45','legno'),.03); [scatola((.34,.14,.10),(0,-.36-j*.12,.30-j*.12),('#ffffff','opaco'),.02,linea=.7) for j in range(2)]
        cespuglio(-.70,-.44,.5,fiori='rosa',z=.10); cespuglio(.72,-.40,.42,fiori='giallo',z=.10)
    return dict(alza=7)

def funivia():
    with gruppo(rot=(0,0,-16)):
        scatola((2.80,1.60,.16),(0,0,0),('#f4faff','opaco'),.30); sfera(1,(.92,.26,.17),('#ffffff','opaco'),scala=(.56,.44,.15),linea=.7); sfera(1,(-.9,.34,.16),('#ffffff','opaco'),scala=(.5,.38,.14),linea=.7)
        # il pilone
        for q in(-1,1): tubo([(.98+q*.24,.10,.16),(.98+q*.10,.10,2.62)],.060,('#6f8fd6','lucido'),dolce=0)
        for i in range(4): z=.62+i*.52; w=.20-.035*i; tubo([(.98-w,.10,z),(.98+w-.03,.10,z+.40)],.034,('#6f8fd6','lucido'),dolce=0,linea=.7)
        scatola((.62,.30,.13),(.98,.0,2.60),('#ffda48','lucido'),.04); [cilindro(.11,.08,(.98+q*.20,-.12,2.58),('#22345c','lucido'),rot=(90,0,0),smusso=.02,linea=.8) for q in(-1,1)]
        # il cavo e la cabina
        tubo([(-1.42,-.16,2.92),(-.42,-.16,2.72),(.78,-.16,2.70),(1.42,-.16,2.62)],.030,'nero',linea=0)
        with gruppo((-.50,-.16,0)):
            tubo([(0,0,2.75),(0,0,2.44),(.0,0,2.30)],.045,('#5d6880','lucido'),dolce=0); scatola((.30,.12,.10),(0,0,2.68),('#5d6880','lucido'),.03,linea=.8)
            scatola((1.10,.74,.86),(0,0,1.44),('#ff7440','lucido'),.16); scatola((1.14,.78,.10),(0,0,2.26),('#ffffff','lucido'),.05); scatola((1.12,.76,.10),(0,0,1.62),('#ffda48','lucido'),.03,linea=.5)
            [scatola((.42,.05,.36),(q*.25,-.36,1.80),VETRO,.05,linea=.7) for q in(-1,1)]; [sfera(1,(q*.25-.10,-.395,2.06),('#ffffff','opaco'),scala=(.05,.01,.03),linea=0) for q in(-1,1)]
            with gruppo((.55,0,0),(0,0,90)): scatola((.46,.05,.36),(0,-.01,1.80),VETRO,.05,linea=.7)
        # la stazione di valle, con la neve sul tetto e l'insegna
        with gruppo((-.42,-.18,.14)):
            scatola((1.16,.78,.56),(0,0,0),('#d98a3a','legno'),.03); [scatola((1.18,.80,.02),(0,0,.13+j*.14),('#a8622a','legno'),0,linea=0) for j in range(3)]
            porta(.33,0,.24,.40,-.40,'#8a4a24',arco=False,gradino=False,cornice='#fff0c9'); falde(1.16,.78,.42,.54,'#f7fbff',file=2,sporge=.14,timpano='#e8a654',spesso=.13)
        insegna(-.56,.56,.255,-.60)
        for x,y,q in((.80,-.46,.62),(1.18,-.30,.48)):
            with gruppo((x,y,.14),scala=q): cilindro(.09,.24,(0,0,0),('cuoio','legno'),linea=.7); [cilindro(r,.52,(0,0,b),('#1f8f69' if i%2 else '#2aa67c','opaco'),r2=.04,smusso=.04,lati=28,linea=.9) for i,(r,b) in enumerate(((.46,.18),(.36,.50),(.25,.80)))]; sfera(1,(0,0,1.22),('#ffffff','opaco'),scala=(.12,.12,.09),linea=.6)
    return dict(alza=8)

def hangar():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.80,1.96,.12),(0,0,0),('#b9c4d8','opaco'),.20); [scatola((.10,.24,.012),(0,-.88+j*.36,.118),('#ffffff','opaco'),0,linea=0) for j in range(2)]
        volta(1.16,1.36,(0,.20,.22),('#4f97ee','#6fb2fa'),a0=0,a1=180,n=11,spesso=.10,schiaccia=1.02,tipo='lucido'); [scatola((.10,1.36,.14),(q*1.16,.20,.11),('#4f97ee','lucido'),.02) for q in(-1,1)]
        # la bocca buia e il bordo bianco
        P=[(106*math.cos(math.radians(a)),-104*math.sin(math.radians(a))) for a in range(0,181,8)]; lastra(P,.10,.01,(0,.74,.20),('#22264d','opaco'),.01,centro=(0,0),linea=.5)
        tubo([(1.15*math.cos(math.radians(a)),-.50,.20+1.16*math.sin(math.radians(a))) for a in range(0,181,12)],.075,('#ffffff','lucido'),dolce=3)
        for q in(-.5,.5): sfera(.06,(q,-.40,1.16),mat('#fff3b0','luce',forza=1.6),linea=.6)
        insegna(0,1.44,.31,-.56)
        # l'aereo, di faccia, che esce
        with gruppo((0,-.36,.12)):
            sfera(1,(0,.05,.46),('#ff7440','lucido'),scala=(.25,.66,.25)); scatola((2.02,.36,.07),(0,.06,.36),('#ffffff','lucido'),.035); [sfera(1,(q*1.0,.06,.41),('#ff7440','lucido'),scala=(.06,.20,.08),linea=.8) for q in(-1,1)]
            sfera(1,(0,-.24,.62),VETRO,scala=(.15,.22,.13),linea=.8); cilindro(.105,.10,(0,-.60,.46),ORO,rot=(90,0,0),smusso=.03,linea=.8)
            for a in(35,155,275): c,s=math.cos(math.radians(a)),math.sin(math.radians(a)); tubo([(.05*c,-.66,.46+.05*s),(.32*c,-.67,.46+.32*s)],.050,('#22345c','lucido'),dolce=0,raggi=[.8,1.2],linea=.8)
            [cilindro(.10,.09,(q*.36,-.02,.10),('#2b2f3d','gomma'),rot=(90,0,0),smusso=.03,linea=.8) for q in(-1,1)]; [tubo([(q*.36,-.06,.12),(q*.26,.0,.34)],.03,('#5d6880','lucido'),dolce=0,linea=.6) for q in(-1,1)]
        # i coni della pista
        for q in(-1,1): scatola((.20,.20,.03),(q*1.18,-.74,.12),('#ff7440','lucido'),.02,linea=.8); cilindro(.075,.24,(q*1.18,-.74,.15),('#ff7440','lucido'),r2=.02,smusso=.01,linea=.8); cilindro(.062,.06,(q*1.18,-.74,.22),('#ffffff','lucido'),r2=.049,smusso=0,linea=0)
    return dict(alza=11)

def porto():
    with gruppo(rot=(0,0,GIRO)):
        base_acqua(2.80,1.80,schiuma=((-.9,-.74,.4),(.2,-.80,.5))); scatola((2.60,1.10,.26),(.04,.26,.06),('#cfd6e4','opaco'),.05); [scatola((.10,.06,.18),(-1.0+i*.5,-.31,.12),('#33384a','gomma'),.03,linea=.6) for i in range(5)]
        z=.32
        # le pile di container
        def cassa(x,y,h,k,w=.74):
            scatola((w,.40,.32),(x,y,h),(k,'lucido'),.02); [scatola((.032,.03,.25),(x-w/2+.09+i*(w-.18)/6,y-.205,h+.035),(chiaro(k,.18),'lucido'),.008,linea=0) for i in range(7)]
        for x,y,j,k in((-.86,.10,0,'#33b98a'),(-.08,.10,0,'#ffcf3a'),(-.86,.10,1,'#4f97ee'),(-.86,.56,0,'#f9504f'),(-.08,.56,0,'#4f97ee'),(-.86,.56,1,'#ffcf3a'),(-.08,.56,1,'#33b98a')): cassa(x,y,z+j*.325,k)
        # la gru gialla: gambe incrociate, braccio, contrappeso, cabina
        for dx in(-.12,.12):
            for dy in(-.12,.12): tubo([(.86+dx,.24+dy,z),(.86+dx,.24+dy,z+2.10)],.036,('#ffc21f','lucido'),dolce=0,linea=.9)
        for i in range(6): a=z+.06+i*.335; q=1 if i%2 else -1; tubo([(.86-q*.12,.10,a),(.86+q*.12,.10,a+.33)],.022,('#ffc21f','lucido'),dolce=0,linea=.6)
        scatola((.44,.44,.12),(.86,.24,z),('#5d6880','lucido'),.03); scatola((.34,.40,.34),(.86,.16,z+2.08),('#ff7440','lucido'),.06); scatola((.24,.04,.20),(.84,-.05,z+2.14),VETRO,.03,linea=.6)
        for y in(.10,.38): tubo([(-1.10,y,z+2.50),(1.36,y,z+2.50)],.036,('#ffc21f','lucido'),dolce=0,linea=.9)
        tubo([(-1.10,.24,z+2.72),(1.30,.24,z+2.72)],.032,('#ffc21f','lucido'),dolce=0,linea=.9); [tubo([(-1.10+i*.30,.10,z+(2.50 if i%2 else 2.72)),(-.80+i*.30,.10,z+(2.72 if i%2 else 2.50))],.020,('#ffc21f','lucido'),dolce=0,linea=.5) for i in range(8)]
        scatola((.30,.36,.34),(1.24,.24,z+2.26),('#5d6880','lucido'),.03); tubo([(.86,.24,z+3.02),(-.70,.24,z+2.74)],.018,'nero',dolce=0,linea=0); tubo([(.86,.24,z+3.02),(1.26,.24,z+2.74)],.018,'nero',dolce=0,linea=0); tubo([(.86,.24,z+2.44),(.86,.24,z+3.04)],.036,('#ffc21f','lucido'),dolce=0)
        # il container appeso porta l'insegna
        x=-.50; [tubo([(x,.0,z+2.48),(x+q*.30,-.06,z+2.02)],.020,'nero',dolce=0,linea=0) for q in(-1,1)]; cassa(x,-.10,z+1.44,'#ff7440',w=.96); scatola((.96,.40,.22),(x,-.10,z+1.76),('#ff7440','lucido'),.02); insegna(x,z+1.70,.265,-.30)
        [cilindro(.055,.15,(.40+i*.40,-.18,z-.0),('#22345c','lucido'),smusso=.03,linea=.8) for i in range(2)]
    return dict(alza=10)

def isola():
    with gruppo(rot=(0,0,GIRO)):
        base_acqua(2.90,1.90,schiuma=((-1.0,-.76,.4),(.3,-.84,.5),(1.05,-.70,.3))); tornio([(0,0),(1.20,0),(1.12,.10),(.80,.26),(.40,.34),(0,.36)],(0,.06,.12),('#ffe2a0','opaco'),dolce=4); [sfera(1,(1.02*math.cos(a),.06+1.0*math.sin(a),.17),('#ffffff','opaco'),scala=(.20,.10,.035),linea=0) for a in(-2.6,-2.1,-1.5,-1.0,-.5)]
        # la capanna sui pali, con il tetto di paglia
        for x in(-.72,-.02):
            for y in(-.26,.34): cilindro(.05,.34,(x,y,.34),('#8a4a24','legno'),smusso=.01,linea=.8)
        scatola((.98,.86,.09),(-.37,.04,.64),('#d98a3a','legno'),.02); scatola((.80,.66,.66),(-.37,.10,.72),('#ffd98a','legno'),.03); [scatola((.82,.68,.018),(-.37,.10,.86+j*.15),('#d9a04a','legno'),0,linea=0) for j in range(3)]
        piramide(1.12,.66,1.36,'#ff7f4a',file=4,x=-.37,y=.10); insegna(-.44,1.13,.27,-.26)
        for i in range(3): scatola((.30,.10,.05),(.20+.0*i,-.42-.10*i,.56-.12*i),('#d98a3a','legno'),.015,linea=.7)
        [tubo([(-.84+i*.17,-.36,.72),(-.84+i*.17,-.36,.90)],.018,('#8a4a24','legno'),dolce=0,linea=.4) for i in range(5)]; tubo([(-.86,-.36,.90),(-.08,-.36,.90)],.024,('#8a4a24','legno'),dolce=0,linea=.6)
        palma(.62,.16,.36,1.28)
        # lo scrigno, l'ombrellone, un granchio
        with gruppo((.62,-.44,.36),(0,0,14)): scatola((.34,.22,.16),(0,0,0),('#b9622f','legno'),.02); [sfera(.055,(-.10+.067*i,-.02+.04*(i%2),.19),ORO,linea=.6) for i in range(4)]; scatola((.34,.06,.18),(0,.12,.15),('#b9622f','legno'),.03,rot=(-18,0,0)); scatola((.06,.03,.08),(0,-.115,.09),ORO,.01,linea=.5)
        with gruppo((-1.0,-.40,.18)): sfera(1,(0,0,.07),('#f9504f','lucido'),scala=(.11,.08,.07),linea=.8); [sfera(.035,(q*.13,-.05,.13),('#f9504f','lucido'),linea=.6) for q in(-1,1)]; [sfera(.018,(q*.04,-.07,.14),'nero',linea=0) for q in(-1,1)]
    return dict(alza=13)

def antenna():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.10,1.60)
        # la casetta della radio
        scatola((1.50,.98,.70),(0,.04,.12),('#8fc5ff','opaco'),.05); scatola((1.56,1.04,.12),(0,.04,.12),('#5d8fd6','opaco'),.02); scatola((1.66,1.14,.13),(0,.04,.80),('#ff7440','lucido'),.04)
        finestra(-.38,.36,.38,.24,-.46,vetro=ACCESA); porta(.36,.13,.32,.50,-.46,'#22345c',arco=False,vetrata=True)
        # il traliccio bianco e rosso
        A=[(-.38,-.26),(.38,-.26),(.38,.34),(-.38,.34)]; z0,z1=.92,2.62; T=lambda t:1-.80*t
        for x,y in A:
            for i in range(4): a,b=i/4,(i+1)/4; tubo([(x*T(a),.04+(y-.04)*T(a),z0+(z1-z0)*a),(x*T(b),.04+(y-.04)*T(b),z0+(z1-z0)*b)],.036,('#ff5c5c' if i%2==0 else '#ffffff','lucido'),dolce=0,linea=.8)
        for i in range(4):
            a,b=i/4,(i+1)/4
            for q in(1,-1): tubo([(-.38*q*T(a),-.30*T(a)+.04*(1-T(a)),z0+(z1-z0)*a),(.38*q*T(b),-.30*T(b)+.04*(1-T(b)),z0+(z1-z0)*b)],.020,('#ffffff','lucido'),dolce=0,linea=.5)
            w=.40*T(a); scatola((w*2,.04,.045),(0,-.27*T(a),z0+(z1-z0)*a),('#ffffff','lucido'),.01,linea=.5)
        # in cima l'insegna con le onde
        insegna(0,2.92,.38,-.02); cilindro(.10,.16,(0,.04,2.54),('#5d6880','lucido'),smusso=.02,linea=.8)
        for q in(-1,1):
            for j,r in enumerate((.62,.84)): tubo([(q*r*math.cos(math.radians(a)),-.02,2.92+r*math.sin(math.radians(a))) for a in range(-34,35,8)],.050-.006*j,('#ffcf3a' if j==0 else '#ff9468','lucido'),dolce=2,linea=.9)
        # la parabola sul tetto
        with gruppo((.58,-.10,.94),(0,0,-24)): cilindro(.03,.18,(0,0,0),('#5d6880','lucido'),linea=.6); tornio([(0,0),(.12,.02),(.20,.09),(.18,.10),(.10,.04),(0,.025)],(0,.02,.28),('#ffffff','lucido'),rot=(62,0,0),linea=.9); sfera(.035,(0,-.14,.36),'rosso',linea=.6)
        cespuglio(-.84,-.52,.5,fiori='giallo',z=.10)
    return dict(alza=7)

def diga():
    with gruppo(rot=(0,0,-16)):
        base_acqua(2.80,1.90,schiuma=((-.9,-.78,.4),(.95,-.76,.4)))
        # le due rive di roccia con gli alberi, il lago dietro
        for q in(-1,1): tornio([(0,0),(.52,0),(.50,.60),(.42,1.30),(.30,1.60),(0,1.66)],(q*1.18,.30,.06),('#a9b6cf','opaco'),dolce=3); sfera(1,(q*1.20,.26,1.66),('#6cc56a','opaco'),scala=(.42,.44,.16))
        scatola((2.0,.70,1.40),(0,.62,.06),('#4fa6f7','lucido'),.04)
        # il muro curvo, a fasce
        for j in range(5):
            z=.10+j*.29
            P=[(x/10,-.36+.10*(5-j)*-.32+.34*(x/10/1.05)**2) for x in range(-11,12)]
            for (x0,y0),(x1,y1) in zip(P[::2],P[2::2]): scatola((math.hypot(x1-x0,y1-y0)+.02,.44,.285),((x0+x1)/2,(y0+y1)/2+.16,z),('#fff0c9' if j%2 else '#ffe2a6','opaco'),.02,rot=(0,0,math.degrees(math.atan2(y1-y0,x1-x0))),linea=.55)
        for x0 in[-1.0+i*.25 for i in range(9)]: scatola((.27,.60,.11),(x0,-.18+.34*(x0/1.05)**2,1.55),('#ffffff','opaco'),.03,rot=(0,0,math.degrees(math.atan(.62*x0))),linea=.8); cilindro(.02,.18,(x0,-.44+.34*(x0/1.05)**2,1.64),('#ff7440','lucido'),smusso=0,linea=.5)
        tubo([(x/10,-.44+.34*(x/10/1.05)**2,1.83) for x in range(-10,11,2)],.028,('#ff7440','lucido'),linea=.7)
        insegna(0,.98,.36,-.58)
        # due cascate, con la schiuma in fondo
        for q in(-1,1):
            x=q*.64; y=-.40+.34*(x/1.05)**2; tubo([(x,y+.06,1.40),(x,y-.12,1.34),(x,y-.20,.90),(x,y-.26,.20)],.125,('#7cc8ff','lucido'),raggi=[.8,1,1.05,1.2]); [tubo([(x+d,y-.10,1.34),(x+d,y-.32,.90),(x+d,y-.40,.26)],.020,('#ffffff','opaco'),linea=0) for d in(-.05,.05)]
            for d,r in((-.17,.12),(.02,.15),(.18,.11)): sfera(r,(x+d,y-.34,.20),('#ffffff','opaco'),linea=.8)
        for q in(-1,1):
            with gruppo((q*1.24,.10,1.74),scala=.52): cilindro(.08,.20,(0,0,0),('cuoio','legno'),linea=.7); [cilindro(r,.50,(0,0,b),('#1f8f69' if i%2 else '#2aa67c','opaco'),r2=.04,smusso=.04,lati=28,linea=1) for i,(r,b) in enumerate(((.42,.16),(.32,.48),(.21,.78)))]
    return dict(alza=13)
