# I luoghi che completano le Basi della finanza: l'ufficio paghe, la banca, la casa, il teatro, la via di città. p = la tinta del capitolo
from pezzi import *

def _finestra(x0,x1,z0,z1,y,k='bianco',spicchi=2,mezzo=True,davanzale=True):
    """il telaio di una finestra già bucata nella parete"""
    s=.20; w,h=x1-x0,z1-z0
    for x in(x0,x1): scatola((s,.34,h+s),(x,y-.05,z0-s/2),(k,'plastica'),.05,linea=.8)
    for z in(z0,z1): scatola((w+s,.34,s),((x0+x1)/2,y-.05,z-s/2),(k,'plastica'),.05,linea=.8)
    for i in range(1,spicchi): scatola((.13,.22,h),(x0+w*i/spicchi,y,z0),(k,'plastica'),.04,linea=.7)
    if mezzo: scatola((w,.22,.13),((x0+x1)/2,y,z0+h*.52),(k,'plastica'),.04,linea=.7)
    if davanzale: scatola((w+.9,.75,.17),((x0+x1)/2,y-.35,z0-.27),(k,'plastica'),.05,linea=.8)
def _parete(x0,x1,z0,z1,y,k,alto=15,x=11):
    """una parete in un pezzo solo, col buco della finestra"""
    q=lambda v:round(v*100,1); lastra([[(q(-x),q(.2)),(q(x),q(.2)),(q(x),q(-alto)),(q(-x),q(-alto))],[(q(x0),q(-z0)),(q(x0),q(-z1)),(q(x1),q(-z1)),(q(x1),q(-z0))]],.3,.01,(0,y+.15,0),(k,'opaco'),.004,linea=0,centro=(0,0))
def _torri(P,k,y,luce='#fff0b8',seme=3):
    """palazzi di città lontani, con le finestre accese qua e là"""
    g=random.Random(seme)
    for x,w,h,t in P:
        c=mx(k,'#ffffff',t); scatola((w,1.5,h),(x,y,-3),(c,'opaco'),.05,linea=.7); n=max(2,round(w/.55)); m=int((h-1)/.72)
        for i in range(n):
            for j in range(m): scatola((w/n*.5,.05,.34),(x-w/2+w/n*(i+.5),y-.77,-2.2+j*.72),(mat(luce,'luce',forza=1.15) if g.random()<.3 else (mx(c,'#ffffff',.45),'lucido')),.02,linea=0)

def ufficio():
    fondale('#7fc0ff','#d9efff',aria=('#cfe8ff',17,40,.55),sole=(-6,-7,9),forza=2700,ambiente=.86); B='#9ccbfb'; Y=6.0; F=(.35,5.75,2.75,7.6)
    _torri(((-1.2,2.2,8.2,.30),(1.2,1.9,10.6,.18),(3.2,2.0,8.8,.34),(5.2,2.1,12.0,.12),(7.6,2.3,9.4,.28),(9.6,2.0,11.2,.2)),'#6ea6e6',15); _torri(((.2,1.7,6.4,.02),(4.3,1.8,6.9,.0),(8.8,2.0,6.6,.05)),'#5a92da',12.5,seme=8)
    with mobile('nuvola','scorre',24,quanto=22,intero=1): nuvola((3.4,22,8.6),.95)
    with mobile('stanza','fermo'):
        _parete(*F,Y,B); _finestra(*F,Y,spicchi=3)
        assi('#5f9be6','#5590dd',-6,9,1.35); scatola((22,.14,.55),(0,Y-.08,0),('#e9f3ff','plastica'),.04,linea=.7)
        # la veneziana tirata su, lo schedario, la pianta
        for i in range(4): scatola((5.7,.12,.07),((F[0]+F[1])/2,Y-.32,F[3]-.18-i*.13),('#fff6df','plastica'),.02,linea=.4)
        with gruppo((-4.75,4.75,0)):
            scatola((2.3,1.5,3.05),(0,0,0),('#5d94e0','lucido'),.07)
            for i in range(3): scatola((2.02,.12,.86),(0,-.74,.13+i*.97),('#7fb1f2','lucido'),.06,linea=.7); scatola((.62,.14,.13),(0,-.86,.62+i*.97),('#ffd02e','oro'),.05,linea=.7); scatola((.72,.05,.20),(0,-.83,.33+i*.97),('carta','carta'),.02,linea=.4)
            for i,(k,a) in enumerate((('corallo',0),('giallo',0),('smeraldo',9))): scatola((.24,.95,1.05),(-.62+i*.29,.0,3.05),(k,'plastica'),.03,rot=(0,a,0),linea=.7)
        with gruppo((5.25,3.6,0)):
            tornio([(0,0),(.45,0),(.60,.95),(.66,.95),(.66,1.12),(.55,1.12),(0,1.05)],m=('bianco','lucido'),angolo=45)
            for a in range(9): t=math.radians(a*40+10); q=.5+.22*(a%3); tubo([(0,0,1.0),(q*.45*math.cos(t),q*.45*math.sin(t),1.9+.3*(a%2)),(q*1.35*math.cos(t),q*1.35*math.sin(t),2.05+.42*(a%3))],.17,('foglia' if a%2 else 'prato','opaco'),raggi=[.3,1,.95,.1],linea=.7)
        # i quadretti e l'orologio sulla parete
        with gruppo((-1.15,Y-.1,5.0)): cilindro(.66,.16,(0,.05,0),('bianco','lucido'),rot=(90,0,0),smusso=.04); [scatola((.05,.05,.12),(.50*math.cos(a*math.tau/12),-.13,.50*math.sin(a*math.tau/12)-.06),('notte','plastica'),.01,linea=0) for a in range(12)]; scatola((.07,.05,.36),(0,-.14,-.02),('notte','plastica'),.02,linea=0)
    with mobile('lancetta','gira',60,pos=(-1.15,Y-.36,5.0)): scatola((.05,.04,.58),(0,0,-.12),('corallo','lucido'),.02,linea=.5); cilindro(.07,.06,(0,.02,0),('corallo','lucido'),rot=(90,0,0),linea=0)

