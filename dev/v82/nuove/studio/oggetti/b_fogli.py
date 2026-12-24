# Fogli, buste, libri e tutto quello che sta su una scrivania
from studio import *
import random, studio

INCH='#93a3c2'; ORO=('#ffd02e','oro'); ARG=('#d3dcea','argento'); NERO=('#0e0f13','luce')   # le righe di testo finto, l'oro, il ferro dei fermagli

# ------------------------------------------------------------------ ferri in più: misure vere, z in alto
def _tondi(P,r,n=6):
    """smussa gli angoli di un poligono di punti (x,z). Un punto può avere il suo raggio: (x,z,raggio)"""
    R=[]
    for i,p in enumerate(P):
        b=Vector(p[:2]); u=Vector(P[i-1][:2])-b; v=Vector(P[(i+1)%len(P)][:2])-b; k=min(p[2] if len(p)>2 else r,u.length*.49,v.length*.49)
        if k<1e-4: R.append(tuple(b)); continue
        A,C=b+u.normalized()*k,b+v.normalized()*k; R+=[tuple(A*(1-t)**2+b*2*t*(1-t)+C*t*t) for t in [j/n for j in range(n+1)]]
    return R
def _ret(w,h,r=.06,x=0,z=0): return _tondi([(x-w/2,z),(x+w/2,z),(x+w/2,z+h),(x-w/2,z+h)],r)
def _giro(r,x=0,z=0,n=36): return [(x+r*math.cos(i/n*math.tau),z+r*math.sin(i/n*math.tau)) for i in range(n)]
def _punte(n,a,b,r=.03): return _tondi([((b if i%2 else a)*math.sin(i*math.pi/n),(b if i%2 else a)*math.cos(i*math.pi/n)) for i in range(2*n)],r)
def _l(P,sp,pos,m,sm=.02,**k):
    """una lastra in misure vere: punti (x,z); più liste = buchi. sm non deve superare il raggio degli angoli, se no il bordo si accavalla"""
    P=[P] if isinstance(P[0][0],(int,float)) else P; o=lastra([[(x,-z) for x,z in p] for p in P],sp,1,pos,m,sm,centro=(0,0),**k)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.dissolve_degenerate(bm,dist=1e-5,edges=bm.edges[:]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]); bmesh.ops.dissolve_limit(bm,angle_limit=.01,verts=bm.verts[:],edges=bm.edges[:]); bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=math.radians(50)); return o

def _largo(P,e):
    """lo stesso contorno, più largo di e"""
    n=len(P); v=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(n)); R=[]
    for i,(x,z) in enumerate(P):
        a=Vector((x-P[i-1][0],z-P[i-1][1])).normalized(); b=Vector((P[(i+1)%n][0]-x,P[(i+1)%n][1]-z)).normalized(); t=a+b; t=t.normalized() if t.length>1e-6 else a; q=e*(1 if v>0 else -1)/max(.55,t.dot(b)); R.append((x+t.y*q,z-t.x*q))
    return R
def _bordo(P,y,e=.034): 
    """il contorno nero di un rilievo appoggiato su una superficie: una sagoma sottile, appena più larga. y = dove sta la superficie"""
    _l(_largo(P,e),.02,(0,y,0),NERO,.003,linea=0)

def _piega(g,f,nx=.1,nz=0,spigolo=50):
    """piega insieme tutto quello che sta nel gruppo g: f(x,y,z) dà il posto nuovo, nelle misure del gruppo. nx, nz = ogni quanto tagliare"""
    bpy.context.view_layer.update(); G=g.matrix_world.inverted()
    for o in list(bpy.context.scene.objects):
        p=o.parent
        while p and p!=g: p=p.parent
        if o.type!='MESH' or not p: continue
        M=G@o.matrix_world; bm=bmesh.new(); bm.from_mesh(o.data); bm.transform(M)
        for a,s in ((0,nx),(2,nz)):
            if not s: continue
            X=[v.co[a] for v in bm.verts]; no=[int(i==a) for i in range(3)]
            for k in range(math.floor(min(X)/s)+1,math.ceil(max(X)/s)): bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=[k*s*q for q in no],plane_no=no)
        for v in bm.verts: v.co=Vector(f(*v.co))
        bm.transform(M.inverted()); bm.to_mesh(o.data); bm.free()
        if not o.modifiers: o.data.set_sharp_from_angle(angle=math.radians(spigolo))

def _cuscino(w,h,t,q,m,rc=.09,R=.07,linea=1):
    """un cuscinetto in piedi: rettangolo dagli angoli tondi, spesso t ai bordi e gonfio di q in mezzo"""
    D=min(w,h)/2*.94; g=_gonfio(w,h,q); T=[R*(1-math.cos(i/6*math.pi/2)) for i in range(7)]+[R+(D-R)*i/8 for i in range(1,9)]; bm=bmesh.new(); S=10
    def anello(d,s):
        a,b=w/2-d,h/2-d; r=max(rc-d,.004); P=[]; C=[(a-r,b-r,0),(-a+r,b-r,90),(-a+r,-b+r,180),(a-r,-b+r,270)]
        for i,(cx,cz,a0) in enumerate(C):
            P+=[(cx+r*math.cos(math.radians(a0+15*k)),cz+r*math.sin(math.radians(a0+15*k))) for k in range(7)]; nx,nz,a1=C[(i+1)%4]; A=P[-1]; B=(nx+r*math.cos(math.radians(a1)),nz+r*math.sin(math.radians(a1))); P+=[(A[0]+(B[0]-A[0])*k/S,A[1]+(B[1]-A[1])*k/S) for k in range(1,S)]
        e=t/2*math.sqrt(max(0,1-(1-min(d,R)/R)**2)); return [bm.verts.new((x,s*(e+g(x,z+h/2)),z+h/2)) for x,z in P]
    zero=anello(0,1)
    for s in(-1,1):
        A=zero
        for d in T[1:]:
            B=anello(d,s); n=len(A); [bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i])) for i in range(n)]; A=B
        bm.faces.new(A)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('cuscino'); bm.to_mesh(me); bm.free(); return studio._metti(bpy.data.objects.new('cuscino',me),(0,0,0),(0,0,0),m,linea,0,0,angolo=180)
