# Gli oggetti che completano le Basi della finanza: albero, banchetto, bici, carrello, case, gelato, grandine, mondo, montagne russe, muro, negozio, pianta, scala, specchio, valigia, e quelli delle schede
from studio import *
import random
O=('#ffd02e','oro'); OS=('#e79a00','oro'); W=('bianco','lucido'); R=('rosso','lucido'); F=('ferro','lucido')
cs=lambda a: math.cos(math.radians(a)); sn=lambda a: math.sin(math.radians(a))
def _giro(r,n=48,c=(0,0),y=None): return [(c[0]+r*cs(360*i/n),c[1]+r*sn(360*i/n)) if y is None else (c[0]+r*cs(360*i/n),y,c[1]+r*sn(360*i/n)) for i in range(n)]
def _tenda(w,d,h,n,k1,k2,z,y=0,giu=.16):
    """una tenda a strisce che scende verso di te, con le punte tonde davanti"""
    q=w/n; a=math.degrees(math.atan2(h,d)); L=math.hypot(h,d)
    for i in range(n):
        x=-w/2+q*(i+.5); k=k1 if i%2 else k2
        with gruppo((x,y,z),(a,0,0)): scatola((q*1.005,L,.07),(0,-L/2,0),(k,'stoffa'),.02,linea=.8)
        lastra(f'M{-q*50} 0H{q*50}V{giu*45}A{q*50} {giu*62} 0 0 1 {-q*50} {giu*45}Z',.07,.01,(x,y-d-.01,z-h+.05),(k,'stoffa'),.015,linea=.8,centro=(0,0))
def _bordo_strada(w,d,k='#cfd6e2'): scatola((w,d,.09),(0,0,0),(k,'opaco'),.05)

def albero():
    with gruppo(rot=(0,0,-8)):
        tornio([(0,0),(.66,0),(.74,.05),(.62,.14),(.30,.19),(0,.20)],m=('prato','opaco'),dolce=4,angolo=180)
        tubo([(0,0,.08),(.03,0,.5),(-.02,0,1.05)],.17,('#a8622a','legno'),raggi=[1.4,.95,.8])
        for q in(-1,1): tubo([(0,0,.70),(q*.22,-.02,.98),(q*.42,-.04,1.22)],.085,('#a8622a','legno'),raggi=[1,.9,.7])
        for x,y,z,r,k in((-.58,.06,1.44,.44,'foglia'),(.60,.05,1.42,.46,'foglia'),(0,.18,1.52,.50,'foglia'),(-.30,-.06,1.86,.47,'prato'),(.34,-.04,1.88,.45,'prato'),(.02,.02,2.20,.43,'#86dd7c')): sfera(r,(x,y,z),(k,'opaco'))
        for x,y,z,g in((-.66,-.40,1.34,-14),(-.12,-.50,1.62,-4),(.44,-.46,1.42,12),(.16,-.46,2.10,5),(-.46,-.46,1.94,-12),(.70,-.38,1.86,16)): moneta(.15,(x,y,z-.15),(0,0,g),spessore=.07,linea=.8)
    monete(2,.22,(.62,-.42,.02),storto=.2); moneta(.21,(-.52,-.46,.03),(-14,0,18))

def banchetto():
    with gruppo(rot=(0,0,-14)):
        for x in(-.98,.98): scatola((.11,.11,2.02),(x,-.34,0),('legno','legno'),.03); scatola((.11,.11,2.30),(x,.42,0),('legno','legno'),.03)
        scatola((2.16,.95,.80),(0,.02,.05),('crema','legno'),.04); [scatola((2.18,.03,.03),(0,-.465,z),('legnos','opaco'),.01,linea=0) for z in(.29,.55)]
        scatola((2.34,1.12,.11),(0,0,.85),('legno','legno'),.04)
        _tenda(2.42,1.05,.42,8,'smeraldo','bianco',2.36,.46,.20)
        # sul banco: la brocca di limonata, i bicchieri, i limoni
        tornio([(0,0),(.21,0),(.24,.06),(.22,.34),(.17,.48),(.20,.56),(.17,.56),(.14,.48),(.0,.46)],(-.55,-.22,.97),('#ffe98f','lucido'),angolo=50); tubo([(-.36,-.22,1.38),(-.20,-.22,1.36),(-.18,-.22,1.18),(-.34,-.22,1.10)],.035,('#ffe98f','lucido'),linea=.8)
        for x in(-.02,.24): tornio([(0,0),(.075,0),(.10,.24),(.085,.24),(.07,.03),(0,.03)],(x,-.30,.97),('#cfeeff','lucido'),linea=.8); cilindro(.082,.13,(x,-.30,.99),('#ffe26a','lucido'),smusso=.01,linea=0)
        for x,y,z in((.58,-.28,.97),(.82,-.24,.97),(.70,-.26,1.13)): sfera(.13,(x,y,z+.11),('giallo','lucido'),scala=(1.12,1,.95),linea=.8)
        # il cartello col prezzo
        with gruppo((0,-.50,.34),(-4,0,0)): scatola((.62,.05,.34),(0,0,0),('notte','opaco'),.03,linea=.8); testo('1 €',.19,(0,-.03,.08),'giallo',.03)
    monete(3,.17,(1.28,-.62,0),storto=.2)

