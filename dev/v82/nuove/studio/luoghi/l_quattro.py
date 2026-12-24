# porto, montagne, pioggia, campi. p = la tinta del capitolo
from pezzi import *

def mare(p=TINTE['sole']):
    caldo=p.t in('#ffe08a','#ffcfae','#ffc4d6','#f6e0b4'); su=sat(p.t,1.35); giu=mx(p.t,'#ffffff',.72); mare_=mx('#2b9fe6',p.t,.04 if caldo else .18)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.72),20,62,.50),sole=(-6,-7,8),forza=2900,luce='#ffe9c4' if caldo else '#fff1dc',ambiente=.70)
    acqua(mx(mare_,'#ffffff',.10)); sole_tondo(4.4,64,5.6,3.6,'#fff7d2',1.35); scia(3.0,6,50,-.93,'#fff0b0')
    # la costa con il paese dall'altra parte del golfo
    for x,y,rx,rz,t in((-15,44,10.5,5.6,.10),(-5,48,8,3.0,.18),(20,44,11,6.0,.08)): colle(x,y,rx,rz,mx('#59b98e',p.t,t+.22))
    for i,(x,y,w,h,k) in enumerate(((-12.4,34,1.9,2.3,'#fff3dc'),(-10.2,34.5,1.7,3.1,'#ffb98f'),(-8.2,34,1.8,2.0,'#ffe08a'),(-6.2,34.4,1.6,2.6,'#fff3dc'),(-4.4,34.5,1.4,1.7,'#ffc4b0'))): casa(x,y,w,h,k,('corallo','rosso','#e8743f')[i%3],z=-.9,finestre=2,porta=False,camino=False)
    # il molo con le barche
    with mobile('onda1','scorre',7,quanto=1.5): onde(13,-1.0,mx(mare_,'#ffffff',.18),.34,2.0,-15,15)
    with mobile('barca','galleggia',2.8,pos=(3.1,9.2,-.75),quanto=2.2,intero=1): veliero(1.12,p)
    with mobile('onda2','scorre',-5.6,quanto=1.7): onde(6.6,-1.0,mare_,.32,1.7,-12,12,fase=1.2)
    with mobile('gozzo','galleggia',-2.3,pos=(-3.9,5.4,-.72),quanto=4,intero=1):
        lastra('M0 0Q50 10 100 0L86 26H14Z',.9,.016,(0,0,0),('cielo','lucido'),.04); lastra('M-2 -3Q50 8 102 -3L100 4Q50 14 0 4Z',.96,.016,(0,0,.34),('bianco','plastica'),.03,linea=.8); scatola((.5,.7,.05),(0,0,.36),('legno','legno'),.02)
    with mobile('onda3','scorre',4.4,quanto=1.8): onde(3.5,-.95,scuro(mare_,.10),.30,1.5,-11,11,fase=2.2)
    with mobile('banchina','fermo'): _banchina()
    with mobile('nuvola','scorre',30,quanto=9,intero=1): nuvola((-6.2,38,13.8),1.7)
    with mobile('gabbiani','galleggia',3.4,quanto=9,intero=1): gabbiano(-1.2,24,8.2,1.5); gabbiano(.6,25,9.4,1.1); gabbiano(2.9,24,7.6,.9)

def _banchina():
    assi('#dc9a52','#cb8743')
    for x in(-5.4,5.35):
        tornio([(0,0),(.36,0),(.38,.08),(.24,.16),(.21,.52),(.36,.66),(.37,.80),(.28,.88),(0,.9)],(x,1.35,0),('ferro','metallo'),dolce=3)
        tornio([(.25,.30),(.35,.33),(.35,.46),(.25,.50)],(x,1.35,0),('crema','stoffa'),linea=.6)
    tubo([(-5.2,1.3,.42),(-3.0,1.75,.05),(-.5,1.95,.02),(2.4,1.8,.04),(5.2,1.3,.42)],.075,('crema','stoffa'),linea=.8)

