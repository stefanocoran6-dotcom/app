# I segni: dadi, corona, bersaglio, campana, megafono, freccia, scarpe, forbici, chiavi, ombrello, podio, coppa, scudo, salvagente, cassetta del medico
from studio import *
from studio import _metti
O=('#ffd02e','oro'); OS=('#e79a00','oro'); W=('bianco','lucido'); R=('rosso','lucido')
cs=lambda a: math.cos(math.radians(a)); sn=lambda a: math.sin(math.radians(a))

# ------------------------------------------------------------------ aiuti
def _verso(d):
    """la rotazione che porta l'asse Z lungo la direzione d"""
    return [math.degrees(a) for a in Vector(d).to_track_quat('Z','Y').to_euler()]

def _pelle(G,m,giro=True,anello=False,tappi=False,colore=None,pos=(0,0,0),rot=(0,0,0),linea=1,angolo=180):
    """una pelle tesa fra tante file di punti. giro: ogni fila si chiude su se stessa; anello: l'ultima fila torna alla prima; tappi: chiude le due estremità. m può essere una lista di materiali: colore(i,j) dice quale"""
    M=m if isinstance(m,list) else [m]; me=bpy.data.meshes.new('pelle'); bm=bmesh.new(); V=[[bm.verts.new(p) for p in f] for f in G]; n=len(V[0]); K=bm.faces.layers.int.new('k')
    for i in range(len(V) if anello else len(V)-1):
        for j in range(n if giro else n-1):
            f=bm.faces.new((V[i][j],V[i][(j+1)%n],V[(i+1)%len(V)][(j+1)%n],V[(i+1)%len(V)][j])); f[K]=colore(i,j) if colore else 0
    if tappi: bm.faces.new(V[0]); bm.faces.new(V[-1])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); I=[f[K] for f in bm.faces]; bm.to_mesh(me); bm.free()
    ob=_metti(bpy.data.objects.new('pelle',me),pos,rot,M[0],linea,0,0,angolo=angolo)
    for k in M[1:]: ob.data.materials.append(mat(*k) if isinstance(k,tuple) else mat(k)); ob.data.materials.append(ob.data.materials[1])
    for f,i in zip(ob.data.polygons,I): f.material_index=2*i
    return ob

def _cuoci(ob,liscia):
    """ferma i modificatori in una forma sola; liscia(punto, faccia) dà la direzione della superficie, così la luce non fa pieghe"""
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); ob.modifiers.clear(); ob.data=me; N=[None]*len(me.loops)
    for f in me.polygons:
        f.use_smooth=True
        for i in f.loop_indices: N[i]=tuple(liscia(me.vertices[me.loops[i].vertex_index].co,f))
    me.normals_split_custom_set(N); return ob

def _anello(R,r,pos=(0,0,0),m=O,rot=(0,0,0),linea=1,n=56,schiaccia=1):
    """una ciambella coricata; schiaccia = quanto è alta"""
    return _pelle([[((R+r*cs(b))*cs(a),(R+r*cs(b))*sn(a),r*schiaccia*sn(b)) for b in range(0,360,20)] for a in [360*i/n for i in range(n)]],m,anello=True,pos=pos,rot=rot,linea=linea)

def _bordo(me,centro,linea=1):
    """solo il contorno di una forma: serve quando il pezzo vero ha dei buchi e la linea ci cadrebbe dentro"""
    for v in me.vertices: v.co=Vector(centro)+(v.co-Vector(centro))*.985
    return _metti(bpy.data.objects.new('bordo',me),(0,0,0),(0,0,0),mat('bianco','alone',velo=0),linea,0,0)

def _raggio(P,z,dolce=5):
    """quanto è largo un tornio all'altezza z, da fuori"""
    Q=morbida(P,dolce); return max([a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]) for a,b in zip(Q,Q[1:]) if (a[1]-z)*(b[1]-z)<=0 and a[1]!=b[1]] or [0])

def _striscia(P,a,z0,z1,r=.04,dolce=5,punto=0):
    """il riflesso bianco dei disegni, steso sulla pancia di un tornio: a = da che parte sta (-90 è davanti)"""
    L=[z0+(z1-z0)*k/8 for k in range(9)]; q=lambda z: ((_raggio(P,z,dolce)+.004)*cs(a),(_raggio(P,z,dolce)+.004)*sn(a),z)
    _verme([q(z) for z in L],r,('bianco','luce'),3,[.6,1,1,1,.6],0,14); _luce(q(z0-punto),r*1.05,(1,1,1)) if punto else None

def _tondo(P,r=.1,n=8):
    """arrotonda gli angoli di una spezzata chiusa con archi veri. r (anche una lista, un numero per angolo) = quanto lontano dall'angolo comincia l'arco"""
    Q=[]
    for i,p in enumerate(P):
        a,b,c=Vector(P[i-1]),Vector(p),Vector(P[(i+1)%len(P)]); q=min(r[i] if isinstance(r,(list,tuple)) else r,(a-b).length*.49,(c-b).length*.49); u,v=(a-b).normalized(),(c-b).normalized(); h=u.angle(v)/2; o=b+(u+v).normalized()*q/math.cos(h); d,e=b+u*q-o,b+v*q-o
        Q+=[tuple(o+d.lerp(e,k/n).normalized()*d.length) for k in range(n+1)]
    return Q