def bici():
    T=('smeraldo','lucido'); G=('notte','gomma')
    with gruppo(rot=(0,0,-13)):
        for x in(-.86,.86):
            with gruppo((x,0,.60)):
                tubo(_giro(.56,44,y=0),.062,G,dolce=0,chiuso=True); tubo(_giro(.475,44,y=0),.028,('#cfd8e6','argento'),dolce=0,chiuso=True,linea=0)
                for i in range(8): tubo([(0,0,0),(.47*cs(i*45+10),0,.47*sn(i*45+10))],.010,('#c9d2e0','argento'),dolce=0,linea=0)
                cilindro(.075,.20,(0,.10,0),('#cfd8e6','argento'),rot=(90,0,0),smusso=.02,linea=.8)
        A,B,C,D,E=(-.86,0,.60),(-.08,0,.55),(-.34,0,1.30),(.58,0,1.34),(.86,0,.60)
        for a,b in((A,B),(A,C),(B,C),(B,D),(C,D)): tubo([a,b],.055,T,dolce=0)
        tubo([D,(.62,0,1.18),E],.05,T,dolce=4); tubo([D,(.52,0,1.56)],.045,('#cfd8e6','argento'),dolce=0); tubo([C,(-.38,0,1.46)],.04,('#cfd8e6','argento'),dolce=0)
        tubo([(.36,-.26,1.60),(.46,-.20,1.62),(.52,0,1.58),(.46,.20,1.62),(.36,.26,1.60)],.038,('#cfd8e6','argento')); [tubo([(.38,s*.255,1.60),(.22,s*.27,1.585)],.055,('cuoio','gomma'),dolce=0) for s in(-1,1)]
        sfera(.17,(-.42,0,1.53),('cuoio','gomma'),scala=(1.35,.75,.40))
        cilindro(.17,.05,(-.08,-.05,.55),('giallo','lucido'),rot=(90,0,0),smusso=.015); tubo([(-.08,-.10,.55),(.06,-.12,.33)],.03,F,dolce=0,linea=.8); scatola((.20,.10,.04),(.06,-.17,.29),G,.015,linea=.8)
        # il cestino con la pagnotta
        with gruppo((.80,0,1.22)): scatola((.40,.44,.28),(0,0,0),('#d9954c','legno'),.05); [scatola((.42,.46,.025),(0,0,z),('legnos','opaco'),.01,linea=0) for z in(.08,.17)]; sfera(.15,(-.04,-.04,.31),('#f0b35e','opaco'),scala=(1,1.1,.8),linea=.8); tubo([(.08,.10,.20),(.13,.08,.54)],.05,('#f0b35e','opaco'),linea=.8)

def carrello():
    M=('#c4cede','argento')
    with gruppo(rot=(0,0,-16)):
        # il cesto a fili, più stretto in basso
        def q(x,y,z): t=(z-.62)/.75; return (x*(.80+.20*t)+.06*t,y*(.80+.20*t),z)
        for z,r in((.62,.030),(.87,.018),(1.12,.018),(1.37,.042)): tubo([q(-.80,-.42,z),q(.80,-.42,z),q(.80,.42,z),q(-.80,.42,z)],r,M if r<.04 else ('corallo','lucido'),dolce=0,chiuso=True,linea=.8 if r>.025 else .45)
        for i in range(9): x=-.80+i*.2; [tubo([q(x,s*.42,.62),q(x,s*.42,1.37)],.016,M,dolce=0,linea=.4) for s in(-1,1)]
        for i in range(1,4): [tubo([q(s*.80,-.42+i*.21,.62),q(s*.80,-.42+i*.21,1.37)],.016,M,dolce=0,linea=.4) for s in(-1,1)]
        scatola((1.28,.66,.04),(0,0,.60),('#9fabc0','argento'),.01,linea=.5)
        # la spesa
        scatola((.34,.30,.78),(-.42,.02,.64),('menta','carta'),.03); lastra([(-17,0),(17,0),(11,-16),(-11,-16)],.28,.01,(-.42,.02,1.42),('menta','carta'),.01,centro=(0,0)); scatola((.26,.02,.24),(-.42,-.145,1.02),('bianco','carta'),.02,linea=0)
        scatola((.36,.26,.92),(-.04,.12,.64),('giallo','lucido'),.03); testo('RISO',.10,(-.04,-.02,1.24),'notte',.02)
        cilindro(.17,.62,(.32,.02,.64),('cielo','lucido'),smusso=.05); cilindro(.17,.07,(.32,.02,1.27),('mare','lucido'),smusso=.03,linea=.8)
        tubo([(.62,.05,.70),(.66,.03,1.30),(.74,.02,1.72)],.085,('#eeb25c','opaco'),linea=.9); sfera(.16,(-.22,-.20,1.42),R,linea=.9); sfera(.15,(.10,-.20,1.40),('prato','lucido'),linea=.9)
        # manico, telaio, ruote
        for s in(-.36,.36): tubo([(-1.18,s,1.66),(-1.02,s,1.62),(-.80,s,1.30),(-.62,s,.62),(-.55,s,.26),(.62,s,.26)],.036,M,dolce=5,linea=.8)
        tubo([(-1.18,-.40,1.66),(-1.18,.40,1.66)],.062,R,dolce=0)
        for x in(-.50,.58):
            for s in(-.34,.34): cilindro(.13,.09,(x,s+.045,.13),('notte','gomma'),rot=(90,0,0),smusso=.03); cilindro(.055,.11,(x,s+.055,.13),('giallo','lucido'),rot=(90,0,0),smusso=.01,linea=0)