def banca():
    V='#c9b5fb'; Y=6.0; fondale('#dccfff','#c4affa',aria=('#dacdff',17,34,.45),sole=(-6,-7,9),forza=2750,ambiente=.88)
    scatola((26,.3,15),(0,Y+.15,-.2),(V,'opaco'),0,linea=0)
    # pavimento a scacchi lucido
    for i in range(-6,7):
        for j in range(9): scatola((1.98,1.38,.14),(i*2+(j%2),-6+j*1.4,-.14),(mat('#a88cf2' if (i+j)%2 else '#e6dcff','lucido',rough=.22,coat=.6)),.03,linea=.4)
    scatola((26,.22,.62),(0,Y-.1,0),('#efe8ff','plastica'),.05,linea=.7)
    for x in(-6.6,-3.9,-1.2): scatola((2.3,.10,4.7),(x,Y-.02,1.1),(mx(V,'#ffffff',.14),'opaco'),.08,linea=.45); scatola((1.9,.10,4.2),(x,Y-.10,1.35),(mx(V,'#ffffff',.05),'opaco'),.06,linea=.35)
    # il caveau: cornice, bulloni, porta tonda a gradini
    with gruppo((3.55,Y-.1,3.95)):
        scatola((6.0,.36,6.4),(0,.05,-3.7),(mx(V,'#6f52c4',.18),'opaco'),.10,linea=.8)
        cilindro(2.72,.42,(0,.05,0),('#8f78dd','metallo'),rot=(90,0,0),smusso=.08)
        for i in range(16): a=i/16*math.tau; cilindro(.15,.12,(2.45*math.cos(a),-.33,2.45*math.sin(a)),('#ffd02e','oro'),rot=(90,0,0),smusso=.04,linea=.7)
        cilindro(2.18,.60,(0,.05,0),('#cfd8ea','argento'),rot=(90,0,0),smusso=.09); cilindro(1.86,.66,(0,.05,0),('#e6ecf7','argento'),rot=(90,0,0),smusso=.07,linea=.8); cilindro(1.42,.74,(0,.05,0),('#b8a4f2','lucido'),rot=(90,0,0),smusso=.06,linea=.8)
        for i in range(8): a=(i+.5)/8*math.tau; cilindro(.12,.70,(1.63*math.cos(a),.03,1.63*math.sin(a)),('#8f9cb8','metallo'),rot=(90,0,0),smusso=.03,linea=.6)
        for s in(-1,1): scatola((.55,.62,.62),(2.72,-.18,s*1.15-.31),('#8f78dd','metallo'),.08); cilindro(.17,.80,(2.92,-.42,s*1.15-.40),('#ffd02e','oro'),smusso=.04,linea=.7)
    with mobile('volante','gira',46,pos=(3.55,Y-1.15,3.95)):
        tubo([(1.02*math.cos(a/40*math.tau),0,1.02*math.sin(a/40*math.tau)) for a in range(40)],.115,('#ffd02e','oro'),dolce=0,chiuso=True)
        for i in range(6):
            a=i/6*math.tau; tubo([(0,0,0),(1.28*math.cos(a),0,1.28*math.sin(a))],.075,('#ffd02e','oro'),dolce=0,linea=.8); sfera(.15,(1.30*math.cos(a),0,1.30*math.sin(a)),('rosso','lucido'),linea=.8)
        cilindro(.34,.28,(0,.14,0),('#ffd02e','oro'),rot=(90,0,0),smusso=.06)
    # una colonna a sinistra e il cordone rosso con le aste d'oro
    with gruppo((-5.55,4.5,0)): scatola((1.5,1.5,.45),(0,0,0),('#f6f1ff','plastica'),.06); tornio([(.56,.45),(.60,.55),(.50,.72),(.46,7.6),(.56,7.8),(.62,8.0),(0,8.0)],m=('#f6f1ff','plastica'),angolo=50); [scatola((.06,.03,6.4),(.49*math.sin(a),-.49*math.cos(a),1.0),('#d9ccfb','opaco'),.01,rot=(0,0,math.degrees(a)),linea=0) for a in(-.9,-.45,0,.45,.9)]
    for x in(-6.0,-3.6,3.9,6.2): tornio([(0,0),(.34,0),(.36,.06),(.12,.14),(.075,.22),(.07,1.32),(.13,1.38),(.13,1.46),(0,1.50)],(x,2.5,0),('#ffd02e','oro'),angolo=50); sfera(.15,(x,2.5,1.60),('#ffd02e','oro'))
    for a,b in((-6.0,-3.6),(3.9,6.2)): tubo([(a,2.45,1.34),((a*3+b)/4,2.42,1.02),((a+b)/2,2.40,.90),((a+3*b)/4,2.42,1.02),(b,2.45,1.34)],.085,('rosso','stoffa'))

