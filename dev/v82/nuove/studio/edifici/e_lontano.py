# I palazzi di paesi lontani: mulino, castello, casa sull'albero, miniera, rifugio, pagoda, piramide, granaio, torrione
from mattoni import *
import mattoni
GIRO=-20

def _pino(x,y,z=.10,q=1,neve=False):
    with gruppo((x,y,z),scala=q):
        cilindro(.09,.24,(0,0,0),('cuoio','legno'),linea=.8)
        for i,(r,b) in enumerate(((.46,.18),(.36,.50),(.25,.80))): cilindro(r,.52,(0,0,b),('#1f8f69' if i%2 else '#2aa67c','opaco'),r2=.04,smusso=.04,lati=28,linea=1); neve and cilindro(r*.62,.26,(0,0,b+.25),('#ffffff','opaco'),r2=.04,smusso=.04,lati=28,linea=0)

def mulino():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.40,1.90); z=.11
        # la torre bianca che si stringe, il ballatoio, la calotta
        cilindro(.70,.18,(0,.10,z),('#ff9468','opaco'),smusso=.03); cilindro(.64,1.92,(0,.10,z+.14),('#fffaf0','opaco'),r2=.44,smusso=.02); cilindro(.52,.10,(0,.10,z+2.04),('#d98a3a','legno'),smusso=.02); spicchi([(.50,0),(.48,.14),(.34,.38),(.14,.52),(0,.54)],10,('#ff7440','#ff9468'),(0,.10,z+2.13),gonfia=.02,dolce=4,da=-108)
        cilindro(.80,.07,(0,.10,z+.66),('#d98a3a','legno'),smusso=.02); [cilindro(.020,.20,(.76*math.cos(a),.10+.76*math.sin(a),z+.72),('#8a4a24','legno'),smusso=0,linea=.6) for a in[i/16*math.tau for i in range(16)]]; tubo([(.76*math.cos(i/32*math.tau),.10+.76*math.sin(i/32*math.tau),z+.93) for i in range(32)],.022,('#8a4a24','legno'),chiuso=True,linea=.6)
        porta(0,z+.02,.32,.50,-.60,'#33b98a',gradino=True); insegna(0,z+1.31,.30,-.42)
        # le pale: il perno sporge, quattro telai con la tela. A croce di sant'Andrea, così l'insegna resta scoperta
        with gruppo((0,-.40,z+2.28)):
            cilindro(.07,.34,(0,.14,0),('#8a4a24','legno'),rot=(90,0,0),smusso=.01,linea=.8); sfera(.12,(0,-.24,0),ORO)
            for a in(46,136,226,316):
                with gruppo((0,-.20,0),(0,a,0)):
                    tubo([(0,0,.06),(0,0,1.16)],.036,('#8a4a24','legno'),dolce=0); scatola((.30,.035,.78),(.16,.01,.34),('#fff3dc','stoffa'),.015,linea=.9); [scatola((.31,.045,.035),(.16,.0,.34+j*.18),('#ff7440','lucido'),.005,linea=0) for j in range(5)]
        for x,y,k in((-.94,-.58,'rosso'),(-.78,-.74,'giallo'),(.86,-.66,'rosa'),(1.02,-.48,'rosso'),(.68,-.80,'giallo')): tubo([(x,y,.10),(x+.01,y,.30)],.020,('foglia','opaco'),linea=.5); tornio([(0,0),(.05,.02),(.065,.08),(.05,.15),(0,.12)],(x+.01,y,.27),(k,'lucido'),dolce=2,linea=.8)
        with gruppo((-.98,.10,.10)): sfera(1,(0,0,.18),('#ffe2a0','stoffa'),scala=(.17,.15,.20)); cilindro(.06,.06,(0,0,.36),('#d98a3a','stoffa'),smusso=.01,linea=.7)
    return dict(alza=8)