def _casa(muro,tetto,cart=None):
    scatola((2.1,1.7,.09),(0,0,0),('prato','opaco'),.05); scatola((1.42,1.05,.90),(0,.06,.08),(muro,'plastica'),.03)
    lastra([(-71,0),(71,0),(0,-64)],1.02,.01,(0,.06,.97),(muro,'plastica'),.01,centro=(0,0),linea=0)
    for s in(-1,1):
        with gruppo((0,.06,1.70),(0,s*42,0)):
            for i in range(4):
                with gruppo((s*(.14+i*.265),0,-.02-.012*(i%2)),(0,s*-4,0)): scatola((.32,1.34,.085),(0,0,-.04),(tetto if i%2 else chiaro(PAL.get(tetto,tetto),.14),'lucido'),.035,linea=.6)
    tubo([(0,-.63,1.71),(0,.75,1.71)],.06,(scuro(PAL.get(tetto,tetto),.10),'lucido'),dolce=0,linea=.8)

def _fiamma(x,y,z,q=1,giro=0):
    with gruppo((x,y,z),(0,0,giro),scala=q):
        lastra('M50 100C16 100 6 74 18 52C24 62 30 64 34 60C28 36 40 16 58 4C56 24 66 32 74 44C78 38 78 32 77 26C92 44 98 100 50 100Z',.30,.0085,(0,0,0),('corallo','lucido'),.08,seg=4)
        lastra('M50 100C28 100 24 80 34 64C38 72 42 72 45 68C42 54 50 42 58 34C58 48 72 56 72 76C72 92 64 100 50 100Z',.34,.0085,(0,-.03,.02),('giallo','lucido'),.08,linea=0,seg=4); lastra('M50 100C38 100 36 88 42 78C50 70 52 64 54 58C58 68 64 76 62 86C60 96 56 100 50 100Z',.38,.0085,(0,-.05,.03),('#fff6c9','luce'),.08,linea=0,seg=4)

def casaFuoco():
    with gruppo(rot=(0,0,-18)):
        _casa('#ffc0cc','rosso')
        with gruppo((0,-.47,.08)):
            lastra('M0 0V-42A17 17 0 0 1 34 -42V0Z',.08,.0105,(0,0,0),('cuoio','legno'),.012,linea=.7)
            for x in(-.47,.47): scatola((.34,.07,.36),(x,0,.30),('bianco','plastica'),.025,linea=.7); scatola((.25,.07,.27),(x,-.02,.345),('#ff9d3c','luce'),.01,linea=0); _fiamma(x,-.07,.33,.38)
        _fiamma(.10,.05,1.52,1.18); _fiamma(-.44,-.18,1.26,.72,-8); _fiamma(.56,-.12,1.18,.62,10)
        for x,y,z,r in((.28,.28,2.72,.17),(.50,.30,2.92,.22),(.26,.32,3.02,.15)): sfera(r,(x,y,z),('#8d97ab','opaco'),linea=.9)

def casaScambio():
    with gruppo(rot=(0,0,-16)):
        _casa('#ffd3b0','corallo')
        with gruppo((0,-.47,.08)):
            for x in(-.50,.50): scatola((.27,.07,.34),(x,0,.32),('bianco','plastica'),.025,linea=.7); scatola((.19,.07,.25),(x,-.02,.365),('#ffe06a','luce'),.01,linea=0)
            lastra('M0 0V-42A17 17 0 0 1 34 -42V0Z',.08,.0095,(0,0,0),('cuoio','legno'),.012,linea=.7)
        # il tasso di prima se ne va, quello nuovo arriva
        with gruppo((-.02,-.62,1.12),(-6,0,0)): scatola((.74,.09,.42),(0,0,0),('giallo','lucido'),.08); testo('4%',.26,(0,-.05,.08),'notte',.04)
    # le due frecce che girano attorno alla casa
    for a0,k in((-38,'mare'),(142,'smeraldo')):
        P=[(1.38*cs(a0+t*98/10),.92*sn(a0+t*98/10)-.05,.26) for t in range(11)]; tubo(P,.085,(k,'lucido'),dolce=0)
        a,b=Vector(P[-1]),Vector(P[-2]); d=(a-b).normalized(); r=[math.degrees(v) for v in d.to_track_quat('Z','Y').to_euler()]; cilindro(.21,.34,tuple(a),(k,'lucido'),r2=.02,smusso=.03,rot=r)