def casa_():
    R='#ffc4cf'; Y=5.8; F=(.55,5.45,2.55,7.0); fondale('#a9dcff','#e8f8ff',aria=('#dff3ff',17,46,.5),sole=(-6,-7,9),forza=2750,luce='#fff0da',ambiente=.88)
    piano('#8fdc8a',9,30,z=-.6); colle(-2,24,10,5.0,'#7fd08a',4); colle(9,27,11,6.4,'#93dc9a',4)
    for x,y,q in((1.6,13,1.25),(5.6,14,1.55),(3.4,17,1.0)): alberello(x,y,-.2,q*1.5,'foglia' if q>1.2 else 'prato')
    staccionata(-1,9,11,'#fffaf0',alto=1.5)
    with mobile('nuvola','scorre',26,quanto=26,intero=1): nuvola((3.6,24,8.8),.95)
    with mobile('stanza','fermo'):
        _parete(*F,Y,R); _finestra(*F,Y,spicchi=2)
        # carta da parati a cuoricini, zoccolo a doghe, pavimento di legno
        for i in range(-9,10):
            for j in range(9):
                x,z=i*1.05+(j%2)*.52,2.55+j*.88
                if not(F[0]-.5<x<F[1]+.5 and z<F[3]+.6): lastra('M0 8C-16 -4 -12 -18 -3 -16Q0 -15 0 -11Q0 -15 3 -16C12 -18 16 -4 0 8Z',.04,.0125,(x,Y-.01,z),('#ffafbe','opaco'),.006,linea=0,centro=(0,0))
        assi('#dd9a66','#d18c57',-6,9,1.32); scatola((22,.16,1.75),(0,Y-.05,0),('#fff3ee','plastica'),.03,linea=.7); [scatola((.05,.05,1.45),(i*.72,Y-.16,.15),('#f1d3d0','opaco'),.01,linea=0) for i in range(-10,11)]; scatola((22,.30,.17),(0,Y-.10,1.72),('bianco','plastica'),.05,linea=.7)
        # tende ai lati, vasi di fiori sul davanzale
        for s,x in((-1,F[0]-.05),(1,F[1]+.05)):
            for k in range(4): tubo([(x-s*(.10-k*.21),Y-.42,F[3]+.42),(x-s*(.06-k*.15),Y-.44,5.4),(x-s*(-.18-k*.05)*-1,Y-.46,4.1),(x-s*(.02-k*.16),Y-.44,F[2]+.1)],.13,('#fff6e8' if k%2 else '#ffe6c9','stoffa'),linea=.6)
        tubo([(F[0]-.8,Y-.42,F[3]+.50),(F[1]+.8,Y-.42,F[3]+.50)],.075,('#c97f33','legno'),dolce=0,linea=.8); [sfera(.15,(x,Y-.42,F[3]+.50),('#ffd02e','oro'),linea=.8) for x in(F[0]-.85,F[1]+.85)]
        for x,k in((1.6,'rosso'),(3.0,'giallo'),(4.4,'viola')):
            with gruppo((x,Y-.55,F[2]-.10)): tornio([(0,0),(.20,0),(.28,.36),(.32,.36),(.32,.46),(0,.44)],m=('corallo','opaco'),angolo=45,linea=.8); [fiore(d,-.02,k,.36,.82) for d in(-.16,.02,.18)]
        # gli scatoloni del trasloco
        def cartone(x,y,z,w,h,g,k='#dfa564',n=None):
            with gruppo((x,y,z),(0,0,g)): scatola((w,w*.86,h),(0,0,0),(k,'carta'),.03); scatola((w*.20,w*.88,h*1.01),(0,0,0),('#f3d09a','carta'),.01,linea=0); (testo(n,.20,(-w*.02,-w*.44,h*.22),'legnos',.02) if n else None)
        cartone(-5.2,3.9,0,1.9,1.45,8,n='CUCINA'); cartone(-5.35,4.0,1.45,1.45,1.05,-7,'#e8b374'); cartone(-3.55,4.4,0,1.25,.95,-10,'#e8b374'); cartone(5.5,3.2,0,1.7,1.3,-9,n='LIBRI'); cartone(6.4,4.6,0,1.6,2.0,4,'#e8b374')
        with gruppo((5.45,3.2,1.3)): tornio([(0,0),(.26,0),(.30,.05),(.09,.12),(.07,.52),(0,.52)],m=('#ffd02e','oro'),angolo=50); tornio([(.52,.46),(.30,1.10),(.26,1.10),(.48,.46)],m=('menta','stoffa'),angolo=60); sfera(.17,(0,0,.72),('#fff1b8','luce'),linea=0)
        lampada((5.3,2.6,2.1),50,'#ffe3a0',.25)
