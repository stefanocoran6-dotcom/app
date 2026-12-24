# I pezzi che tornano in tanti luoghi: terreni, alberi, monti, case, arredi. E le tinte dell'app, le stesse di citta.js
from studio import *
import studio
import random
def _t(t,A,D,R,c=None,o='#ffda48',notte=False): return type('Tinta',(),dict(t=t,A=A,D=D,R=R,c=c or A,o=o,notte=notte))
TINTE=dict(menta=_t('#96e9cb','#8fdcff','#5cb6ee','#ff8d59'),cielo=_t('#a5d8ff','#ffe08a','#f0b94a','#ff7d7d'),sole=_t('#ffe08a','#a5d2ff','#6fb0f2','#ff8357'),lavanda=_t('#d6c6ff','#fff3cd','#f0d99a','#a88beb'),
  pesca=_t('#ffcfae','#c6f0df','#85d6b6','#ff7d62'),rosa=_t('#ffc4d6','#d6c6ff','#ab93ec','#ef5f8b'),acqua=_t('#a6ecec','#ffd3bd','#f5a884','#3fb3b8'),sabbia=_t('#f6e0b4','#ffb79a','#ee8a63','#4fb99a'),
  erba=_t('#c6ec9c','#fff3cd','#eccf8d','#5fb158'),ghiaccio=_t('#d3ecfb','#b9c9ff','#8d9ff0','#4d8fe0'),mattone=_t('#ffb9a3','#fff0dc','#efc9a0','#c9553f'),lilla=_t('#eec6f6','#b9efff','#74cbe8','#b765d2'),
  notte=_t('#2a2f6d','#8fa6ff','#6278dd','#ff8d6b',notte=True),viola=_t('#44246f','#ff9fd2','#dc68a8','#ffc24a',notte=True),bosco=_t('#1d4b46','#ffd98a','#e2ab4e','#ff7d62',notte=True),abisso=_t('#123f63','#ffd34f','#e9a52c','#ff7d7d',notte=True),vino=_t('#5d2140','#ffc9a8','#ec9a72','#ffda48',notte=True))
mx=mescola
def sat(k,q=1.25):
    """lo stesso colore, più vivo"""
    c=[int(PAL.get(k,k).lstrip('#')[i:i+2],16) for i in(0,2,4)]; g=c[0]*.3+c[1]*.59+c[2]*.11
    return '#'+''.join('%02x'%max(0,min(255,round(g+(v-g)*q))) for v in c)

# ---- terreni
def piano(k,y0=-7,y1=3.2,tipo='opaco',z=0,x=26): return scatola((x,y1-y0,.3),(0,(y0+y1)/2,z-.3),(k,tipo),.12,linea=.8)
def colle(x,y,rx,rz,k,ry=3,linea=.8): return sfera(1,(x,y,-.2),(k,'opaco'),scala=(rx,ry,rz),linea=linea)
def acqua(k,y0=2,y1=60,z=-1.0): return scatola((110,y1-y0,.1),(0,(y0+y1)/2,z),(mat(k,'lucido',rough=.30,coat=.25,coatr=.12,emis=.22)),0,linea=0)
def scia(x,y0,y1,z,k='#fff3c0',n=11,largo=1.5,seme=2):
    """il riflesso del sole sull'acqua: strisce chiare sempre più larghe verso di te"""
    g=random.Random(seme)
    for i in range(n): t=i/(n-1); y=y1+(y0-y1)*t**.6; sfera(1,(x+g.uniform(-.5,.5)*largo*(1-t*.2),y,z),(mat(k,'luce',forza=1.25)),scala=((.35+g.random()*.65)*largo*(1.25-.5*t),.16+.34*(y/y1),.02),linea=0)
def assi(k='#d9954c',k2='#c98540',y0=-5.5,file=8,passo=.95,z=0):
    for j in range(file): scatola((26,passo*.97,.16),(0,y0+j*passo+passo/2,z-.16),(k if j%2 else k2,'legno'),.05,linea=.7)
def pietre(k,y0=-6,file=7,w=1.9,d=1.35,z=0,varia=.06,seme=2):
    """un lastricato di pietre tonde agli angoli"""
    g=random.Random(seme)
    for j in range(file):
        for i in range(-8,9): scatola((w*.96,d*.95,.2),(i*w+(j%2)*w/2,y0+j*d+d/2,z-.2),(mx(k,'#ffffff' if g.random()>.5 else '#4a3a5a',g.random()*varia*2),'opaco'),.09,linea=.55)