def gelato():
    with gruppo(rot=(0,0,0)):
        with gruppo((0,0,0),(0,8,0)):
            tornio([(0,0),(.04,.02),(.44,1.18),(.47,1.24),(.40,1.24),(0,1.2)],m=('#eaa24a','opaco'),angolo=60)
            for s in(-1,1):
                for i in range(5):     # la cialda a rombi
                    a0=-150+i*30; P=[((.05+.40*t)*1.01*cs(a0+s*70*t),(.05+.40*t)*1.01*sn(a0+s*70*t),.03+1.17*t) for t in [k/12 for k in range(13)]]; tubo(P,.016,('#b86f22','opaco'),dolce=0,linea=0)
            sfera(.53,(0,0,1.52),('rosa','lucido'),scala=(1,1,.92)); [sfera(.135,(.47*cs(a),.47*sn(a),1.27-.05*(i%2)),('rosa','lucido'),scala=(1,1,1.1),linea=.9) for i,a in enumerate(range(0,360,30))]
            sfera(.42,(0,0,2.12),('#fff1d0','lucido'),scala=(1,1,.92)); [sfera(.11,(.36*cs(a),.36*sn(a),1.93-.04*(i%2)),('#fff1d0','lucido'),linea=.9) for i,a in enumerate(range(15,375,36))]
            tornio([(.30,2.33),(.16,2.48),(.05,2.56),(0,2.57)],m=('#7a4322','lucido'),dolce=4,angolo=180,linea=0)
            sfera(.13,(0,-.02,2.62),R); tubo([(0,-.02,2.72),(.05,-.02,2.88),(.14,-.02,2.96)],.022,('foglia','opaco'),linea=.7)
            g=random.Random(5); C=('giallo','cielo','rosso','smeraldo','bianco')
            for i in range(9): a=-160+i*18; e=20+g.random()*45; v=Vector((cs(a)*cs(e),sn(a)*cs(e),sn(e))); p=Vector((0,0,1.52))+Vector((v.x*.53,v.y*.53,v.z*.49)); scatola((.11,.035,.035),tuple(p),(C[i%5],'lucido'),.015,rot=(g.random()*60,g.random()*60,g.random()*180),linea=0)

def grandine():
    with gruppo((0,0,1.30)):
        for x,z,r,y in((-.78,.0,.46,0),(-.30,.30,.60,.08),(.36,.24,.55,.04),(.84,-.02,.42,0),(.02,-.04,.55,-.06)): sfera(r,(x,y,z),('#b7c2d6' if r<.5 else '#c9d3e4','opaco'))
        scatola((1.86,.60,.34),(0,0,-.46),('#b7c2d6','opaco'),.17,linea=1)
        sfera(.60,(-.30,.06,.31),('#d5ddeb','opaco'),scala=(.97,1.0,.97),linea=0)
    g=random.Random(3)
    for x,y,z,r in((-.86,-.1,.62,.125),(-.42,-.22,.36,.15),(.02,-.1,.66,.12),(.42,-.22,.34,.155),(.86,-.1,.60,.125),(-.66,-.3,.13,.13),(.10,-.36,.12,.12),(.78,-.3,.14,.14),(-.16,.1,.13,.10)): sfera(r,(x,y,z),('#f2faff','lucido'),scala=(1,.95,1.04)); sfera(r*.25,(x-r*.35,y-r*.85,z+r*.42),('bianco','luce'),linea=0)
    for x,z in((-.62,.92),(.24,.96),(.66,.90),(-.20,.90)): tubo([(x,-.12,z),(x-.05,-.12,z-.18)],.022,('#8fb8e8','lucido'),dolce=0,linea=0)