def _verme(P,r,m,dolce=6,raggi=None,linea=1,lati=24):
    """un tubo con le punte tonde e il contorno pulito. raggi = spessore relativo lungo la strada"""
    Q=[Vector(p) for p in (morbida(P,dolce) if dolce else P)]; n=len(Q); T=[(Q[min(i+1,n-1)]-Q[max(i-1,0)]).normalized() for i in range(n)]; u=T[0].orthogonal().normalized(); G=[]
    def q(i):
        if not raggi: return r
        t=i/(n-1)*(len(raggi)-1); a=int(t); return r*(raggi[a]+(raggi[min(a+1,len(raggi)-1)]-raggi[a])*(t-a))
    F=[(0,-q(0)*cs(b),q(0)*sn(b)) for b in range(0,90,15)]+[(i,0,q(i)) for i in range(n)]+[(n-1,q(n-1)*sn(b),q(n-1)*cs(b)) for b in range(15,91,15)]
    for i,d,k in F: t=T[i]; u=(u-t*u.dot(t)).normalized(); v=t.cross(u); G.append([tuple(Q[i]+t*d+(u*cs(360*j/lati)+v*sn(360*j/lati))*max(k,1e-6)) for j in range(lati)])
    return _pelle(G,m,linea=linea)

def _corda(P,r,K,passo=.26,n=14,linea=.6):
    """una corda ritorta che segue la strada chiusa P: tre trefoli, uno per colore"""
    P=[Vector(p) for p in P]; P.append(P[0]); S=[0]
    for a,b in zip(P,P[1:]): S.append(S[-1]+(b-a).length)
    m=round(S[-1]/passo)*n; Q=[]; i=0
    for k in range(m+1):
        s=S[-1]*k/m
        while i<len(S)-2 and S[i+1]<s: i+=1
        Q.append(P[i].lerp(P[i+1],min(1,(s-S[i])/(S[i+1]-S[i]))))
    T=[(Q[min(i+1,m)]-Q[max(i-1,0)]).normalized() for i in range(m+1)]; u=T[0].orthogonal().normalized(); F=[[],[],[]]
    for i,t in enumerate(T):
        u=(u-t*u.dot(t)).normalized(); v=t.cross(u)
        for k in range(3): a=360*(i/n+k/3); F[k].append(Q[i]+(u*cs(a)+v*sn(a))*r*.48)
    for f,k in zip(F,K): _verme(f,r*.58,k,0,linea=linea,lati=12)

def _stringi(P,d):
    """lo stesso poligono, più stretto di d da ogni lato"""
    n=len(P); s=1 if sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(n))>0 else -1; Q=[]
    for i in range(n): a,b,c=Vector(P[i-1]),Vector(P[i]),Vector(P[(i+1)%n]); u,v=(b-a).normalized(),(c-b).normalized(); p,q=Vector((-u.y,u.x))*s,Vector((-v.y,v.x))*s; Q.append(tuple(b+(p+q)*d/(1+p.dot(q))))
    return Q

def _luce(pos,r=.05,scala=(1,.35,.6),rot=(0,0,0)): return sfera(r,pos,('bianco','luce'),scala=scala,rot=rot,linea=0)

# ------------------------------------------------------------------ dadi
_PUNTI={1:[(0,0)],2:[(-1,1),(1,-1)],3:[(-1,1),(0,0),(1,-1)],4:[(-1,1),(1,1),(-1,-1),(1,-1)],5:[(-1,1),(1,1),(0,0),(-1,-1),(1,-1)],6:[(-1,1),(1,1),(-1,0),(1,0),(-1,-1),(1,-1)]}
def _dado(facce,m,nero=('notte','lucido'),uno=None,l=1,r=.20):
    """un dado vero: spigoli tondi, puntini scavati. facce = {'davanti':3,'destra':2,'sopra':1}"""
    me=bpy.data.meshes.new('dado'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=l); bmesh.ops.translate(bm,verts=bm.verts,vec=(0,0,l/2)); bmesh.ops.bevel(bm,geom=bm.edges[:]+bm.verts[:],offset=r*l,segments=7,profile=.5,affect='EDGES',clamp_overlap=True); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bm.to_mesh(me); bm.free()
    _bordo(me.copy(),(0,0,l/2)); ob=_metti(bpy.data.objects.new('dado',me),(0,0,0),(0,0,0),m,0,0,0,angolo=40); T=bpy.data.meshes.new('tagli'); bt=bmesh.new()
    for f,n in facce.items():
        A={'davanti':Matrix.Translation((0,-l/2,l/2))@Matrix.Rotation(math.pi/2,4,'X'),'destra':Matrix.Translation((l/2,0,l/2))@Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Rotation(math.pi/2,4,'X'),'sopra':Matrix.Translation((0,0,l))}[f]
        q=(.18 if n==1 else .124)*l; d=q*.50; S=(q*q+d*d)/2/d
        for a,b in _PUNTI[n]:
            c=A@Vector((a*.235*l,b*.235*l,S-d)); z=bmesh.ops.create_uvsphere(bt,u_segments=40,v_segments=24,radius=S); bmesh.ops.translate(bt,verts=z['verts'],vec=c)
            P=[(math.sqrt(max(0,S*S-(S-h)**2))*.985 if h else 0,h-d+.006*l) for h in [d*k/9 for k in range(10)]]
            t=tornio(P,m=uno if uno and n==1 else nero,linea=0,angolo=180,lati=40); t.matrix_local=A@Matrix.Translation((a*.235*l,b*.235*l,0))
    bt.to_mesh(T); bt.free(); t=bpy.data.objects.new('tagli',T); bpy.context.collection.objects.link(t); t.parent=ob.parent; scava(ob,t); q=l/2-r*l; c=Vector((0,0,l/2)); dentro=lambda p: Vector([max(-q,min(q,x)) for x in p-c])
    _cuoci(ob,lambda p,f: (p-c-dentro(p)).normalized() if (f.center-c-dentro(f.center)).length>r*l*.97 and f.normal.dot(f.center-c-dentro(f.center))>0 else f.normal); bpy.data.objects.remove(t); return ob