def _bombata(P,h,pos,m,dietro=.04,linea=1,rot=(0,0,0)):
    """una forma gonfia come un palloncino (stelle, soli): il contorno P gira attorno allo zero, h = quanto sporge in mezzo"""
    bm=bmesh.new(); n=len(P); A=None
    for t,y in [(1,dietro),(1,0)]+[(t,-h*(1-t**2.4)**.62) for t in(.985,.95,.89,.80,.67,.50,.30,.12)]:
        B=[bm.verts.new((x*t,y,z*t)) for x,z in P]
        if A: [bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i])) for i in range(n)]
        else: bm.faces.new(B)
        A=B
    bm.faces.new(A); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('bombata'); bm.to_mesh(me); bm.free(); return studio._metti(bpy.data.objects.new('bombata',me),pos,rot,m,linea,0,0,angolo=70)
def _gonfio(w,h,q): return lambda x,z: q*max(0,1-(2*x/w)**2)*max(0,1-(2*z/h-1)**2)

def _righe(R,y,m=INCH,h=.07):
    """righe di testo finto in rilievo: [(x da sinistra, z, lunghezza), …]"""
    for x,z,l in R: scatola((l,.04,h),(x+l/2,y,z),(m,'opaco'),.032,linea=0)

def _morso(R,e,n=4):
    """un morso tondo in un bordo dritto, con gli spigoli arrotondati di e: punti (lungo il bordo, verso dentro)"""
    c=math.sqrt(R*R+2*R*e); b=math.degrees(math.asin(e/(R+e))); a=lambda x,y,r,g,h,m:[(x+r*math.cos(math.radians(g+(h-g)*i/m)),y+r*math.sin(math.radians(g+(h-g)*i/m))) for i in range(m+1)]
    return a(-c,e,e,-90,-b,n)+a(0,0,R,180-b,b,3*n)[1:-1]+a(c,e,e,180+b,270,n)
def _dentini(w,h,n,k,q=.26,lati=(1,1,1,1),r=.06,e=.11):
    """il bordo dentellato di un francobollo o di un tagliando. lati = quali sono a dentini (sotto, destra, sopra, sinistra); gli altri sono dritti. q, e = il morso e lo spigolo, in parti di passo"""
    P=[]
    for (x0,z0),(x1,z1),m,s1 in (((0,0),(w,0),n,lati[0]),((w,0),(w,h),k,lati[1]),((w,h),(0,h),n,lati[2]),((0,h),(0,0),k,lati[3])):
        L=math.hypot(x1-x0,z1-z0); ux,uz=(x1-x0)/L,(z1-z0)/L; s=L/m; P.append((x0-w/2,z0,r))
        for i in range(m if s1 else 0): P+=[(x0+ux*(x+(i+.5)*s)-uz*y-w/2,z0+uz*(x+(i+.5)*s)+ux*y,0) for x,y in _morso(q*s,e*s)]
    return _tondi(P,0)

def _ceralacca(r,m='#ea3b3f',seme=4,sotto=None):
    """la goccia di ceralacca schiacciata dal sigillo: bordo irregolare e fondo rientrato"""
    f=lambda a:r*(1+.10*math.sin(a*3+seme)+.06*math.sin(a*5+1)); P=[(f(a)*math.cos(a),f(a)*math.sin(a)) for a in [i/48*math.tau for i in range(48)]]; _l(P,.13,(0,0,0),(m,'lucido'),.05,linea=.8)
    if sotto is not None: _bordo(P,sotto)
    tubo([(r*.72*math.cos(a/40*math.tau),-.062,r*.72*math.sin(a/40*math.tau)) for a in range(40)],.034,(chiaro(m,.18),'lucido'),dolce=0,chiuso=True,linea=0)

def _posato(f):
    """il pavimento della foto sta .9 contorni sotto l'oggetto: un contorno pieno ci finirebbe dentro e in basso si vedrebbe tagliato. Qui si assottiglia quel tanto ai pezzi che toccano terra"""
    def g():
        r=f(); bpy.context.view_layer.update(); P=studio._punti(); t=studio.LINEA*max(max(p[i] for p in P)-min(p[i] for p in P) for i in(0,2))/2; b=min(p[2] for p in P)
        for o in bpy.context.scene.objects:
            if o.type=='MESH' and o.get('linea'): o['linea']=min(o['linea'],.88+(min((o.matrix_world@v.co).z for v in o.data.vertices)-b)/t)
        return r
    g.__name__=f.__name__; return g

# ------------------------------------------------------------------ la posta
def _busta(w,h,m,lembo,q=.10,punta=.42):
    """una busta chiusa e gonfia, con il lembo a V che fa ombra. Restituisce quanto sporge la carta in un punto"""
    g=_gonfio(w,h,q); z0=h*punta; z1=h-.13; d=.034*math.hypot(w/2,z1-z0)/(w/2); _cuscino(w,h,.19,q,(m,'plastica'))
    with gruppo() as k:
        _l(_tondi([(-w/2+.01,z1-d,.02),(0,z0-d,.15),(w/2-.01,z1-d,.02),(w/2-.01,h-.1,.02),(-w/2+.01,h-.1,.02)],.1),.03,(0,-.105,0),NERO,.004,linea=0)
        _l(_tondi([(-w/2,z1,.05),(0,z0,.15),(w/2,z1,.05),(w/2,h,.09),(-w/2,h,.09)],.1),.09,(0,-.115,0),(lembo,'plastica'),.026,linea=.8); _piega(k,lambda x,y,z:(x,y-g(x,z),z),.10,.10)
    return lambda x,z: -.095-g(x,z)

