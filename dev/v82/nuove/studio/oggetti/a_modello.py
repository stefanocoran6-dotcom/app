# I primi oggetti: fanno da modello agli altri. Una funzione per oggetto, con lo stesso nome che ha in oggetti.js
from studio import *

def tazza():
    with gruppo(rot=(0,0,-18)):
        tornio([(0,0),(.52,0),(.62,.03),(1.02,.12),(1.05,.16),(1.0,.175),(.6,.09),(.5,.075),(0,.07)],m=('bianco','lucido'),angolo=60)
        tornio([(0,.08),(.36,.08),(.42,.12),(.57,.34),(.665,.66),(.70,1.0),(.71,1.06),(.685,1.09),(.655,1.06),(.62,.68),(.52,.38),(.36,.2),(0,.18)],m=('bianco','lucido'),angolo=70)
        tornio([(.640,.50),(.657,.60),(.677,.72),(.690,.82),(.712,.82),(.700,.72),(.679,.60),(.660,.50)],m=('menta','lucido'),linea=0,angolo=70)
        cilindro(.635,.02,(0,0,.92),('caffe','lucido'),linea=0,smusso=0)
        tornio([(.50,.935),(.57,.96),(.64,.95),(.64,.92),(.50,.92)],m=('#d49a5c','opaco'),linea=0,angolo=80)
        tubo([(.60,0,.88),(.86,0,.94),(1.04,0,.71),(.92,0,.45),(.54,0,.36)],.085,('bianco','lucido'))
        with gruppo((-.05,-.86,.17),(0,0,8)):
            tubo([(-.55,0,.03),(-.1,0,.02),(.35,0,.05)],.034,('#cfd8e6','argento'),linea=.8); sfera(.14,(.47,0,.05),('#cfd8e6','argento'),scala=(1.25,.8,.35),linea=.8)

def cassetto():
    with gruppo(rot=(0,0,-20)):
        w,d,h=2.1,1.25,.62; L=('legno','legno'); D=('legnos','legno')
        scatola((w-.12,d,.08),(0,0,.05),D,.02)
        scatola((.10,d,h-.08),(-w/2+.09,.02,.05),L,.03); scatola((.10,d,h-.08),(w/2-.09,.02,.05),L,.03); scatola((w-.12,.10,h-.08),(0,d/2,.05),L,.03)
        scatola((w+.06,.16,h+.06),(0,-d/2-.02,0),L,.06)
        with gruppo((0,-d/2-.11,0)):
            scatola((w-.30,.05,h-.24),(0,0,.15),D,.05,linea=0); scatola((w-.40,.06,h-.34),(0,-.005,.20),L,.05,linea=0)
            sfera(.125,(0,-.14,.36),('giallo','oro')); cilindro(.06,.10,(0,-.02,.36),('giallo','oro'),rot=(90,0,0),linea=0)
        banconota(1.62,.90,(-.05,.12,.40),(-8,-4,3),curva=.07)
        banconota(1.62,.90,(.04,.36,.34),(-12,6,-2),curva=.05,m='#4fcf97',fase=1.4)
        moneta(.24,(.74,-.32,.50),(-25,18,10)); moneta(.24,(-.76,-.30,.48),(-30,-14,-8))

def _blocco(w,h,testa,titolo=None,alto=.17,ring=3):
    """un blocco da calendario: fogli, testata colorata e anelli"""
    scatola((w,.16,h),(0,.06,0),('#dfe6f2','plastica'),.09)
    for k in range(3): scatola((w-.05,.03,h-.10),(0,-.045-.032*k,.03+.012*k),('carta','carta'),.02,linea=.55 if k==2 else 0)
    scatola((w,.13,h*.27),(0,-.115,h-h*.255),testa,.07)
    if titolo: testo(titolo,alto,(0,-.19,h-h*.255+h*.135-alto/2),'bianco',.035)
    for i in range(ring):
        x=(i-(ring-1)/2)*w*.31; cilindro(.062,.03,(x,-.17,h-.07),'notte',rot=(90,0,0),linea=0)
        tubo([(x,-.20,h-.08),(x,-.20,h+.08),(x,.02,h+.18),(x,.20,h+.06),(x,.20,h-.08)],.045,('#d6deea','argento'),linea=.8)