def erba(x0,x1,y0,y1,n,k,seme=1,alto=.22):
    g=random.Random(seme)
    for i in range(n):
        x,y=g.uniform(x0,x1),g.uniform(y0,y1)
        for a in(-.5,0,.5): tubo([(x,y,-.03),(x+a*alto*.8,y,alto*(1-.25*abs(a)))],.035,(k,'opaco'),dolce=0,raggi=[1,.25],linea=0)
def fiore(x,y,k,z=0,q=1,gambo='foglia'):
    with gruppo((x,y,z),scala=q):
        tubo([(0,0,0),(.03,0,.42)],.028,(gambo,'opaco'),linea=.4)
        for a in range(5): sfera(.085,(.03+.10*math.cos(a/5*math.tau),-.02,.45+.10*math.sin(a/5*math.tau)),(k,'opaco'),scala=(1,.5,1),linea=.4)
        sfera(.065,(.03,-.07,.45),('giallo','opaco'),linea=0)

# ---- alberi e monti
def alberello(x,y,z=0,q=1,k='foglia'):
    with gruppo((x,y,z),scala=q): cilindro(.10,.7,(0,0,0),('cuoio','legno'),smusso=.02,linea=.6); sfera(.55,(0,0,1.05),(k,'opaco'),scala=(1,1,1.1),linea=.8); sfera(.34,(.36,-.2,.82),(chiaro(k,.15),'opaco'),linea=.6)
def pino(x,y,z=0,q=1,k='bosco',neve=0):
    with gruppo((x,y,z),scala=q):
        cilindro(.13,.4,(0,0,0),('cuoio','legno'),smusso=.02,linea=.6)
        for i,(r,h,b) in enumerate(((.74,.95,.28),(.58,.85,.78),(.40,.75,1.26))):
            cilindro(r,h,(0,0,b),(chiaro(k,.07*i),'opaco'),r2=.05,smusso=.07,lati=28,linea=.8)
            if neve: cilindro(r*.62,h*.55,(0,0,b+h*.47),('#f4faff','opaco'),r2=.05,smusso=.05,lati=28,linea=0)
