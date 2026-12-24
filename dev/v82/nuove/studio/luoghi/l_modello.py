# I primi luoghi: fanno da modello agli altri. Quadro quadrato, 10 unità di larghezza a y=0, pavimento a z=0.
from pezzi import *


def tavole(k1='legno',k2='#d68a3a',y0=-6,y1=5.2,x0=-9,x1=9,passo=1.5,tipo='legno'):
    """un pavimento di assi che va verso il fondo"""
    n=int((x1-x0)/passo); g=random.Random(4)
    for i in range(n): scatola((passo*.985,y1-y0,.12),(x0+passo*(i+.5),(y0+y1)/2,-.12),(k1 if (i*7)%3 else k2,tipo),.03,linea=.5)

def barattolo(x,y,z,k,r=.42,h=.95,pieno=.7):
    with gruppo((x,y,z)):
        cilindro(r,h,(0,0,0),(chiaro(PAL.get(k,k),.62),'lucido'),smusso=.09,linea=.9); cilindro(r*1.012,h*pieno,(0,0,.02),(k,'lucido'),smusso=.09,linea=0)
        cilindro(r*.92,.18,(0,0,h-.02),('legnos','legno'),smusso=.04,linea=.9); scatola((r*1.05,.04,h*.32),(0,-r*1.0,h*.28),('carta','carta'),.03,linea=.4)