def veliero(q=1,p=TINTE['cielo']):
    with gruppo(scala=q):
        lastra('M0 0H112L92 28H18Z',.95,.015,(0,0,0),('rosso','lucido'),.04); lastra('M-3 -5H115V2H-3Z',1.02,.015,(0,0,.40),('bianco','plastica'),.03,linea=.8)
        tubo([(-.1,0,.4),(-.1,0,3.1)],.055,('cuoio','legno'),dolce=0,linea=.7); lastra('M0 0V-128Q70 -66 74 0Z',.07,.018,(.62,0,.62),('bianco','stoffa'),.015); lastra('M0 0V-104Q-46 -50 -48 0Z',.07,.018,(-.58,0,.62),(p.R,'stoffa'),.015)
        lastra('M0 0L26 8L0 16Z',.04,.014,(.09,0,3.0),('giallo','stoffa'),.008,linea=.7)

def monti(p=TINTE['menta']):
    su=sat(p.t,1.3); giu=mx(p.t,'#ffffff',.70); prato=mx('#55b87c',p.t,.12); roccia=mx('#7488c4',p.t,.22)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.5),20,66,.60),sole=(-8,-5,7),forza=3000,ambiente=.70)
    piano(prato,-8,9); colle(-7,9,7,.9,mx(prato,'#ffffff',.06),4); colle(7.5,10,8,1.2,mx(prato,'#ffffff',.10),4)
    for x,y,r,h,g,t in((-13,42,9,13.5,10,.25),(12.6,46,10.5,17.0,25,.25),(1.0,52,9.5,12.5,5,.40),(4.8,33,6.2,9.6,18,.06),(-5.6,32,6.4,7.8,0,.08),(12.5,30,5.8,7.6,33,0)): montagna(x,y,r,h,mx(roccia,p.t,t),giro=g)
    for x,y,q,k in((-6.3,12,1.55,0),(-4.7,14,1.25,1),(-7.9,13.5,1.9,1),(-3.4,15.5,1.0,0),(6.4,11.5,1.6,0),(8.0,13,2.0,1),(4.9,14,1.2,1),(3.8,15.8,.95,0),(9.8,12.5,1.7,0)): pino(x,y,.25,q,'#2f9a74' if k else '#247f63')
    casa(5.0,8.8,1.55,.95,'#e6a45c','#b9552f',.45,1.05,finestre=2,luce='#ffe59a',porta=True)
    staccionata(-7.4,-2.7,3.7,'#fff6e6'); staccionata(2.9,7.6,3.7,'#fff6e6')
    erba(-6,6,-3.6,2.6,26,mx(prato,'#1f7a55',.30),5,.30); [fiore(x,y,k,q=.8) for x,y,k in((-4.7,2.7,'bianco'),(-4.2,2.2,'rosa'),(4.3,2.7,'bianco'),(4.9,2.1,'giallo'),(-3.4,2.9,'giallo'),(3.6,2.3,'rosa'))]
    with mobile('nuvola1','scorre',32,quanto=10,intero=1): nuvola((-4.6,34,13.6),1.55)
    with mobile('nuvola2','scorre',-40,quanto=9,intero=1): nuvola((8.6,38,11.0),1.7)
    # la funivia che va su e giù
    tubo([(-14,24,8.2),(14,24,13.2)],.05,('ferro','plastica'),dolce=0,linea=0)
    with mobile('cabina','scorre',17,pos=(-1.6,24,10.42),quanto=95,intero=1): tubo([(0,0,0),(0,0,-.55)],.05,('ferro','plastica'),dolce=0,linea=.5); scatola((1.25,.9,1.0),(0,0,-1.55),('rosso','lucido'),.16); scatola((1.0,.08,.42),(0,-.43,-1.12),('#d8f0ff','lucido'),.06,linea=.6)