casa_.__name__='casa_'

def _drappo(x0,x1,z0,z1,y,k,pieghe=6,legato=None,verso=1,fondo=.0):
    """un sipario di velluto: pieghe verticali morbide; legato = altezza a cui è raccolto"""
    n=pieghe*10; H=30; me=bpy.data.meshes.new('drappo'); bm=bmesh.new(); V=[]
    for i in range(n+1):
        t=i/n; col=[]
        for j in range(H+1):
            z=z0+(z1-z0)*j/H; w=1
            if legato is not None: d=(z-legato)/(z1-legato) if z>legato else (legato-z)/(legato-z0)*.55; w=.34+.66*min(1,max(0,d))**1.25
            a=x0 if verso>0 else x1; b=x1 if verso>0 else x0; x=a+(b-a)*t*w; col.append(bm.verts.new((x,y-.17*math.sin(t*pieghe*math.tau)*(1.25-.45*w)-.06*math.sin(t*pieghe*math.tau*.5+1),z+fondo*math.sin(t*math.pi))))
        V.append(col)
    for a,b in zip(V,V[1:]): [bm.faces.new((a[j],a[j+1],b[j+1],b[j])) for j in range(H)]
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('drappo',me); s=o.modifiers.new('spesso','SOLIDIFY'); s.thickness=.07; s.offset=0; return studio._metti(o,(0,0,0),(0,0,0),(k,'stoffa'),.9,0,0,angolo=180)