def dadi():
    f=22; r=.2; h=r-((-.5+r)*sn(f)+r*cs(f)); x=-((.5-r)*cs(f)-r*sn(f)+r)-.012  # il bianco sta in bilico: uno spigolo a terra, l'altro contro il giallo
    with gruppo(rot=(0,0,-27)):
        with gruppo((.5,.06,0)): _dado({'davanti':2,'destra':1,'sopra':3},('giallo','lucido'))
        with gruppo((x,-.06,h),(0,-f,0)): _dado({'davanti':3,'destra':2,'sopra':1},W,uno=R)
    return dict(alza=27)

# ------------------------------------------------------------------ corona
def corona():
    n=200; t=.10; rg=lambda z: .84+.17*(max(0,z)/1.2)**1.7; G=[]
    for i in range(n):
        a=360*i/n; u=((a+90)/72)%1; s=1-2*min(u,1-u); h=.66+.64*((math.sqrt(s*s+.02)-.1414)/(math.sqrt(1.02)-.1414)); F=[]
        for k in range(11): z=(h-t/2)*k/10; F.append((rg(z)+t/2,z))
        for b in range(20,180,20): F.append((rg(h)+t/2*cs(b),h-t/2+t/2*sn(b)))
        for k in range(10,-1,-1): z=(h-t/2)*k/10; F.append((rg(z)-t/2,z))
        G.append([(q*cs(a),q*sn(a),z) for q,z in F])
    with gruppo(rot=(0,0,-13)):
        _pelle(G,O,anello=True,angolo=50)
        # la fodera di velluto, a spicchi
        s=tornio([(.80,.10),(.80,.42),(.74,.60),(.58,.74),(.34,.82),(.10,.85),(0,.85)],m=('#e23b4e','stoffa'),dolce=5,angolo=180,linea=.6)
        for v in s.data.vertices:
            a=math.atan2(v.co.y,v.co.x); q=math.hypot(v.co.x,v.co.y); v.co.z-=.055*abs(math.cos(a*4))**6*min(1,q/.3) if v.co.z>.5 else 0
        sfera(.09,(0,0,.86),O,scala=(1,1,.6),linea=.6)
        for z,r in((.075,.085),(.50,.06)): _anello(rg(z)+.055,r,(0,0,z),OS,linea=.8,n=90)
        for k in range(5):
            a=-90+72*k; z=1.30; sfera(.14,(rg(z)*cs(a),rg(z)*sn(a),z+.05),O)
        # le gemme: sette nella fascia, una su ogni punta davanti
        for g,z,c,r in((0,.295,'rosso',.165),(34,.295,'blu',.13),(-34,.295,'blu',.13),(66,.295,'rosso',.13),(-66,.295,'rosso',.13),(100,.295,'blu',.13),(-100,.295,'blu',.13),(0,.80,'blu',.125),(72,.80,'rosso',.115),(-72,.80,'rosso',.115)):
            a=g-90
            with gruppo(((rg(z)+.05)*cs(a),(rg(z)+.05)*sn(a),z),(10 if z>.5 else 0,0,g)):
                _anello(r*1.02,.034,(0,-.02,0),O,rot=(90,0,0),linea=.7,n=36); sfera(r,(0,-.02,0),(c,'lucido'),scala=(1,.62,1),linea=0); _luce((-r*.34,-r*.62,r*.40),r*.28)
    return dict(alza=19)

# ------------------------------------------------------------------ bersaglio
def _cuscino(a,b,h,m,linea=.6,z=0):
    """un anello gonfio visto di faccia, dal raggio a al raggio b"""
    c,q=(a+b)/2,(b-a)/2
    if a==0: P=[(0,z-.05),(b,z-.05),(b,z)]+[(b*cs(t),z+h*sn(t)**.8) for t in range(8,90,8)]+[(0,z+h)]
    else: P=[(a,z-.05),(b,z-.05)]+[(c+q*cs(t),z+h*sn(t)**.75) for t in range(0,181,10)]+[(a,z-.05)]
    return tornio(P,m=m,linea=linea,angolo=60,rot=(90,0,0),lati=96)

def bersaglio():
    L=('#e9a24c','legno'); r=(.86,-.36,.54)
    with gruppo(rot=(0,0,15)):
        for q in(-1,1): _verme([(q*.22,.38,1.6),(q*.80,.10,.05)],.095,L,0)
        _verme([(0,.40,1.6),(0,1.0,.05)],.09,L,0)
        with gruppo((0,0,1.27),(-7,0,0)):
            tornio([(0,-.18),(.96,-.18),(1.03,-.12),(1.05,-.02),(1.03,.02),(0,.02)],m=('#ffe2b0','lucido'),rot=(90,0,0),angolo=50,lati=96); cilindro(.90,.05,(0,0,0),('#8f1f38','opaco'),rot=(90,0,0),linea=0)
            _cuscino(.755,1.05,.13,W,1); _cuscino(.475,.735,.15,R,0); _cuscino(.215,.455,.16,W,0); _cuscino(0,.195,.20,R,0)
            with gruppo((0,-.13,0),_verso(r)):
                tubo([(0,0,0),(0,0,1.50)],.066,('giallo','lucido'),dolce=0); _verme([(0,0,1.46),(0,0,1.62)],.088,R,0,linea=.9)
                for k,c in enumerate(('cielo','blu','blu')):
                    with gruppo((0,0,.94),(0,0,120*k)): lastra(_tondo([(0,0),(25,-16),(25,-54),(0,-40)],3),.07,.0122,(0,0,0),(c,'lucido'),.025,centro=(-2,0),linea=.75)

