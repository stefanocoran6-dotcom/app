# I mattoni dei palazzi della città: finestre, porte, tetti, tende, insegne, bandiere, marciapiede.
# Un palazzo è un giocattolo da collezione: poggia sul suo marciapiede tondo, sta girato di tre quarti, è alto fra 2 e 3,4 unità.
from studio import *
import random
ORO=('#ffd02e','oro'); ARGENTO=('#dfe7f2','argento'); VETRO=('#8fd3ff','lucido'); ACCESA=('#ffe27a','lucido')

def marciapiede(w,d,k='#e9edf5',k2='#cfd8e6',tondo=.22):
    """la base di ogni palazzo: una lastra di pietra chiara con lo scalino. Il palazzo comincia a z=.13"""
    scatola((w+.16,d+.16,.07),(0,0,0),(k2,'opaco'),tondo); scatola((w,d,.08),(0,0,.06),(k,'opaco'),tondo)
def finestra(x,z,w=.3,h=.36,y=0,vetro=ACCESA,cornice='bianco',croce=True,davanzale=True,arco=False,persiane=None):
    """una finestra sulla facciata che sta a profondità y. x è il centro, z la base"""
    s=.05
    if arco:
        A=lambda w,h:f'M{-w*50} 0V{-(h-w/2)*100}A{w*50} {w*50} 0 0 1 {w*50} {-(h-w/2)*100}V0Z'
        lastra(A(w+.1,h+.07),.07,.01,(x,y-.02,z-.03),(cornice,'opaco'),.015,centro=(0,0),linea=.6); lastra(A(w,h),.05,.01,(x,y-.05,z),vetro,.01,centro=(0,0),linea=.4)
    else: scatola((w+.1,.07,h+.1),(x,y-.02,z-.05),(cornice,'opaco'),.03,linea=.6); scatola((w,.05,h),(x,y-.05,z),vetro,.015,linea=.4)
    if croce: scatola((.035,.03,h*.98),(x,y-.075,z),(cornice,'opaco'),.01,linea=0); scatola((w,.03,.035),(x,y-.075,z+h*.5),(cornice,'opaco'),.01,linea=0)
    if davanzale: scatola((w+.2,.14,.055),(x,y-.06,z-.09),(cornice,'opaco'),.02,linea=.6)
    if persiane:
        for q in(-1,1): scatola((w*.48,.05,h+.08),(x+q*(w*.76+.05),y-.03,z-.04),(persiane,'legno'),.02,linea=.6)
def porta(x,z,w=.42,h=.72,y=0,k='#b9622f',cornice='bianco',arco=True,pomo=True,vetrata=False,gradino=True):
    A=(lambda w,h:f'M{-w*50} 0V{-(h-w/2)*100}A{w*50} {w*50} 0 0 1 {w*50} {-(h-w/2)*100}V0Z') if arco else (lambda w,h:f'M{-w*50} 0V{-h*100}H{w*50}V0Z')
    lastra(A(w+.14,h+.08),.09,.01,(x,y-.02,z),(cornice,'opaco'),.02,centro=(0,0),linea=.7); lastra(A(w,h),.06,.01,(x,y-.06,z),(k,'lucido'),.015,centro=(0,0),linea=.5)
    if vetrata: scatola((w*.62,.03,h*.34),(x,y-.09,z+h*.42),VETRO,.03,linea=.4)
    else:
        for q in(-1,1): scatola((w*.3,.025,h*.30),(x+q*w*.2,y-.09,z+h*.10),(scuro(k,.16),'lucido'),.02,linea=0)
    if pomo: sfera(.045,(x+w*.32,y-.11,z+h*.44),ORO,linea=.4)
    if gradino: scatola((w+.26,.24,.07),(x,y-.13,z-.06),('#dfe5ef','opaco'),.03,linea=.7)