@_posato
def raccomandata():
    w,h=2.1,1.42
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-8,0,0)):
        s=_busta(w,h,'bianco','#f2f6ff',punta=.44)
        with gruppo() as g: # il bordo a strisce della posta
            S={0:[],1:[]}; b=.11; e=.06
            for i in range(8): x=-w/2+.09+i*.247; S[i%2].append([(x,e),(x+.14,e),(x+.20,e+b),(x+.06,e+b)])
            for q in(-1,1):
                for i in range(4): z=.24+i*.225; X=q*(w/2-e); v=.05*q; S[(i+(q<0))%2].append([(X,z+v),(X-q*b,z-v),(X-q*b,z+.13-v),(X,z+.13+v)])
            for i,k in((0,'corallo'),(1,'blu')): _l(S[i],.05,(0,-.095,0),(k,'lucido'),.012,linea=0)
            _righe([(-.76,.45,.60),(-.76,.29,.42)],-.10); y=_gonfio(w,h,.10); _piega(g,lambda x,y0,z:(x,y0-y(x,z),z),.10,.10)
        # il francobollo: bordo dentellato, colline e sole, e l'annullo della posta
        with gruppo((.585,s(.585,.45)-.036,.20),(4,5,5.4)):
            _bordo(_dentini(.54,.54,4,4),.020,.024); _l(_dentini(.54,.54,4,4),.07,(0,0,0),('menta','lucido'),.008,linea=0); _l(_ret(.40,.40,.03,0,.075),.04,(0,-.035,0),('#e2f6ff','plastica'),.01,linea=0)
            _l([(-.20,.075),(.20,.075),(.20,.21)]+[(.20-.40*t,.21+.10*math.sin(t*3.1)) for t in [i/12 for i in range(1,12)]]+[(-.20,.20)],.05,(0,-.05,0),('smeraldo','lucido'),.01,linea=0); sfera(.072,(.08,-.055,.37),('giallo','lucido'),scala=(1,.45,1),linea=0)
            for i in range(3): tubo([(-.55+j*.066,-.085,.17+i*.09+.022*math.sin(j*1.55)) for j in range(8)],.021,'notte',dolce=4,linea=0)

@_posato
def offerte():
    w,h=1.44,1.24
    with gruppo(rot=(0,0,-12)):
        with gruppo((-.52,.18,0),(-7,-9,0)): s=_busta(w,h,'bianco','#f2f6ff',.13,.44); moneta(.27,(0,s(0,.5)-.09,.28),linea=.6,spessore=.11); _bordo(_giro(.27,0,.55),s(0,.5)-.076)
        with gruppo((.56,-.24,0),(-7,9,0)): s=_busta(w,h,'lilla','#dccfff',.13,.52); testo('14',.37,(0,s(0,.3)-.02,.13),'notte',.10)

@_posato
def biglietto():
    w,h=2.4,1.24; x1=.44; M=_morso(.15,.045); R=_tondi([(-w/2,h),(-w/2,0),(w/2,0),(w/2,h)],.10); n=len(R)//4
    A=R[n:3*n]+[(w/2-y,h/2+x) for x,y in M]+R[3*n:]+R[:n]+[(-w/2+y,h/2-x) for x,y in M]
    f=lambda x:.10*math.sin(min(x,x1)/w*math.tau+.4)-.30*max(0,x-x1)
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-8,0,0)):
        with gruppo() as g:
            _l(A,.17,(0,0,0),('lilla','lucido'),.035); [scatola((.055,.03,.115),(x1,-.078,.085+i*.192),'notte',.02,linea=0) for i in range(6)]
            _l([[(x,.07),(x+a,.07),(x+a+.46,h-.07),(x+.46,h-.07)] for x,a in((-.98,.20),(-.70,.09),(.56,.09))],.02,(0,-.082,0),(chiaro(PAL['lilla'],.38),'lucido'),.004,linea=0)
            _l([_ret(1.32,h-.24,.07,-.32,.12),_ret(1.32-.10,h-.34,.04,-.32,.17)],.06,(0,-.09,0),ORO,.016,linea=0)
            testo('DIRITTO',.24,(-.32,-.095,.665),'notte',.08); testo('a 100 €',.24,(-.32,-.095,.30),'notte',.08); _piega(g,lambda x,y,z:(x,y+f(x),z),.08)
        with gruppo((.75,-.095+f(.75),h/2),(0,0,-16.7)): _bombata(_punte(5,.24,.128,.05),.12,(0,0,0),ORO,linea=.8); _bordo(_punte(5,.24,.128,.05),.004)

# ------------------------------------------------------------------ gli atti
def _orecchia(w,h,c,m,piega='#b9caea',sp=.07,sotto=False,alza=.16,linea=1):
    """un foglio con l'angolo destro ripiegato in avanti: quello in alto, o quello in basso"""
    v=(lambda P:[(p[0],h-p[1],*p[2:]) for p in P][::-1]) if not sotto else (lambda P:P)
    _l(_tondi(v([(-w/2,0),(w/2-c,0,0),(w/2,c,0),(w/2,h),(-w/2,h)]),.05),sp,(0,0,0),m,min(.016,sp*.3),linea=linea)
    with gruppo((0,-sp/2-.02,0)) as g: P=_tondi(v([(w/2-c,0,.02),(w/2,c,.02),(w/2-c,c,.06)]),.01); _l(P,.035,(0,0,0),(piega,'carta'),.01,linea=0); _l(_largo(P,.03),.014,(0,.012,0),NERO,.003,linea=0); _piega(g,lambda x,y,z:(x,y-alza*max(0,(w/2-x+(z if sotto else h-z)-c)/c)**1.6,z),.06,.06)