def mondo():
    tornio([(0,0),(.52,0),(.55,.06),(.48,.13),(.18,.18),(.09,.28),(.08,.40),(0,.42)],m=('legno','legno'),angolo=60,dolce=0)
    with gruppo((0,0,1.32),(0,-20,0)):
        tubo([(0,0,-1.02)]+[(1.0*sn(a),0,-1.0*cs(a)) for a in range(0,181,9)]+[(0,0,1.02)],.055,O,dolce=0); [sfera(.085,(0,0,z),OS) for z in(-1.02,1.04)]
        r=.88; sfera(r,(0,0,0),('#4f9df0','lucido'))
        # le terre: macchie appoggiate sulla palla
        def terra(lon,lat,P,k='prato'):
            from mathutils import noise
            Q=morbida([(a,b) for a,b in P],6,True); me=bpy.data.meshes.new('terra'); bm=bmesh.new()
            def sf(a,b,h): la,lo=math.radians(lat+b),math.radians(lon+a/max(.3,math.cos(math.radians(lat+b)))); return ((r+h)*math.cos(la)*math.sin(lo),-(r+h)*math.cos(la)*math.cos(lo),(r+h)*math.sin(la))
            A=[]; cx,cy=sum(q[0] for q in Q)/len(Q),sum(q[1] for q in Q)/len(Q)
            for t,h in((1.03,-.03),(1.0,.022),(.93,.040),(.7,.046),(.45,.046),(.2,.046)): A.append([bm.verts.new(sf(cx+(a-cx)*t,cy+(b-cy)*t,h)) for a,b in Q])
            c=bm.verts.new(sf(cx,cy,.046)); n=len(Q)
            for X,Y in zip(A,A[1:]): [bm.faces.new((X[i],X[(i+1)%n],Y[(i+1)%n],Y[i])) for i in range(n)]
            [bm.faces.new((A[-1][i],A[-1][(i+1)%n],c)) for i in range(n)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); studio._metti(bpy.data.objects.new('terra',me),(0,0,0),(0,0,0),(k,'opaco'),.55,0,0,angolo=180)
        terra(12,8,[(-14,18),(-2,26),(14,20),(20,8),(12,0),(14,-16),(4,-32),(-4,-18),(-6,-2),(-18,4)]); terra(16,48,[(-22,0),(-10,12),(10,12),(28,8),(24,-6),(6,-8),(-8,-6)]); terra(-52,20,[(-14,22),(4,24),(12,12),(2,2),(-4,-6),(-12,4)]); terra(-44,-18,[(-8,16),(8,12),(14,0),(4,-18),(-2,-30),(-6,-12)]); terra(62,-22,[(-12,6),(4,10),(12,2),(8,-8),(-8,-6)]); terra(66,38,[(-20,14),(4,20),(22,10),(16,-6),(0,-14),(-14,-4)])
import studio

def montagneRusse():
    K=('corallo','lucido')
    Z=lambda t: [(-1.75,.42),(-1.45,.55),(-1.10,1.55),(-.78,2.18),(-.42,1.55),(-.05,.55),(.32,.52),(.66,1.18),(.98,1.42),(1.30,1.10),(1.56,.62),(1.80,.52)]
    P=morbida(Z(0),8)
    scatola((3.9,.95,.10),(0,0,0),('prato','opaco'),.05)
    for i in range(4,len(P)-2,5):
        x,z=P[i]
        for s in(-.24,.24): tubo([(x,s*1.5,.08),(x,s,z-.06)],.032,('#f4f7fc','plastica'),dolce=0,linea=.65)
        if z>.8: tubo([(x,-.30,z*.45),(x,.30,z*.45)],.024,('#f4f7fc','plastica'),dolce=0,linea=.5)
    for s in(-.22,.22): tubo([(x,s,z) for x,z in P],.062,K,dolce=0)
    for i in range(1,len(P),2): x,z=P[i]; tubo([(x,-.24,z-.05),(x,.24,z-.05)],.028,('#a83a1c','plastica'),dolce=0,linea=.4)
    # i vagoncini, in cima alla prima discesa
    for i,k in((55,'giallo'),(63,'cielo'),(71,'giallo')):
        (x0,z0),(x,z),(x1,z1)=P[i-1],P[i],P[i+1]; a=math.degrees(math.atan2(z1-z0,x1-x0))
        with gruppo((x,0,z),(0,-a,0)):
            lastra('M0 0H50Q60 -18 54 -36H42V-20H8V-40H-4Q-8 -16 0 0Z',.60,.0104,(0,0,.06),(k,'lucido'),.05); cilindro(.10,.64,(-.14,.32,.09),('notte','gomma'),rot=(90,0,0),smusso=.02,linea=.8); cilindro(.10,.64,(.16,.32,.09),('notte','gomma'),rot=(90,0,0),smusso=.02,linea=.8)
            sfera(.15,(.0,-.05,.50),('#ffd0a0','opaco'),linea=.9); sfera(.155,(.0,-.01,.56),({55:'rosso',63:'smeraldo',71:'viola'}[i],'opaco'),scala=(1.02,1.02,.72),linea=.8)