def falde(w,d,h,z,k,sporge=.18,spesso=.11,file=5,y=0,x=0,timpano=None):
    """un tetto a due falde con il timpano verso di te; le tegole sono file di gradini lucidi"""
    if timpano: lastra(f'M{-w*50} 0L0 {-h*100}L{w*50} 0Z',d*.96,.01,(x,y,z),(timpano,'opaco'),.02,centro=(0,0),linea=.7)
    a=math.atan2(h,w/2); L=math.hypot(h,w/2)+sporge
    for q in(-1,1):
        with gruppo((x,y,z+h+spesso*.35),(0,q*math.degrees(a),0)):
            scatola((L,d+sporge*2,spesso),(q*L/2,0,-spesso*.5),(k,'opaco'),.045)
            for j in range(file): scatola((L/file*.94,d+sporge*2+.02,.05),(q*(L/file)*(j+.5),0,spesso*.42),(k if j%2 else chiaro(k,.12),'opaco'),.025,linea=0,rot=(0,q*4,0))
    scatola((.16,d+sporge*2+.06,.12),(x,y,z+h+.02),(scuro(k,.18),'lucido'),.05,linea=.8)
def piramide(w,h,z,k,file=4,x=0,y=0,lati=4,punta=.02,gira=45):
    """un tetto a punta fatto di gradoni: quattro lati, oppure tondo con lati=48"""
    for j in range(file):
        a,b=1-j/file,1-(j+1)/file; r=w*(.7071 if lati==4 else .5)
        cilindro(r*(a+.10*(1-j/file)),h/file+.02,(x,y,z+h*j/file),(k if j%2 else chiaro(k,.10),'opaco'),r2=max(punta,r*(b+.02)),smusso=.03,lati=lati,rot=(0,0,gira if lati==4 else 0),linea=.8)
def tenda(w,z,y,k,k2='#ffffff',n=7,sporge=.42,cala=.24,x=0):
    """la tenda a righe della bottega, con le smerlature tonde"""
    p=w/n; g=math.degrees(math.atan2(cala,sporge)); L=math.hypot(cala,sporge)
    for i in range(n):
        c=k if i%2==0 else k2; X=x-w/2+p*(i+.5)
        scatola((p*1.0,L,.06),(X,y-sporge/2,z-cala/2),(c,'stoffa'),.015,rot=(g,0,0),linea=.7)
        lastra(f'M{-p*50} 0H{p*50}V9A{p*50} 11 0 0 1 {-p*50} 9Z',.055,.01,(X,y-sporge+.01,z-cala+.045),(c,'stoffa'),.012,centro=(0,0),linea=.7)
def bandiera(x,z,k='giallo',y=0,h=.55,q=1,verso=1):
    """l'asta con il pomo d'oro e la bandiera che si gonfia"""
    cilindro(.03,h,(x,y,z),('#ffffff','lucido'),smusso=.01,linea=.6); sfera(.055,(x,y,z+h+.03),ORO,linea=.5)
    f=foglio(.46*q,.26*q,(x+verso*.25*q,y,z+h-.27*q),(k,'stoffa'),spessore=.035,r=.02,curva=.05,lungo=.42*q,linea=.7); return f
def insegna(x,z,r=.34,y=0,k='giallo',appesa=False):
    """il tondo bianco con il bordo colorato: dentro, l'app ci mette l'oggetto del capitolo. Uno solo per palazzo, sempre ben visibile e verso di te"""
    cilindro(r*1.14,.10,(x,y,z),(k,'lucido'),smusso=.035,rot=(90,0,0)); cilindro(r*.96,.05,(x,y-.09,z),('#ffffff','opaco'),smusso=.02,rot=(90,0,0),linea=0)
    with gruppo((x,y-.14,z)) as g: g['punto']='insegna'; g['raggio']=r*.92