def calendario():
    with gruppo(rot=(0,0,-16)), gruppo(rot=(-9,0,0)):
        w,h=1.7,1.75; _blocco(w,h,('rosso','lucido'))
        for x in range(5):
            for z in range(4):
                oro=(x,z)==(2,2); X=-w/2+.27+x*.29; Z=h-.72-z*.285
                scatola((.225,.05 if not oro else .12,.21),(X,-.14 if not oro else -.16,Z),('giallo','lucido') if oro else ('#b9c9e4' if x<4 else '#ff9fb4','plastica'),.05,linea=.7 if oro else .45)

def mesi():
    for i,(n,k) in enumerate((('1','smeraldo'),('2','arancio'),('3','#ff7f9f'))):
        with gruppo((-1.02+i*1.02,.10*abs(i-1)-.05,0),(0,0,10-i*10)), gruppo(rot=(-7,0,0)):
            _blocco(.96,1.32,(k,'lucido'),ring=2); testo(n,.52,(0,-.145,.22),'notte',.06)

def foglio_scritto(w,h,righe,testa=None,curva=.04,fase=.4,m=('carta','carta'),**k):
    """un documento in piedi con le righe in rilievo. righe = [(x, z, larghezza, colore), …]"""
    foglio(w,h,m=m,spessore=.05,r=.06,curva=curva,fase=fase,**k)
    for x,z,l,c in righe: 
        with gruppo((x,su_foglio(w,curva,x,fase)-.035,z),(0,0,math.degrees(math.atan(curva*math.tau/w*math.cos(x/w*math.tau+fase))))): scatola((l,.03,.062),(0,0,0),(c,'opaco'),.028,linea=0)

def cedolino():
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-6,0,0)):
        # il foglio ha il bordo a strappo
        d='M0 0H100V112L91.700 120 83.300 112 75 120 66.700 112 58.300 120 50 112 41.700 120 33.300 112 25 120 16.700 112 8.300 120 0 112Z'
        with gruppo((.10,.14,0),(0,5,0)): lastra(d,.05,.0150,(0,0,0),('#dbe3f0','carta'),.012)
        lastra(d,.06,.0150,(0,0,0),('carta','carta'),.014)
        scatola((1.5,.09,.40),(0,-.02,1.42),('blu','lucido'),.05); testo('BUSTA PAGA',.155,(0,-.075,1.545),'bianco',.03)
        for i,(a,b) in enumerate(((.55,.26),(.42,.26),(.62,.26))):
            z=1.20-i*.20; scatola((a,.03,.07),(-.62+a/2,-.045,z),('#aab7cc','opaco'),.03,linea=0); scatola((b,.03,.07),(.62-b/2,-.045,z),('#6f7f99','opaco'),.03,linea=0)
        scatola((1.28,.07,.34),(0,-.04,.30),('menta','lucido'),.07,linea=.7); testo('NETTO',.12,(-.30,-.085,.41),'notte',.02); testo('€',.17,(.42,-.085,.385),'notte',.02)
    moneta(.27,(.86,-.42,0),(-12,0,-20))

def polizza():
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-6,0,0)):
        lastra('M0 0H72L96 24V118H0Z',.07,.0155,(0,0,0),('carta','carta'),.016)
        lastra('M72 0V24H96Z',.06,.0155,(.558,-.04,1.457),('#bcc9de','carta'),.012,linea=.6)
        # l'ombrello in rilievo
        with gruppo((0,-.06,.62)):
            for i,k in enumerate(('blu','cielo','blu','cielo','blu')):
                pass
            lastra('M10 52A40 40 0 0 1 90 52Q82 43 74 52 66 43 58 52 50 43 42 52 34 43 26 52 18 43 10 52Z',.10,.0118,(0,0,.24),('blu','lucido'),.02,linea=.8,centro=(50,52))
            lastra('M42 52Q43 26 50 12 57 26 58 52 50 43 42 52Z',.13,.0118,(0,0,.24),('cielo','lucido'),.012,linea=0,centro=(50,52))
            tubo([(0,-.02,.26),(0,-.02,-.02),(.03,-.02,-.10),(.11,-.02,-.10),(.13,-.02,-.02)],.026,('nero','plastica'),linea=0); sfera(.04,(0,0,.74),('blu','lucido'),linea=0)
        for l,z in((.9,.40),(.62,.27),(.78,.14)): scatola((l,.03,.062),(-.55+l/2,-.045,z),('#a9b6cb','opaco'),.028,linea=0)
        # il sigillo
        with gruppo((.52,-.10,.30)):
            lastra('M-9 0L-16 34 -6 28 0 36 4 0Z',.03,.0125,(0,.03,-.02),('#c93434','stoffa'),.006,linea=.6,centro=(0,0)); lastra('M9 0L16 34 6 28 0 36 -4 0Z',.03,.0125,(0,.02,-.02),('rosso','stoffa'),.006,linea=.6,centro=(0,0))
            import math as _m; P=[( (17 if i%2 else 14.500)*_m.cos(i/24*_m.tau),(17 if i%2 else 14.500)*_m.sin(i/24*_m.tau)) for i in range(24)]
            lastra(P,.08,.0125,(0,-.02,0),('rosso','lucido'),.016,linea=.8,centro=(0,0)); cilindro(.115,.03,(0,-.05,0),('#ffd02e','oro'),rot=(90,0,0),linea=.5)