def muro():
    g=random.Random(4); C=('#ff9d7c','#ffab8a','#f58a68','#ffb79a')
    with gruppo(rot=(0,0,-17)):
        scatola((2.42,.52,1.62),(0,0,0),('#f1e3d3','opaco'),.03,linea=.9)
        for j in range(5):
            n=3 if j%2==0 else 4
            for i in range(n):
                w=.78; x=(i-(n-1)/2)*(w+.03)
                if n==4 and i in(0,3): w=.375; x=(-1.02 if i==0 else 1.02)
                scatola((w,.62,.285),(x,0,.02+j*.318),(C[g.randrange(4)],'opaco'),.055,linea=.65)
        # in alto manca un mattone: è appoggiato per terra
        scatola((.76,.62,.285),(-.80,0,1.61),(C[1],'opaco'),.055,linea=.65); scatola((.76,.62,.285),(.81,0,1.61),(C[0],'opaco'),.055,linea=.65)
    scatola((.70,.36,.27),(.66,-.86,0),(C[2],'opaco'),.055,rot=(0,0,22))
    scatola((.70,.36,.27),(-.52,-.80,0),(C[3],'opaco'),.055,rot=(0,0,-14))

def negozio():
    with gruppo(rot=(0,0,-17)):
        _bordo_strada(2.5,1.75); scatola((2.05,1.10,1.55),(0,.14,.08),('crema','plastica'),.04); scatola((2.17,1.22,.16),(0,.14,1.62),('corallo','lucido'),.05)
        scatola((1.30,.10,.34),(0,-.44,1.78),('notte','lucido'),.06); testo('SCONTI',.17,(0,-.50,1.865),'giallo',.04)
        _tenda(2.12,.50,.30,7,'rosso','bianco',1.60,-.40,.17)
        # vetrina con la roba, porta di vetro
        with gruppo((-.42,-.42,.24)): scatola((1.0,.08,.74),(0,0,0),('legno','legno'),.03,linea=.8); scatola((.88,.08,.62),(0,-.015,.06),('#cfeeff','lucido'),.01,linea=0); scatola((1.06,.18,.07),(0,-.05,-.04),('legno','legno'),.02,linea=.8); sfera(.11,(-.26,-.08,.20),('giallo','lucido'),linea=.7); scatola((.18,.05,.22),(.0,-.08,.09),('viola','lucido'),.02,linea=.7); cilindro(.09,.20,(.27,-.08,.09),('smeraldo','lucido'),linea=.7)
        with gruppo((.62,-.42,.08)): scatola((.52,.08,1.04),(0,0,0),('legnos','legno'),.03,linea=.8); scatola((.36,.08,.62),(0,-.015,.32),('#cfeeff','lucido'),.02,linea=0); sfera(.04,(.18,-.08,.24),O,linea=0); scatola((.60,.30,.05),(0,-.12,-.02),('#eef2f8','opaco'),.02,linea=.6)
        with gruppo((-1.04,-.66,.08)): tornio([(0,0),(.13,0),(.17,.22),(.14,.22),(0,.20)],m=('terra' if 'terra' in PAL else 'corallo','opaco'),angolo=50); sfera(.20,(0,0,.38),('foglia','opaco')); sfera(.05,(-.08,-.17,.42),('rosa','opaco'),linea=0); sfera(.05,(.09,-.16,.34),('giallo','opaco'),linea=0)

def pianta():
    tornio([(0,0),(.42,0),(.45,.04),(.58,.62),(0,.60)],m=('corallo','opaco'),angolo=50); tornio([(.54,.60),(.67,.60),(.69,.64),(.69,.84),(.66,.88),(.58,.88),(.56,.80),(0,.80)],m=('#ff8f62','opaco'),angolo=50); cilindro(.56,.05,(0,0,.77),('#6b3a1e','opaco'),linea=0)
    tubo([(0,0,.78),(.03,0,1.2),(-.02,0,1.75)],.055,('foglia','opaco'))
    def foglia(p,g,q,k):
        # una foglia grossa, piegata a barca, con la nervatura
        with gruppo(p,g,scala=q):
            me=bpy.data.meshes.new('foglia'); bm=bmesh.new(); n=16; V=[]
            for i in range(n+1):
                t=i/n; w=.36*math.sin(math.pi*t**.78)**.85+.001; V.append([bm.verts.new((s*w,-.30*math.sin(t*2.0)*.35-.12*abs(s)**2*w*2.2,t*1.05)) for s in(-1,-.66,-.33,0,.33,.66,1)])
            for a,b in zip(V,V[1:]): [bm.faces.new((a[j],a[j+1],b[j+1],b[j])) for j in range(6)]
            bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('foglia',me); s=o.modifiers.new('spesso','SOLIDIFY'); s.thickness=.05; s.offset=0
            studio._metti(o,(0,0,0),(0,0,0),(k,'lucido'),1,0,0,angolo=180); tubo([(0,-.02,.02),(0,-.13,.5),(0,-.13,.92)],.018,(chiaro(PAL.get(k,k),.45),'opaco'),linea=0)
    foglia((-.02,0,1.20),(0,-52,6),.92,'prato'); foglia((.02,0,1.48),(0,46,-8),.98,'#7ed87a'); foglia((-.02,0,1.70),(0,-6,0),.80,'foglia')
    for x,y,g in((-.80,-.42,16),): moneta(.23,(x,y,0),(-14,0,g))
    monete(3,.22,(.86,-.36,0),storto=.16)