def _penna(m):
    """una stilografica in piedi sulla punta: pennino d'oro, impugnatura scura, corpo lucido"""
    with gruppo(scala=(1,.55,1)): tornio([(0,0),(.022,.02),(.085,.20),(.075,.30),(0,.30)],m=ORO,angolo=50,linea=.8)
    tornio([(0,.24),(.078,.24),(.105,.34),(.112,.54),(0,.54)],m=('notte','lucido'),angolo=50); tornio([(0,.53),(.135,.53),(.14,.56),(.135,.60),(0,.60)],m=ORO,angolo=50,linea=.7)
    tornio([(0,.59),(.132,.59),(.150,.85),(.150,1.25),(.125,1.52),(.10,1.57),(0,1.60)],m=m,angolo=60); tornio([(0,1.36),(.158,1.35),(.158,1.40),(0,1.41)],m=ORO,angolo=50,linea=.6)

@_posato
def contratto():
    w,h=1.42,1.90; f=lambda x:.05*math.sin(x/w*math.tau+.3)
    with gruppo(rot=(0,0,-15)):
        with gruppo(rot=(-6,0,0)):
            with gruppo((.09,.25,.03),(0,3.5,0)): _l(_ret(w,h,.05),.06,(0,0,0),('#c6d3ec','carta'),.014)
            with gruppo((.03,.15,.01),(0,1.2,0)): _l(_ret(w,h,.05),.06,(0,0,0),('#e3ebf8','carta'),.014)
            with gruppo() as g:
                _orecchia(w,h,.40,('carta','carta')); _righe([(-.52,1.30,.84),(-.52,1.10,1.02),(-.52,.90,.62)],-.055)
                # la firma, inchiostro ancora bagnato
                scatola((1.02,.03,.03),(-.02,-.045,.32),('ferro','opaco'),.01,linea=0)
                F=[(-.46,.42),(-.40,.62),(-.30,.74),(-.24,.64),(-.32,.46),(-.38,.39),(-.28,.42),(-.16,.56),(-.10,.54),(-.12,.43),(-.02,.45),(.05,.56),(.10,.52),(.08,.42),(.18,.45),(.26,.54),(.30,.44),(.40,.45),(.52,.52)]
                tubo([(x,-.055,z) for x,z in F],.036,('blu','lucido'),linea=0); _piega(g,lambda x,y,z:(x,y+f(x),z),.09)
            # la graffetta
            with gruppo((-.42,-.065+f(-.42),h-.42),(0,-8,0)):
                G=[(-.11,0,.12),(-.11,0,.46),(0,-.0,.57),(.11,0,.46),(.11,0,.06),(.035,0,-.03),(-.045,0,.06),(-.045,0,.37),(.0,0,.425),(.045,0,.37),(.045,0,.14)]; tubo(G,.030,('corallo','lucido'),linea=0)
                with gruppo((0,.018,0),scala=(1,.25,1)): tubo(G,.055,NERO,linea=0)
        with gruppo((-.70,-.66,.152),(0,90,14)): _penna(('blu','lucido')); scatola((.05,.055,.50),(-.165,0,1.0),ORO,.02,linea=.6)

@_posato
def rogito():
    w,h=1.46,1.82; f=lambda x:.05*math.sin(x/w*math.tau+.5)
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-6,0,0)):
        with gruppo((.07,.17,.03),(0,3,0)): _l(_ret(w,h,.05),.06,(0,0,0),('#c6d3ec','carta'),.014)
        with gruppo() as g:
            _l(_ret(w,h,.05),.07,(0,0,0),('carta','carta'),.016); _righe([(-.50,1.42,1.0),(-.50,1.20,1.0),(-.50,.98,.66)],-.055)
            tubo([(.08,-.05,.33),(.14,-.05,.44),(.19,-.05,.36),(.21,-.05,.30),(.28,-.05,.40),(.33,-.05,.32),(.40,-.055,.27)],.028,('mare','lucido'),linea=0); _piega(g,lambda x,y,z:(x,y+f(x),z),.09)
        # la ceralacca con la casetta d'oro
        with gruppo((-.31,-.092+f(-.31),.44),(0,0,8)):
            _ceralacca(.31,sotto=.045); _l([(-.10,-.13),(.10,-.13),(.10,.03),(-.10,.03)],.05,(0,-.075,0),ORO,.012,linea=0); _l(_tondi([(-.165,.01),(.165,.01),(0,.165)],.015),.07,(0,-.085,0),ORO,.014,linea=0); _l(_ret(.06,.09,.01,0,-.13),.02,(0,-.105,0),('#b3262c','lucido'),.004,linea=0)
        with gruppo((.42,-.07+f(.42),.26),(24,34,0)): _penna(('giallo','lucido'))