def bilancia():
    O=('#ffd02e','oro'); S=('#e79a00','oro')
    with gruppo(rot=(0,0,-14)):
        tornio([(0,0),(.62,0),(.64,.05),(.60,.12),(.40,.16),(.30,.24),(.16,.28),(.10,.36),(0,.36)],m=O,angolo=50)
        tornio([(.095,.30),(.085,.55),(.14,.62),(.14,.68),(.075,.74),(.07,1.62),(.12,1.68),(.12,1.74),(0,1.78)],m=O,angolo=50)
        sfera(.13,(0,0,1.90),('rosso','lucido')); inc=9
        with gruppo((0,-.02,1.72),(0,inc,0)):
            tubo([(-1.04,0,-.02),(-.6,0,.07),(0,0,.02),(.6,0,.07),(1.04,0,-.02)],.06,O,raggi=[.8,1,1.35,1,.8])
            for x in(-1.04,1.04): sfera(.085,(x,0,-.02),S)
        for x,che in((-1.04,'monete'),(1.04,'peso')):
            a=math.radians(inc); X=x*math.cos(a); Z=1.72-x*math.sin(a)*1-.02; q=.92
            for k in range(3): t=math.radians(90+k*120); tubo([(X,-.02,Z),(X+.44*math.cos(t),-.02+.44*math.sin(t),Z-q+.05)],.017,('#8a5a12','rame'),dolce=0,linea=.45)
            tornio([(0,-.16),(.20,-.15),(.38,-.07),(.48,.04),(.50,.05),(.46,.06),(.36,-.02),(.18,-.09),(0,-.10)],(X,-.02,Z-q),m=O,angolo=60)
            if che=='monete': monete(3,.27,(X-.05,-.04,Z-q-.05),seme=2,storto=.10); 
            else: tornio([(0,0),(.20,0),(.22,.04),(.19,.26),(.10,.32),(.07,.36),(.10,.42),(.07,.48),(0,.49)],(X,-.02,Z-q-.06),m=('viola','lucido'),angolo=60,linea=.8)

def fabbrichetta():
    M=('viola','plastica'); K=('lilla','plastica')
    with gruppo(rot=(0,0,-22)):
        scatola((2.1,1.1,.10),(0,0,0),('#8b7fb0','opaco'),.04)
        scatola((1.9,.95,.86),(0,0,.08),K,.05)
        for i in range(3):
            x=-.95+i*.45
            with gruppo((x,0,.92)): lastra([(0,0),(45,0),(45,-6),(4,-38),(0,-38)],.95,.01,(0,0,0),M,.02,centro=(0,0)); lastra([(5,-2),(5,-33),(9,-33),(40,-5),(40,-2)],.03,.01,(0,-.485,0),('#ffe36b','luce'),.004,linea=0,centro=(0,0)) if False else None
        # ciminiera con la riga e il fumo
        tornio([(0,0),(.20,0),(.165,1.25),(.20,1.27),(.20,1.36),(.14,1.36),(.13,1.2),(0,1.2)],(.66,.12,.86),M,angolo=40); tornio([(.182,.86),(.176,1.06),(.196,1.06),(.202,.86)],(.66,.12,.86),('rosso','lucido'),linea=0)
        for x,y,z,r in((.66,.12,2.42,.20),(.88,.16,2.62,.27),(1.20,.20,2.76,.21),(1.0,.2,2.86,.18)): sfera(r,(x,y,z),('#f3f6fc','opaco'),linea=.9)
        # finestre accese e portone
        for x in(-.72,-.30,.12): scatola((.30,.05,.26),(x,-.485,.46),('#5a4a8f','plastica'),.03,linea=.5); scatola((.24,.05,.20),(x,-.50,.49),('#ffe06a','luce',),.02,linea=0)
        with gruppo((.62,-.49,.08)): scatola((.50,.06,.60),(0,0,0),('#5a4a8f','plastica'),.05,linea=.7); [scatola((.42,.05,.09),(0,-.025,.05+k*.125),('arancio','lucido'),.02,linea=0) for k in range(4)]
        # davanti: casse
        scatola((.26,.26,.24),(-.75,-.72,0),('legno','legno'),.02,rot=(0,0,14)); scatola((.20,.20,.18),(-.42,-.74,0),('legno','legno'),.02,rot=(0,0,-12))