def scala():
    L=('#f0b04e','legno')
    with gruppo(rot=(0,0,-24)):
        for s in(-1,1): tubo([(s*.60,-.36,0),(s*.38,.10,2.30)],.088,L,dolce=0); tubo([(s*.60,.66,0),(s*.38,.14,2.26)],.062,('#c98434','legno'),dolce=0,linea=.8)
        for i in range(5): t=(i+.75)/5.6; w=.60-.22*t; y=-.36+.46*t; z=2.30*t; scatola((w*2,.22,.09),(0,y-.03,z),L,.025,linea=.9)
        scatola((.94,.44,.11),(0,.11,2.27),('corallo','lucido'),.04)
        for s in(-1,1): scatola((.21,.21,.10),(s*.60,-.36,-.02),('notte','gomma'),.03,linea=.8); tubo([(s*.51,-.12,1.0),(s*.51,.44,.96)],.018,('#c4cede','argento'),dolce=0,linea=.5)
        # in cima, la moneta
        moneta(.40,(0,.08,2.38),(0,0,12))

def specchio():
    with gruppo(rot=(0,0,-14)):
        tornio([(0,0),(.62,0),(.65,.05),(.58,.13),(.20,.17),(.10,.26),(.09,.52),(0,.54)],m=O,angolo=60)
        with gruppo((0,0,1.62),(-7,0,0)):
            P=[(.86*cs(a),0,1.08*sn(a)) for a in range(0,360,7)]; tubo(P,.115,O,dolce=0,chiuso=True)
            with gruppo((0,.03,0),(90,0,0),scala=(.82,1.04,1)): cilindro(1,.05,(0,0,0),('#a9dcff','lucido'),smusso=.01,linea=0)
            for a in(28,152): sfera(.12,(.86*cs(a)*1.05,-.02,1.08*sn(a)*1.05),OS,linea=.8)
            lastra('M0 0Q12 -26 0 -44Q-12 -26 0 0Z',.10,.011,(0,-.02,1.10),R,.03,linea=.9)
            for a,b,r in(((-.50,-.18),(.08,.72),.085),((-.22,-.42),(.44,.60),.045)): tubo([(a[0],-.03,a[1]),(b[0],-.03,b[1])],r,('bianco','luce'),dolce=0,linea=0)

def valigia():
    C=('corallo','lucido'); B=('#8a4a24','lucido')
    with gruppo(rot=(0,0,-19)):
        scatola((1.96,.72,1.36),(0,0,.10),C,.16,seg=6); scatola((1.99,.05,1.39),(0,0,.085),(scuro(PAL['corallo'],.14),'plastica'),.02,linea=.5)
        for x in(-.62,.62): scatola((.17,.77,1.42),(x,0,.07),B,.06,linea=.8); scatola((.24,.06,.17),(x,-.39,.92),O,.03,linea=.7)
        tubo([(-.34,0,1.44),(-.32,0,1.74),(-.18,0,1.84),(.18,0,1.84),(.32,0,1.74),(.34,0,1.44)],.075,B,dolce=5); [scatola((.18,.22,.08),(x,0,1.43),O,.03,linea=.7) for x in(-.34,.34)]
        for x in(-.74,.74):
            for y in(-.22,.22): cilindro(.09,.12,(x,y,0),('notte','gomma'),smusso=.03,linea=.8)
        # gli adesivi dei viaggi
        with gruppo((-.20,-.375,.44),(0,-9,0)): scatola((.44,.03,.32),(0,0,0),('cielo','carta'),.03,linea=.6); lastra([(-18,0),(18,0),(4,-20),(-4,-12)],.03,.01,(0,-.02,.03),('bianco','carta'),.004,linea=0,centro=(0,0)); sfera(.05,(.13,-.02,.24),('giallo','carta'),scala=(1,.4,1),linea=0)
        with gruppo((.24,-.375,.86),(0,8,0)): cilindro(.19,.03,(0,.015,.0),('giallo','carta'),rot=(90,0,0),smusso=.008,linea=.6); testo('€',.22,(0,-.02,-.11),'notte',.02)
        lastra('M0 0L16 -46H-16Z',.03,.007,(.26,-.375,.34),('smeraldo','carta'),.006,rot=(0,12,0),linea=.6,centro=(0,-20))