# ------------------------------------------------------------------ campana
def _posa(g):
    """appoggia a terra tutto quello che sta nel gruppo"""
    def dentro(o):
        while o.parent:
            o=o.parent
            if o==g: return True
    bpy.context.view_layer.update(); g.location.z-=min((o.matrix_world@v.co).z for o in bpy.context.scene.objects if o.type=='MESH' and not o.hide_render and dentro(o) for v in o.data.vertices)

def campana():
    with gruppo(rot=(-18,11,0)) as g:
        P=[(0,1.42),(.40,1.32),(.55,1.05),(.61,.70),(.70,.36),(.86,.09),(.95,.0),(1.03,.0),(1.07,.06),(1.04,.14),(.92,.30),(.81,.55),(.755,.85),(.71,1.15),(.62,1.38),(.43,1.55),(.20,1.62),(0,1.63)]
        tornio(P,m=O,dolce=5,angolo=180,lati=96); tornio([(0,1.38),(.38,1.28),(.53,1.03),(.59,.70),(.68,.36),(.83,.10)],m=('#c26a10','opaco'),dolce=4,angolo=180,linea=0,lati=96)
        for z,r in((.40,.05),(.53,.032),(1.22,.045)): _anello(_raggio(P,z),r,(0,0,z),OS,linea=0,n=80)
        _striscia(P,-128,1.10,.70,.05,punto=.16)
        tornio([(0,1.56),(.19,1.58),(.20,1.68),(.13,1.73),(0,1.74)],m=OS,angolo=60,linea=.8); _anello(.225,.07,(0,0,1.95),O,rot=(90,0,0))
        with gruppo((0,0,1.1),(10,-2,0)): tubo([(0,0,0),(0,0,-1.05)],.06,('#8a4a24','plastica'),dolce=0,linea=.7); sfera(.25,(0,0,-1.17),('#c4602a','lucido')); _luce((-.10,-.19,-1.07),.055)
    _posa(g); return dict(alza=5)

# ------------------------------------------------------------------ coppa
_STELLA=[((50 if i%2==0 else 25)*math.sin(i*math.pi/5),(50 if i%2==0 else 25)*math.cos(i*math.pi/5)) for i in range(10)]
def _stella(r,alto,giro,m=W,linea=1):
    """una stella a facce, con la punta verso di te, stesa su un cilindro di raggio giro"""
    P=[(x*r/50,z*r/50) for x,z in _tondo(_STELLA,4.5,4)]; q=lambda x,y,z: ((giro+y)*math.sin(x/giro),giro-(giro+y)*math.cos(x/giro),z)
    return _pelle([[q(0,alto,0)]*len(P),[q(x,alto*.34,z) for x,z in P],[q(x,0,z) for x,z in P],[q(0,0,0)]*len(P)],m,linea=linea,angolo=9)

def coppa():
    N=('#2a2f3d','lucido')
    with gruppo(rot=(0,0,-17)):
        scatola((1.16,.92,.16),(0,0,0),N,.05); scatola((.98,.76,.34),(0,0,.14),N,.06); scatola((.56,.06,.17),(0,-.385,.225),O,.03,linea=.6)
        with gruppo((0,0,.47)):
            for q in(-1,1): tubo([(q*.66,0,1.42),(q*.98,0,1.50),(q*1.20,0,1.28),(q*1.10,0,.94),(q*.80,0,.74),(q*.46,0,.66)],.082,O)
            tornio([(0,0),(.34,0),(.37,.04),(.34,.09),(.22,.15),(.135,.25),(.12,.32),(.12,.34)],m=O,angolo=60); tornio([(0,.30),(.15,.30),(.205,.355),(.205,.40),(.15,.455),(0,.46)],m=OS,angolo=60,linea=.8)
            tornio([(0,.45),(.14,.46),(.30,.52),(.52,.66),(.68,.88),(.765,1.15),(.80,1.45),(.815,1.58),(.86,1.60),(.885,1.645),(.86,1.69),(.80,1.70),(.755,1.66),(.735,1.45),(.70,1.15),(.61,.92),(.45,.72),(.22,.62),(0,.60)],m=O,angolo=50,lati=96)
            _anello(.80,.035,(0,0,1.47),OS,linea=0,n=80)
        with gruppo((0,0,.47),(0,0,11)):
            with gruppo((0,-.795,1.10),(11,0,0)): _stella(.36,.15,.80)

# ------------------------------------------------------------------ scudo
def scudo():
    H=morbida([(0,1.98),(.30,1.86),(.60,1.78),(.735,1.68),(.775,1.48),(.765,1.12),(.66,.74),(.42,.36),(0,0)],6); n=len(H)-1
    y=lambda s,X: -X*.32*(.6*(1-abs(s))+.4*(1-abs(s)**2.4)); G=[]
    for i,(X,Z) in enumerate(H): zc=1.98*(1-i/n); F=[(k/10*X,y(k/10,X),zc+(Z-zc)*abs(k/10)) for k in range(-10,11)]; G.append(F+[(a,.10,c) for a,_,c in F[::-1]])
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-7,0,0)):
        _pelle(G,[('blu','lucido'),('mare','lucido')],colore=lambda i,j: 1 if 10<=j<20 else 0,linea=0,angolo=18)
        tubo([(a,0,c) for a,c in H]+[(-a,0,c) for a,c in H[-2:0:-1]],.105,O,dolce=0,chiuso=True)
        for a,c in((0,1.98),(.735,1.68),(-.735,1.68)): sfera(.135,(a,0,c),O)
        q=lambda x,z: (x,y(x/.77,.77)-.085,z)
        _verme([q(-.36,1.15),q(-.10,.88)],.118,W,0); _verme([q(-.10,.88),q(.12,1.13),q(.38,1.43)],.118,W,0)
        _verme([(-.555,y(.72,.77)-.012,1.26+.28*k/6) for k in range(7)],.034,('bianco','luce'),0,[.6,1,1,.6],0,14)