def sacco():
    T=('#f6dfae','stoffa'); 
    with gruppo(rot=(0,0,-12)):
        s=tornio([(0,0),(.50,.0),(.74,.10),(.88,.36),(.86,.66),(.66,.96),(.40,1.16),(.27,1.26),(.25,1.34),(.36,1.52),(.46,1.62),(.36,1.60),(.20,1.52),(0,1.46)],m=T,dolce=6,angolo=180)
        for v in s.data.vertices: # le pieghe della stoffa, più forti vicino al laccio
            a=math.atan2(v.co.y,v.co.x); f=max(0,1-abs(v.co.z-1.32)/.55); v.co.x*=1+.09*f*math.sin(a*11); v.co.y*=1+.09*f*math.sin(a*11); v.co.z+=.05*math.sin(a*5)*(v.co.z>1.45)
        tornio([(.27,1.20),(.33,1.22),(.33,1.34),(.27,1.36),(.22,1.28)],m=('rosso','stoffa'),angolo=60)
        with gruppo((0,-.34,1.28)):
            for q in(-1,1): tubo([(0,0,0),(q*.20,-.06,.13),(q*.36,-.05,.06),(q*.24,-.05,-.05),(0,0,0)],.045,('rosso','stoffa'),linea=.8); tubo([(0,-.02,0),(q*.10,-.09,-.16),(q*.20,-.10,-.30)],.04,('rosso','stoffa'),linea=.8)
            sfera(.085,(0,-.05,0),('rosso','stoffa'),linea=.8)
        P=[(.30*math.cos(math.radians(a)),0,.30*math.sin(math.radians(a))) for a in range(48,313,8)]
        with gruppo((0,-.865,.50),(8,0,0)): tubo(P,.075,('#c98a1c','opaco'),dolce=0,linea=0)
    moneta(.30,(.92,-.52,0),(-16,0,-24)); 
    with gruppo((.40,-.98,0),(0,0,20)): monete(1,.27); 
    monete(2,.27,(-.80,-.72,0),seme=5,storto=.2)

def giornale():
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-8,0,0)):
        with gruppo((.16,.14,0),(0,4,0)): scatola((1.62,.16,1.92),(0,0,0),('#cfd8e6','carta'),.05)
        scatola((1.62,.18,1.92),(0,0,0),('#f8f6ef','carta'),.05)
        with gruppo((0,-.10,0)):
            testo('NOTIZIE',.23,(0,-.01,1.58),'notte',.03); scatola((1.40,.025,.035),(0,0,1.49),'notte',.01,linea=0)
            scatola((.72,.05,.58),(-.36,0,.82),('cielo','lucido'),.03,linea=.6); 
            # nella foto un grafico che sale
            for i,h in enumerate((.14,.22,.18,.34)): scatola((.10,.05,h),(-.60+i*.155,-.02,.86),(('smeraldo','lucido') if i==3 else ('bianco','plastica')),.015,linea=0)
            for i in range(4): scatola((.58,.025,.055),(.37,0,1.30-i*.135),('#a7b1c2','opaco'),.02,linea=0)
            for i in range(4):
                for x,l in((-.36,.72),(.37,.58)): scatola((l if i<3 else l*.62,.025,.055),(x-(0 if i<3 else l*.19),0,.62-i*.135),('#a7b1c2','opaco'),.02,linea=0)