def _coccarda(r,z,m=ORO,nastro='rosso',lungo=1.6):
    """una coccarda: rosone d'oro con la stella e due code di nastro. r = raggio, il centro sta a z. Dietro ci vuole una superficie a y=.08"""
    R=lambda r:[(r*(.88+.14*abs(math.sin(6*a)))*math.cos(a),r*(.88+.14*abs(math.sin(6*a)))*math.sin(a)) for a in [i/144*math.tau for i in range(144)]]
    with gruppo((0,0,z)):
        for q,d in((-1,.03),(1,.0)): P=[(q*-.06,0),(q*r*.95,-.1*r),(q*r*1.05,-lungo*r),(q*r*.62,-lungo*r*.88),(q*r*.18,-lungo*r*1.02)][::q]; _l(P,.05,(0,d,0),(scuro(PAL[nastro],.18) if q<0 else nastro,'stoffa'),.008,linea=0); _bordo(P,d+.032,.03)
        _l(R(r),.13,(0,-.05,0),m,.025,linea=0); _l(R(r+.040),.03,(0,-.012,0),NERO,.004,linea=0); _l(_giro(r*.70),.05,(0,-.125,0),('#ffe48a','oro'),.02,linea=0); _bombata(_punte(5,r*.56,r*.29,.03),.07,(0,-.148,0),('#ef9a00','oro'),linea=0)

@_posato
def certificato():
    w,h=2.35,1.62
    with gruppo(rot=(0,0,-16)), gruppo(rot=(-7,0,0)):
        _l([_ret(w,h,.12),_ret(w-.32,h-.32,.06,0,.16)],.24,(0,0,0),('smeraldo','lucido'),.05); _l(_ret(w-.24,h-.24,.03,0,.12),.08,(0,.03,0),('crema','carta'),.01,linea=0)
        _l([_ret(w-.42,h-.42,.05,0,.21),_ret(w-.49,h-.49,.03,0,.245)],.03,(0,-.012,0),ORO,.008,linea=0)
        for x in(-1,1):
            for z in(0,1): sfera(.068,(x*(w/2-.085),-.11,.085+z*(h-.17)),ORO,scala=(1,.7,1),linea=.45)
        testo('AZIONE',.29,(0,-.012,1.03),'notte',.07); _righe([(-.82,.78,1.12),(-.82,.56,.78)],-.025,h=.08)
        with gruppo((.66,-.195,0),(0,0,4)): _coccarda(.33,.64)

@_posato
def cedole():
    w,h=1.66,2.0; c=w/3; a=.48; u=w/2-c; f=lambda x:.07*math.sin(x/w*math.tau+.6)
    with gruppo(rot=(0,0,-15)):
        with gruppo((-.14,.12,0),(-6,0,0)):
            with gruppo() as g:
                _l(_tondi([(-w/2,0),(u,0),(u,a,.03),(w/2,a),(w/2,h),(-w/2,h)],.06),.09,(0,0,0),('carta','carta'),.02)
                _l(_tondi([(-w/2,h-.34,.031),(w/2,h-.34,.031),(w/2,h),(-w/2,h)],.06),.15,(0,0,0),('smeraldo','lucido'),.024,linea=0); scatola((w,.03,.032),(0,-.045,h-.368),NERO,.004,linea=0); _righe([(-.64,1.38,.74),(-.64,1.18,.50)],-.06,h=.08); _righe([(-.64,h-.215,.86)],-.075,'bianco',.09)
                for q,o in [(2*a,(-w/2+.135*(i+.5),0)) for i in range(12)]+[(a,(-w/2+.135*(i+.5),0)) for i in range(8)]: scatola((.078,.02,.034),(o[0],-.047,q-.017),'notte',.012,linea=0)
                for x,z in [(-w/2+c,.05+i*.137) for i in range(7)]+[(u,a+.06+i*.137) for i in range(3)]: scatola((.034,.02,.078),(x,-.047,z),'notte',.012,linea=0)
                for x,z in [(-w/2+c/2+i*c,a*j+.085) for j in(0,1) for i in range(3) if (i,j)!=(2,0)]: scatola((c-.15,.07,a-.17),(x,-.045,z),('menta','lucido'),.05,linea=0); scatola((c-.33,.03,.055),(x,-.085,z+.13),('bianco','plastica'),.02,linea=0)
                _piega(g,lambda x,y,z:(x,y+f(x),z),.08)
            with gruppo((.49,-.078+f(.49),1.29),(0,0,-12)): _ceralacca(.20,seme=2,sotto=.020)
        # la cedola staccata
        with gruppo((.62,-.46,.12),(-6,11,0)) as g: _l(_dentini(1.12,.74,6,4,.25,(0,0,1,1),.09),.12,(0,0,0),('#ffd63a','lucido'),.012,linea=.9); _l([_ret(.94,.56,.07,0,.09),_ret(.86,.48,.04,0,.13)],.03,(0,-.06,0),('#ffb01f','lucido'),.01,linea=0); testo('4%',.31,(0,-.06,.215),'notte',.10); _piega(g,lambda x,y,z:(x,y-.32*x*x+.12*x,z),.07)

# ------------------------------------------------------------------ sulla scrivania
@_posato
def targhetta():
    w,h=2.1,1.16
    with gruppo(rot=(0,0,-17)):
        scatola((2.3,.66,.24),(0,0,0),('#c9762f','legno'),.07); scatola((2.04,.24,.05),(0,-.02,.225),('#7d4420','legno'),.02,linea=0)
        with gruppo((0,-.02,.20),(-9,0,0)):
            _l(_ret(w,h,.13),.16,(0,0,0),ORO,.05); _l(_ret(w-.17,h-.17,.08,0,.085),.06,(0,-.075,0),('bianco','lucido'),.02,linea=0)
            for l,z in((1.34,.66),(.82,.34)): scatola((l,.05,.15),(-.67+l/2,-.115,z),('notte','lucido'),.06,linea=0)
            for x,a in((.20,.20),(.48,.09)): _l([(x,.12),(x+a,.12),(x+a+.36,h-.12),(x+.36,h-.12)],.02,(0,-.100,0),('#dfeaff','lucido'),.004,linea=0)
            for x in(-1,1):
                for z in(.175,h-.175): sfera(.058,(x*(w/2-.175),-.105,z),ORO,scala=(1,.6,1),linea=.4)