# ------------------------------------------------------------------ salvagente
def salvagente():
    q,r=.70,.31; g=20; G=[]; K=[]
    su=lambda a,b,d: ((q+d*cs(b))*cs(a),(q+d*cs(b))*sn(a),d*sn(b))
    for k in range(4):
        for a,d,c in [(g+90*k-21+42*i/16,1.045,1) for i in range(17)]+[(g+90*k+21+48*i/18,1,0) for i in range(19)]: G.append([su(a,b,r*d) for b in range(0,360,9)]); K.append(c)
    def corda(a): s=math.sin(math.pi*((a-g)%90)/90)**.85; q=.975+.105*s; return (q*cs(a),q*sn(a),.255-.085*s)
    with gruppo(rot=(0,0,-15)), gruppo(rot=(-10,0,0)), gruppo((0,0,1.05),(90,0,0)):
        _pelle(G,[W,R],anello=True,colore=lambda i,j: K[i] and K[(i+1)%len(K)],angolo=30)
        # la cima ritorta gira attorno al bordo e fa pancia fra un fermo d'oro e l'altro
        _corda([corda(g+3*i) for i in range(120)],.062,(('mare','stoffa'),('mare','stoffa'),('bianco','stoffa')))
        for k in range(4): a=g+90*k; c=Vector((.985*cs(a),.985*sn(a),.262)); t=Vector((-sn(a),cs(a),0))*.07; _verme([tuple(c-t),tuple(c+t)],.092,O,0,linea=.8)

# ------------------------------------------------------------------ medico
_CROCE=lambda a,b: [(-b,-a),(b,-a),(b,-b),(a,-b),(a,b),(b,b),(b,a),(-b,a),(-b,b),(-a,b),(-a,-b),(-b,-b)]
def medico():
    # valigetta rossa con la croce bianca: la croce rossa sul bianco è un emblema protetto, non si può usare
    w,d,h=2.0,.78,1.28; N=('notte','plastica')
    with gruppo(rot=(0,0,-19)):
        for x in(-.68,.68): scatola((.30,.60,.09),(x,0,0),N,.03)
        scatola((w,d,h),(0,0,.06),R,.21,seg=7); lastra(_tondo([(-w/2-.02,-h/2-.02),(w/2+.02,-h/2-.02),(w/2+.02,h/2+.02),(-w/2-.02,h/2+.02)],.27),.13,1,(0,.06,.06+h/2),W,.03,linea=.6,centro=(0,0))
        for x in(-1,1): scatola((.24,.36,.10),(x*.72,.06,h+.04),O,.035,linea=.8); scatola((.22,.26,.10),(x*.37,.06,h+.05),O,.035,linea=.8)
        tubo([(-.37,.06,h+.08),(-.36,.06,h+.30),(-.24,.06,h+.42),(.24,.06,h+.42),(.36,.06,h+.30),(.37,.06,h+.08)],.09,N)
        lastra(_tondo(_CROCE(.45,.165),.085),.13,1,(-.04,-d/2-.105,.06+h/2),W,.05,centro=(0,0))
        with gruppo((.70,-d/2-.055,.37),(0,-38,0)):
            lastra(_tondo([(-.31,-.105),(.31,-.105),(.31,.105),(-.31,.105)],.10),.06,1,(0,0,0),('#ffc49f','opaco'),.02,linea=.7,centro=(0,0)); scatola((.19,.05,.19),(0,-.02,-.095),('#ffe6d6','opaco'),.02,linea=0)
            for a in(-.22,.22):
                for b in(-.045,.045): sfera(.017,(a,-.03,b),'#c8674a',linea=0)

# ------------------------------------------------------------------ gara
def _pedina(pos,k,q=1):
    with gruppo(pos,scala=q): tornio([(0,0),(.23,0),(.25,.045),(.23,.10),(.155,.15),(.105,.34),(.095,.42),(.165,.45),(.165,.50),(0,.52)],m=(k,'lucido'),angolo=50); sfera(.18,(0,0,.63),(k,'lucido')); _luce((-.07,-.14,.71),.045)

def gara():
    with gruppo(rot=(0,0,-18)):
        for x,h,t,k,a,p in((-.78,.72,'2','giallo',.42,'blu'),(.78,.50,'3','giallo',.31,'smeraldo'),(0,1.06,'1','arancio',.60,'rosso')):
            scatola((.78,.88,h),(x,0,0),(k,'opaco'),.05); scatola((.84,.94,.10),(x,0,h-.02),W,.04); testo(t,a,(x,-.455,(h-a)/2-.01),'notte',.07); _pedina((x,0,h+.08),p,1.12 if t=='1' else .88)
        with gruppo((0,0,1.14+1.12*.78),(0,-9,0)):
            tornio([(0,0),(.13,0),(.145,.10),(0,.10)],m=O,angolo=50); [(cilindro(.055,.12,(.115*cs(a),.115*sn(a),.07),O,r2=.012,smusso=.004,linea=.7),sfera(.034,(.115*cs(a),.115*sn(a),.20),O,linea=.7)) for a in range(-90,270,72)]

# ------------------------------------------------------------------ freccia
def _lume(p,r):
    """una lampadina accesa: il globo, il cuore più chiaro, l'alone e la luce vera che cade attorno"""
    lampada(p,1.3,'#ffcf6a',r*.8); _luce((p[0]-r*.30,p[1]-r*1.02,p[2]+r*.34),r*.26,(1,.4,.75))
    for q,d,m in((1,0,mat('#ffe58a','luce',forza=2.4)),(.80,.34,mat('#fff3c0','luce',forza=2.4)),*[(q,0,mat('#ffc83a','alone',velo=v,forza=1.4)) for q,v in((1.30,.13),(1.60,.09),(1.95,.06))]): sfera(r*q,(p[0],p[1]-r*d,p[2]),m,linea=0).visible_shadow=False