def pioggia(p=TINTE['cielo']):
    su=mx(p.t,'#5d78a8',.38); giu=mx(p.t,'#ffffff',.42); strada=mx('#7d93bb',p.t,.42)
    fondale(su,giu,aria=(mx(p.t,'#e9f2ff',.45),15,34,.66),sole=(-5,-8,10),forza=2100,luce='#e9f1ff',ambiente=.80)
    # la strada bagnata: riflette
    scatola((26,9.4,.3),(0,-1.4,-.3),(mat(strada,'lucido',rough=.10,coat=1)),.04,linea=.6)
    for x,y,rx,ry in((-3.6,.6,1.5,.42),(2.9,-.7,1.9,.5),(5.2,1.9,1.1,.3)): sfera(1,(x,y,-.02),(mat(mx('#cfe6ff',p.t,.2),'lucido',rough=.03)),scala=(rx,ry,.035),linea=.5)
    pietre(mx('#c3cfe6',p.t,.25),3.35,2,1.5,1.0,.16,.03); scatola((26,.22,.30),(0,3.28,-.1),(mx('#eef3fb',p.t,.1),'opaco'),.05,linea=.7)
    K=['#8fb6e8','#f0a58a','#b9a6ea','#8fd6c0','#f2cf86','#9cc7f2']
    for i,(x,w,h) in enumerate(((-8.2,2.6,4.4),(-5.5,2.3,3.3),(-3.0,2.2,2.7),(-.6,2.1,3.0),(1.8,2.3,3.6),(4.4,2.4,4.6),(7.0,2.5,3.7),(9.6,2.6,4.8))): casa(x,8.6+(i%2)*.4,w,h,mx(K[i%6],p.t,.22),mx(('#6a77b0','#5c6aa3','#7a6fae')[i%3],p.t,.1),0,1,finestre=2,luce='#ffe39a' if i in(1,4,5,7) else None,porta=i%2==0,piani=2)
    lampione(4.25,3.9,3.9,1.05,forza=230); lampione(-5.7,4.0,3.9,.95,forza=130)
    # una panchina con un ombrello giallo appoggiato
    panchina(-4.0,2.55,10,'#c98a4e',1.05)
    with gruppo((-2.92,2.0,1.28),(-10,17,0),scala=.92): tornio([(1.0,-.02),(.98,.05),(.80,.30),(.48,.50),(.10,.58),(0,.60)],m=(mat('giallo','lucido',emis=.25)),lati=10,dolce=3,angolo=24); tubo([(0,0,.55),(0,0,-1.2),(.10,0,-1.36),(.24,0,-1.24)],.04,('cuoio','legno'),linea=.7); cilindro(.035,.16,(0,0,.57),('ferro','metallo'),linea=.5)
    for n,x,y,z,q,t in(('nuvola1',-4.4,20,11.6,2.0,24),('nuvola2',2.6,22,13.6,2.5,-30),('nuvola3',8.8,20,11.2,2.1,27)):
        with mobile(n,'scorre',t,quanto=7,intero=1): nuvola((x,y,z),q,mx('#8ea3cb',p.t,.28))