def sipario(p=TINTE['vino']):
    N=p.t; vel={'#1d4b46':'#e8503f','#5d2140':'#c62f4f','#44246f':'#d9468f'}.get(N,'#d6404f'); buio=mx(N,'#000000',.18)
    fondale(mx(N,'#0b0818',.25),mx(N,p.D,.30),aria=(mx(N,'#ffffff',.08),18,40,.4),sole=(-5,-8,9),forza=2050,luce='#ffe9cf',controluce=p.D,ambiente=.62,notte=True)
    scatola((30,.3,16),(0,8.6,-.2),(mat(mx(N,p.D,.10),'opaco',emis=.16)),0,linea=0)
    # il fondale dipinto: raggi larghi dietro la scena, come i manifesti dei teatri
    for i in range(18):
        a=i/18*math.tau; b=(i+.5)/18*math.tau; lastra([(0,0),(1500*math.cos(a),1500*math.sin(a)),(1500*math.cos(b),1500*math.sin(b))],.02,.01,(1.55,8.38,4.3),(mat(mx(N,p.D,.24),'opaco',emis=.2)),.002,linea=0,centro=(0,0))
    cilindro(1.62,.05,(1.55,8.30,4.3),(mat(mx(p.D,'#ffffff',.25),'luce',forza=.95)),rot=(90,0,0),linea=0,smusso=.01); cilindro(2.05,.04,(1.55,8.36,4.3),(mat(p.D,'alone',velo=.35,forza=.9)),rot=(90,0,0),linea=0,smusso=0)
    # il palco di assi, il bordo d'oro, le lucine della ribalta
    for i in range(-9,10): scatola((1.18,13.2,.18),(i*1.2,2.0,-.18),('#a8673a' if i%2 else '#9b5c32','legno'),.03,linea=.5)
    # quinte e sipario: raccolto ai lati, con i cordoni d'oro, e la mantovana in alto
    _drappo(2.7,7.6,0,12.5,3.6,vel,8,3.2,-1); _drappo(-7.6,-3.3,0,12.5,3.6,vel,8,3.2,1); _drappo(4.6,9,0,12.5,5.6,scuro(vel,.30),6,None,-1); _drappo(-9,-4.9,0,12.5,5.6,scuro(vel,.30),6,None,1)
    for s in(-1,1): tubo([(s*7.6,3.2,3.75),(s*6.7,3.05,3.22),(s*5.75,3.25,3.20)],.14,('#ffd02e','oro')); tornio([(0,0),(.19,.05),(.22,.50),(.13,.66),(.18,.80),(0,.88)],(s*5.95,2.95,2.25),('#ffd02e','oro'),angolo=60)
    for i in range(7):
        x=-7.8+i*2.6; P=[(-130,0),(130,0)]+[(130*math.cos(a/14*math.pi),95*math.sin(a/14*math.pi)) for a in range(15)]; lastra([(-130,-260),(130,-260)]+[(130*math.cos(a/14*math.pi),95*math.sin(a/14*math.pi)) for a in range(15)],.35,.01,(x,3.0,8.7),(vel if i%2 else chiaro(vel,.10),'stoffa'),.06,centro=(0,0)); tubo([(x+1.3*math.cos(a/14*math.pi),2.80,8.7-.95*math.sin(a/14*math.pi)) for a in range(15)],.085,('#ffd02e','oro'),dolce=0,linea=.7)
    for i in range(-6,7):
        if abs(i)>=3: cilindro(.22,.10,(i*1.05,2.75,0),('#ffd02e','oro'),smusso=.03,linea=.7); sfera(.17,(i*1.05,2.75,.20),(mat('#fff0b4','luce',forza=1.7)),linea=.7)
    # i fari che si muovono piano
    for n,x,g,t in(('faro1',-2.6,-10,5.2),('faro2',3.4,12,-6.4)):
        # il fascio è pieno: lo rende trasparente l'app (vela), così non fa la grana
        with mobile(n,'dondola',t,pos=(x,6.4,10.4),quanto=5,intero=1,vela=.17):
            with gruppo((0,0,0),(0,g,0)): lastra([(-18,0),(18,0)]+[(140*math.cos(a/16*math.pi),900+44*math.sin(a/16*math.pi)) for a in range(17)],.012,.01,(0,0,0),(mat('#fff3c8','luce',forza=1.0)),.001,linea=0,centro=(0,0))