@_posato
def pagella():
    w,h=1.60,2.02
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-7,0,0)):
        _l(_ret(w,h,.15),.17,(0,0,0),('legno','legno'),.05)
        with gruppo((0,-.115,.13)):
            _orecchia(1.28,1.64,.36,('carta','carta'),sp=.05,sotto=True,alza=.20,linea=.7); testo('A+',.52,(0,-.025,.88),'notte',.09)
            for z in(.53,.25): tubo([(-.46,-.04,z+.08),(-.37,-.045,z),(-.19,-.04,z+.19)],.044,('smeraldo','lucido'),dolce=0,linea=0); _righe([(-.04,z+.05,.44 if z>.5 else .30)],-.03,h=.08)
        P=_tondi([(-.30,0),(.30,0),(.27,.13),(.15,.17),(.13,.37),(-.13,.37),(-.15,.17),(-.27,.13)],.06); _bordo([(x,z+h-.13) for x,z in P],-.10); _bordo(_ret(.80,.20,.06,0,h-.30),-.148)
        scatola((.80,.15,.20),(0,-.155,h-.30),ARG,.07,linea=0); _l(P,.11,(0,-.14,h-.13),ARG,.03,linea=.8); cilindro(.062,.02,(0,-.185,h+.13),NERO,smusso=.004,rot=(90,0,0),linea=0); tubo([(.070*math.cos(a/30*math.tau),-.197,h+.13+.070*math.sin(a/30*math.tau)) for a in range(30)],.018,ARG,dolce=0,chiuso=True,linea=0)

def _dorso(x,X=1.08):
    """quanto sporgono le pagine di un libro aperto a distanza x dalla costola"""
    P=[(0,.05),(.07,.20),(.18,.30),(.33,.34),(.55,.30),(.80,.21),(1,.15),(1.2,.10)]; t=min(1.19,abs(x)/X); i=next(k for k in range(len(P)-1) if P[k+1][0]>=t); (a,p),(b,q)=P[i],P[i+1]; s=(t-a)/(b-a); s=s*s*(3-2*s)*.35+s*.65; return p+(q-p)*s

@_posato
def libro():
    X,H=1.08,1.50
    with gruppo(rot=(0,0,-10)):
        scatola((1.74,1.0,.12),(0,.22,0),('legno','legno'),.04); scatola((1.60,.13,.20),(0,-.20,.08),('legno','legno'),.05); scatola((1.2,.10,1.1),(0,.32,.06),('legnos','legno'),.03,rot=(-34,0,0),linea=.6)
    with gruppo(rot=(0,0,-10)), gruppo((0,-.02,.23),(-34,0,0)):
        _l(_ret(2*X+.16,H+.14,.07,0,-.07),.09,(0,.05,0),('blu','lucido'),.03)
        for s in(-1,1):
            for k in range(1,5):
                with gruppo() as g:
                    _l(_ret(X-.012*k,H+.012*(4-k),.03,s*(X-.012*k)/2,-.012*(4-k)),.05 if k==4 else .10,(0,0 if k==4 else .025,0),('carta' if k%2==0 else '#e9eef8','carta'),.012,linea=.8 if k==4 else .5)
                    if k==4: _righe([((.20 if s>0 else -X+.14),z,l) for z,l in(((1.18,.68),(.96,.68),(.74,.68),(.52,.42)) if s>0 else ((1.18,.68),(.96,.42)))],-.03,h=.07)
                    if k==4 and s<0: [scatola((.15,.06,a),(-X+.22+i*.20,-.03,.30),(c,'lucido'),.03,linea=0) for i,(a,c) in enumerate(((.20,'corallo'),(.32,'giallo'),(.48,'smeraldo')))]
                    e=lambda x,z:.42*max(0,x/X)**3*(.25+.75*z/H) if s>0 and k==4 else 0
                    _piega(g,lambda x,y,z:(x-e(x,z)*.35,y-_dorso(x)*k/4-e(x,z),z),.06,.15)
        with gruppo() as g: _l([(-.06,-.30),(0,-.24),(.06,-.30),(.06,H+.02),(-.06,H+.02)],.03,(.05,0,0),('rosso','stoffa'),.008,linea=.7); _piega(g,lambda x,y,z:(x,y-_dorso(.10)-.03+.28*max(0,.02-z)**1.2,z),0,.06)