def freccia():
    """la freccia di un'insegna: una vasca d'oro con dentro le lampadine accese"""
    G=[(-1.12,.40),(-.10,.40),(-.10,.95),(1.18,0),(-.10,-.95),(-.10,-.40),(-1.12,-.40)]; P=_tondo(_stringi(G,.125),[.12,.05,.12,.17,.12,.05,.12]); G=_tondo(G,[.22,.09,.24,.30,.24,.09,.22])
    with gruppo((0,0,.95),(0,0,-20)):
        lastra([G,P],.46,1,m=O,smusso=.05,centro=(0,0)); lastra([tuple(Vector(a).lerp(Vector(b),.6)) for a,b in zip(G,P)],.16,1,(0,0,0),('corallo','lucido'),.01,linea=0,centro=(0,0))
        for x,z in((-.83,0),(-.48,0),(-.13,0),(.69,0),(.42,.235),(.42,-.235),(.15,.47),(.15,-.47)): _lume((x,-.15,z),.108)

# ------------------------------------------------------------------ megafono
def megafono():
    C=('corallo','lucido'); b=4; E=[(.20,.40),(.22,.66),(.29,1.0),(.41,1.34),(.58,1.66),(.80,1.92)]
    with gruppo(rot=(0,0,-29)):
        with gruppo((0,0,.76),(0,90-b,0)):
            tornio([(0,-.03),(.17,-.03),(.25,.01),(.28,.08),(.28,.40),(.25,.45),(0,.46)],m=W,angolo=50); _anello(.275,.035,(0,0,.24),('pesca','lucido'),linea=.6)
            tornio(E+[(.77,1.93),(.53,1.64),(.34,1.32),(.2,1.03),(0,.98)],m=C,dolce=5,angolo=60,lati=96); tornio([(.755,1.935),(.51,1.64),(.32,1.32),(.18,1.04),(0,1.0)],m=mat('#ff9a74','opaco',emis=.18),dolce=5,angolo=180,linea=0,lati=96)
            tornio([(_raggio(E,z)+.012,z) for z in (1.12,1.18,1.24,1.30,1.36,1.42)],m=W,linea=0,lati=96,angolo=180); _anello(.80,.085,(0,0,1.93),W,n=96)
            tornio([(0,1.80),(.09,1.78),(.16,1.70),(.19,1.55),(.20,1.1)],m=O,dolce=4,angolo=180,linea=.8)
        with gruppo((.24,0,.03),(0,9,0)): scatola((.34,.32,.72),(0,0,0),('giallo','lucido'),.13,seg=6); _verme([(.185,0,.31),(.185,0,.47)],.075,R,0,linea=.8)
        for q,w in((.62,29),(.90,34)): _verme([(2.0+q*cs(a),0,.90+q*sn(a)) for a in [w*k/8 for k in range(-8,9)]],.07,R,0)