def castello():
    with gruppo(rot=(0,0,GIRO)):
        tornio([(0,0),(1.42,0),(1.38,.10),(1.24,.20),(0,.22)],(0,.10,0),('#7fd08a','opaco'),dolce=3); z=.18; P='#e6dcf5'; P2='#cfc0ea'
        # il mastio dietro, le mura, le due torri tonde
        scatola((.84,.60,1.70),(0,.46,z),(P2,'opaco'),.04); merli(-.34,.34,.18,z+1.68,P2,n=4,w=.13,d=.12); finestra(0,z+1.22,.20,.32,.155,arco=True,davanzale=False,croce=False); mattoni.piramide(.62,.50,z+1.70,'#6f52c4',file=3,y=.48); bandiera(0,z+2.18,'#ffcf3a',h=.34,q=.8,y=.48)
        scatola((1.50,.34,1.0),(0,-.12,z),(P,'opaco'),.03); merli(-.46,.46,-.24,z+.98,P,n=4,w=.16,d=.14)
        for q in(-1,1):
            cilindro(.38,1.52,(q*.86,-.10,z),(P,'opaco'),smusso=.02); cilindro(.46,.16,(q*.86,-.10,z+1.48),(P2,'opaco'),smusso=.03); 
            for i in range(9): a=i/9*math.tau+.2; scatola((.15,.10,.15),(q*.86+.40*math.cos(a),-.10+.40*math.sin(a),z+1.62),(P2,'opaco'),.02,rot=(0,0,math.degrees(a)+90),linea=.7)
            cilindro(.40,.62,(q*.86,-.10,z+1.62),('#6f52c4','opaco'),r2=.02,smusso=.03); [cilindro(.41-.13*j,.05,(q*.86,-.10,z+1.64+.19*j),('#8a6be0','opaco'),r2=.38-.13*j,smusso=.01,linea=0) for j in range(3)]; bandiera(q*.86,z+2.20,'#f9504f',h=.34,q=.75,y=-.10)
            finestra(q*.86,z+.86,.13,.30,-.47,arco=True,davanzale=False,croce=False,cornice=P2)
            for dx,h in((-.20,.34),(.16,.58),(-.14,1.18),(.20,1.24)): scatola((.13,.04,.07),(q*.86+dx,-.10-math.sqrt(.38**2-dx*dx)+.005,z+h),(P2,'opaco'),.015,linea=0)
        # il portone con il ponte levatoio
        lastra('M-26 0V-34A26 26 0 0 1 26 -34V0Z',.10,.01,(0,-.30,z),(P2,'opaco'),.02,centro=(0,0),linea=.8); lastra('M-20 0V-33A20 20 0 0 1 20 -33V0Z',.06,.01,(0,-.35,z),('#22264d','opaco'),.01,centro=(0,0),linea=.4); [cilindro(.012,.50,(-.13+i*.065,-.385,z+.02),('#8fa0bd','lucido'),smusso=0,linea=0) for i in range(5)]
        scatola((.44,.62,.06),(0,-.66,.17),('#a8622a','legno'),.015,rot=(-6,0,0)); [scatola((.45,.02,.065),(0,-.44-i*.12,.172-.012*i),('#7a431f','legno'),0,rot=(-6,0,0),linea=0) for i in range(5)]; [tubo([(q*.20,-.90,.22),(q*.22,-.36,z+.72)],.016,'nero',dolce=0,linea=0) for q in(-1,1)]
        insegna(0,z+.82,.255,-.30); cespuglio(-1.08,-.62,.5,z=.12); cespuglio(1.10,-.60,.45,fiori='rosa',z=.12)
    return dict(alza=10)