def _ruotaD(r,n,sp,k,pos,giro=0,foro=.42):
    P=[]
    for i in range(n):
        for a,q in((.02,.80),(.14,1),(.42,1),(.54,.80)): t=(i+a)/n*math.tau; P.append((r*q*math.cos(t)*100,r*q*math.sin(t)*100))
    with gruppo(pos,(0,giro,0)):
        lastra([P,_giro(r*foro*100,40)[::-1]],sp,.01,(0,0,0),(k,'lucido'),.045,centro=(0,0)); tubo(_giro(r*.62,40,y=-sp/2),.035,(chiaro(PAL.get(k,k),.35),'lucido'),dolce=0,chiuso=True,linea=0)
        with gruppo((0,0,0)): lastra([_giro(r*foro*98,40),_giro(r*foro*58,36)[::-1]],sp*1.25,.01,(0,0,0),O,.03,centro=(0,0),linea=.9)
def ingranaggi():
    with gruppo(rot=(0,0,-20)): _ruotaD(.98,10,.42,'corallo',(-.36,0,.98),6); _ruotaD(.60,8,.40,'#5aa7f4',(.98,.02,1.68),12); _ruotaD(.46,7,.38,'smeraldo',(.86,-.10,.46),4)

def bandiera():
    tornio([(0,0),(.46,0),(.48,.06),(.40,.14),(.14,.18),(0,.18)],m=('notte','lucido'),angolo=50); cilindro(.062,2.62,(0,0,.14),('#e8eef8','argento'),smusso=.02); sfera(.13,(0,0,2.84),O)
    me=bpy.data.meshes.new('drappo'); bm=bmesh.new(); n,h=36,10; V=[]
    for i in range(n+1):
        t=i/n; V.append([bm.verts.new((.06+1.72*t,-.20*math.sin(t*6.6)*min(1,t*3),2.62-1.02*j/h-.10*t+.06*math.sin(t*6.6+.6))) for j in range(h+1)])
    for a,b in zip(V,V[1:]): [bm.faces.new((a[j],a[j+1],b[j+1],b[j])) for j in range(h)]
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('drappo',me); s=o.modifiers.new('spesso','SOLIDIFY'); s.thickness=.06; s.offset=0; studio._metti(o,(0,0,0),(0,0,0),('smeraldo','stoffa'),1,0,0,angolo=60)

def ruota():
    L=('#5aa7f4','lucido')
    with gruppo(rot=(0,0,-16)):
        scatola((1.7,1.0,.10),(0,0,0),('prato','opaco'),.05)
        for y in(-.32,.32): [tubo([(s*.66,y,.08),(0,y,1.42)],.062,('bianco','lucido'),dolce=0) for s in(-1,1)]
        with gruppo((0,0,1.42)):
            for y in(-.20,.20): tubo(_giro(1.10,48,y=y),.052,L,dolce=0,chiuso=True); [tubo([(0,y,0),(1.08*cs(a),y,1.08*sn(a))],.024,('bianco','lucido'),dolce=0,linea=.5) for a in range(0,360,45)]
            cilindro(.18,.62,(0,.31,0),O,rot=(90,0,0),smusso=.03)
            for i in range(8):
                a=i*45+22; x,z=1.10*cs(a),1.10*sn(a); k=('corallo','giallo','smeraldo','viola')[i%4]
                tubo([(x,-.22,z),(x,.22,z)],.035,F,dolce=0,linea=.5); scatola((.36,.30,.18),(x,0,z-.36),(k,'lucido'),.06,linea=.9); scatola((.40,.34,.05),(x,0,z-.09),(k,'lucido'),.02,linea=.8); [tubo([(x+q*.15,-.12,z-.20),(x+q*.15,-.12,z-.07)],.014,W,dolce=0,linea=.3) for q in(-1,1)]

def lampadina():
    with gruppo(rot=(0,-9,0)):
        tornio([(0,0),(.10,.01),(.13,.06),(.24,.12),(0,.12)],m=('notte','lucido'),angolo=60)
        for i in range(4): tornio([(0,0),(.27,0),(.31,.05),(.31,.08),(.27,.13),(0,.13)],(0,0,.12+i*.125),('#cfd8e6','argento'),angolo=60,linea=.9)
        tornio([(.26,.62),(.32,.74),(.50,1.04),(.74,1.40),(.82,1.78),(.70,2.20),(.40,2.46),(0,2.54)],m=('#ffdf57','lucido',),dolce=7,angolo=180)
        # il filo acceso dentro si vede in rilievo, col riflesso bianco
        tubo([(-.13,-.52,.98),(-.20,-.74,1.36),(-.06,-.83,1.56),(0,-.80,1.40),(.06,-.83,1.56),(.20,-.74,1.36),(.13,-.52,.98)],.036,('#f08a12','lucido'),linea=0)
        tubo([(-.52,-.56,1.72),(-.44,-.56,2.02),(-.24,-.52,2.22)],.055,('bianco','luce'),linea=0); sfera(.055,(-.54,-.56,1.56),('bianco','luce'),linea=0)
    for a in(-62,-28,0,28,62): x,z=1.18*sn(a),1.66+1.18*cs(a); tubo([(x,0,z),(x+.26*sn(a),0,z+.26*cs(a))],.062,('giallo','lucido'),dolce=0)