def comignolo(x,z,h=.5,y=0,k='#fff0c9',cappello='#e39a45',fumo=True,w=.22):
    scatola((w,w,h),(x,y,z),(k,'opaco'),.03); scatola((w+.10,w+.10,.09),(x,y,z+h-.03),(cappello,'lucido'),.03)
    if fumo:
        for a,b,c in((0,.16,.10),(.12,.34,.14),(.02,.56,.18)): sfera(c,(x+a,y,z+h+b),('#ffffff','opaco'),linea=.7)
def cespuglio(x,y,q=1,k='foglia',fiori=None,z=.13):
    with gruppo((x,y,z),scala=q):
        for a,b,r in((-.16,.10,.17),(.16,.10,.17),(0,.18,.21)): sfera(r,(a,0,b),(k,'opaco'),linea=.7)
        if fiori:
            for a,c in((-.17,.22),(.02,.36),(.18,.20)): sfera(.055,(a,-.16,c),(fiori,'lucido'),linea=.4)
def lampioncino(x,y,z=.13,h=.85):
    cilindro(.07,.08,(x,y,z),'ferro',smusso=.02,linea=.7); cilindro(.032,h,(x,y,z),'ferro',smusso=.01,linea=.6); sfera(.12,(x,y,z+h+.07),mat('#fff0a8','luce',forza=1.6),linea=.7); cilindro(.13,.06,(x,y,z+h+.15),'ferro',r2=.03,smusso=.02,linea=.6)
def corda_luci(p,q,n=7,cala=.14,colori=('giallo','menta','rosa','cielo')):
    """un filo di lucine fra due punti"""
    P=[tuple(a+(b-a)*t for a,b in zip(p,q)) for t in[i/12 for i in range(13)]]; P=[(x,y,z-cala*math.sin(math.pi*i/12)) for i,(x,y,z) in enumerate(P)]; tubo(P,.018,'nero',linea=0)
    for i in range(n): t=(i+.5)/n; a=[u+(v-u)*t for u,v in zip(p,q)]; sfera(.05,(a[0],a[1]-.01,a[2]-cala*math.sin(math.pi*t)-.05),mat(PAL[colori[i%len(colori)]],'luce',forza=1.2),linea=.5)
def spicchi(profilo,n,colori,pos=(0,0,0),gonfia=.05,dolce=0,m=7,da=0,linea=.8,tipo='opaco',fuori=None):
    """un solido di rotazione a spicchi di colori alternati: mongolfiere, tendoni, cupole, ombrelloni. profilo=[(raggio,altezza),…] dal basso in alto"""
    P=morbida([(a,b,0) for a,b in profilo],dolce) if dolce else profilo; P=[(p[0],p[1]) for p in P]
    for i in range(n):
        me=bpy.data.meshes.new('spicchio'); bm=bmesh.new(); righe=[]
        for r,z in P:
            A=[bm.verts.new((0,0,z))]
            for j in range(m+1): t=j/m; a=math.radians(da)+(i+t)/n*math.tau; q=max(r,.0005)*(1+gonfia*math.sin(math.pi*t)); A.append(bm.verts.new((q*math.cos(a),q*math.sin(a),z)))
            righe.append(A)
        for A,B in zip(righe,righe[1:]):
            for j in range(1,m+1): bm.faces.new((A[j],A[j+1],B[j+1],B[j]))
            bm.faces.new((A[0],A[1],B[1],B[0])); bm.faces.new((A[m+1],A[0],B[0],B[m+1]))
        bm.faces.new([righe[0][0]]+righe[0][:0:-1]); bm.faces.new(righe[-1]); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0008); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
        _posa(me,pos,(colori[i%len(colori)],tipo),linea)
def _posa(me,pos,m,linea,angolo=40):
    import studio; return studio._metti(bpy.data.objects.new('pezzo',me),pos,(0,0,0),m,linea,0,0,angolo=angolo)