# ------------------------------------------------------------------ in viaggio
@_posato
def passaporto():
    w,h=1.40,1.78; R=('rosso','lucido'); C=[(-w/2,0,.07),(w/2,0,.16),(w/2,h,.16),(-w/2,h,.07)]
    with gruppo(rot=(0,0,-19)), gruppo(rot=(-6,0,0)):
        # la carta d'imbarco che spunta
        with gruppo((.30,.15,.26),(0,11,0)):
            _l(_ret(1.06,1.92,.08),.06,(0,0,0),('bianco','carta'),.016); _l(_tondi([(-.53,1.50,0),(.53,1.50,0),(.53,1.92),(-.53,1.92)],.08),.08,(0,-.005,0),('blu','lucido'),.02,linea=.6)
            A=[(0,.5),(.07,.40),(.075,.16),(.48,-.10),(.48,-.22),(.075,-.08),(.055,-.32),(.18,-.42),(.18,-.50),(0,-.46)]; A=_tondi(A+[(-x,z) for x,z in A[-2:0:-1]],.02)
            with gruppo((.22,-.05,1.71),(0,60,0),.32): _l(A,.16,(0,0,0),('bianco','lucido'),.03,linea=0)
        # copertina, pagine, costola
        _l(_tondi(C,.1),.07,(0,.23,0),R,.03); scatola((.13,.45,h),(-w/2+.045,.03,0),R,.06)
        for k in range(3): _l(_tondi([(x-(.012+.012*k)*(x>0),z*(1-.05)+.045,r) for x,z,r in C],.1),.075,(0,.085-.085*k,0),('bianco' if k%2 else '#e4ebf7','carta'),.015,linea=.4)
        with gruppo((-w/2,-.15,0),(0,0,-4.5)), gruppo((w/2,0,0)):
            _l(_tondi(C,.1),.08,(0,0,0),R,.03)
            with gruppo((0,-.04,1.08)): # il mondo d'oro
                r=.41; y=lambda x,z:-.24*math.sqrt(max(0,r*r-x*x-z*z))-.006; sfera(r,(0,0,0),ORO,scala=(1,.24,1),linea=0); K=('#c2402f','lucido')
                for q in(-.62,0,.62): tubo([(r*math.sin(a)*q,y(r*math.sin(a)*q,r*math.cos(a)*.97),r*math.cos(a)*.97) for a in [i/16*math.pi for i in range(17)]],.022,K,dolce=0,linea=0)
                for z in(-.20,0,.20): b=math.sqrt(r*r-z*z)*.98; tubo([(b*t/8,y(b*t/8,z),z) for t in range(-8,9)],.022,K,dolce=0,linea=0)
                tubo([(r*math.cos(a),-.012,r*math.sin(a)) for a in [i/48*math.tau for i in range(48)]],.028,K,dolce=0,chiuso=True,linea=0)
            scatola((.72,.06,.11),(0,-.04,.35),ORO,.05,linea=0)

@_posato
def pergamena():
    W,H=1.42,1.66; k=('#ffe9b8','carta'); L=('#a9622b','legno'); R=.20
    with gruppo(rot=(0,0,-15)), gruppo((0,0,R+.01),(-5,0,0)):
        g0=random.Random(7); B=[(W/2+(g0.random()-.5)*.06,H*i/9) for i in range(10)]; B+=[(-W/2+(g0.random()-.5)*.06,H*(9-i)/9) for i in range(10)]
        with gruppo((0,.13,0)) as g:
            _l(_tondi(B,.05),.06,(0,0,0),k,.014); _righe([(-.48,1.22,.96),(-.48,1.02,.80),(-.48,.82,.42),(-.48,.62,.42)],-.04,'#b9793a',.07); _piega(g,lambda x,y,z:(x,y+.07*math.sin(z/H*math.pi),z),0,.07)
        for z in(0,H): # la carta avvolta sul bastone, con i pomelli
            cilindro(R,W+.06,(-W/2-.03,-.05,z),('#fff0c9' if z else '#ffe3a6','carta'),rot=(0,90,0),smusso=.03); cilindro(.10,W+.50,(-W/2-.25,-.05,z),L,rot=(0,90,0),smusso=.02)
            for q in(-1,1): tubo([((W/2+.032)*q,-.05+r*math.cos(a),z+r*math.sin(a)) for r,a in [(.10+.085*i/40,i/40*math.tau*1.6) for i in range(41)]],.014,('#b98343','opaco'),dolce=0,linea=0); sfera(.150,(q*(W/2+.29),-.05,z),ORO,scala=(.85,1,1)); cilindro(.14,.06,(q*(W/2+.14)-.03,-.05,z),ORO,rot=(0,90,0),linea=.6)
        with gruppo((.35,.03,.88)):
            for q,d in((-1,.05),(1,.03)): _l(_tondi([(q*-.05,.05),(q*.20,0),(q*.23,-.50),(q*.12,-.41),(q*.02,-.52)],0),.04,(0,d,0),('#c22d33' if q<0 else 'rosso','stoffa'),.007,linea=.6)
            _ceralacca(.29,sotto=.045); _bombata(_punte(5,.17,.088,.03),.07,(0,-.058,0),ORO,linea=0)

# ------------------------------------------------------------------ in ufficio
def _faldone(k,spunta=0):
    w,d,h=.60,1.05,1.90; s=.075; K=(k,'plastica')
    for q in(-1,1): scatola((s,d,h),(q*(w/2-s/2),0,0),K,.03)
    scatola((w-2*s-.01,d-.14,h-.15),(0,.03,.04),('#eef2fa','carta'),.02,linea=.5); scatola((w,s*1.3,h),(0,-d/2+.01,0),K,.04)
    if spunta: scatola((.05,.62,.30),(-.06,.05,h-.18),('bianco','carta'),.015,rot=(4,0,0),linea=.7); scatola((.05,.18,.16),(.10,-.16,h-.12),('giallo','lucido'),.02,linea=.6)
    with gruppo((0,-d/2-.05,0)):
        _bordo(_ret(.40,.66,.04,0,1.04),.02,.026); _l(_ret(.40,.66,.04,0,1.04),.05,(0,0,0),('bianco','carta'),.012,linea=0); _righe([(-.13,1.48,.26),(-.13,1.32,.26),(-.13,1.16,.16)],-.03,'ferro',.055)
        _bordo(_giro(.172,0,.44),.02,.026); cilindro(.115,.03,(0,.01,.44),'nero',rot=(90,0,0),linea=0); tubo([(.135*math.cos(a/36*math.tau),-.005,.44+.135*math.sin(a/36*math.tau)) for a in range(36)],.037,ARG,dolce=0,chiuso=True,linea=0)

@_posato
def raccoglitori():
    w,h,t=.60,1.90,math.radians(14)
    with gruppo(rot=(0,0,-19)):
        with gruppo((-.92,0,0)): _faldone('viola')
        with gruppo((-.30,.03,0)): _faldone('smeraldo',1)
        with gruppo((h*math.sin(t)+.015,-.03,0),(0,-14,0)), gruppo((w/2,0,0)): _faldone('rosso')