def lente():
    with gruppo((-.12,0,.20),(0,-40,0)), gruppo(rot=(0,0,-14)):
        # manico di legno, ghiera d'oro, vetro
        tornio([(0,-1.12),(.10,-1.11),(.155,-1.02),(.15,-.60),(.12,-.24),(.115,-.10),(0,-.10)],m=('#b5522c','legno'),dolce=5,angolo=180); tornio([(0,-.16),(.145,-.15),(.155,-.05),(.115,.02),(0,.03)],m=('#ffd02e','oro'),angolo=50)
        with gruppo((0,0,.74)):
            tubo([(.70*math.cos(a/48*math.tau),0,.70*math.sin(a/48*math.tau)) for a in range(48)],.10,('#ffd02e','oro'),dolce=0,chiuso=True)
            cilindro(.66,.05,(0,.025,0),('#bfe6ff','lucido',),rot=(90,0,0),linea=0,smusso=.01)
            # il riflesso, come nei disegni
            tubo([(.50*math.cos(math.radians(a)),-.05,.50*math.sin(math.radians(a))) for a in range(110,176,8)],.045,('bianco','luce'),dolce=0,linea=0); sfera(.05,(.50*math.cos(math.radians(194)),-.05,.50*math.sin(math.radians(194))),('bianco','luce'),linea=0)

def albero(pos,h=.7,k='foglia',r=.26):
    with gruppo(pos): cilindro(.05,h*.5,(0,0,0),('cuoio','legno'),smusso=.01,linea=.7); sfera(r,(0,0,h*.72),(k,'opaco'),scala=(1,1,1.08),linea=.9); sfera(r*.66,(r*.55,-r*.3,h*.58),(chiaro(PAL[k],.12),'opaco'),linea=.7)

def casetta():
    with gruppo(rot=(0,0,-24)):
        scatola((2.3,1.9,.09),(0,0,0),('prato','opaco'),.05)
        scatola((1.42,1.10,.92),(0,.06,.08),('#ffb3c4','plastica'),.03)
        # tetto a due falde, con le tegole a file
        for s in(-1,1):
            with gruppo((0,.06,1.66),(s*-40,0,0)):
                for i in range(5):
                    with gruppo((0,s*(.13+i*.205),-.02-.012*(i%2)),(s*4,0,0)): scatola((1.72,.25,.075),(0,0,-.03),('corallo' if i%2 else '#ff8f62','lucido'),.035,linea=.55)
        for x in(-.70,.70): lastra([(-55,0),(55,0),(0,-64)],.05,.01,(x,.06,.99),('#ffb3c4','plastica'),.006,rot=(0,0,90),linea=0,centro=(0,0))
        tubo([(-.88,.06,1.70),(.88,.06,1.70)],.055,('rosso','lucido'),dolce=0,linea=.8)
        scatola((.24,.24,.62),(.44,.34,1.30),('crema','plastica'),.03); scatola((.32,.32,.09),(.44,.34,1.90),('legnos','opaco'),.025)
        sfera(.11,(.46,.34,2.12),('bianco','opaco'),linea=.7); sfera(.15,(.58,.36,2.30),('bianco','opaco'),linea=.7)
        # porta e finestre accese
        with gruppo((0,-.50,.08)):
            lastra('M0 0V-40A17 17 0 0 1 34 -40V0Z',.09,.0105,(0,0,0),('cuoio','legno'),.012,linea=.7); sfera(.035,(.10,-.07,.28),('giallo','oro'),linea=0); scatola((.52,.20,.06),(0,-.10,0),('#c9d2e0','opaco'),.02,linea=.6)
            for x in(-.48,.48): scatola((.36,.07,.36),(x,0,.36),('bianco','plastica'),.025,linea=.7); scatola((.27,.06,.27),(x,-.02,.405),('#ffe06a','luce'),.01,linea=0); scatola((.27,.05,.03),(x,-.04,.525),'bianco',.005,linea=0); scatola((.03,.05,.27),(x,-.04,.405),'bianco',.005,linea=0); scatola((.42,.13,.09),(x,-.05,.25),('legnos','legno'),.02,linea=.6); [sfera(.055,(x+q*.13,-.08,.365),(c,'opaco'),linea=.45) for q,c in((-1,'rosso'),(0,'giallo'),(1,'rosso'))]
        for i in range(4): cilindro(.115,.03,(.02*(-1)**i,-.76-i*.0-.0,.085),'nebbia',linea=.4) if i==0 else None
        albero((-.94,-.52,.08),.62); albero((.96,-.40,.08),.46,'prato',.20)