def campi(p=TINTE['sole']):
    su=sat(p.t,1.3); giu=mx(p.t,'#ffffff',.74); grano=mx('#f4c64a',p.t,.12); verde=mx('#8fcf6a',p.t,.20)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.50),17,52,.58),sole=(-7,-6,9),forza=3000,luce='#ffedcb',ambiente=.70)
    aia=mx('#e6bd84',p.t,.20); piano(aia,-8,2.6); sole_tondo(3.4,60,11.8,2.5,'#fff8d6',1.3); g=random.Random(9)
    for i in range(26): sfera(g.uniform(.05,.12),(g.uniform(-6,6),g.uniform(-4,2.2),0),(mx(aia,'#8a6a4a',.25+.2*g.random()),'opaco'),scala=(1.3,1,.45),linea=0)
    for i in range(30): x,y,a=g.uniform(-6,6),g.uniform(-4,2.2),g.uniform(0,3.1); tubo([(x,y,.01),(x+.26*math.cos(a),y+.26*math.sin(a),.02)],.018,('#f6dc8c','opaco'),dolce=0,linea=0)
    scatola((60,40,.2),(0,22.4,-.2),(verde,'opaco'),0,linea=0)
    for x,y,rx,rz,t in((-14,46,14,4.2,.30),(2,50,13,3.0,.38),(17,46,12,5.2,.30)): colle(x,y,rx,rz,mx('#6fc07a',p.t,t))
    # i filari vanno verso l'orizzonte: si alternano grano e insalata
    for i in range(-11,12):
        x=i*1.28+.2; k=(grano,verde)[i%2]
        if i%2==0: scatola((.86,21,.62),(x,14.2,0),(k,'stoffa'),.26,linea=.7); [cilindro(.03,.34,(x+dx,3.86+dy,.52),(chiaro(grano,.25),'opaco'),smusso=0,linea=.35) for dx,dy in((-.3,.1),(-.1,.0),(.12,.12),(.31,.03))]
        else: [sfera(.33-.004*j,(x,4.2+j*.86,.16),(mx('#4fae62',p.t,.1),'opaco'),scala=(1.1,1,.8),linea=.55) for j in range(16)]
    # la fattoria rossa con il silo
    with gruppo((3.9,17.5,0),(0,0,-14),scala=1.35):
        scatola((3.2,2.4,1.9),(0,0,0),('#f0573f','legno'),.05); lastra([(-180,0),(-128,-74),(0,-118),(128,-74),(180,0)],2.7,.01,(0,0,1.86),('#8d3b30','opaco'),.05,centro=(0,0)); lastra([(-150,0),(-108,-60),(0,-95),(108,-60),(150,0)],2.46,.01,(0,0,1.84),('#f0573f','legno'),.03,centro=(0,0),linea=0)
        scatola((1.25,.1,1.3),(0,-1.2,0),('#fff6ea','legno'),.03); [tubo([(-.55*s,-1.27,.08),(.55*s,-1.27,1.22)],.05,('#f0573f','plastica'),dolce=0,linea=0) for s in(-1,1)]; scatola((.62,.1,.52),(0,-1.24,2.05),('#fff6ea','plastica'),.03,linea=.7)
        cilindro(.72,3.0,(2.5,.2,0),('#dfe7f2','metallo')); sfera(.72,(2.5,.2,3.0),('#f0573f','lucido'),scala=(1,1,.7)); [tornio([(.725,z),(.745,z+.03),(.725,z+.06)],(2.5,.2,0),('#aebbd0','metallo'),linea=0) for z in(.7,1.4,2.1)]
    # il mulino a vento: le pale girano
    with gruppo((-4.5,12.0,0)): cilindro(1.05,4.3,(0,0,0),('#fff6e6','opaco'),r2=.68,smusso=.04); sfera(.76,(0,0,4.3),('corallo','lucido'),scala=(1,1,.75)); scatola((.52,.1,.92),(0,-1.02,0),('cuoio','legno'),.1); [scatola((.34,.1,.42),(.05*s,-.93+.05*i,1.75+1.15*i),('#bfe3ff','lucido'),.06) for i,s in((0,1),(1,-1))]
    with mobile('pale','gira',22,pos=(-4.5,10.75,4.35)):
        for a in range(4):
            with gruppo((0,0,0),(0,a*90+18,0)): scatola((.12,.08,2.6),(0,0,0),('cuoio','legno'),.03,linea=.7); scatola((.60,.05,1.85),(.28,.02,.62),('#fff6e6','stoffa'),.03); [scatola((.62,.07,.05),(.28,-.02,.82+j*.42),('cuoio','legno'),.01,linea=0) for j in range(4)]
        cilindro(.20,.34,(0,.10,0),('giallo','oro'),rot=(90,0,0))
    staccionata(-8,-2.6,3.1,'#fff6e6'); staccionata(2.7,8,3.1,'#fff6e6'); balla(5.2,2.2,0,.62,giro=-24); balla(-5.35,2.3,0,.55,giro=20)
    with mobile('nuvola1','scorre',34,quanto=10,intero=1): nuvola((1.8,40,15.2),1.9)
    with mobile('nuvola2','scorre',-42,quanto=9,intero=1): nuvola((9.4,42,17.2),1.6)