def bottega():
    fondale('#ffe3b0','#ffd08a',aria=('#ffe2ae',15,30,.42),sole=(-6,-8,9),forza=2750,ambiente=.92)
    tavole('#e2a052','#d28d3e')
    scatola((26,.3,14),(0,5.4,-.1),('#ffdf9f','opaco'),0,linea=0)
    # zoccolo di legno a pannelli
    for i in range(-7,8): scatola((1.52,.16,1.9),(i*1.6,5.2,0),('#e8a656','legno'),.06,linea=.6); scatola((1.12,.10,1.35),(i*1.6,5.08,.27),('#d9923f','legno'),.05,linea=.4)
    scatola((26,.34,.20),(0,5.12,1.9),('#c97f33','legno'),.05,linea=.7)
    # mensole con i barattoli: a destra piena, a sinistra poche cose basse
    for z,x0,x1 in((3.55,-6.4,-1.8),(3.55,.9,6.8),(5.75,-6.4,6.8),(7.9,-6.4,6.8)):
        scatola((x1-x0,1.0,.17),((x0+x1)/2,4.75,z),('#c97f33','legno'),.05,linea=.8)
        for x in(x0+.5,x1-.5): lastra('M0 0H60Q58 40 0 60Z',.12,.010,(x,4.75,z-.3),('#a8622a','legno'),.02,rot=(0,0,90),linea=.6)
    C=['menta','pesca','giallo','cielo','lilla','rosa','smeraldo','corallo']
    g=random.Random(7)
    for z,xs in((3.72,(1.5,2.55,3.6,4.65,5.7)),(3.72,(-5.7,-4.7)),(5.92,(-5.8,-4.8,-3.8,.6,1.7,2.8,3.9,5.0,6.1)),(8.07,(-5.6,-4.4,-3.2,-2.0,-.8,.4,1.6,2.8,4.0,5.2,6.4))):
        for i,x in enumerate(xs): barattolo(x,4.62,z,C[(i*3+int(z))%8],r=.40,h=.82+.22*g.random(),pieno=.35+.5*g.random())
    # casse di frutta a destra, sacco e pianta a sinistra
    with gruppo((4.15,2.5,0),(0,0,-10)):
        for k,(z,c) in enumerate(((0,'rosso'),(.95,'arancio'))):
            with gruppo((0.1*k,.1,z)):
                scatola((1.9,1.3,.85),(0,0,0),('#d9923f','legno'),.05); [scatola((1.94,.08,.20),(0,-.64,.10+j*.29),('#eab268','legno'),.03,linea=.5) for j in range(3)]
        for i in range(12): sfera(.24,(-.7+(i%6)*.29,-.38+.42*(i//6),1.88+.06*((i*5)%3)),('arancio','lucido'),linea=.6)
    with gruppo((-4.35,2.7,0)):
        tornio([(0,0),(.55,0),(.62,.10),(.74,.95),(.80,1.0),(.80,1.14),(.70,1.14),(.66,1.0),(0,.98)],m=('corallo','opaco'),angolo=40)
        for a in range(9):
            t=math.radians(a*40); q=.62+.2*(a%3); tubo([(0,0,1.0),(q*.5*math.cos(t),q*.5*math.sin(t),1.75+.2*(a%2)),(q*1.35*math.cos(t),q*1.35*math.sin(t),1.75+.35*(a%3))],.17,('foglia' if a%2 else 'prato','opaco'),raggi=[.3,1,.9,.12],linea=.7)
    # lampada appesa
    with gruppo((3.3,1.4,6.4)):
        tubo([(0,0,.7),(0,0,6)],.035,('ferro','plastica'),dolce=0,linea=.3); tornio([(.08,.75),(.16,.7),(.55,.28),(.95,.0),(.90,-.02),(.5,.2),(0,.5)],m=('smeraldo','lucido'),angolo=60); sfera(.26,(0,0,.06),('#fff1b8','luce'),linea=0)
    lampada((3.3,.6,5.9),240,r=.5)

def ingranaggio(r,n,sp=.45,k='smeraldo',pos=(0,0,0),giro=0,raggi=6,foro=.62,tipo='plastica',linea=1):
    P=[]
    for i in range(n):
        for a,q in((0,1),(.26,1),(.40,.84),(.86,.84)): t=(i+a)/n*math.tau; P.append((r*q*math.cos(t)*100,r*q*math.sin(t)*100))
    F=[[(r*foro*100*math.cos(a/40*math.tau),r*foro*100*math.sin(a/40*math.tau)) for a in range(40)][::-1]]
    with gruppo(pos,(0,giro,0)):
        lastra([P]+F,sp,.01,(0,0,0),(k,tipo),.04,centro=(0,0),linea=linea)
        for i in range(raggi):
            with gruppo((0,0,0),(0,i*360/raggi,0)): scatola((r*.17,sp*.6,r*foro*1.05),(0,0,0),(k,tipo),.04,linea=.6*linea)
        cilindro(r*.25,sp*1.35,(0,sp*.68,0),(scuro(PAL.get(k,k),.12),tipo),rot=(90,0,0),smusso=.05,linea=.9*linea); cilindro(r*.11,sp*1.6,(0,sp*.8,0),('#ffd02e','oro'),rot=(90,0,0),smusso=.03,linea=.8*linea)

def torre():
    fondale('#b9f5dc','#7fe0ba',aria=('#a5efd2',15.5,27,.55),sole=(6,-7,10),forza=2700,ambiente=.88)
    for i in range(-7,8):
        for j in range(8): scatola((1.94,1.42,.14),(i*2+(j%2),-5+j*1.5,-.14),('#74dcb7' if (i+j)%2 else '#68d3ac','opaco'),.04,linea=.45)
    scatola((26,.3,14),(0,6.4,-.1),('#a9f0d3','opaco'),0,linea=0)
    # la parete di mattoni chiari, appena accennata
    g=random.Random(3)
    for i in range(38): x,z=-6.6+g.randrange(12)*1.2,.9+g.randrange(13)*.62; scatola((1.08,.12,.50),(x+(.6 if int(z/.62)%2 else 0),6.24,z),('#98e8c7','opaco'),.05,linea=.3)
    # il quadrante visto da dentro, con la luce del giorno
    with gruppo((3.75,5.9,6.9)):
        cilindro(2.55,.28,(0,.1,0),('#f7fffb','luce'),rot=(90,0,0),linea=0,smusso=.02) if False else None
        cilindro(2.3,.12,(0,.1,0),(mat('#effff7','luce',forza=1.25)),rot=(90,0,0),linea=0,smusso=.02)
        tubo([(2.4*math.cos(a/64*math.tau),-.05,2.4*math.sin(a/64*math.tau)) for a in range(64)],.24,('smeraldo','lucido'),dolce=0,chiuso=True)
        for i in range(12):
            with gruppo((0,-.12,0),(0,i*30,0)): scatola((.16 if i%3 else .24,.10,.32 if i%3 else .5),(0,0,1.60 if i%3 else 1.45),('bosco','plastica'),.04,linea=.4)
        with gruppo((0,-.22,0),(0,-38,0)): scatola((.17,.08,1.72),(0,0,-.3),('bosco','lucido'),.05,linea=.7)
        with gruppo((0,-.30,0),(0,64,0)): scatola((.22,.08,1.18),(0,0,-.25),('bosco','lucido'),.05,linea=.7)
        cilindro(.26,.2,(0,-.25,0),('#ffd02e','oro'),rot=(90,0,0))
    # gli ingranaggi girano davvero: ognuno è uno strato. A destra, a sinistra bassi, mai dietro al titolo
    for n,r,d,sp,k,pos,g,rg,tp,t in(('a',1.9,14,.55,'#4fd0a3',(4.75,3.6,2.05),8,6,'plastica',44),('b',1.15,10,.5,'giallo',(2.42,3.9,2.95),4,5,'lucido',-31.4),('c',2.1,15,.55,'#4fd0a3',(-4.7,4.1,1.35),0,6,'plastica',-52),('d',.95,9,.45,'pesca',(-2.32,4.4,1.45),14,4,'lucido',31.2),('e',1.5,12,.5,'#6bdcb4',(-4.9,5.2,7.2),5,6,'plastica',60),('f',.9,9,.45,'cielo',(-2.72,5.3,8.1),9,4,'plastica',-45)):
        with mobile(n,'gira',t,pos=pos): ingranaggio(r,d,sp,k,(0,0,0),g,raggi=rg,tipo=tp)
    with mobile('pendolo','dondola',3.2,pos=(.35,4.8,10.2),quanto=7): tubo([(0,0,0),(0,0,-4.6)],.07,('#ffd02e','oro'),dolce=0,linea=.7); cilindro(.62,.22,(0,.1,-5.0),('#ffd02e','oro'),rot=(90,0,0),smusso=.06)

def colle(x,y,rx,rz,k,ry=3): sfera(1,(x,y,-.2),(k,'opaco'),scala=(rx,ry,rz),linea=.8)
def alberello(x,y,z=0,q=1,k='foglia'):
    with gruppo((x,y,z),scala=q): cilindro(.10,.7,(0,0,0),('cuoio','legno'),smusso=.02,linea=.6); sfera(.55,(0,0,1.05),(k,'opaco'),scala=(1,1,1.1),linea=.8); sfera(.34,(.36,-.2,.82),(chiaro(PAL.get(k,k),.15),'opaco'),linea=.6)
def pontile(k='#d9954c',k2='#c98540',y1=1.7):
    for i in range(-7,8): scatola((1.18,1.1,.14),(i*1.2,-.0,-.14),(k,'legno'),.03) if False else None
    for j in range(8): scatola((26,.92,.16),(0,-5.0+j*.95,-.16),(k if j%2 else k2,'legno'),.05,linea=.7)
    for x in(-5.6,5.6): cilindro(.22,1.05,(x,y1+.1,-.2),('legnos','legno'),smusso=.05); cilindro(.27,.14,(x,y1+.1,.80),('crema','plastica'),smusso=.04,linea=.7); tornio([(.23,.42),(.31,.45),(.31,.60),(.23,.63)],(x,y1+.1,0),('crema','stoffa'),linea=.5)

def ponte():
    fondale('#a9dcff','#eefaff',aria=('#d4f0ff',17,42,.55),sole=(-6,-7,10),forza=3000,ambiente=.72)
    pontile()
    scatola((60,34,.1),(0,20,-1.0),('#5fb4f7','lucido'),0,linea=0)
    colle(-6.5,24,9,4.6,'#8fdcb4'); colle(5,27,11,6.2,'#7fd3a8'); colle(12,23,7,3.6,'#93e0ba'); colle(-13,22,7,3.4,'#7fd3a8')
    for x,y,q in((-6.8,17,1.5),(-5.2,18,1.15),(-8.3,18,1.8),(8.0,18.0,1.6),(9.3,17,1.2)): alberello(x,y,.6,q,'foglia' if q>1.3 else 'prato')
    # il ponte: due archi, parapetto corallo, spalle di pietra
    with gruppo((0,9.6,-.9)):
        Z=lambda x:2.55*math.cos(x/7.4*math.pi/2)+.55
        N=40; X=[-9+18*i/N for i in range(N+1)]; su=[(x*100,-(Z(max(-7.4,min(7.4,x)))+.30)*100) for x in X]
        lastra(su+[(900,150),(620,150)]+[(620-i*(1240/24)/1.0,-(max(0,2.35*math.cos((620-i*(1240/24))/620*math.pi/2)))*100+0) for i in range(25)]+[(-620,150),(-900,150)],1.5,.01,(0,0,0),('#ffdf9a','opaco'),.05,centro=(0,0))
        for s in(-.8,.8):
            for dz,r in((1.15,.085),(.72,.055)): tubo([(x,s,Z(max(-7.4,min(7.4,x)))+dz) for x in X],r,('corallo','lucido'),dolce=0,linea=.8)
            for i in range(17): x=-8+i; z=Z(max(-7.4,min(7.4,x))); tubo([(x,s,z+.25),(x,s,z+1.15)],.062,('corallo','lucido'),dolce=0,linea=.6)
        for i in range(-4,5):
            z=Z(i*1.5); scatola((.62,.1,.24),(i*1.5+.2*(i%2),-.80,z-.22),('#f3c777','opaco'),.05,linea=.35)
    with mobile('onda1','scorre',5.5,quanto=1.6): onde(5.2,-.98,'#4aa3f0',.30,1.7,-11,11)
    with mobile('onda2','scorre',-4.2,quanto=1.9): onde(3.3,-.92,'#2f8be0',.30,1.5,-10,10,fase=1.4)
    with mobile('barca','galleggia',2.6,pos=(3.7,7.0,-.62),quanto=3,intero=1):
        lastra('M0 0H100L84 26H16Z',.8,.013,(0,0,0),('corallo','lucido'),.03); tubo([(0,0,.3),(0,0,2.0)],.045,('cuoio','legno'),dolce=0,linea=.6); lastra('M0 0V-92Q44 -50 48 0Z',.06,.017,(.42,0,.42),('bianco','stoffa'),.01); lastra('M0 0V-70Q-30 -36 -32 0Z',.06,.017,(-.30,0,.42),('giallo','stoffa'),.01)
    with mobile('nuvola1','scorre',26,quanto=9,intero=1): nuvola((-3.4,24,12.2),1.25)
    with mobile('nuvola2','scorre',-34,quanto=8,intero=1): nuvola((4.6,26,14.2),1.5)
    cilindro(1.25,.1,(7.2,40,12.8),(mat('#fff0a6','luce',forza=1.5)),rot=(90,0,0),linea=0)

def faro():
    fondale('#141a48','#6f62c8',aria=('#5a53b0',18,44,.42),sole=(-5,-7,9),forza=1100,luce='#c9d4ff',controluce='#9fb0ff',ambiente=.55,notte=True)
    pontile('#6d63b8','#5f56a8')
    g=random.Random(11)
    for i in range(90): r=g.choice((.028,.036,.05)); sfera(r,(g.uniform(-13,13),38,g.uniform(3.5,21)),(mat('#fff6d8','luce',forza=g.choice((.9,1.4,2.2)))),linea=0)
    # la luna
    with gruppo((-6.2,36,13.6)): sfera(1.35,(0,0,0),(mat('#fff3c4','luce',forza=1.25)),linea=0); [sfera(r,(x,-1.25,z),(mat('#f3dfa0','luce',forza=1.15)),scala=(1,.25,1),linea=0) for x,z,r in((-.4,.3,.28),(.35,-.25,.2),(.1,.62,.14))]
    scatola((80,34,.1),(0,20,-1.1),('#2b3590','lucido'),0,linea=0)
    # scogli e faro
    with gruppo((3.95,8.4,-.95),scala=.78):
        for x,y,r,z in((0,0,1.9,.55),(1.7,.3,1.35,.45),(-1.75,.2,1.15,.35),(.6,-1.2,1.0,.30),(-.9,-1.0,.85,.28)): sfera(r,(x,y,0),('#6a63a6','opaco'),scala=(1,.8,z/ r*1.35),linea=.9)
        with gruppo((0,0,.7)):
            H=6.2; R=lambda z:1.05-.34*z/H
            for i in range(5): z0,z1=H*i/5,H*(i+1)/5; cilindro(R(z0),z1-z0,(0,0,z0),('#fff7ea' if i%2 else 'rosso','lucido'),r2=R(z1),smusso=.005,linea=1)
            cilindro(.98,.16,(0,0,H),('notte','plastica')); cilindro(.52,.95,(0,0,H+.16),(mat('#ffe88a','luce',forza=2.6)),linea=.9); [tubo([(.60*math.cos(a),.60*math.sin(a),H+.16),(.60*math.cos(a),.60*math.sin(a),H+1.1)],.035,('notte','plastica'),dolce=0,linea=0) for a in[k*math.tau/8 for k in range(8)]]
            tubo([(.94*math.cos(a/24*math.tau),.94*math.sin(a/24*math.tau),H+.55) for a in range(24)],.035,('notte','plastica'),dolce=0,chiuso=True,linea=.3); [tubo([(.94*math.cos(a),.94*math.sin(a),H+.1),(.94*math.cos(a),.94*math.sin(a),H+.55)],.028,('notte','plastica'),dolce=0,linea=0) for a in[k*math.tau/12 for k in range(12)]]
            cilindro(.76,.62,(0,0,H+1.1),('rosso','lucido'),r2=.10,smusso=.04); sfera(.15,(0,0,H+1.80),('giallo','oro'))
            for z,x in((1.0,-.25),(3.4,.15)): scatola((.30,.10,.42),(x,-R(z)*.97,z),(mat('#ffd97a','luce',forza=1.8)),.06,linea=.7)
            punto('lampada',(0,-.5,H+.62)); lampada((0,-1.4,H+.6),260,'#ffe39a',.4)
    for i,(y,z,k,t) in enumerate(((13,-1.0,'#3a46ad',7),(6.0,-1.0,'#323d9e',-5.5),(3.4,-.95,'#28318a',4.4))):
        with mobile(f'onda{i+1}','scorre',t,quanto=1.8): onde(y,z,k,.34,1.8,-13,13,fase=i*1.3)
    # una lanterna accesa sul pontile, a sinistra
    with gruppo((-4.45,.95,0)):
        scatola((.62,.62,.12),(0,0,0),('notte','plastica'),.03); scatola((.46,.46,.62),(0,0,.12),(mat('#ffd76a','luce',forza=2.4)),.05,linea=.8); [tubo([(a*.25,b*.25,.1),(a*.25,b*.25,.76)],.035,('notte','plastica'),dolce=0,linea=.5) for a in(-1,1) for b in(-1,1)]; cilindro(.42,.26,(0,0,.74),('notte','plastica'),r2=.12); tubo([(-.13,0,1.0),(0,0,1.22),(.13,0,1.0)],.03,('notte','plastica'),linea=.5)
    lampada((-4.3,.2,.7),90,'#ffc65a',.25)