def casaalbero():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.10,1.70)
        # il tronco che si allarga in basso, i rami, la chioma dietro
        tubo([(-.02,.15,.07),(.02,.14,.50),(-.02,.16,1.0),(.02,.20,1.70)],.27,('#a8622a','legno'),raggi=[1.35,1.0,.92,.70]); [tubo([(0,.16,.30),(q*.32,.04,.12),(q*.56,-.02,.09)],.12,('#a8622a','legno'),raggi=[1,.75,.3]) for q in(-1,1)]; tubo([(.0,.16,1.05),(.44,.12,1.30),(.66,.14,1.56)],.13,('#a8622a','legno'),raggi=[1,.8,.6])
        for x,y,h,r,k in((-.62,.36,1.92,.58,'#3fa653'),(.66,.38,1.86,.60,'#3fa653'),(0,.48,2.36,.76,'#4fb85c'),(-.40,.20,2.52,.40,'#74d46c'),(.46,.16,2.46,.40,'#74d46c'),(.02,.10,2.92,.34,'#74d46c')): sfera(r,(x,y,h),(k,'opaco'))
        [sfera(.085,(x,y,h),('#f9504f','lucido'),linea=.8) for x,y,h in((-.94,-.10,1.86),(.98,-.08,1.82),(.62,-.20,2.62),(-.66,-.16,2.56))]
        # la casetta
        z=1.12; scatola((1.24,.92,.10),(-.04,-.24,z),('#d98a3a','legno'),.02); [tubo([(q*.34,.02,.70),(q*.52,-.52,z+.02)],.042,('#8a4a24','legno'),dolce=0,linea=.8) for q in(-1,1)]
        scatola((.92,.66,.70),(-.04,-.20,z+.10),('#ffd98a','legno'),.03); [scatola((.94,.68,.018),(-.04,-.20,z+.26+j*.17),('#d9a04a','legno'),0,linea=0) for j in range(3)]
        falde(.94,.66,.44,z+.78,'#ff7440',file=3,y=-.20,x=-.04,sporge=.15,timpano='#ffe2a6'); insegna(-.04,z+.56,.285,-.55)
        for i in range(6): cilindro(.020,.22,(-.62+i*.23,-.66,z+.10),('#8a4a24','legno'),smusso=0,linea=.6)
        tubo([(-.64,-.66,z+.33),(.56,-.66,z+.33)],.024,('#8a4a24','legno'),dolce=0,linea=.7)
        # la scala a pioli e l'altalena
        [tubo([(-.62+q*.11,-.86,.10),(-.52+q*.11,-.66,z+.10)],.028,('#d98a3a','legno'),dolce=0,linea=.8) for q in(-1,1)]; [tubo([(-.73+.017*i,-.85+.034*i,.24+.17*i),(-.51+.017*i,-.85+.034*i,.24+.17*i)],.022,('#d98a3a','legno'),dolce=0,linea=.6) for i in range(6)]
        [tubo([(.60+q*.13,.0,1.46),(.62+q*.13,-.12,.44)],.014,'nero',dolce=0,linea=0) for q in(-1,1)]; scatola((.36,.15,.05),(.62,-.12,.41),('#f9504f','lucido'),.02,linea=.8)
    return dict(alza=8)