def volta(R,d,pos,colori,a0=20,a1=160,n=9,spesso=.09,schiaccia=1,tipo='opaco',linea=.7):
    """un tetto a botte fatto di doghe: R raggio, d profondità, da a0 ad a1 gradi. pos = il centro del cerchio"""
    x,y,z=pos; s=(a1-a0)/n
    for i in range(n):
        a=math.radians(a0+s*(i+.5)); w=2*R*math.sin(math.radians(s/2))*1.10
        scatola((w,d,spesso),(x+R*math.cos(a),y,z+R*schiaccia*math.sin(a)),(colori[i%len(colori)],tipo),.02,rot=(0,90-math.degrees(math.atan2(math.sin(a)/schiaccia,math.cos(a))),0),linea=linea)
def merli(x0,x1,y,z,k,n=4,w=.14,h=.16,d=.14):
    for i in range(n): scatola((w,d,h),(x0+(x1-x0)*i/(n-1),y,z),(k,'opaco'),.025,linea=.7)
def stella(x,y,z,q=.12,k='#ffe680'): lastra([(10*math.sin(i/10*math.tau)*(1 if i%2==0 else .46),-10*math.cos(i/10*math.tau)*(1 if i%2==0 else .46)) for i in range(10)],.06,q/10,(x,y,z),mat(k,'luce',forza=1.2),.012,centro=(0,0),linea=.7)
def base_acqua(w,d,k='#4fa6f7',schiuma=()):
    scatola((w,d,.16),(0,0,0),(k,'lucido'),.24)
    for x,y,l in schiuma: tubo([(x-l/2,y,.165),(x-l/4,y-.03,.17),(x,y,.165),(x+l/4,y-.03,.17),(x+l/2,y,.165)],.018,('#ffffff','opaco'),linea=0)
def prato(w,d,k='#7fd08a'): scatola((w,d,.12),(0,0,0),(k,'opaco'),.26)
def ruotina(x,y,z,r,k='#ffda48',raggi=6,largo=.10):
    """una ruota vista di lato, con i raggi e il mozzo"""
    tubo([(x+r*.86*math.cos(i/28*math.tau),y,z+r*.86*math.sin(i/28*math.tau)) for i in range(28)],r*.16,(k,'lucido'),chiuso=True,linea=.8); cilindro(r*.80,.04,(x,y+.06,z),(scuro(k,.45),'opaco'),smusso=.01,rot=(90,0,0),linea=0)
    for i in range(raggi): a=i/raggi*math.tau; tubo([(x,y-.01,z),(x+r*.8*math.cos(a),y-.01,z+r*.8*math.sin(a))],r*.085,(k,'lucido'),dolce=0,linea=0)
    cilindro(r*.26,.10,(x,y+.02,z),('#ffffff','lucido'),smusso=.02,rot=(90,0,0),linea=.6)
def palma(x,y,z,q=1):
    with gruppo((x,y,z),scala=q):
        P=[(0,0,0),(.07,0,.42),(.10,0,.84),(.06,0,1.25)]; tubo(P,.075,('#d98a3a','legno'),raggi=[1.35,1.1,.95,.8]); [cilindro(.105-.012*i,.05,(.045+.018*i,0,.18+.2*i),('#b9702c','legno'),smusso=.015,linea=0) for i in range(5)]
        for a,g in((8,.9),(62,.82),(118,.86),(175,.92),(235,.8),(300,.86)):
            c,s=math.cos(math.radians(a)),math.sin(math.radians(a)); tubo([(.06,0,1.25),(.06+.30*g*c,.30*g*s,1.42),(.06+.58*g*c,.58*g*s,1.34),(.06+.78*g*c,.78*g*s,1.08)],.085,(PAL['foglia'] if a%3 else '#5fc25a','opaco'),raggi=[.7,1.15,1.0,.15])
        [sfera(.085,(.06+.10*c,-.09+.04*c,1.18),('#8a4a24','opaco'),linea=.6) for c in(-1,1)]