def citta(p=TINTE['cielo']):
    su=sat(p.t,1.3); giu=mx(p.t,'#ffffff',.70); M=[mx(k,p.t,.20) for k in('#ffd9a8','#ff9f86','#a9c6f7','#fff0cf','#9adcc0','#cdb6f6','#ffc2cf','#ffe08a')]; T=('corallo','#6a77b0','#4fae92','#b9552f')
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.55),19,50,.62),sole=(-6,-7,9),forza=2900,ambiente=.76)
    _torri(((-9.5,3,12.4,.24),(-6.2,2.6,9.4,.34),(-3.2,2.4,10.8,.28),(-.4,2.5,8.4,.38),(2.6,2.7,12.2,.26),(5.8,2.5,14.6,.20),(8.9,2.8,11.4,.32),(12.2,3,13.4,.24)),mx('#7fa0dc',p.t,.45),26)
    with mobile('nuvola1','scorre',34,quanto=10,intero=1): nuvola((-4.6,34,13.0),1.5)
    with mobile('nuvola2','scorre',-42,quanto=9,intero=1): nuvola((6.8,38,15.2),1.7)
    with mobile('case','fermo'):
        # le case della via, una diversa dall'altra, con le botteghe sotto
        for i,(x,w,h,n,b) in enumerate(((-8.7,2.6,5.4,3,0),(-6.1,2.35,4.3,2,1),(-3.75,2.2,3.5,2,0),(-1.5,2.15,3.9,2,1),(.75,2.2,4.9,3,0),(3.1,2.35,6.0,3,1),(5.6,2.4,4.8,2,0),(8.1,2.5,6.2,3,1))):
            c=M[i%8]; y=9.4+(i%2)*.25; casa(x,y,w,h,c,T[(i*3)%4],0,1,finestre=2,porta=not b,piani=n)
            if b:
                k=('rosso','smeraldo','corallo','mare')[(i//2)%4]; scatola((w*.86,.18,1.05),(x,y-.83,.02),('#cfeeff','lucido'),.03,linea=.8); scatola((w*.90,.24,.14),(x,y-.84,-.02),('bianco','plastica'),.03,linea=.6)
                q=w*.94/6; [scatola((q*1.01,.85,.08),(x-w*.47+q*(j+.5),y-1.18,1.10),(k if j%2 else 'bianco','stoffa'),.02,rot=(22,0,0),linea=.6) for j in range(6)]
        # marciapiede, strada, marciapiede davanti
        scatola((30,2.0,.26),(0,7.4,-.16),(mx('#e6e2ee',p.t,.22),'opaco'),.05,linea=.7); scatola((30,3.0,.10),(0,4.95,-.16),(mx('#8f97b4',p.t,.20),'opaco'),0,linea=0); [scatola((.95,.16,.02),(i*2.1,4.95,-.055),('#fff6da','opaco'),.005,linea=0) for i in range(-7,8)]
        for x,q in((-5.0,1.25),(-2.6,1.05),(2.0,1.1),(6.9,1.3)): alberello(x,7.3,.08,q*1.15,'foglia' if q>1.1 else 'prato')
        for x in(-3.8,4.4): lampione(x,7.0,3.5,.9,acceso=False)
    # il tram che va e viene
    with mobile('tram','scorre',21,pos=(1.2,5.2,-.05),quanto=70,intero=1):
        k=p.R; scatola((3.5,1.15,1.35),(0,0,.32),(k,'lucido'),.20); scatola((3.54,1.18,.28),(0,0,.62),('#fff6e2','lucido'),.06,linea=.6); scatola((3.2,1.0,.16),(0,0,1.66),('#fff6e2','plastica'),.07,linea=.8)
        for x in(-1.28,-.64,0,.64,1.28): scatola((.50,.08,.52),(x,-.57,1.0),('#d5f0ff','lucido'),.06,linea=.6)
        for x in(-1.05,1.05): cilindro(.27,.20,(x,-.40,.27),('notte','gomma'),rot=(90,0,0),smusso=.04); cilindro(.11,.22,(x,-.42,.27),('#cfd8e6','argento'),rot=(90,0,0),smusso=.02,linea=0)
        tubo([(-.3,0,1.8),(.1,0,2.35),(.5,0,1.82)],.04,('ferro','plastica'),dolce=0,linea=.6); sfera(.09,(1.78,-.3,.62),(mat('#fff0b4','luce',forza=1.6)),linea=.6)
    with mobile('davanti','fermo'):
        pietre(mx('#d9d3e6',p.t,.30),-6,7,1.9,1.35,0,.05); scatola((30,.24,.30),(0,3.42,-.12),(mx('#f4f1f8',p.t,.10),'opaco'),.05,linea=.7)
        panchina(-5.0,2.7,8,q=1.05); 
        for x in(5.2,): tornio([(0,0),(.55,0),(.62,.08),(.72,.72),(.80,.74),(.80,.92),(0,.86)],(x,2.6,0),(mx(p.R,'#ffffff',.10),'opaco'),angolo=45); [sfera(.36,(x+dx,2.6+dy,1.12+dz),(k,'opaco'),linea=.8) for dx,dy,dz,k in((-.34,0,0,'foglia'),(.34,.05,.02,'foglia'),(0,-.1,.22,'prato'))]; [sfera(.10,(x+dx,2.22,1.18+dz),(k,'opaco'),linea=.5) for dx,dz,k in((-.42,.05,'rosa'),(-.1,.24,'giallo'),(.26,.10,'rosa'),(.46,-.02,'bianco'))]