def miniera():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.90,1.90,.12),(0,0,0),('#e2b878','opaco'),.26)
        # la montagna: massi grossi, più scuri dietro
        for x,y,r,h,k in((.10,.42,1.10,2.30,'#c98a4e'),(-.72,.30,.80,1.50,'#d99a5a'),(.86,.30,.74,1.36,'#b97a42'),(-.24,.0,.84,1.62,'#e2a866'),(.50,-.02,.72,1.34,'#d99a5a')): tornio([(0,0),(r,0),(r*.96,h*.30),(r*.74,h*.62),(r*.40,h*.90),(r*.14,h),(0,h)],(x,y,.08),(k,'opaco'),dolce=2,lati=11,angolo=20)
        # l'ingresso di travi, buio dentro, la lanterna
        with gruppo((0,-.80,.11)):
            scatola((1.16,.30,1.04),(0,.12,0),('#22202e','opaco'),.03); [scatola((.17,.34,1.0),(q*.53,.0,0),('#a8622a','legno'),.03) for q in(-1,1)]; scatola((1.44,.38,.19),(0,0,.98),('#c47a36','legno'),.03); [tubo([(q*.46,-.17,.70),(q*.22,-.17,.98)],.050,('#a8622a','legno'),dolce=0,linea=.8) for q in(-1,1)]
            tubo([(.24,-.12,.98),(.24,-.12,.84)],.014,'nero',dolce=0,linea=0); sfera(.075,(.24,-.12,.77),mat('#ffd35a','luce',forza=2),linea=.8)
        # i binari e il carrello pieno d'oro
        for i in range(4): scatola((.62,.09,.04),(0,-.62-.12*i,.11),('#8a5a30','legno'),.01,linea=.5)
        [tubo([(q*.22,-.50,.17),(q*.22,-1.0,.17)],.024,ARGENTO,dolce=0,linea=.6) for q in(-1,1)]
        with gruppo((0,-.86,.17)):
            lastra('M-21 0L-30 -34H30L21 0Z',.40,.01,(0,0,.09),('#5d6f96','lucido'),.03,centro=(0,0)); scatola((.66,.46,.06),(0,0,.41),('#8fa0bd','lucido'),.02,linea=.8); [cilindro(.095,.07,(q*.17,-.20,.09),('#33384a','lucido'),rot=(90,0,0),smusso=.02,linea=.8) for q in(-1,1)]
            for x,y,h,r in((-.17,-.05,.51,.12),(.05,-.09,.55,.13),(.21,-.03,.50,.11),(-.05,.09,.58,.12)): sfera(r,(x,y,h),ORO,linea=.8)
        insegna(0,1.55,.33,-.90); 
        for x,y,h,q in((-1.02,-.62,.11,1),(1.06,-.56,.11,.8)): sfera(1,(x,y,h+.06),('#b97a42','opaco'),scala=(.20*q,.16*q,.14*q),linea=.8); sfera(.05*q,(x+.05,y-.12,h+.14),ORO,linea=.6)
        with gruppo((-.80,-.80,.12),(0,18,0)): tubo([(0,0,0),(0,0,.52)],.030,('#a8622a','legno'),dolce=0,linea=.8); tubo([(-.21,0,.40),(-.10,0,.51),(.0,0,.54),(.10,0,.51),(.21,0,.40)],.042,ARGENTO,raggi=[.25,1,1.2,1,.25],linea=.8)
    return dict(alza=11)