@_posato
def mappaCarta():
    W,H=2.6,1.62; p=W/3; a=.21; c=.90; P=lambda x:a*(1-abs(((x+W/2)/p)%2-1)*2); su=lambda x,z,d=0:(x*c,P(x)-d,z+P(x)*.36); gr=lambda x:math.degrees(math.atan(2*a/p/c))*(-1 if int((x+W/2)/p)%2 else 1)
    with gruppo(rot=(0,0,-10)), gruppo((0,0,.08),(-9,0,0)):
        with gruppo() as g:
            _l(_ret(W,H,.05),.07,(0,0,0),('crema','carta'),.016); V=('#7fdca4','carta')
            _l(_tondi([(-1.26,.04),(-.42,.04),(-.30,.22),(-.55,.50),(-.90,.46),(-1.26,.66)],.14),.03,(0,-.038,0),V,.008,linea=0); _l(_tondi([(-.22,1.58),(.50,1.58),(.40,1.24),(.10,1.12),(-.16,1.30)],.14),.03,(0,-.038,0),V,.008,linea=0)
            _l(_tondi([(.16,.04),(1.26,.04),(1.26,.72),(.96,.80),(.70,.52),(.28,.42)],.16),.03,(0,-.038,0),('cielo','lucido'),.008,linea=0); _piega(g,lambda x,y,z:(x*c,y+P(x),z+P(x)*.36),p/8,.27,14)
        for x in(-p/2,p/2): tubo([su(x,.03,.036),su(x,H-.03,.036)],.011,('#dcae62','opaco'),dolce=0,linea=0)
        # le montagne, gli alberi, la rosa dei venti
        for x,z,q in((-.96,.98,1),(-.66,.95,.74)):
            with gruppo(su(x,z,.04),(0,0,gr(x)),q): _bordo(_tondi([(-.27,0),(.27,0),(0,.50)],.075),0,.036); _l(_tondi([(-.27,0),(.27,0),(0,.50)],.075),.14,(0,0,0),('viola','lucido'),.02,linea=.7); _l(_tondi([(-.115,.27),(-.04,.22),(.03,.28),(.115,.25),(.008,.468,.05),(-.008,.468,.05)],.02),.15,(0,-.008,0),('bianco','lucido'),.012,linea=0)
        for x,z,q in((-1.10,.20,1),(-.88,.12,.8)):
            with gruppo(su(x,z,.045),(0,0,gr(x)),q): scatola((.07,.06,.18),(0,0,0),('cuoio','legno'),.02,linea=.6); sfera(.14,(0,0,.25),('smeraldo','lucido'),scala=(1,.55,1),linea=.7)
        with gruppo(su(.90,.36,.03),(0,0,gr(.90))): _bordo(_punte(4,.27,.10,.02),-.02,.026); _bombata(_punte(4,.27,.10,.02),.12,(0,0,0),ORO,linea=.7)
        # il sentiero e la croce
        S=morbida([(-.72,.40),(-.58,.68),(-.32,.72),(-.08,.54),(.16,.62),(.30,.90),(.52,.98),(.72,1.02)],12); L=[0]
        for u,v in zip(S,S[1:]): L.append(L[-1]+math.dist(u,v))
        def qui(s): j=next((k for k in range(len(L)-1) if L[k+1]>=s),len(L)-2); t=(s-L[j])/(L[j+1]-L[j]); return su(S[j][0]+(S[j+1][0]-S[j][0])*t,S[j][1]+(S[j+1][1]-S[j][1])*t,.06)
        for i in range(8): e=L[-1]*(i+.12)/8; tubo([qui(e+k*.034) for k in range(5)],.045,('rosso','lucido'),dolce=0,linea=0)
        with gruppo(su(.98,1.24,.045),(0,0,gr(.98))): 
            for r in(-45,45): 
                with gruppo((0,-.012*(r>0),0),(0,r,0)): scatola((.58,.13,.17),(0,0,-.085),('rosso','lucido'),.05,linea=.8); _l(_ret(.66,.25,.08,0,-.125),.02,(0,.012*(r>0),0),NERO,.003,linea=0)

@_posato
def timbro():
    with gruppo(rot=(0,0,-18)):
        # il tampone d'inchiostro
        scatola((2.12,1.46,.22),(0,0,0),('cielo','lucido'),.08); scatola((1.86,1.20,.04),(0,0,.20),('mare','opaco'),.02,linea=.5)
        scatola((1.48,.90,.14),(0,0,.225),('nero','gomma'),.03,linea=.8); scatola((1.62,1.02,.50),(0,0,.35),('rosso','lucido'),.19)
        tornio([(0,0),(.33,0),(.34,.05),(.30,.09),(0,.10)],(0,0,.83),ORO,angolo=50,linea=.8)
        tornio([(0,.0),(.235,.0),(.19,.12),(.16,.28),(.19,.44),(.30,.64),(.355,.84),(.32,1.03),(.19,1.16),(0,1.20)],(0,0,.90),('legno','legno'),dolce=5,angolo=180)
        with gruppo((0,-.52,.60)): _bordo(_giro(.175),.010,.03); cilindro(.175,.05,(0,.02,0),('bianco','lucido'),rot=(90,0,0),linea=0); tubo([(-.085,-.03,.0),(-.025,-.03,-.065),(.095,-.03,.07)],.027,('smeraldo','lucido'),dolce=0,linea=0)
        tubo([(-.60,-.505,.74),(-.52,-.50,.775),(-.36,-.50,.78)],.026,('bianco','luce'),linea=0); tubo([(-.215,-.215,1.86),(-.235,-.175,1.74),(-.225,-.165,1.66)],.03,('bianco','luce'),linea=0)