def _neve(r,h,q,k,linea,seme):
    """il cappuccio di neve che cola lungo i canaloni"""
    g=random.Random(int(seme)+7); N=72; F=[(g.uniform(.5,1),g.uniform(0,6.28)) for _ in range(3)]; R=lambda z:r+(r*.07-r)*z/h
    giu=[q*h-h*(.055+.05*sum(a*math.sin(n*i/N*math.tau+f) for (a,f),n in zip(F,(5,8,3)))) for i in range(N)]; me=bpy.data.meshes.new('neve'); bm=bmesh.new(); anelli=[]
    for t in(-1,0,.04,.12,.3,.5,.7,.86,.95,.99):
        A=[]
        for i in range(N): z=giu[i]+(h*1.012-giu[i])*max(0,t); q2=(R(min(z,h))*(1.0 if t<0 else 1.045 if t<.02 else 1.075)+r*.012)*(1 if t<.9 else (1-t)*8+.18); A.append(bm.verts.new((q2*math.cos(i/N*math.tau),q2*math.sin(i/N*math.tau),z)))
        anelli.append(A)
    for A,B in zip(anelli,anelli[1:]):
        for i in range(N): bm.faces.new((A[i],A[(i+1)%N],B[(i+1)%N],B[i]))
    bm.faces.new(anelli[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return studio._metti(bpy.data.objects.new('neve',me),(0,0,0),(0,0,0),(k,'opaco'),linea,0,0,angolo=180)
def montagna(x,y,r,h,k,neve='#f7fbff',lati=9,giro=0,linea=1,quota=.62):
    with gruppo((x,y,-.4),(0,0,giro)):
        cilindro(r,h,(0,0,0),(k,'opaco'),r2=r*.07,smusso=r*.05,lati=lati,linea=linea)
        if neve:
            _neve(r,h,quota,neve,linea,giro)

# ---- case e arredi
def staccionata(x0,x1,y,k='#f7f1e4',passo=.62,alto=.75):
    n=int((x1-x0)/passo)
    for i in range(n+1): x=x0+i*passo; lastra('M0 0V-52L9 -66L18 -52V0Z',.10,alto/66,(x,y,0),(k,'legno'),.015,linea=.6)
    for z in(.22,.50): scatola((x1-x0+.3,.07,.10),((x0+x1)/2,y+.08,z),(k,'legno'),.03,linea=.5)
def casa(x,y,w,h,k,tetto='corallo',z=0,q=1,finestre=2,luce=None,porta=True,camino=True,d=1.6,piani=1):
    """una casetta di fronte: muro, tetto a due falde, finestre"""
    with gruppo((x,y,z),scala=q):
        scatola((w,d,h),(0,0,0),(k,'opaco'),.05); t=w*.5+.16; lastra([(-t*100,0),(t*100,0),(0,-w*46)],d+.3,.01,(0,0,h-.02),(tetto,'opaco'),.05,centro=(0,0))
        vetro=(mat(luce,'luce',forza=1.7)) if luce else ('#cfeaff','lucido')
        for p in range(piani):
            for i in range(finestre):
                fx=(i-(finestre-1)/2)*w/finestre*.86; fz=h*(p+.5)/piani+(.02 if piani>1 else .0)
                if porta and p==0 and finestre==1: continue
                scatola((w*.24/max(1,finestre-1)+.10,.08,h*.30/piani+.08),(fx,-d/2-.01,fz-.05),('bianco','plastica'),.03,linea=.6); scatola((w*.24/max(1,finestre-1),.08,h*.30/piani),(fx,-d/2-.04,fz),vetro,.02,linea=0)
        if porta: scatola((w*.20,.10,h*.42/piani),(0,-d/2-.02,0),(scuro(tetto,.25),'legno'),.03,linea=.7)
        if camino: scatola((.22,.22,.55),(w*.26,.1,h+w*.18),(scuro(k,.12),'opaco'),.03,linea=.7)
def lampione(x,y,alto=3.6,q=1,acceso=True,k='ferro',forza=170):
    with gruppo((x,y,0),scala=q):
        cilindro(.26,.16,(0,0,0),(k,'plastica'),smusso=.05); cilindro(.17,.22,(0,0,.14),(k,'plastica'),r2=.09); cilindro(.07,alto-.3,(0,0,.3),(k,'plastica'),smusso=0)
        cilindro(.17,.10,(0,0,alto-.05),(k,'plastica')); cilindro(.17,.50,(0,0,alto+.05),(mat('#ffe39a','luce',forza=2.3) if acceso else ('#eaf6ff','lucido')),r2=.27,linea=.8); cilindro(.33,.24,(0,0,alto+.55),(k,'plastica'),r2=.08); sfera(.07,(0,0,alto+.83),(k,'plastica'),linea=.6)
        if acceso: lampada((0,-.7,alto+.2),forza,'#ffd58a',.3)
        punto('lume',(0,-.3,alto+.3))
def panchina(x,y,giro=0,k='#d9954c',q=1):
    with gruppo((x,y,0),(0,0,giro),scala=q):
        for i in range(3): scatola((1.9,.17,.08),(0,-.22+i*.2,.46),(k,'legno'),.03,linea=.6)
        for i in range(2): scatola((1.9,.07,.17),(0,.30+.05*i,.66+i*.22),(k,'legno'),.03,linea=.6)
        for s in(-.75,.75): tubo([(s,-.28,0),(s,-.28,.44),(s,.26,.46),(s,.36,1.02)],.05,('ferro','plastica'),dolce=0,linea=.6); tubo([(s,.24,.46),(s,.30,0)],.05,('ferro','plastica'),dolce=0,linea=.6)
def balla(x,y,z=0,r=.55,k='#f2c95c',giro=0):
    with gruppo((x,y,z),(0,0,giro)): cilindro(r,1.0,(0,.5,r),(k,'stoffa'),rot=(90,0,0),smusso=.06); [cilindro(r*q,.03,(0,-.505,r),(scuro(k,.12+.05*i),'stoffa'),rot=(90,0,0),smusso=.01,linea=0) for i,q in enumerate((.74,.48,.24))]
def sole_tondo(x,y,z,r=1.2,k='#fff0a6',forza=1.5):
    for i,q in enumerate((1.95,1.5,1.22)): cilindro(r*q,.02,(x,y+.6-.1*i,z),(mat(k,'alone',velo=.16+.05*i,forza=1.1)),rot=(90,0,0),linea=0,smusso=0)
    cilindro(r,.1,(x,y,z),(mat(k,'luce',forza=forza)),rot=(90,0,0),linea=0)
def gabbiano(x,y,z,q=1): lastra('M-40 0Q-26 -26 0 -4Q26 -26 40 0Q24 -12 0 6Q-24 -12 -40 0Z',.05,.012*q,(x,y,z),('bianco','opaco'),.01,centro=(0,0),linea=.6)