def rifugio():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.70,1.96,.15),(0,0,0),('#f4faff','opaco'),.30); [sfera(1,(x,y,c+.02),('#ffffff','opaco'),scala=(a,b,c),linea=.6) for x,y,a,b,c in((-1.0,.3,.46,.4,.2),(1.02,-.10,.36,.34,.14))]; z=.13
        # tronchi sovrapposti con le teste che sporgono
        for j in range(6):
            tubo([(-.90,-.46,z+.10+j*.165),(.90,-.46,z+.10+j*.165)],.092,('#c9803a' if j%2 else '#d9924a','legno'),dolce=0,linea=.7); tubo([(.78,-.58,z+.10+j*.165),(.78,.62,z+.10+j*.165)],.092,('#d9924a' if j%2 else '#c9803a','legno'),dolce=0,linea=.7); cilindro(.062,.02,(.90,-.46,z+.10+j*.165),('#ffdf9f','opaco'),rot=(0,90,0),smusso=0,linea=0)
        scatola((1.56,1.10,1.02),(0,.08,z),('#a8622a','legno'),.02,linea=0)
        falde(1.80,1.16,.86,z+1.02,'#ff7440',file=3,y=.06,sporge=.24,timpano='#e8a654',spesso=.10)
        # la neve sul tetto, spessa e tonda
        a=math.degrees(math.atan2(.86,.90))
        for q in(-1,1):
            with gruppo((0,.06,z+1.98),(0,q*a,0)): scatola((1.16,1.52,.17),(q*.60,0,.07),('#ffffff','opaco'),.085); [sfera(1,(q*1.14,-.62+i*.31,.10),('#ffffff','opaco'),scala=(.10,.17,.10),linea=.5) for i in range(5)]
        sfera(1,(0,-.62,z+2.05),('#ffffff','opaco'),scala=(.20,.12,.13),linea=.6)
        porta(.34,z,.38,.62,-.55,'#8a2f2a',gradino=True); finestra(-.36,z+.36,.44,.34,-.55,vetro=ACCESA,cornice='#fff3dc',persiane='#33b98a'); insegna(0,z+1.32,.285,-.58)
        comignolo(.52,z+1.52,.72,y=.30,k='#a9b6cf',cappello='#ffffff',w=.26)
        # gli sci, la slitta, i pini
        for d in(0,.13): tubo([(-1.02+d,-.62,z),(-1.0+d,-.52,z+.90),(-1.0+d,-.58,z+1.02)],.034,('#f9504f' if d else '#4f97ee','lucido'),linea=.8)
        _pino(1.04,.36,.13,.92,True); _pino(-1.06,.46,.13,.76,True); _pino(1.16,-.52,.13,.50,True)
        for i in range(3): sfera(1,(-.42+i*.13,-.90,.18),('#c9803a','legno'),scala=(.06,.13,.06),linea=.7)
    return dict(alza=10)