# ------------------------------------------------------------------ ombrello
def ombrello():
    n,q=8,20; T=[k/20 for k in range(21)]; A=[-90-180/n+360*j/n/q for j in range(n*q)]; H=.84
    def p(a,t,d=0):
        b=math.sin(math.pi*(((a+90+180/n)%(360/n))/(360/n))); f=t*84; o=(1.04-d)*sn(f)*(1-.05*b*t*t); return (o*cs(a),o*sn(a),(H-d)*(cs(f)-cs(84))/(1-cs(84))+.17*b*t**5)
    with gruppo(rot=(-17,13,0)) as g:
        _pelle([[p(a,t) for a in A] for t in T]+[[p(a,t,.05) for a in A] for t in T[::-1]],[W,R],colore=lambda i,j: (j//q)%2,angolo=24)
        for k in range(n): a=-90-180/n+360*k/n; x,y,z=p(a,1,.03); sfera(.06,(x,y,z-.06),O,linea=.8); tubo([p(a,t,.07) for t in T[1:]]+[(x,y,z-.05)],.018,('#cfd8e6','argento'),dolce=0,linea=0)
        tornio([(0,H-.03),(.10,H-.03),(.115,H+.03),(.055,H+.08),(.045,H+.20),(.02,H+.25),(0,H+.255)],m=O,angolo=50)
        tubo([(0,0,H-.1),(0,0,-.95)],.05,('#cfd8e6','argento'),dolce=0,linea=.9); tornio([(0,-.98),(.09,-.98),(.10,-.94),(.10,-.88),(.08,-.85),(0,-.85)],m=O,angolo=50,linea=.8)
        _verme([(0,0,-.96),(0,0,-1.10),(0,0,-1.22),(-.05,0,-1.36),(-.18,0,-1.43),(-.31,0,-1.36),(-.36,0,-1.22)],.088,('#b5522c','legno'))
    _posa(g); return dict(alza=5)

# ------------------------------------------------------------------ chiavi
def _chiave(m,l=1.75,denti=((.13,.36,.17),(.44,.27,.15))):
    """una chiave in piedi: la testa è un anello attorno all'origine, il gambo scende"""
    _anello(.32,.125,rot=(90,0,0),m=m); tornio([(0,-l),(.07,-l),(.10,-l+.04),(.10,-.66),(.155,-.64),(.155,-.56),(.11,-.54),(.11,-.51),(.175,-.49),(.175,-.40),(.10,-.36),(0,-.34)],m=m,angolo=45)
    for z,w,h in denti: scatola((w,.14,h),(-w/2-.05,0,-l+z-h/2),m,.035)

def _casina():
    """il portachiavi: una casetta piena, con il tetto grosso"""
    lastra(_tondo([(-.29,0),(.29,0),(.29,-.36),(0,-.62),(-.29,-.36)],[.07,.07,.03,.03,.03]),.20,1,m=('crema','lucido'),smusso=.035,centro=(0,0)); _verme([(-.38,0,.33),(0,0,.67),(.38,0,.33)],.078,R,0)
    lastra(_tondo([(-.085,0),(.085,0),(.085,-.24),(-.085,-.24)],[.01,.01,.08,.08]),.05,1,(0,-.11,.02),('mare','lucido'),.015,linea=.5,centro=(0,0))

def chiavi():
    S=mat('#cfd8e6','argento',rough=.30)
    with gruppo(rot=(0,0,-10)):
        with gruppo((-.25,-.14,1.50),(0,-38,0)): _chiave(O,1.82); _striscia([(.10,-1.6),(.10,-.7)],-120,-1.25,-.80,.022,dolce=0)
        with gruppo((-.50,.18,1.64),(0,17,0)): _chiave(S,1.84,((.12,.26,.13),(.34,.20,.12),(.55,.26,.13)))
        _verme([(-.42+.37*cs(a)*cs(-52),.03+.37*cs(a)*sn(-52),1.94+.37*sn(a)) for a in range(-90,271,10)],.045,R,0,linea=.9)
        _verme([(-.30,.05,1.50),(-.24,.04,1.1),(-.22,.03,.72)],.040,S,linea=.7); _anello(.075,.03,(-.22,.03,.76),S,rot=(90,0,0),linea=.7,n=28)
        with gruppo((-.22,.03,.02),(0,-4,0)): _casina()

# ------------------------------------------------------------------ forbici
def _fetta(x0,x1,riccio=0,w=1.7,h=.96):
    """il pezzo di banconota fra x0 e x1, costruito già tagliato: angoli tondi solo sul bordo vero, la cornice si ferma sul taglio. riccio = quanto la carta si arriccia lì"""
    t=x1 if x1<w/2 else x0; y=lambda x: su_foglio(w,.045,x,2.2)-riccio*max(0,1-abs(x-t)/.5)**2; e=.41*w; r=.07; ver='#1f7a55'; a,b=max(x0,-e),min(x1,e)
    def orlo(x): d=max(0,r-min(x+w/2,w/2-x)); return r-math.sqrt(max(0,r*r-d*d))
    X=sorted([x0+(x1-x0)*i/30 for i in range(31)]+[x for q in(-1,1) for k in range(15,90,15) for x in [q*(w/2-r+r*cs(k))] if x0<x<x1])
    _pelle([[(x,y(x)+d,orlo(x)+(h-2*orlo(x))*k/10) for d,R in((-.016,range(11)),(.016,range(10,-1,-1))) for k in R] for x in X],('#5fdca6','carta'),tappi=True,angolo=50)
    for z in(.096*h,.904*h): tubo([(x,y(x)-.018,z) for x in [a+(b-a)*i/14 for i in range(15)]],.014,ver,dolce=0,linea=0)
    for x in(-e,e): tubo([(x,y(x)-.018,.096*h),(x,y(x)-.018,.904*h)],.014,ver,dolce=0,linea=0) if x0<x<x1 else None
    for x,z in((-.46,.6),(.565,.16)): testo('•••',h*.22,(x,y(x)-.020,h*z),ver,.014,rot=(0,0,math.degrees(math.atan((y(x+.02)-y(x-.02))/.04)))) if x0<x<x1 else None
    if x0<0<x1: moneta(h*.25,(0,y(0)-.03,h*.25),linea=.7,spessore=.05)

def forbici():
    S=('#b9c6da','argento')
    with gruppo(rot=(0,0,-13)):
        with gruppo((-.34,0,0)): _fetta(-.85,.42,-.07)
        with gruppo((.42,.20,0),(0,17,-5)) as g: _fetta(.42,.85,.05); _posa(g)
        with gruppo((.38,0,1.02),(0,1,0)):
            for q,y in((-1,.10),(1,-.13)):
                with gruppo((0,y,0),(0,q*21,0)):
                    lastra(_tondo([(q*.09,-.20),(q*.09,1.04),(-q*.01,1.04),(-q*.115,.74),(-q*.165,.30),(-q*.165,-.20)],[.05,.05,.05,.25,.2,.05]),.09,1,(0,0,0),S,.025,centro=(0,0))
                    # il filo: una faccetta più chiara lungo il taglio; davanti anche un riflesso lungo la lama
                    lastra(_tondo([(q*.088,-.05),(q*.088,1.02),(q*.015,1.0),(-q*.012,.55),(0,-.05)],[.01,.03,.03,.15,.01]),.03,1,(0,-.045,0),('#f4f8ff','plastica'),.010,linea=0,centro=(0,0))
                    _verme([(-.108,-.05,-.22),(-.103,-.05,-.40),(-.082,-.05,-.62)],.020,('bianco','luce'),4,[.5,1,1,.5],0,10) if q>0 else None
                    _verme([(-q*.03,0,.17),(q*.03,0,.30),(q*.13,0,.48)],.115,R); _pelle([[(q*.29+(.24+.10*cs(b))*cs(a),.10*sn(b),.78+(.31+.10*cs(b))*sn(a)) for b in range(0,360,20)] for a in range(0,360,6)],R,anello=True)
            cilindro(.115,.34,(0,.13,0),O,rot=(90,0,0),linea=.8); lastra(_tondo([(-.085,-.02),(.085,-.02),(.085,.02),(-.085,.02)],.017),.02,1,(0,-.215,0),OS,.004,rot=(0,35,0),linea=0,centro=(0,0))

# ------------------------------------------------------------------ scarpe
def scarpe():
    # ogni riga della tomaia parte dal bordo della suola e sale fino al collo: quattro giri di punti la guidano (metà piede, l'altra è lo specchio)
    M=[((1.02,0,.25),(1.10,0,.62),(.38,0,.61),(-.10,0,1.05)),((.91,.25,.23),(.97,.27,.58),(.40,.15,.61),(-.11,.05,1.045)),((.64,.385,.2),(.66,.45,.54),(.27,.26,.68),(-.14,.10,1.03)),((.25,.375,.2),(.24,.45,.50),(.0,.31,.74),(-.22,.155,.98)),((-.15,.32,.2),(-.16,.39,.48),(-.36,.29,.74),(-.40,.195,.92)),((-.55,.315,.2),(-.56,.38,.46),(-.62,.28,.74),(-.62,.20,.92)),((-.86,.24,.2),(-.90,.30,.46),(-.93,.21,.80),(-.86,.145,1.0)),((-1.0,0,.2),(-1.08,0,.46),(-1.04,0,.82),(-.97,0,1.10))]
    M+=[tuple((x,-y,z) for x,y,z in c) for c in M[-2:0:-1]]; F=[morbida([c[k] for c in M],10,True) for k in range(4)]; n=len(F[0])
    def S(u,t,d=0):
        def P(u,t): j=u%n; a=int(j); c=[Vector(f[a]).lerp(Vector(f[(a+1)%n]),j-a) for f in F]; q=1-t; return c[0]*q**3+c[1]*3*q*q*t+c[2]*3*q*t*t+c[3]*t**3
        p=P(u,t)
        if not d: return tuple(p)
        e=P(u+.5,t)-P(u-.5,t); g=P(u,min(1,t+.02))-P(u,max(0,t-.02)); return tuple(p+e.cross(g).normalized()*d)
    def toppa(f,m,d=.02,a=16,b=16,linea=.5): _pelle([[S(*f(i/a,j/b),d if 0<i<a and 0<j<b else -.012) for j in range(b+1)] for i in range(a+1)],m,giro=False,linea=linea,angolo=60)
    with gruppo(rot=(0,0,-20)):
        # suola: battistrada color caramella, gomma bianca alta, un filo rosso dove comincia la tomaia
        N=[Vector((F[0][(j+1)%n][1]-F[0][j-1][1],F[0][j-1][0]-F[0][(j+1)%n][0],0)).normalized() for j in range(n)]; giu=lambda x: .10*max(0,(x-.42)/.62)**2
        giro=lambda z,d: [(F[0][j][0]+N[j].x*d,F[0][j][1]+N[j].y*d,z+giu(F[0][j][0])) for j in range(n)]
        for L,m in(([(0,-.01),(.005,.06),(.03,.09),(.115,.095),(.13,.04)],('#f2a63c','gomma')),([(.11,.03),(.115,.10),(.145,.12),(.22,.12),(.29,.105),(.325,.07),(.335,-.03)],W)): _pelle([giro(z,d) for z,d in L],m,tappi=True,angolo=60)
        tubo(giro(.328,.052),.024,('#c92f3c','gomma'),dolce=0,chiuso=True,linea=0)
        # tomaia, collo imbottito, dentro scuro, linguetta che spunta
        _pelle([[S(j,t/24) for j in range(n)] for t in range(25)],R,angolo=180)
        tubo(F[3],.075,W,dolce=0,chiuso=True); _pelle([[((x+.5)*a-.5,y*b,z+d) for x,y,z in F[3]] for a,b,d in((.90,.76,.055),(.84,.60,.03),(.80,.54,-.03),(.78,.52,-.3),(.01,.01,-.4))],('#5b1524','stoffa'),linea=0)
        with gruppo((-.10,0,.86),(0,20,0)): scatola((.11,.36,.44),(0,0,0),R,.055)
        # punta e tallone di gomma, fascia sul fianco
        def dove(u,x):
            t=0
            while t<1 and S(u,t)[0]>x: t+=.01
            return t
        toppa(lambda s,t: (-24+48*s,t*dove(-24+48*s,.66+.10*abs(2*s-1)**2)),W); toppa(lambda s,t: (54+32*s,t*(.25+.55*(1-abs(2*s-1)**2.5))),W)
        for u in(96,105): toppa(lambda s,t: (u+4.6*s,.02+t*.66),W,a=6)
        # sotto i lacci la linguetta è più scura; quattro lacci belli dritti, con gli occhielli d'oro
        def lato(y,t):
            u=0
            while abs(S(u,t)[1])<abs(y) and abs(u)<50: u+=.25 if y>0 else -.25
            return u
        toppa(lambda s,t: (lato(.13*(2*s-1),.47+.46*t),.47+.46*t),('#b3243a','stoffa'),.012,linea=0)
        for k in range(4):
            t=.515+k*.115; w=.215-.012*k; _verme([S(lato(y*w,t),t,.045) for y in(-1,-.75,-.4,0,.4,.75,1)],.050,W,4,linea=.75); [sfera(.052,S(lato(q*(w+.035),t),t,.012),O,linea=.5) for q in(-1,1)]
    # cartellino, infilato nella linguetta
    with gruppo((.68,-.42,1.02),(0,8,-4)):
        E=_tondo([(14,0),(128,0),(128,60),(14,60),(0,45),(0,15)],[6,9,9,6,6,6]); B=[(16+6*cs(a),30+6*sn(a)) for a in range(0,360,20)]
        lastra([E,B],.09,.0100,(0,0,0),('giallo','lucido'),.025); testo('−20%',.29,(.105,-.05,.155),'notte',.03)
    _verme([(-.045,-.08,1.10),(-.09,-.20,1.24),(-.05,-.32,1.43),(.08,-.42,1.53),(.20,-.48,1.46),(.22,-.36,1.35)],.030,('notte','opaco'),linea=.35,lati=12)
    return dict(alza=19)