def pagoda():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.20,1.90); scatola((1.66,1.42,.14),(0,.06,.11),('#ffffff','opaco'),.03); z=.25
        def tetto(w,h,zz,k):
            """un tetto con gli angoli che si alzano"""
            me=bpy.data.meshes.new('tetto'); bm=bmesh.new(); N=12; righe=[]
            for r in range(6):
                t=r/5; q=w/2*(1-t)**1.5*(1-.30)+w/2*.30*(1-t); q=max(q,.10); riga=[]
                for lato in range(4):
                    for i in range(N):
                        u=-1+2*i/N; x,y=[(u,-1),(1,u),(-u,1),(-1,-u)][lato]; ang=(max(abs(x),abs(y))*0+abs(x*y))**2.2; riga.append(bm.verts.new((x*q,y*q,zz+h*t+.17*w*ang*(1-t)**3)))
                righe.append(riga)
            M=len(righe[0])
            for A,B in zip(righe,righe[1:]):
                for i in range(M): bm.faces.new((A[i],A[(i+1)%M],B[(i+1)%M],B[i]))
            sotto=[bm.verts.new((v.co.x*.96,v.co.y*.96,v.co.z-.085)) for v in righe[0]]
            for i in range(M): bm.faces.new((sotto[i],sotto[(i+1)%M],righe[0][(i+1)%M],righe[0][i]))
            bm.faces.new(sotto[::-1]); bm.faces.new(righe[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
            import studio; studio._metti(bpy.data.objects.new('tetto',me),(0,.06,0),(0,0,0),(k,'opaco'),1,0,0,angolo=42)
        for i,(w,h,tw) in enumerate(((1.10,.62,1.78),(.86,.60,1.46),(.60,.42,1.12))):
            scatola((w,w*.92,h),(0,.06,z),('#fff3dc','opaco'),.03); [scatola((.085,.085,h),(q*(w/2-.02),.06-w*.46+.02,z),('#e5383b','lucido'),.02,linea=.7) for q in(-1,1)]; scatola((.085,.085,h),(w/2-.02,.06+w*.46-.02,z),('#e5383b','lucido'),.02,linea=.7); scatola((w+.10,w*.92+.10,.07),(0,.06,z+h-.05),('#e5383b','lucido'),.02,linea=.7)
            y=.06-w*.46
            if i==0: porta(0,z,.36,.44,y,'#8a2f2a',cornice='#e5383b',gradino=True,pomo=False); [finestra(q*.36,z+.20,.16,.20,y,croce=False,davanzale=False,cornice='#e5383b') for q in(-1,1)]
            if i==2: [scatola((.11,.05,.20),(q*.13,y-.02,z+.10),ACCESA,.02,linea=.6) for q in(-1,1)]
            tetto(tw,.36 if i<2 else .52,z+h+.02,'#1f9a86'); 
            for q in(-1,1): sfera(1,(q*tw*.485,.06-tw*.485,z+h+.17*tw*.62),mat('#ffd35a','luce',forza=1.3),scala=(.055,.055,.07),linea=.7)
            z+=h+(.25 if i<2 else .48)
        insegna(0,1.44,.265,-.42); cilindro(.045,.34,(0,.06,z),ORO,smusso=.01,linea=.8); [sfera(1,(0,.06,z+.08+j*.12),ORO,scala=(.13-.03*j,.13-.03*j,.045),linea=.8) for j in range(3)]; sfera(.055,(0,.06,z+.42),ORO,linea=.8)
        # il ciliegio e le lanterne di pietra
        with gruppo((.94,-.46,.10)): tubo([(0,0,0),(.05,0,.26),(-.02,0,.50)],.050,('#8a4a24','legno'),raggi=[1.3,1,.7],linea=.8); [sfera(r,(x,0,h),(k,'opaco'),linea=.8) for x,h,r,k in((-.12,.60,.18,'#ff9fba'),(.14,.62,.17,'#ffb7cc'),(0,.76,.17,'#ffc9d8'))]
        with gruppo((-.88,-.62,.10)): scatola((.20,.20,.06),(0,0,0),('#cfd6e4','opaco'),.02,linea=.7); scatola((.10,.10,.20),(0,0,.06),('#cfd6e4','opaco'),.01,linea=.7); scatola((.18,.18,.14),(0,0,.25),mat('#ffe27a','luce',forza=1.2),.02,linea=.8); mattoni.piramide(.30,.12,.38,'#a9b6cf',file=1)
    return dict(alza=9)

def piramide():
    with gruppo(rot=(0,0,GIRO)):
        scatola((2.96,2.30,.12),(0,0,0),('#ffd98a','opaco'),.30); [sfera(1,(x,y,.13),('#ffe2a0','opaco'),scala=(a,b,.12),linea=.5) for x,y,a,b in((-1.1,-.62,.36,.3),(1.12,.5,.34,.3))]
        # gradoni di blocchi, uno sull'altro
        n=8; W=2.30; H=.262
        for j in range(n):
            w=W*(1-j/n)+.10; m=max(1,round(w/.44)); z=.11+j*H; scatola((w,w,H+.01),(0,.10,z),('#f7c667' if j%2 else '#ffd584','opaco'),.03)
            for i in range(1,m): x=-w/2+i*w/m+(.0 if j%2 else .02); scatola((.022,.012,H*.92),(x,.10-w/2-.002,z+.01),('#cf9440','opaco'),0,linea=0); scatola((.012,.022,H*.92),(w/2+.002,.10-w/2+i*w/m,z+.01),('#cf9440','opaco'),0,linea=0)
        cilindro(.17,.24,(0,.10,.11+n*H),ORO,r2=.01,lati=4,smusso=.01,rot=(0,0,45))
        # l'ingresso con le colonne e la scala
        with gruppo((0,-1.04,.11)):
            scatola((.72,.34,.66),(0,.10,0),('#ffe2a0','opaco'),.03); scatola((.36,.05,.48),(0,-.08,0),('#22202e','opaco'),.02,linea=.6); [cilindro(.070,.56,(q*.29,-.13,0),('#4f97ee' if q<0 else '#4f97ee','lucido'),r2=.060,smusso=.01) for q in(-1,1)]; scatola((.84,.44,.13),(0,.06,.57),('#ff9a4e','lucido'),.03); sfera(1,(0,-.18,.635),ORO,scala=(.09,.03,.05),linea=.6)
        insegna(0,1.36,.34,-.66)
        sfera(.24,(1.02,.40,2.34),mat('#ffcf3a','luce',forza=1.25)); [tubo([(1.02+.31*math.cos(a),.40,2.34+.31*math.sin(a)),(1.02+.41*math.cos(a),.40,2.34+.41*math.sin(a))],.030,mat('#ffcf3a','luce',forza=1.25),dolce=0,linea=.7) for a in[i/8*math.tau for i in range(8)]]
        palma(-1.12,-.36,.10,.74); 
        with gruppo((1.10,-.78,.11)): tubo([(0,0,0),(0,0,.46)],.075,('#33b98a','lucido'),linea=.9); tubo([(0,0,.20),(.17,0,.22),(.17,0,.38)],.050,('#33b98a','lucido'),linea=.8); sfera(.05,(0,-.0,.53),('#ff7bb0','lucido'),linea=.6)
    return dict(alza=11)

def granaio():
    with gruppo(rot=(0,0,GIRO)):
        prato(2.80,2.0); z=.11
        # il silo accanto
        cilindro(.34,1.86,(1.02,.42,z),('#dfe7f2','lucido'),smusso=.02); [cilindro(.35,.045,(1.02,.42,z+.30+j*.42),('#a9b6cf','lucido'),smusso=.01,linea=0) for j in range(4)]; tornio([(0,0),(.36,0),(.32,.16),(.18,.28),(0,.32)],(1.02,.42,z+1.84),('#f9504f','lucido'),dolce=3)
        # il fienile rosso con il tetto spezzato
        C='M-78 0V-112L-58 -160L0 -196L58 -160L78 -112V0Z'; lastra(C,1.36,.01,(-.18,.14,z),('#e5383b','opaco'),.03,centro=(0,0)); [scatola((.026,.012,1.10),(-.18-.66+i*.22,.14-.685,z+.02),('#b9252b','opaco'),0,linea=0) for i in range(7)]
        for a,b,c,d in(((-.86,1.06),(-.60,1.66),0,0),((-.62,1.62),(.0,2.02),0,0),((.0,2.02),(.62,1.62),0,0),((.60,1.66),(.86,1.06),0,0)):
            (x0,h0),(x1,h1)=a,b; L=math.hypot(x1-x0,h1-h0)+.09; g=-math.degrees(math.atan2(h1-h0,x1-x0)); scatola((L,1.66,.10),(-.18+(x0+x1)/2,.14,z+(h0+h1)/2),('#ffffff','lucido'),.03,rot=(0,g,0))
        # il portone bianco con le croci, il fienile aperto
        with gruppo((-.18,-.56,z)):
            for q in(-1,1):
                scatola((.42,.05,.76),(q*.22,0,0),('#ff5a55','opaco'),.02,linea=.8); [scatola((.42,.04,.07),(q*.22,-.03,h),('#ffffff','lucido'),.015,linea=.5) for h in(0,.69)]; [scatola((.07,.04,.76),(q*.22+s*.175,-.03,0),('#ffffff','lucido'),.015,linea=.5) for s in(-1,1)]; [tubo([(q*.22-.15*s,-.045,.08),(q*.22+.15*s,-.045,.68)],.030,('#ffffff','lucido'),dolce=0,linea=.4) for s in(-1,1)]
        insegna(-.18,z+1.32,.33,-.58)
        # balle di fieno, una gallina, la staccionata
        for x,y,h in((.86,-.56,0),(1.14,-.50,0),(1.0,-.54,.24)): cilindro(.15,.26,(x,y+.13,z+.14+h),('#ffcf5a','stoffa'),rot=(90,0,0),smusso=.02); tubo([(x+.085*math.cos(i/12*math.tau),y-.135,z+.14+h+.085*math.sin(i/12*math.tau)) for i in range(12)],.012,('#d99a2e','opaco'),chiuso=True,linea=0)
        with gruppo((.40,-.80,z)): sfera(1,(0,0,.13),('#ffffff','opaco'),scala=(.13,.09,.10),linea=.8); sfera(.06,(-.11,0,.25),('#ffffff','opaco'),linea=.7); sfera(.028,(-.11,0,.325),'rosso',linea=.5); tubo([(-.16,0,.25),(-.20,0,.24)],.018,('#ffb332','lucido'),raggi=[1,.3],linea=0); sfera(.012,(-.14,-.05,.265),'nero',linea=0); tubo([(.10,0,.16),(.17,0,.26)],.040,('#ffffff','opaco'),raggi=[1,.4],linea=.7)
        for x in(-1.24,-1.04): lastra('M-6 0V-26L0 -33L6 -26V0Z',.05,.01,(x,-.62,z),('#ffffff','opaco'),.01,centro=(0,0),linea=.7)
        scatola((.36,.03,.05),(-1.14,-.59,z+.14),('#ffffff','opaco'),.01,linea=.6)
    return dict(alza=10)

def torrione():
    with gruppo(rot=(0,0,GIRO)):
        tornio([(0,0),(1.10,0),(1.06,.08),(.92,.16),(0,.18)],(0,.04,0),('#7fd08a','opaco'),dolce=3); z=.14
        cilindro(.72,1.36,(0,.04,z),('#ffd98a','opaco'),r2=.60,smusso=.02); cilindro(.78,.14,(0,.04,z),('#e39a45','opaco'),smusso=.03)
        for a,h in((-150,.30),(-128,.62),(-52,.36),(-36,.80),(-140,1.02),(-22,.50)): r=.72-.12*h/1.36; x,y=r*math.cos(math.radians(a)),.04+r*math.sin(math.radians(a)); scatola((.19,.05,.10),(x,y,z+h),('#f0b95a','opaco'),.02,rot=(0,0,a+90),linea=0)
        cilindro(.74,.14,(0,.04,z+1.34),('#ff7440','lucido'),smusso=.03); cilindro(.64,.66,(0,.04,z+1.46),('#fffaf0','opaco'),smusso=.02); cilindro(.72,.10,(0,.04,z+2.10),('#ff7440','lucido'),smusso=.03)
        for i in range(12): a=i/12*math.tau+.13; scatola((.10,.05,.10),(.71*math.cos(a),.04+.71*math.sin(a),z+1.25),('#ff9468','opaco'),.015,rot=(0,0,math.degrees(a)+90),linea=.6)
        spicchi([(.80,0),(.76,.05),(.36,.52),(.08,.92),(0,.93)],10,('#ff7440','#ff9468'),(0,.04,z+2.18),gonfia=.02,dolce=2,da=-108)
        porta(0,z,.36,.56,-.68,'#8a4a24'); [finestra(q*.33,z+.88,.16,.26,-.575,arco=True,croce=False,davanzale=False) for q in(-1,1)]
        insegna(0,z+1.80,.32,-.62); bandiera(0,z+3.06,'#ffcf3a',h=.42,q=.9)
        # l'edera che sale e i fiori ai piedi
        for i,(a,h) in enumerate(((-62,.10),(-58,.26),(-52,.42),(-47,.60),(-40,.74),(-44,.92),(-36,1.06))): r=.735-.12*h/1.36; sfera(1,(r*math.cos(math.radians(a)),.04+r*math.sin(math.radians(a)),z+h),('#3fa653' if i%2 else '#5fc25a','opaco'),scala=(.12,.09,.10),linea=.7)
        cespuglio(-.78,-.52,.55,fiori='rosa',z=.10); cespuglio(.82,-.46,.45,fiori='giallo',z=.10)
    return dict(alza=8)
