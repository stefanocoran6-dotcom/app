# colline, neve, deserto, foresta, nuvole, binari. p = la tinta del capitolo
from pezzi import *

# ---- i ferri di questo file
_E=math.radians(9); _C,_S=math.cos(_E),math.sin(_E)
def _vede(x,y,z):
    """dove cade un punto nel quadro: (percento da sinistra, percento dall'alto)"""
    r,h=y+17.5*_C,z-4-17.5*_S; d=r*_C-h*_S; return 50+175*x/d,50-175*(r*_S+h*_C)/d
def _la(sx,sy,y):
    """il punto che a distanza y cade lì nel quadro"""
    r=y+17.5*_C; q=(50-sy)/175; h=r*(q*_C-_S)/(_C+q*_S); return ((sx-50)/175*(r*_C-h*_S),y,h+4+17.5*_S)
def _nasce(nome,V,F,m,linea=.8,pos=(0,0,0),rot=(0,0,0),angolo=180,smusso=0,fuori=False):
    me=bpy.data.meshes.new(nome); bm=bmesh.new(); W=[bm.verts.new(v) for v in V]
    for f in F:
        try: bm.faces.new([W[i] for i in f])
        except ValueError: pass
    if fuori: bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bm.to_mesh(me); bm.free(); return studio._metti(bpy.data.objects.new(nome,me),pos,rot,m,linea,smusso,3,angolo=angolo)
def _gobba(x,y,cx,cy,rx,ry,h): return h*math.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2)
def _terra(f,x0,x1,y0,y1,k,n=96,m=64,linea=.8,tipo='opaco'):
    """un terreno: z=f(x,y)"""
    q=n+1; return _nasce('terra',[(X:=x0+(x1-x0)*i/n,Y:=y0+(y1-y0)*j/m,f(X,Y)) for j in range(m+1) for i in range(q)],[(j*q+i,j*q+i+1,j*q+q+i+1,j*q+q+i) for j in range(m) for i in range(n)],(k,tipo),linea)
def _nastro(P,f,largo,k,alto=.05,linea=.5,passi=10,tipo='opaco'):
    """una striscia che segue il terreno: strade, sentieri, ruscelli. P = [(x,y,quanto larga)]"""
    C=morbida([(*p[:2],p[2] if len(p)>2 else 1) for p in P],passi); V=[]; n=5; q=n+1
    for i,(x,y,w) in enumerate(C):
        a,b=C[max(0,i-1)],C[min(len(C)-1,i+1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        for j in range(q): t=(j/n-.5)*largo*w; X,Y=x-dy/l*t,y+dx/l*t; V.append((X,Y,f(X,Y)+(alto if 0<j<n else -.02)))
    return _nasce('nastro',V,[(i*q+j,i*q+q+j,i*q+q+j+1,i*q+j+1) for i in range(len(C)-1) for j in range(n)],(k,tipo),linea)
def _pasta(P,k,grana=.08,linea=.8,tipo='opaco',pos=(0,0,0),rot=(0,0,0),liscia=3):
    """tante palle fuse in un pezzo solo, (x,y,z,r) o (x,y,z,rx,ry,rz): nuvole, chiome, lana, neve"""
    me=bpy.data.meshes.new('pasta'); bm=bmesh.new()
    for x,y,z,*r in P: bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1,matrix=Matrix.Translation((x,y,z))@Matrix.Diagonal((*(r*3 if len(r)==1 else r),1)))
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('pasta',me); bpy.context.collection.objects.link(o); R=o.modifiers.new('fondi','REMESH'); R.mode='VOXEL'; R.voxel_size=grana
    if liscia: S=o.modifiers.new('liscia','SMOOTH'); S.factor=.5; S.iterations=liscia
    m2=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); return studio._metti(bpy.data.objects.new('pasta',m2),pos,rot,(k,tipo),linea,0,0,angolo=180)
def _spicchi(prof,n,K,pos=(0,0,0),rot=(0,0,0),gonfio=.1,dolce=6,lati=8,linea=1,tipo='opaco',dove=None):
    """un tornio a spicchi gonfi: mongolfiere, cipressi, abeti. K = i colori che si alternano; dove(spicchio,altezza da 0 a 1) sceglie quale"""
    Q=morbida(prof,dolce) if dolce else prof; N=n*lati; K=[K] if isinstance(K,str) else K; z0,z1=min(z for _,z in Q),max(z for _,z in Q)
    V=[((R:=max(r,.002)*(1-gonfio*(1-abs(math.sin(i/lati*math.pi))**.8)))*math.cos(i/N*math.tau),R*math.sin(i/N*math.tau),z) for r,z in Q for i in range(N)]
    o=_nasce('spicchi',V,[(j*N+i,j*N+(i+1)%N,j*N+N+(i+1)%N,j*N+N+i) for j in range(len(Q)-1) for i in range(N)]+[tuple(range(N))[::-1],tuple(range((len(Q)-1)*N,len(Q)*N))],(K[0],tipo),linea,pos,rot,fuori=True)
    for k in K[1:]: o.data.materials.append(mat(k,tipo)); o.data.materials.append(studio._nera(scuro(k,.42)))
    if len(K)>1:
        for f in o.data.polygons: a=math.atan2(f.center.y,f.center.x)%math.tau; i=int(a/math.tau*n); f.material_index=2*((dove(i,(f.center.z-z0)/(z1-z0)) if dove else i)%len(K))
    return o
def _sfuma(ob,k2,da,a,macchie=0,scala=.35,asse=2):
    """il colore di un pezzo cambia dolcemente da un'altezza all'altra (coordinate del mondo), con qualche macchia larga"""
    m=ob.data.materials[0].copy(); N=m.node_tree.nodes; L=m.node_tree.links; p=next(n for n in N if n.type=='BSDF_PRINCIPLED'); c=p.inputs['Base Color'].links[0].from_socket; g=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],s.inputs[0]); r=N.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=da; r.inputs[2].default_value=a; v=s.outputs[asse]
    if macchie: t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scala; t.inputs['Detail'].default_value=1; L.new(g.outputs['Position'],t.inputs[0]); u=N.new('ShaderNodeMath'); u.operation='MULTIPLY_ADD'; L.new(t.outputs[0],u.inputs[0]); u.inputs[1].default_value=macchie*2; w=N.new('ShaderNodeMath'); w.operation='SUBTRACT'; L.new(v,w.inputs[0]); w.inputs[1].default_value=macchie; L.new(w.outputs[0],u.inputs[2]); v=u.outputs[0]
    L.new(v,r.inputs[0]); x=N.new('ShaderNodeMix'); x.data_type='RGBA'; L.new(r.outputs[0],x.inputs[0]); L.new(c,x.inputs[6]); x.inputs[7].default_value=studio.rgb(k2); L.new(x.outputs[2],p.inputs['Base Color']); L.new(x.outputs[2],p.inputs['Emission Color']); ob.data.materials[0]=m; return ob
def _velo(V,F,A,k='#fffbd6',velo=.2,forza=1.2):
    """un velo di luce che sfuma: A = quanta luce c'è in ogni vertice, da 0 a 1"""
    me=bpy.data.meshes.new('velo'); me.from_pydata([tuple(v) for v in V],[],F); me.attributes.new('velo','FLOAT','POINT').data.foreach_set('value',A)
    m=mat(k,'alone',velo=velo,forza=forza).copy(); N=m.node_tree.nodes; L=m.node_tree.links; x=next(n for n in N if n.type=='MIX_SHADER'); a=N.new('ShaderNodeAttribute'); a.attribute_name='velo'; u=N.new('ShaderNodeMath'); u.operation='MULTIPLY'; u.inputs[1].default_value=velo; L.new(a.outputs['Fac'],u.inputs[0]); L.new(u.outputs[0],x.inputs[0])
    o=studio._metti(bpy.data.objects.new('velo',me),(0,0,0),(0,0,0),m,0,0,0); o.visible_shadow=o.visible_diffuse=o.visible_glossy=False; return o
def _raggio(a,b,c,d,velo=.2,k='#fffbd6',n=6,m=12):
    """un raggio di luce fra quattro punti (alto a sinistra, alto a destra, basso a destra, basso a sinistra): sfuma ai lati e in fondo"""
    a,b,c,d=[Vector(v) for v in(a,b,c,d)]; V=[(a.lerp(b,i/n)).lerp(d.lerp(c,i/n),j/m) for j in range(m+1) for i in range(n+1)]; q=n+1
    return _velo(V,[(j*q+i,j*q+i+1,j*q+q+i+1,j*q+q+i) for j in range(m) for i in range(n)],[math.sin(math.pi*i/n)**.8*(1-(j/m)**2.2) for j in range(m+1) for i in range(q)],k,velo)
def _chiazza(x,y,a,b,velo=.3,k='#fff9c8',f=None,z=.03,piatta=True):
    """una macchia di luce morbida: a terra (segue f) o in piedi, come un bagliore"""
    N=28; R=[0,.3,.55,.78,1]; P=[(x+a*r*math.cos(i/N*math.tau),(b*r*math.sin(i/N*math.tau))) for r in R for i in range(N)]; V=[(u,y+v,(f(u,y+v) if f else 0)+z) if piatta else (u,y,z+v) for u,v in P]
    return _velo(V,[(j*N+i,j*N+(i+1)%N,j*N+N+(i+1)%N,j*N+N+i) for j in range(len(R)-1) for i in range(N)],[(1-r*r)**1.3 for r in R for i in range(N)],k,velo)
def _nube(q=1,k='bianco',seme=1,pos=(0,0,0),largo=1,linea=.7,pancia=.35):
    """una nuvola di panna, piatta sotto"""
    g=random.Random(seme); P=[(-1.15*largo,0,0,.46),(-.55*largo,.05,.30,.66),(.22*largo,0,.46,.80),(.88*largo,.05,.16,.58),(1.38*largo,0,-.06,.38),(-.15*largo,-.30,.02,.56),(.62*largo,-.28,-.02,.46),(-.80*largo,-.22,-.05,.42)]+[(g.uniform(-1,1)*largo,g.uniform(-.4,.2),g.uniform(-.1,.55),g.uniform(.22,.34)) for _ in range(5)]
    with gruppo(pos,scala=q): o=_pasta(P,k,.055,linea,liscia=4)
    for v in o.data.vertices:
        if v.co.z<-pancia*.55: v.co.z=-pancia*.55+(v.co.z+pancia*.55)*.28
    return o

# ---- colline
def _cipresso(x,y,z,h=1.8,k='#2c8a5f',seme=0):
    with gruppo((x,y,z-.05),(0,0,seme*37)): cilindro(.07,.3,(0,0,0),('cuoio','legno'),smusso=.01,linea=.5); _spicchi([(.02,.14*h),(.13*h,.17*h),(.175*h,.34*h),(.15*h,.58*h),(.085*h,.82*h),(.01,1.02*h)],6,k,gonfio=.17,dolce=5,linea=.8)
def _pecora(pos,giro=0,q=1,su=0,ombra='#c9b8ec'):
    """una pecora paffuta che guarda verso +x; su = quanto alza il muso"""
    m='#4b3f63'
    with gruppo(pos,(0,0,giro),q):
        _sfuma(_pasta([(-.30,0,.84,.44),(.28,0,.86,.44),(0,0,.90,.50),(.54,0,1.00,.33),(-.58,0,.88,.32),(-.22,-.30,.82,.30),(.22,-.32,.82,.30),(-.22,.30,.82,.30),(.22,.32,.82,.30),(-.28,-.08,1.22,.29),(.10,.08,1.27,.31),(.40,-.10,1.24,.27),(-.50,-.22,.66,.25),(.44,-.24,.66,.25),(0,-.32,.60,.27),(-.05,-.30,1.06,.27),(-.84,0,.98,.15)],ombra,.04,linea=1.1,liscia=2),'#fffaf0',pos[2]+.30*q,pos[2]+.95*q)
        for a,b in((-.42,-.20),(.36,-.20),(-.36,.24),(.42,.24)): cilindro(.09,.46,(a,b,0),(m,'opaco'),smusso=.03,linea=.7)
        with gruppo((.84,0,1.16),(0,-su,0)):
            sfera(.27,(.13,0,-.02),(m,'plastica'),scala=(1.22,.88,.92)); _pasta([(-.06,0,.24,.17),(.07,.05,.25,.13),(.05,-.09,.23,.13)],'#fffaf0',.04,linea=.7)
            for s in(-1,1): sfera(.13,(-.06,s*.31,.04),(m,'plastica'),scala=(.55,1.25,.62),rot=(s*-24,0,0),linea=.7); sfera(.085,(.22,s*.175,.08),('bianco','lucido'),linea=.4); sfera(.045,(.285,s*.215,.085),('nero','lucido'),linea=0)
def _aquilone(k1,k2,k3):
    """l'aquilone: il filo si lega al centro (0,0,0), la punta di sotto è a z=-1.27"""
    for d,k in(('M0 0V-62L-50 0Z',k1),('M0 0V-62L50 0Z',k2),('M0 0V88L-50 0Z',k2),('M0 0V88L50 0Z',k1)): lastra(d,.09,.0145,(0,0,0),(k,'stoffa'),.02,centro=(0,0),linea=1)
    for a,b in(((0,-.07,.90),(0,-.07,-1.26)),((-.72,-.07,0),(.72,-.07,0))): tubo([a,b],.036,('crema','legno'),dolce=0,linea=.4)
def _coda(P,K):
    C=morbida(P,10); tubo(C,.034,('crema','stoffa'),dolce=0,linea=.6); n=len(C)
    for i,k in enumerate(K):
        a=C[int(n*(i+.75)/len(K))-1]
        with gruppo(a,(0,(-20,24,-14)[i%3],0)): [lastra([(0,0),(s*20,-13),(s*20,13)],.07,.0145,(0,-.02,0),(k,'stoffa'),.015,centro=(0,0),linea=.8) for s in(-1,1)]; sfera(.055,(0,-.05,0),(k,'plastica'),linea=0)
def _podere(k='#ffe3b3',t='#ea7440'):
    """la casa in cima al colle: corpo lungo, torretta, portico"""
    casa(0,0,2.3,1.15,k,t,finestre=2,luce='#ffd76a',camino=False,d=1.7); casa(1.65,.1,1.35,.80,mx(k,'#ffffff',.25),t,finestre=1,porta=False,luce='#ffd76a',camino=True,d=1.4)
    scatola((1.05,1.05,1.95),(-1.35,.15,0),(mx(k,'#ffffff',.15),'opaco'),.05); cilindro(.86,.56,(-1.35,.15,1.92),(t,'opaco'),r2=.03,lati=4,rot=(0,0,45),smusso=.04); scatola((.34,.10,.44),(-1.35,-.38,1.22),(mat('#ffd76a','luce',forza=1.7)),.05,linea=.6)
def _borgo(k,t,luce=None):
    """un paesino turrito in cima a un colle lontano"""
    for x,y,w,h,j in((-2.3,.3,1.3,.9,0),(-1.2,0,1.4,1.3,1),(.2,.2,1.5,1.0,2),(1.5,0,1.3,1.2,0),(2.6,.3,1.2,.8,1)): casa(x,y,w,h,mx(k,('#ffffff','#ffcf9a','#ffe08a')[j],.35),t,finestre=1,porta=False,camino=False,luce=luce)
    for x,h in((-.55,2.7),(.95,2.1)): scatola((.62,.62,h),(x,.9,0),(k,'opaco'),.04); cilindro(.50,.42,(x,.9,h-.02),(t,'opaco'),r2=.03,lati=4,rot=(0,0,45),smusso=.03)
def _papavero(x,y,z=0,q=1,k='#ff4d45',piega=.1):
    with gruppo((x,y,z),scala=q):
        tubo([(0,0,0),(piega*.4,0,.26),(piega,0,.52)],.03,('foglia','opaco'),linea=.5); _pasta([(piega+.13*math.cos(a),.13*math.sin(a),.63+.02*math.sin(a),.155,.155,.13) for a in(.4,1.97,3.54,5.11)],k,.03,linea=.8,tipo='plastica',liscia=2); sfera(.075,(piega-.01,-.11,.70),('#33284d','opaco'),linea=0)

def colline(p=TINTE['erba']):
    su=sat(p.t,1.32); giu=mx(p.t,'#ffffff',.74); viola=p.t=='#d6c6ff'; A=mx('#46bb6b',p.t,.10); B=mx('#a2e068',p.t,.10); g=random.Random(4)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.52),19,62,.60),sole=(-8,-5,6.0),forza=3100,luce='#ffeec8',ambiente=.68)
    f=lambda x,y: _gobba(x,y,6.4,17,5.8,5.6,2.45)+_gobba(x,y,-7.5,15,6.5,5.0,1.70)+_gobba(x,y,-1.0,25,7,5,.9)+.10*math.sin(x*.7+1)*math.sin(y*.55)*min(1,max(0,(y-2.6)/3))
    _sfuma(_terra(f,-19,21,-7,30,A,130,110),B,-.25,2.1,.6,.22); sole_tondo(-6.6,64,13.2,2.4,'#fffbe0',1.3)
    # lontano: i colli nella foschia, e su uno il borgo con le torri
    for x,y,rx,rz,t in((-12,44,11,3.3,.20),(3,52,15,3.0,.34),(20,46,12,4.4,.22)): colle(x,y,rx,rz,mx('#5fbd84',p.t,t),4)
    with gruppo((-8.6,43,2.72),scala=1.05): _borgo('#ffe9c9','#e8743f')
    for i,(x,z) in enumerate(((9.8,1.6),(11.2,2.6),(12.7,3.2),(14.2,3.7),(-4.6,1.7),(-3.4,1.2))): _cipresso(x,42.4,z,2.2,mx('#3d9c70',p.t,.15),i)
    # la strada bianca sale a esse fino al podere, con i cipressi
    S=[(8.8,3.2,1.0),(5.8,4.2,1.0),(3.2,5.6,1.0),(2.1,7.1,1.05),(3.6,8.7,1.0),(6.8,9.6,.95),(8.7,10.8,1.0),(7.2,12.1,.95),(4.8,12.9,.95),(4.1,14.2,1.0),(5.4,15.4,.9),(6.3,16.2,.85)]
    _nastro(S,f,1.05,mx('#fff0cf',p.t,.08))
    with gruppo((6.7,17.5,f(6.7,17.5)-.10),scala=1.0): _podere()
    for i,(x,y,h) in enumerate(((4.15,7.1,2.0),(10.2,8.4,1.9),(5.6,7.9,1.85),(7.1,8.2,1.7),(9.8,10.3,1.9),(9.6,11.9,1.7),(6.1,11.1,1.6),(3.4,12.9,1.6),(3.2,14.5,1.5),(4.3,15.8,1.45),(9.2,17.2,1.75),(10.0,16.4,1.5))): _cipresso(x,y,f(x,y),h,mx('#23845a',p.t,.05),i)
    # il grano e i filari seguono il fianco dei colli
    grano=mx('#a98bee' if viola else '#ffd45c',p.t,.10); vite=mx('#7f5fd6' if viola else '#35a05c',p.t,.10)
    for i in range(5): P=[(x,y,f(x,y)+.04) for x,y in[(-8.8+i*1.02+j*.10,9.6-i*.10+j*.62) for j in range(9-(i==4)*2)]]; _pasta([(x,y,z,.44,.40,.20) for x,y,z in morbida(P,2)],grano,.09,linea=.5,tipo='stoffa')
    for i in range(5): P=[(x,y,f(x,y)+.10) for x,y in[(-1.7-i*.98+j*.24,6.0+i*.06+j*.58) for j in range((11,11,10,8,6)[i])]]; _pasta([(x,y,z,.235,.24,.23) for x,y,z in morbida(P,2)],vite,.075,linea=.6)
    for x,y,q in((-9.6,13.6,1.35),(-8.2,14.9,1.05),(-11.2,14.4,1.5)): alberello(x,y,f(x,y)-.05,q,mx('#3aa862',p.t,.08))
    _pecora((-5.5,4.6,f(-5.5,4.6)-.02),-24,1.0,-30); _pecora((-7.2,6.3,f(-7.2,6.3)-.02),200,.95,-8)
    erba(-6,6,-3.6,2.6,22,mx(A,'#1f7a55',.34),5,.30)
    for x,y,q,b in((-4.95,1.7,1.15,.12),(-4.30,2.5,.95,-.10),(-4.45,.6,1.2,.10),(-3.75,1.7,.85,-.10),(4.75,-.5,1.2,-.12),(4.10,.1,.95,.10),(5.2,.5,1.0,.08)): _papavero(x,y,0,q,'#ff4d45',b)
    # la pecora che fa volare l'aquilone
    _pecora((4.36,1.9,0),205,1.12,26)
    with mobile('aquilone','dondola',3.4,pos=(3.16,1.7,1.42),quanto=3.4):
        tubo([(0,0,0),(-1.0,0,.80),(-1.95,0,1.85),(-2.75,0,3.10)],.026,('#fffdf6','plastica'),linea=.5); _coda([(-2.08,0,2.12),(-2.55,0,1.80),(-2.30,0,1.36),(-2.78,0,1.02),(-2.56,0,.58)],('#4f97ee','#ff7a4d','#ffd23c'))
        with gruppo((-2.75,0,3.10),(0,-36,0),.95): _aquilone('#ff7a4d','#ffd23c','#4f97ee')
    with mobile('nuvola1','scorre',34,quanto=10,intero=1): _nube(1.5,seme=1,pos=(6.4,36,9.4))
    with mobile('nuvola2','scorre',-42,quanto=9,intero=1): _nube(1.25,seme=4,pos=(-1.4,40,11.8),largo=1.15)

# ---- neve
def _abete(x,y,z=0,q=1,k='#2c9478',nv='#f6f9ff',giro=0,n=4,luci=None,libero=None):
    """un abete carico di neve; luci = il nome di uno strato di lampadine che si accendono piano; libero(sx,sy) dice dove si vedono"""
    with gruppo((x,y,z),(0,0,giro),q):
        cilindro(.16,.5,(0,0,-.05),('cuoio','legno'),smusso=.02,linea=.6)
        for i in range(n):
            r=1.08*(1-i/(n+.85)); h=1.18-.08*i; b=.30+i*.66
            _spicchi([(.30*r,.12),(.88*r,.0),(r,.07),(.63*r,.42*h),(.30*r,.78*h),(.01,h)],9,mx(k,'#ffffff',.045*i),(0,0,b),gonfio=.20,linea=.8,dolce=3)
            _spicchi([(.30*r,.40*h),(.74*r,.22*h),(.85*r,.27*h),(.71*r,.47*h),(.36*r,.82*h),(.01,1.07*h)],7,nv,(0,0,b+.02),(0,0,i*23),gonfio=.27,linea=.3,dolce=3)
        if luci: _lucine(n,luci,lambda a,b,c: libero(*_vede(*(Matrix.Translation((x,y,z))@Matrix.Rotation(math.radians(giro),4,'Z')@Vector((a*q,b*q,c*q))))))
def _lucine(n,luci,vede):
    P=[]
    for i in range(n):
        r=1.08*(1-i/(n+.85)); m=max(3,round(7*r))
        for j in range(m): a=math.radians(200+140*(j+.5)/m); P.append((r*math.cos(a),r*math.sin(a),.33+i*.66))
    for v in(0,1):
        with mobile(luci+str(v+1),'pulsa',(1.7,2.3)[v]): [sfera(.085,q,(mat(('#ffe27a','#ff8a7a','#8fd8ff')[(i//2+v)%3],'luce',forza=1.7)),linea=.35) for i,q in enumerate(P) if i%2==v and vede(*q)]
def _pupazzo(nv,sc='#ff5548'):
    """il pupazzo di neve che saluta: i bottoni sono monete"""
    N=(nv,'opaco'); sfera(1.05,(0,0,.90),N,scala=(1,1,.94)); sfera(.80,(0,0,2.22),N); sfera(.62,(0,-.02,3.30),N,scala=(1.03,1,.97))
    for s in(-1,1): sfera(.085,(s*.21,-.575,3.45),('nero','lucido'),scala=(.9,.6,1.15),linea=0); sfera(.024,(s*.21-.02,-.625,3.49),('bianco','luce'),linea=0); sfera(.10,(s*.37,-.475,3.24),('#ffb3b8','opaco'),scala=(1,.4,.7),linea=0)
    cilindro(.115,.72,(0,-.54,3.33),('#ff8a2a','plastica'),r2=.02,rot=(86,0,0),smusso=.02,linea=.8)
    for a in(-52,-28,0,28,52): t=math.radians(a); sfera(.042,(.30*math.sin(t),-.585+.05*abs(math.sin(t)),3.30-.27*math.cos(t)),('nero','lucido'),linea=0)
    for z,y,a in((2.42,-.79,10),(1.98,-.79,-14),(1.22,-1.02,18)): moneta(.18,(-.04,y,z-.18),(-a,0,0),linea=.7)
    # la sciarpa
    tubo([(.55*math.cos(i/14*math.tau),.53*math.sin(i/14*math.tau),2.83+.05*math.cos(i/14*math.tau)) for i in range(14)],.185,(sc,'stoffa'),chiuso=True,dolce=4)
    with gruppo((.46,-.55,2.86),(-9,12,26)):
        lastra('M-17 0H17L20 92H-20Z',.13,.0115,(0,0,-1.06),(sc,'stoffa'),.04,linea=.9); [scatola((.44,.15,.11),(0,0,z),('#fff4dc','stoffa'),.03,linea=.3) for z in(-.80,-.48)]; [tubo([(x,0,-1.04),(x*1.1,0,-1.26)],.042,(sc,'stoffa'),dolce=0,linea=.5) for x in(-.16,-.05,.06,.17)]
    # il cilindro, un po' di traverso
    with gruppo((.03,0,3.76),(-4,9,0)): cilindro(.66,.09,(0,0,0),('#3a3f78','stoffa'),smusso=.04); cilindro(.43,.78,(0,0,.06),('#3a3f78','stoffa'),r2=.48,smusso=.05); cilindro(.452,.17,(0,0,.10),(sc,'stoffa'),smusso=.02,linea=.5); sfera(.10,(-.30,-.40,.20),('#ff5548','lucido'),linea=.5); [sfera(.15,(-.30+s*.15,-.40,.27),('smeraldo','lucido'),scala=(1,.35,.55),rot=(0,s*-28,0),linea=.5) for s in(-1,1)]
def _ramo(P,r=.055):
    tubo(P,r,('cuoio','legno'),linea=.8,raggi=[1.25,1,.8]); a=Vector(P[-1]); d=(a-Vector(P[-2])).normalized()
    return a,d
def _pettirosso(pos,giro=0,q=1):
    with gruppo(pos,(0,0,giro),q): sfera(.24,(0,0,.24),('#a8764f','opaco'),scala=(1.1,.95,1)); sfera(.19,(.09,-.03,.22),('#ff6a3d','opaco'),scala=(1,.95,1),linea=0); cilindro(.05,.13,(.25,-.02,.28),('giallo','plastica'),r2=.008,rot=(0,90,0),linea=.5); sfera(.035,(.17,-.16,.33),('nero','lucido'),linea=0); lastra('M0 0L-26 -7L-24 7Z',.09,.012,(-.18,0,.22),('#8a5c3c','opaco'),.02,rot=(0,14,0),linea=.7); [tubo([(x,0,.06),(x,0,-.06)],.018,('ferro','plastica'),dolce=0,linea=0) for x in(-.04,.06)]
def _baita(nv,luce='#ffd163'):
    """la baita di tronchi, mezza sepolta nella neve, con la luce dentro"""
    L=('#d08a4a','legno'); scatola((2.3,1.6,1.5),(0,0,0),L,.05)
    for i in range(5): cilindro(.155,2.72,(-1.36,-.80,.15+i*.29),(('#d9954f','#c98443')[i%2],'legno'),rot=(0,90,0),smusso=.03,linea=.7)
    lastra([(-125,0),(125,0),(0,-92)],1.62,.01,(0,0,1.46),L,.03,centro=(0,0)); 
    lastra('M-168 14L0 -112L168 14L154 26L0 -90L-154 26Z',2.1,.01,(0,-.05,1.42),('#9a5f35','legno'),.03,centro=(0,0))
    lastra('M-178 14Q-184 -10 -160 -24L-14 -134Q0 -144 14 -134L160 -24Q184 -10 178 14Q168 22 154 8L112 -22Q98 -20 92 -36L0 -106L-60 -60Q-70 -44 -84 -44L-154 8Q-168 22 -178 14Z',2.36,.01,(0,-.02,1.46),(nv,'opaco'),.10,centro=(0,0),linea=.8)
    scatola((.60,.14,.98),(.58,-.96,0),('#8a4f2c','legno'),.05,linea=.8); sfera(.045,(.76,-1.06,.48),('#ffd02e','oro'),linea=.4)
    for x in(-.55,): scatola((.86,.12,.74),(x,-.95,.42),('#fff3dc','legno'),.04,linea=.8); scatola((.68,.12,.56),(x,-1.0,.51),(mat(luce,'luce',forza=2.1)),.03,linea=0); scatola((.06,.14,.56),(x,-1.01,.51),('#fff3dc','legno'),.01,linea=0); scatola((.68,.14,.06),(x,-1.01,.76),('#fff3dc','legno'),.01,linea=0); _pasta([(x+a*.13,-1.04,.44,.13,.12,.07) for a in range(-3,4)],nv,.03,linea=.4)
    cilindro(.17,.05,(0,-.80,1.84),(mat(luce,'luce',forza=2.0)),rot=(90,0,0),linea=.8)
    scatola((.42,.42,.95),(-.72,.25,1.95),('#b9786a','opaco'),.04); _pasta([(-.72,.25,2.93,.29,.29,.13)],nv,.04,linea=.7)
    _pasta([(-1.25,-1.0,.0,.55,.42,.26),(-.35,-1.12,-.06,.6,.36,.22),(1.30,-1.0,.0,.50,.42,.30),(1.45,-.3,.05,.42,.7,.34),(-1.5,-.3,.05,.45,.7,.36)],nv,.06,linea=.35); lampada((-.4,-2.3,.7),70,'#ffc45a',.3)
def _slitta(sc='#ff5548'):
    for s in(-.36,.36): tubo([(-.98,s,.42),(-.95,s,.08),(-.60,s,.05),(.75,s,.05),(1.10,s,.18),(1.22,s,.52),(1.02,s,.72)],.055,(sc,'lucido'),linea=.8); [tubo([(x,s,.05),(x,s,.40)],.045,(sc,'lucido'),dolce=0,linea=.6) for x in(-.55,.5)]
    for i in range(3): scatola((1.75,.27,.09),(-.08,-.31+i*.31,.40),('#e6a45c','legno'),.03,linea=.7)
    with gruppo((-.20,0,.49),(0,0,9)): scatola((.74,.62,.52),(0,0,0),('#ffd34f','plastica'),.05); scatola((.15,.65,.54),(0,0,0),('#4f97ee','stoffa'),.02,linea=.3); scatola((.77,.15,.54),(0,0,0),('#4f97ee','stoffa'),.02,linea=.3); [sfera(.15,(s*.14,0,.60),('#4f97ee','stoffa'),scala=(1.1,.55,.7),rot=(0,s*-26,0),linea=.7) for s in(-1,1)]

def neve(p=TINTE['ghiaccio']):
    su=mx(sat(p.t,1.5),'#4585dc',.42 if p.t in('#d3ecfb','#a5d8ff') else .14); giu=mx(p.t,'#ffffff',.25); nv=mx('#f3f6ff',p.t,.12)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.30),18,62,.58),sole=(-8,-4.0,4.8),forza=2650,luce='#ffe6cc',ambiente=.66)
    f=lambda x,y: _gobba(x,y,8.5,8.5,5,4.2,.95)+_gobba(x,y,-9.0,10,5.5,4.5,1.0)+_gobba(x,y,-6.8,.2,2.2,1.6,.55)+_gobba(x,y,7.2,-.6,2.2,1.5,.50)+_gobba(x,y,1,24,11,6,1.3)+_gobba(x,y,-12,23,8,6,2.2)+_gobba(x,y,14,22,8,6,2.6)-.30*math.exp(-((x-.6)/4.2)**4-((y-12.4)/2.9)**4)
    _terra(f,-21,21,-7,30,nv,130,110); sfera(1,(.6,12.4,-.10),(mat(mx('#74c3f5',p.t,.18),'lucido',rough=.04,metal=.45)),scala=(3.7,2.45,.03),linea=.6)
    # lontano: monti tondi e un bosco piccolo piccolo
    for x,y,r,h,g in((-13,50,11,9.0,10),(1.5,56,12,7.6,40),(15,50,11.5,10.4,25)): montagna(x,y,r,h,mx('#7f9ddb',p.t,.28),nv,giro=g,quota=.52,linea=.8)
    for x,y,q in((-6.8,21.5,1.0),(-5.4,22.5,.85),(-8.3,22,1.15),(-3.9,23.5,.75),(5.9,21.5,.95),(7.3,22,1.15),(4.6,23,.75),(8.9,21,1.3)): pino(x,y,f(x,y)-.1,q,mx('#3a9480',p.t,.18),neve=1)
    # la baita accesa, a sinistra
    with gruppo((-5.35,8.0,f(-5.35,8.0)-.12),(0,0,11),1.0): _baita(nv)
    # gli abeti carichi; quello accanto al pupazzo ha le lucine
    for i,(x,y,q) in enumerate(((-7.5,11.2,1.45),(-9.4,9.0,1.2),(6.6,9.4,1.25),(8.6,8.2,1.5),(4.4,10.6,.92))): _abete(x,y,f(x,y)-.05,q,mx('#2c9478',p.t,.08),nv,i*17)
    for i,(x,y,q) in enumerate(((-1.1,15.6,.50),(.1,16.0,.66),(1.35,15.7,.54))): _abete(x,y,f(x,y)-.03,q,mx('#2c9478',p.t,.14),nv,i*31,3)
    _abete(5.75,5.6,f(5.75,5.6)-.05,1.28,'#259070',nv,12,luci='luci',libero=lambda a,b: a>91.5 and not(90<a<98 and 52<b<59) or b<45 and a>89.5)
    # le orme vanno dalla porta al pupazzo
    O=morbida([(-4.3,6.4),(-2.6,5.2),(-.6,4.6),(1.4,4.2),(2.9,3.1)],7)
    for i,(x,y) in enumerate(O): sfera(.15,(x+.0,y+(.17 if i%2 else -.17),f(x,y)+.005),(mx('#a9c2ea',p.t,.3),'opaco'),scala=(1.25,.72,.12),linea=0)
    with gruppo((-4.75,2.1,f(-4.75,2.1)-.02),(0,0,-16),1.05): _slitta()
    with gruppo((3.95,3.1,-.06),(0,0,-17)):
        _pupazzo(nv); a,d=_ramo([(.70,0,2.45),(1.05,-.02,2.72),(1.50,-.05,2.86)]); tubo([(1.28,-.04,2.80),(1.44,-.04,3.06)],.04,('cuoio','legno'),dolce=0,linea=.6); _pettirosso((1.18,-.04,2.84),188,1.0)
        with mobile('mano','dondola',.85,pos=(-.72,-.06,2.45),quanto=11):
            _ramo([(0,0,0),(-.42,-.03,.36),(-.72,-.05,.86)],.06)
            with gruppo((-.76,-.05,.88),(0,-24,0),1.0): _pasta([(0,0,.34,.24,.15,.27),(0,0,.16,.19,.14,.18),(.23,0,.26,.13,.12,.10)],'#ff5548',.035,linea=1,tipo='stoffa'); tornio([(.17,-.06),(.24,-.03),(.24,.07),(.17,.10)],(0,0,0),('#fff4dc','stoffa'),dolce=3,linea=.7)
    with mobile('fumo','galleggia',3.8,quanto=9,intero=1): _pasta([(-6.02,8.3,3.62,.17),(-5.86,8.3,3.92,.25),(-6.10,8.3,4.28,.33),(-5.72,8.3,4.52,.27)],mx('#ffffff',p.t,.06),.05,linea=.5)
    with mobile('nuvola1','scorre',36,quanto=9,intero=1): _nube(1.6,mx('#ffffff',p.t,.05),seme=2,pos=(-3.8,36,10.6))
    with mobile('nuvola2','scorre',-44,quanto=9,intero=1): _nube(1.3,mx('#ffffff',p.t,.05),seme=6,pos=(5.2,40,13.0),largo=1.2)

# ---- deserto
def _duna(cresta,a,b,k,passi=14,linea=.8,cima=None):
    """una duna con la cresta netta: sale dolce da una parte (a) e scende ripida dall'altra (b)"""
    C=morbida(cresta,passi); V=[]; n=9; m=6; q=n+m+1
    for x,y,z in C:
        for j in range(n): t=j/n; V.append((x+a[0]*(1-t),y+a[1]*(1-t),z*math.sin(t*math.pi/2)**1.35-.06*(1-t)))
        for j in range(m+1): t=1-j/m; V.append((x+b[0]*(1-t),y+b[1]*(1-t),z*t**1.2-.06*(1-t)))
    if cima: tubo([(x,y,z+.01) for x,y,z in C],.040,(cima,'opaco'),dolce=0,linea=0,raggi=[0,.25,1,1,.7,.1])
    return _nasce('duna',V,[(i*q+j,i*q+j+1,i*q+q+j+1,i*q+q+j) for i in range(len(C)-1) for j in range(q-1)],(k,'opaco'),linea,angolo=26,fuori=True)
def _rughe(ob,passo=.5,forza=.35,giro=20,storto=3):
    """le rughe del vento sulla sabbia, in rilievo"""
    m=ob.data.materials[0].copy(); N=m.node_tree.nodes; L=m.node_tree.links; p=next(n for n in N if n.type=='BSDF_PRINCIPLED'); g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(giro)); L.new(g.outputs['Position'],mp.inputs[0])
    w=N.new('ShaderNodeTexWave'); w.bands_direction='Y'; w.inputs['Scale'].default_value=.314/passo; w.inputs['Distortion'].default_value=storto; w.inputs['Detail'].default_value=1; w.inputs['Detail Scale'].default_value=.5; L.new(mp.outputs[0],w.inputs[0]); b=N.new('ShaderNodeBump'); b.inputs['Strength'].default_value=forza; b.inputs['Distance'].default_value=.12; L.new(w.outputs[1],b.inputs['Height']); L.new(b.outputs[0],p.inputs['Normal']); ob.data.materials[0]=m; return ob
def _strati(ob,K,passo=1.6,onda=.35):
    """la roccia a strati: i colori si alternano salendo, con un po' di ondulazione"""
    m=ob.data.materials[0].copy(); N=m.node_tree.nodes; L=m.node_tree.links; p=next(n for n in N if n.type=='BSDF_PRINCIPLED'); g=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],s.inputs[0]); t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=.35; t.inputs['Detail'].default_value=1; L.new(g.outputs['Position'],t.inputs[0])
    a=N.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; L.new(t.outputs[0],a.inputs[0]); a.inputs[1].default_value=onda*2; L.new(s.outputs[2],a.inputs[2]); d=N.new('ShaderNodeMath'); d.operation='DIVIDE'; L.new(a.outputs[0],d.inputs[0]); d.inputs[1].default_value=passo; fr=N.new('ShaderNodeMath'); fr.operation='FRACT'; L.new(d.outputs[0],fr.inputs[0])
    c=N.new('ShaderNodeValToRGB'); c.color_ramp.interpolation='CONSTANT'; e=c.color_ramp.elements; e[0].position=0; e[0].color=studio.rgb(K[0]); e[1].position=1/len(K); e[1].color=studio.rgb(K[1])
    for i,k in enumerate(K[2:],2): x=e.new(i/len(K)+(.05 if i%2 else -.04)); x.color=studio.rgb(k)
    L.new(fr.outputs[0],c.inputs[0]); L.new(c.outputs[0],p.inputs['Base Color']); L.new(c.outputs[0],p.inputs['Emission Color']); ob.data.materials[0]=m; return ob
def _scavata(ob,passo=.62,q=.07):
    """il vento ha scavato gli strati teneri: solchi orizzontali"""
    N=[v.normal.copy() for v in ob.data.vertices]
    for v,n in zip(ob.data.vertices,N): z=v.co.z+.16*math.sin(v.co.x*1.1)+.08*math.sin(v.co.y*2+1); b=math.sin(z/passo*math.tau); h=math.hypot(n.x,n.y); v.co.x+=n.x*q*h*(b if b>0 else b*1.4); v.co.y+=n.y*q*h*(b if b>0 else b*1.4)
    ob.data.update(); return ob
def _arco(K):
    """l'arco di roccia: due piedi, una schiena grossa, il foro in mezzo"""
    g=random.Random(3); P=morbida([(-2.55,-.3,.98),(-2.62,.9,.80),(-2.48,2.1,.70),(-1.85,3.25,.74),(-.55,4.02,.86),(.95,4.02,.92),(2.15,3.30,.80),(2.72,2.1,.72),(2.80,.9,.86),(2.78,-.3,1.10)],4)
    o=_pasta([(x+g.uniform(-.07,.07),g.uniform(-.08,.08),z+g.uniform(-.05,.05),r*g.uniform(.94,1.08),r*1.12,r*g.uniform(.92,1.06)) for x,z,r in P]+[(3.4,.1,.0,.9,.9,.62),(-3.2,-.1,-.05,.85,.9,.55),(1.9,-.5,-.1,.8,.6,.45)],K[0],.085,linea=1,liscia=5); return _strati(_scavata(o),K)
def _mesa(x,y,r,h,K,z=0,seme=1,snella=1.0,linea=.8):
    """una mesa: pendio di detriti, parete a strati, cima piatta"""
    g=random.Random(seme); F=[(g.uniform(.3,1),g.uniform(0,6.28),n) for n in(3,5,8)]; N=64; prof=[(1.65,0),(1.40,.12),(1.18,.28),(1.05,.38),(1.0,.42),(.97,.52),(1.02,.56),(.95,.70),(.99,.74),(.93,.90),(.96,.94),(.90,1.0),(.02,1.012)]
    V=[(x+r*q*(1+.075*sum(a*math.sin(n*i/N*math.tau+f) for a,f,n in F))*math.cos(i/N*math.tau)*snella,y+r*q*math.sin(i/N*math.tau)*.7,z+h*u) for q,u in prof for i in range(N)]
    return _strati(_nasce('mesa',V,[(j*N+i,j*N+(i+1)%N,j*N+N+(i+1)%N,j*N+N+i) for j in range(len(prof)-1) for i in range(N)]+[tuple(range((len(prof)-1)*N,len(prof)*N))],(K[0],'opaco'),linea,angolo=50,fuori=True),K,h*.62,.2)
def _canna(P,r,n=9,k='#3dab70',gonfio=.17,linea=1,spine=True):
    """un braccio di cactus: costole in rilievo, punta tonda, spine chiare. P nel piano x,z"""
    C=[Vector((x,0,z)) for x,z in morbida(P,7)]; T=[(C[min(i+1,len(C)-1)]-C[max(0,i-1)]).normalized() for i in range(len(C))]; A=[(c,t,r) for c,t in zip(C,T)]+[(C[-1]+T[-1]*r*math.sin(s*math.pi/12),T[-1],max(.004,r*math.cos(s*math.pi/12))) for s in range(1,7)]; N=n*8; U=Vector((0,1,0)); V=[]
    for c,t,q in A: W=t.cross(U); V+=[c+(W*math.cos(i/N*math.tau)+U*math.sin(i/N*math.tau))*q*(1-gonfio*(1-abs(math.sin(i/8*math.pi))**.8)) for i in range(N)]
    _nasce('canna',V,[(j*N+i,j*N+(i+1)%N,j*N+N+(i+1)%N,j*N+N+i) for j in range(len(A)-1) for i in range(N)]+[tuple(range((len(A)-1)*N,len(A)*N))],(k,'plastica'),linea,fuori=True)
    if spine:
        S=[]; l=0
        for i in range(1,len(C)):
            l+=(C[i]-C[i-1]).length
            if l<.26: continue
            l=0; W=T[i].cross(U)
            for j in range(n):
                a=(j+.5)/n*math.tau; d=W*math.cos(a)+U*math.sin(a)
                if d.y<.35: S+=[(C[i]+d*(r*1.02)+T[i]*.05*s,d*.5+T[i]*.8*s) for s in(-1,1)]
        _spine(S)
def _corolla(pos,q=1,k='#ff6fa5',rot=(0,0,0)):
    with gruppo(pos,rot,q): [sfera(.13,(.13*math.cos(a),.13*math.sin(a),.06),(k,'plastica'),scala=(1,.72,.45),rot=(0,-34,math.degrees(a)),linea=.6) for a in[i/7*math.tau for i in range(7)]]; sfera(.085,(0,0,.11),('giallo','opaco'),linea=.4)
def _cappello(k='#fff0cf',f='#ff5548'):
    """il cappello da mandriano: tesa rialzata ai lati, conca in cima"""
    R=[.30,.42,.56,.70,.80]; N=48; V=[(q*math.cos(a),q*1.12*math.sin(a),.34*(q/.8)**2.2*abs(math.cos(a))**1.6-.07*(q/.8)**2*abs(math.sin(a))**2) for q in R for a in[i/N*math.tau for i in range(N)]]; W=[(x,y,z-.055) for x,y,z in V]; M=len(V); n=len(R)
    F=[(j*N+i,j*N+N+i,j*N+N+(i+1)%N,j*N+(i+1)%N) for j in range(n-1) for i in range(N)]; F+=[tuple(M+a for a in f_[::-1]) for f_ in F]+[((n-1)*N+i,M+(n-1)*N+i,M+(n-1)*N+(i+1)%N,(n-1)*N+(i+1)%N) for i in range(N)]
    _nasce('tesa',V+W,F,(k,'stoffa'),1,fuori=True); o=_pasta([(0,0,.12,.36,.43,.20),(-.14,0,.36,.20,.36,.20),(.14,0,.36,.20,.36,.20),(0,-.12,.30,.24,.28,.20)],k,.035,linea=1,tipo='stoffa'); tornio([(.365,.05),(.375,.08),(.365,.17),(.35,.19)],(0,0,0),(f,'stoffa'),linea=.5).scale=(1,1.17,1)
def _spine(P,k='#fff6d8'):
    """tante spine in un pezzo solo: (punto, direzione)"""
    bm=bmesh.new(); [bmesh.ops.create_cone(bm,segments=5,radius1=.020,radius2=.004,depth=.15,matrix=Matrix.Translation(c)@Vector(d).to_track_quat('Z','Y').to_matrix().to_4x4()) for c,d in P]; me=bpy.data.meshes.new('spine'); bm.to_mesh(me); bm.free(); studio._metti(bpy.data.objects.new('spine',me),(0,0,0),(0,0,0),(k,'plastica'),0,0,0)
def _palla_spinosa(x,y,z,r,k='#4bb87c',fiore='#ffd23c'):
    with gruppo((x,y,z)):
        _spicchi([(r*.55,0),(r*.92,r*.35),(r,r*.85),(r*.80,r*1.42),(r*.35,r*1.70),(.01,r*1.66)],13,k,gonfio=.20,linea=.9,tipo='plastica'); _corolla((0,-.02,r*1.66),r*1.35,fiore,(-14,0,0)); S=[]
        for i in range(13):
            a=(i+.5)/13*math.tau
            if math.sin(a)<.25:
                for t in(-.55,-.12,.32,.78): d=Vector((math.cos(a)*math.cos(t),math.sin(a)*math.cos(t),math.sin(t))); S+=[(Vector((0,0,r*.86))+Vector((d.x*r,d.y*r,d.z*r*.86))*1.03,(d.x*.6-s*.5*math.sin(a),d.y*.6+s*.5*math.cos(a),d.z*.6+.55*abs(s))) for s in(-1,1)]
        _spine(S)
def _fico(x,y,z,q=1,k='#57bd84',giro=0):
    """il fico d'India: pale tonde una sull'altra, con i frutti"""
    with gruppo((x,y,z),(0,0,giro),q):
        for a,b,r,t in((0,.55,.55,0),(-.52,1.22,.44,-34),(.46,1.30,.46,26),(-.92,1.86,.33,-46),(.72,2.06,.34,14),(.02,1.66,.30,-4)): sfera(r,(a,.03*a,b),(k,'plastica'),scala=(.82,.27,1.05),rot=(0,t,0))
        for a,b,t in((-1.12,2.18,-40),(-.80,2.24,-10),(.66,2.42,-6),(.92,2.36,24),(.0,1.99,0)): sfera(.095,(a,-.02,b),('#ff5f8a','lucido'),scala=(.8,.8,1.25),rot=(0,t,0),linea=.7)
        [sfera(.022,(a+u,-.135*r/.5,b+w),('#fff6d8','plastica'),linea=0) for a,b,r in((0,.55,.55),(-.52,1.22,.44),(.46,1.30,.46)) for u,w in((-.16,.12),(.14,.16),(0,-.12),(.02,.30),(-.18,-.14),(.2,-.10))]

def deserto(p=TINTE['pesca']):
    su=mx(sat(p.t,1.35),'#ff9c86',.20); giu=mx(p.t,'#fff4d2',.50); sab=mx('#f9bd78',p.t,.20); K=[mx(k,p.t,.10) for k in('#e9693f','#f28f57','#d8553a','#f7b07a','#e67a4a')]; L_=[mx(k,'#d975a8',.30) for k in K]
    fondale(su,giu,aria=(mx(p.t,'#fff1d6',.30),19,72,.62),sole=(-7.5,-3.6,4.8),forza=3000,luce='#ffeccb',ambiente=.70); X,Y,Z=_la(63,48.5,64)
    sole_tondo(X,Y,Z,2.5,'#fff9dc',1.5)
    with mobile('raggi','gira',120,pos=(X,Y-1,Z),intero=1):
        for i in range(14): a=i/14*360; lastra([(-15,-340),(15,-340),(190,-4300),(-190,-4300)],.02,.01,(0,0,0),(mat('#fffbe6','alone',velo=.21,forza=1.15)),0,rot=(0,a,0),linea=0,centro=(0,0))
    with mobile('terra','fermo'):
        f=lambda x,y: _gobba(x,y,4,11,6.5,3.4,.55)+_gobba(x,y,-9,17,8,5,.9)+_gobba(x,y,13,18,7,5,1.2)+_gobba(x,y,-7.6,-.2,2.6,1.6,.42)+_gobba(x,y,7.6,.6,2.4,1.8,.46)-.055*max(0,y-15)**1.5
        _rughe(_terra(f,-20,20,-7,24,sab,120,90),.62,.30,12,4)
        for a,b,r,h,sm,sn in((5,40.0,2.5,3.5,2,1.1),(15.5,41.5,.42,2.9,9,1),(29,41.0,1.15,3.6,5,1),(39,46.0,.60,2.0,11,1),(99,38.5,2.6,4.0,7,1.15),(86.5,42.0,.50,3.2,4,1)): X1,Y1,Z1=_la(a,b,42); _mesa(X1,Y1,r,h,L_,Z1-h,sm,sn)
        # le dune: una cresta a esse, un fianco al sole e uno in ombra
        ch,om=mx(sab,'#ffffff',.10),mx(sab,'#e08a55',.12)
        _duna([(-12.5,18.5,1.0),(-8.5,17.6,1.9),(-5.4,18.6,1.5),(-2.4,17.6,1.2),(.6,19.0,.7),(2.8,20.5,.1)],(-3.5,-4.6),(4.2,2.0),ch)
        _duna([(-3.0,4.6,.02),(-3.9,6.0,.62),(-5.6,7.6,1.25),(-5.9,9.6,1.62),(-4.7,11.6,1.60),(-4.9,13.8,1.15),(-6.6,15.6,.5)],(-5.4,-1.4),(3.0,.5),sab,cima=mx(sab,'#fff6df',.62))
        _duna([(9.5,5.6,.1),(8.2,7.8,.95),(9.0,10.2,1.65),(7.9,12.6,1.45),(8.6,14.8,.6)],(-3.0,-.9),(3.2,.6),sab,cima=mx(sab,'#fff6df',.62))
        with gruppo((2.35,10.6,f(2.35,10.6)-.10),(0,0,-6),.98): _arco(K)
        for x,y,r in((-1.4,9.2,.34),(-.9,8.8,.20),(6.0,9.3,.42),(5.4,8.7,.24)): _strati(_pasta([(x,y,f(x,y)+.05,r*1.2,r,r*.8),(x+r*.7,y+.1,f(x,y)+.02,r*.7,r*.7,r*.6)],K[0],.05,linea=.8),K)
        # il saguaro con il cappello, a destra; i piccoli a sinistra
        with gruppo((4.32,3.3,f(4.32,3.3)-.08),(0,0,-10),1.0):
            _canna([(0,0),(.02,1.2),(0,2.5),(.03,3.35)],.50,11,'#36a56c'); _canna([(-.30,1.35),(-.85,1.42),(-1.10,1.85),(-1.08,2.55)],.29,8,'#36a56c'); _canna([(.30,1.75),(.80,1.82),(1.02,2.25),(1.00,2.75)],.27,8,'#36a56c'); _corolla((-1.08,-.03,2.80),1.15); _corolla((1.0,-.03,2.99),1.0,'#ffd23c')
        _palla_spinosa(-4.75,1.6,f(-4.75,1.6)-.05,.56); _palla_spinosa(-3.95,2.5,0,.36,fiore='#ff6fa5'); _fico(-6.1,4.4,f(-6.1,4.4)-.05,1.05,giro=14)
        g=random.Random(8)
        for i in range(20): x,y=g.uniform(-6,6),g.uniform(-4,3); sfera(g.uniform(.05,.12),(x,y,f(x,y)),(mx(sab,'#a8562e',.35+.25*g.random()),'opaco'),scala=(1.3,1,.6),linea=.3)
    with mobile('cappello','dondola',2.6,pos=(4.36,3.28,f(4.32,3.3)+3.68),quanto=4,intero=1):
        with gruppo(rot=(-6,9,-10),scala=1.12): _cappello()
    with mobile('uccelli','galleggia',4.2,quanto=10,intero=1):
        for a,b,q in((24,21,2.0),(31,17,1.5),(36,23,1.2)): x,y,z=_la(a,b,30); lastra('M-40 0Q-26 -26 0 -4Q26 -26 40 0Q24 -12 0 6Q-24 -12 -40 0Z',.05,.012*q,(x,y,z),(mx('#8a4a3a',p.t,.25),'opaco'),.01,centro=(0,0),linea=0)

# ---- foresta
def _tronco(x,y,z,r,h,k,seme=1,storto=.2,radici=.8,lobi=9,linea=.9,cima=.72,nodi=26,lati=96,via=None):
    """un tronco vero: corteccia a coste, radici che si allargano, un po' storto"""
    g=random.Random(seme); f1,f2,f3=[g.uniform(0,6.28) for _ in range(3)]; R=[(g.uniform(0,6.28),g.uniform(.6,1)) for _ in range(6)] if via is None else [(math.radians(a),q) for a,q in via]; V=[]
    for j in range(nodi+1):
        t=(j/nodi)**1.5; q=r*(1-(1-cima)*t); cx,cy=storto*math.sin(t*2.6+f1)-storto*math.sin(f1),storto*.4*(math.sin(t*3+f2)-math.sin(f2)); zz=h*t
        for i in range(lati):
            a=i/lati*math.tau; b=1+.055*math.sin(lobi*a+f3+t*1.5)+.03*math.sin((lobi*2+1)*a+f1); s=sum(p*max(0,math.cos((a-A)))**14 for A,p in R)*radici*r*math.exp(-zz/(r*.55)); V.append((x+cx+(q*b+s)*math.cos(a),y+cy+(q*b+s)*math.sin(a),z+zz))
    return _nasce('tronco',V,[(j*lati+i,j*lati+(i+1)%lati,j*lati+lati+(i+1)%lati,j*lati+lati+i) for j in range(nodi) for i in range(lati)]+[tuple(range(nodi*lati,nodi*lati+lati))],(k,'opaco'),linea,fuori=True)
def _chioma(P,k,k2,grana=.11,linea=.7,seme=1,sbuffi=1):
    """un ciuffo di fronde: palle grosse e tante palline, scure sotto e chiare sopra"""
    g=random.Random(seme); T=[]
    for x,y,z,r in P:
        T.append((x,y,z,r*.92)); n=round(34*sbuffi)
        for i in range(n): b=math.asin(-.75+1.7*(i+.5)/n); a=i*2.39996+g.uniform(-.2,.2); q=.90*r; T.append((x+q*math.cos(a)*math.cos(b),y+q*.95*math.sin(a)*math.cos(b),z+q*math.sin(b),r*g.uniform(.24,.34)))
    return _sfuma(_pasta(T,k,grana,linea,liscia=2),k2,min(z-r for _,_,z,r in P),max(z+r*.8 for _,_,z,r in P))
def _fungo(x,y,z=0,q=1,k='#f9443f',giro=0,storto=.06):
    with gruppo((x,y,z),(0,storto*90,giro),q):
        tornio([(0,-.05),(.20,-.03),(.17,.12),(.115,.40),(.13,.62),(0,.64)],(0,0,0),('#fff6e2','opaco'),dolce=4,linea=.9); tornio([(.13,.44),(.24,.40),(.22,.38),(.12,.47)],(0,0,0),('#fff6e2','opaco'),dolce=3,linea=.6)
        tornio([(0,.60),(.40,.56),(.56,.55),(.60,.60),(.54,.78),(.36,.98),(.14,1.07),(0,1.08)],(0,0,0),(k,'lucido'),dolce=5,linea=1)
        for a,b,r in((-92,34,.10),(-140,22,.075),(-48,20,.085),(-112,62,.075),(-62,58,.07),(-20,40,.06),(-160,48,.06),(-90,8,.06)): a,b=math.radians(a),math.radians(b); sfera(r,(.565*math.cos(a)*math.cos(b),.565*math.sin(a)*math.cos(b),.60+.485*math.sin(b)),('#fff8ea','opaco'),scala=(1,1,.5),rot=(0,90-math.degrees(b),math.degrees(a)),linea=.35)
def _felce(x,y,z=0,q=1,k='#3fb56f',n=8,seme=1):
    """un ciuffo di felci: foglie ad arco con le foglioline"""
    g=random.Random(seme)
    with gruppo((x,y,z),scala=q):
        for i in range(n):
            a=math.radians(200+140*i/(n-1)+g.uniform(-9,9)) if n>1 else -1.57; l=g.uniform(.85,1.15); C=[Vector((math.cos(a)*u*l,math.sin(a)*u*l*.55,(1.15*math.sin(u*2.35))*l*.92)) for u in[j/11 for j in range(12)]]; V=[]; F=[]
            for j in range(12):
                w=.17*math.sin(min(1,(j+1.2)/11.5)*math.pi)**.7*(1 if j%2 else .58)+.01; d=Vector((-math.sin(a),math.cos(a)*.55,0)).normalized(); V+=[C[j]-d*w+Vector((0,0,-.05)),C[j]+Vector((0,0,.03)),C[j]+d*w+Vector((0,0,-.05)),C[j]+Vector((0,0,-.05))]
            for j in range(11): F+=[(j*4+m,j*4+(m+1)%4,j*4+4+(m+1)%4,j*4+4+m) for m in range(4)]
            _nasce('fronda',V,F+[(0,1,2,3),(44,45,46,47)],(mx(k,'#ffffff',.10*(i%2)),'opaco'),.6,fuori=True,angolo=50)
def _ghianda(x,y,z,q=1,rot=(0,0,0)):
    with gruppo((x,y,z),rot,q): tornio([(0,0),(.05,.03),(.17,.16),(.19,.32),(.17,.40),(0,.42)],(0,0,0),('#eba046','lucido'),dolce=4,linea=.9); tornio([(.16,.33),(.225,.36),(.215,.46),(.12,.55),(0,.57)],(0,0,0),('#8a4f2b','opaco'),dolce=4,linea=.9); tubo([(0,0,.55),(.03,0,.66)],.028,('#8a4f2b','legno'),dolce=0,linea=.6)
def _scoiattolo(k='#e8743a',c='#ffe6c2'):
    """lo scoiattolo seduto, con la ghianda fra le zampe. Siede a z=0"""
    tubo([(.12,.16,.10),(.52,.20,.10),(.80,.20,.46),(.70,.20,.92),(.52,.20,1.20),(.66,.20,1.52),(.96,.20,1.48)],.25,(k,'opaco'),raggi=[.45,.8,1.1,1.22,1.12,.92,.35],linea=1.1,lati=24)
    tubo([(.60,.0,.50),(.56,.0,.90),(.42,.0,1.18),(.56,.0,1.46)],.10,(c,'opaco'),raggi=[.2,1,1,.3],linea=0)
    _pasta([(0,0,.30,.34,.30,.32),(0,.0,.58,.27,.25,.28),(-.22,-.16,.16,.19,.24,.16),(.22,-.16,.16,.19,.24,.16)],k,.03,linea=1); sfera(.21,(0,-.17,.42),(c,'opaco'),scala=(.95,.62,1.25),linea=0)
    for s in(-1,1): sfera(.10,(s*.24,-.40,.07),(c,'opaco'),scala=(.85,1.45,.62),linea=.8)
    with gruppo((0,-.04,.98),(4,0,0)):
        _pasta([(0,0,.02,.31,.28,.28),(-.15,-.10,-.06,.17),(.15,-.10,-.06,.17),(0,-.20,-.06,.14)],k,.03,linea=1); sfera(.15,(0,-.215,-.10),(c,'opaco'),scala=(1.25,.75,.78),linea=0); sfera(.045,(0,-.345,-.04),('#4a2a30','lucido'),scala=(1.25,.8,.9),linea=0)
        for s in(-1,1): cilindro(.105,.27,(s*.19,.02,.20),(k,'opaco'),r2=.012,smusso=.01,rot=(0,s*16,0),linea=.9); cilindro(.055,.17,(s*.20,-.065,.23),(c,'opaco'),r2=.008,smusso=.005,rot=(0,s*16,0),linea=0); sfera(.066,(s*.145,-.235,.055),('nero','lucido'),scala=(.9,.6,1.15),linea=0); sfera(.020,(s*.145-.02,-.278,.085),('bianco','luce'),linea=0)
    _ghianda(0,-.42,.34,.92,(-6,0,0))
    for s in(-1,1): tubo([(s*.24,-.08,.68),(s*.27,-.30,.56),(s*.12,-.44,.52)],.075,(k,'opaco'),linea=.9)
def _casa_albero(p,H=9.5):
    """la quercia che fa da casa: porta tonda, finestre accese, lanterna. Centro del tronco in (0,0)"""
    k=mx('#bd7b43',p.t,.08); luce=mat('#ffd163','luce',forza=1.9); cor=('#ffe9c4','legno'); _sfuma(_tronco(0,0,-.15,1.30,H,k,11,.12,1.05,9,1,.80,34,120,((178,1),(232,.55),(-38,.8),(4,1),(60,.8),(120,.8))),mx('#8c5a3a',p.t,.05),3.2,-.4)
    def oblo(a,z,r,q=1.0):
        R=1.40*(1-.2*(z/H)**.66)*q
        with gruppo((R*math.sin(math.radians(a)),-R*math.cos(math.radians(a)),z),(0,0,a)): cilindro(r*1.32,.20,(0,.06,0),cor,rot=(90,0,0),smusso=.05,linea=.9); cilindro(r,.05,(0,-.12,0),(luce),rot=(90,0,0),linea=0,smusso=0); scatola((.05,.05,2*r),(0,-.17,-r),cor,.01,linea=0); scatola((2*r,.05,.05),(0,-.17,-.025),cor,.01,linea=0)
    with gruppo((0,-1.42,0)):
        lastra('M-62 0V-104A62 62 0 0 1 62 -104V0Z',.34,.0105,(0,.02,0),cor,.05); lastra('M-46 0V-102A46 46 0 0 1 46 -102V0Z',.12,.0105,(0,-.17,0),('#f2604a','legno'),.03,linea=.8); [scatola((.028,.03,1.0),(x,-.235,.12),('#c43f36','legno'),.005,linea=0) for x in(-.24,0,.24)]
        cilindro(.19,.06,(0,-.22,1.10),cor,rot=(90,0,0),linea=.8,smusso=.02); cilindro(.135,.05,(0,-.27,1.10),(luce),rot=(90,0,0),linea=0,smusso=0); sfera(.062,(.33,-.29,.62),('#ffd02e','oro'),linea=.6)
        for r,h,z in((1.02,.30,-.22),(.76,.17,.0)): cilindro(r,h,(0,.18,z),(mx('#b9bfd8',p.t,.15),'opaco'),smusso=.06,linea=.9)
    oblo(-20,3.05,.30); oblo(24,4.1,.24)
    with gruppo((-1.02,-1.42,2.32)):
        tubo([(.18,.35,.36),(-.05,.0,.42),(-.22,-.08,.30)],.045,('ferro','plastica'),linea=.7); cilindro(.15,.10,(-.22,-.08,.10),('ferro','plastica'),r2=.05,smusso=.02,linea=.8); cilindro(.115,.26,(-.22,-.08,-.17),(mat('#ffe08a','luce',forza=2.4)),smusso=.03,linea=.8); cilindro(.15,.06,(-.22,-.08,-.23),('ferro','plastica'),smusso=.02,linea=.8); lampada((-.30,-.5,-.1),60,'#ffcf70',.2)

def foresta(p=TINTE['erba']):
    su=mx(sat(p.t,1.25),'#ffffff',.10); giu=mx(p.t,'#fffbe0',.62); V1=mx('#2f9d62',p.t,.12); V2=mx('#7fd45f',p.t,.16); prato=mx('#4cb866',p.t,.12); cor=mx('#b98352',p.t,.18)
    fondale(su,giu,aria=(mx(p.t,'#fffdf0',.42),20,50,.84),sole=(-6.5,-5.5,8.5),forza=2900,luce='#fff0c8',ambiente=.76)
    f=lambda x,y: _gobba(x,y,5.2,6.2,3.6,2.6,.38)+_gobba(x,y,-8,8,4.5,4,.75)+_gobba(x,y,-1,17,9,5,.5)+_gobba(x,y,-6.8,.0,2.0,1.6,.30)+_gobba(x,y,10,12,5,5,1.0)
    _sfuma(_terra(f,-18,18,-7,30,prato,110,90),mx('#93dc6a',p.t,.10),-.3,1.0,.55,.35); X,Y,Z=_la(37,44,70); _chiazza(X,Y,17,17,.95,'#fffdee',z=Z,piatta=False)
    # il fondo: macchie di verde nella nebbia, poi i tronchi uno dietro l'altro
    for a,b,r,y,sm in((-6,42,6,38,1),(15,47,4.4,40,2),(64,47,5.0,40,3),(84,42,6.4,38,4),(106,43,6,36,5)): x,y,z=_la(a,b,y); _chioma([(x,y,z-r*.7,r)],V1,V2,.34,.6,sm)
    for i,(a,y,r) in enumerate(((23,23,.46),(33,29,.42),(47,21,.50),(55.5,27,.42),(66,17.5,.56),(12,15.5,.62),(97,15,.70),(75,24,.48),(41.5,34,.45),(3,24,.5))): x=_la(a,60,y)[0]; _tronco(x,y,f(x,y)-.2,r,13,mx(cor,('#7a5a48','#c99a63')[i%2],.35),i+3,.45,.55,7,.8,.74,16,48)
    # le chiome in alto, con uno squarcio dove entra la luce
    for a,b,y,r,sm in((-3,8,9,2.3,1),(10,-2,8,2.2,2),(58,-1,10,2.2,3),(72,4,9,2.6,4),(90,2,8,2.6,5),(101,14,7,1.9,6),(45,-7,12,2.4,7)): x,y,z=_la(a,b,y); _chioma([(x,y,z,r),(x+r*.7,y+.3,z-r*.25,r*.62)],V1,V2,.13,.8,sm)
    # la quercia-casa, il ramo e la scorta di ghiande
    with gruppo((4.95,6.0,f(4.95,6.0)),(0,0,-13)): _casa_albero(p)
    k=mx('#bd7b43',p.t,.08); tubo([(4.6,5.6,5.05),(3.4,4.7,5.45),(2.1,3.7,5.55),(.6,3.4,5.95)],.27,(k,'opaco'),raggi=[1.35,1.0,.8,.35],linea=.9)
    for x,y,z,r,sm in((.45,3.4,6.15,.62,3),(1.35,3.7,6.35,.55,4),(3.0,4.4,6.2,.6,5)): _chioma([(x,y,z,r)],V1,V2,.075,.8,sm,.8)
    G=(3.28,4.35); [_ghianda(G[0]+a,G[1]+b,f(*G)+c,.95,r) for a,b,c,r in((-.30,0,.10,(0,-78,20)),(.18,-.10,.10,(0,82,-24)),(.0,.24,.08,(0,74,60)),(-.04,.02,.33,(0,-70,-10)),(.52,.10,.06,(0,68,30)))]
    # il sentiero di pietre
    for i,(x,y) in enumerate(((3.75,3.6),(2.9,2.75),(3.5,1.75),(2.75,.75),(3.4,-.35),(2.5,-1.35))): sfera(1,(x,y,f(x,y)-.02),(mx('#b9bfd8',p.t,.18),'opaco'),scala=(.50+.04*(i%2),.34,.14),rot=(0,0,(i*47)%40-20),linea=.9)
    # primo piano a sinistra: tronco, funghi rossi, felci
    _sfuma(_tronco(-5.75,2.7,-.1,.70,10,mx('#a56b3e',p.t,.06),21,.18,.9,8,1,.85,26,80),mx('#7d5038',p.t,.05),2.4,-.2)
    _fungo(-4.15,1.55,0,1.02,giro=20,storto=-.07); _fungo(-3.45,2.05,0,.66,giro=-30,storto=.08); _fungo(-4.75,.75,0,.56,giro=60,storto=-.12); _felce(-5.0,3.2,f(-5.0,3.2)-.05,1.15,mx('#35ad6a',p.t,.06),8,2); _felce(5.35,2.2,0,.95,mx('#35ad6a',p.t,.06),7,5); _fungo(4.85,.9,0,.62,giro=10,storto=.08)
    erba(-6,6,-3.6,4.5,34,mx(prato,'#1f7a55',.36),7,.32); [fiore(x,y,k_,q=.72) for x,y,k_ in((-2.9,3.4,'bianco'),(-3.3,2.9,'bianco'),(4.4,1.7,'bianco'),(1.2,5.6,'bianco'),(.6,6.1,'bianco'))]
    # macchie di sole a terra e raggi che respirano
    for x,y,a,b in((-1.6,2.2,1.5,.8),(.6,4.2,1.2,.7),(-.3,-.2,1.7,.9),(1.6,1.4,1.0,.6),(-2.6,5.6,1.3,.8),(1.2,-1.9,1.4,.7)): _chiazza(x,y,a,b,.42,f=f)
    for n,d,L in(('raggi1',3.6,((8,24,24,50),(36,47,60,80))),('raggi2',4.7,((25,34,46,64),(49,55,78,92)))):
        with mobile(n,'pulsa',d):
            for a,b,c,e in L: _raggio(_la(a,-4,7.5),_la(b,-4,7.5),_la(e,82,7.5),_la(c,82,7.5),.48)
    with mobile('altalena','dondola',2.5,pos=(1.80,3.62,5.50),quanto=6.5,intero=1):
        for s in(-1,1): tubo([(s*.62,0,-.02),(s*.62,0,-4.62)],.040,('crema','stoffa'),dolce=0,linea=.7); tornio([(.27,-.05),(.33,-.05),(.33,.05),(.27,.05)],(s*.62,0,.10),('crema','stoffa'),rot=(0,90,0),dolce=2,linea=.6)
        scatola((1.62,.56,.13),(0,0,-4.70),('#f0a94e','legno'),.05); [sfera(.075,(s*.62,-.02,-4.78),('crema','stoffa'),linea=.6) for s in(-1,1)]
        with gruppo((-.04,-.02,-4.57),(0,0,-14),1.02): _scoiattolo()

# ---- nuvole
def _banco(P,k,k2,grana,seme=1,linea=.7,sbuffi=7,giu=0,su=0):
    """un banco di nuvole: palle grandi (x,y,z,r) e panna montata sopra; k in basso, k2 in alto"""
    g=random.Random(seme); T=[]
    for x,y,z,*w in P: r=w[0]; T.append((x,y,z,*w)); T+=[(x+r*.88*math.cos(a)*math.cos(b),y-r*.55*abs(math.sin(a))*math.cos(b),z+r*.88*math.sin(b),r*g.uniform(.26,.46)) for a,b in[(g.uniform(0,6.28),g.uniform(.05,1.35)) for _ in range(sbuffi)]]
    return _sfuma(_pasta(T,k,grana,linea,liscia=3),k2,giu if giu or su else min(q[2] for q in P)-.2,su if giu or su else max(q[2]+q[3]*.75 for q in P))
def _maialino():
    """l'aviatore: cuffia di cuoio, occhialoni sulla fronte, sciarpa al vento"""
    k,m=('#ff9fb8','plastica'),('#a8622a','opaco'); sfera(.46,(0,0,.40),k,scala=(1.06,.96,.94)); sfera(.40,(0,.10,-.12),k,scala=(1,.8,.8))
    cilindro(.185,.20,(0,-.36,.32),('#ff86a4','plastica'),rot=(90,0,0),smusso=.05,linea=.9); [sfera(.040,(s*.070,-.565,.32),('#a83a5c','opaco'),scala=(.8,.5,1.3),linea=0) for s in(-1,1)]
    for s in(-1,1): sfera(.066,(s*.215,-.405,.47),('nero','lucido'),scala=(.9,.6,1.15),linea=0); sfera(.022,(s*.215-.02,-.446,.505),('bianco','luce'),linea=0); sfera(.085,(s*.30,-.35,.24),('#ff7f9d','opaco'),scala=(1,.4,.7),linea=0)
    tornio([(.475,.0),(.485,.05),(.47,.22),(.38,.40),(.20,.50),(0,.52)],(0,.03,.42),m,dolce=4,rot=(-14,0,0),linea=.9)
    for s in(-1,1): lastra('M0 0Q-15 -22 2 -40Q20 -28 24 0Z',.10,.0105,(s*.33-.03,.02,.72),k,.03,rot=(-10,s*26,0),linea=.9); cilindro(.150,.10,(s*.165,-.36,.70),('#ffda48','oro'),rot=(68,0,s*16),smusso=.03,linea=.8); cilindro(.108,.03,(s*.175,-.455,.735),('#aee4ff','lucido'),rot=(68,0,s*16),smusso=.01,linea=0); sfera(.13,(s*.34,-.40,-.10),k,scala=(1,.9,.8),linea=.9)
    tornio([(.30,.0),(.40,.04),(.40,.17),(.30,.20)],(0,0,-.06),('#4f97ee','stoffa'),dolce=3,linea=.9)
def _sciarpa(P,w,k,sp=.07):
    """una striscia di stoffa che ondeggia nel vento, nel piano x,z"""
    C=morbida(P,8); V=[]
    for i,(x,z) in enumerate(C): a,b=C[max(0,i-1)],C[min(len(C)-1,i+1)]; dx,dz=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dz) or 1; V+=[(x-dz/l*w*u,v,z+dx/l*w*u) for u,v in((.5,-sp/2),(.5,sp/2),(-.5,sp/2),(-.5,-sp/2))]
    n=len(C); return _nasce('sciarpa',V,[(i*4+j,i*4+(j+1)%4,i*4+4+(j+1)%4,i*4+4+j) for i in range(n-1) for j in range(4)]+[(0,1,2,3),((n-1)*4,(n-1)*4+1,(n-1)*4+2,(n-1)*4+3)],(k,'stoffa'),.9,fuori=True,angolo=50,smusso=.015)
def _mongolfiera(K,dove,ospite=True,linea=1):
    """il pallone a spicchi gonfi; z=0 è il fondo del cesto"""
    with gruppo((0,0,1.72)): _spicchi([(.36,0),(.62,.42),(1.12,1.02),(1.56,1.86),(1.66,2.62),(1.38,3.36),(.80,3.86),(.25,4.05),(.01,4.07)],12,K,gonfio=.10,lati=8,dolce=5,linea=linea,tipo='plastica',dove=dove); tornio([(.30,-.16),(.40,-.13),(.42,.03),(.34,.06)],(0,0,0),(K[0],'stoffa'),dolce=3,linea=.8*linea); sfera(.14,(0,0,4.08),(K[1],'plastica'),linea=.8*linea)
    _pasta([(0,0,1.34,.10),(0,0,1.44,.075),(.01,0,1.54,.045)],'#ffb13c',.02,linea=0); cilindro(.10,.16,(0,0,1.12),('ferro','metallo'),smusso=.02,linea=.6*linea)
    for a in(35,145,215,325): t=math.radians(a); tubo([(.58*math.cos(t),.46*math.sin(t),.72),(.36*math.cos(t),.34*math.sin(t),1.68)],.032,('#8a4a24','legno'),dolce=0,linea=.6*linea)
    for i in range(5): tornio([(.0,0),(.50+.035*i,0),(.545+.035*i,.075),(.50+.035*i,.15),(.0,.15)],(0,0,.02+i*.142),(('#dd9b52','#cb8540')[i%2],'legno'),dolce=0,linea=.6*linea,angolo=60)
    tornio([(.60,0),(.70,.02),(.73,.09),(.70,.16),(.60,.17)],(0,0,.70),('#a8622a','legno'),dolce=3,linea=.9*linea)
    if ospite:
        for s,a in((-1,-150),(1,-34)): t=math.radians(a); x,y=.74*math.cos(t),.70*math.sin(t); tubo([(x*.97,y*.97,.72),(x*1.12,y*1.12,.52)],.028,('crema','stoffa'),dolce=0,linea=.5); tornio([(0,0),(.17,.03),(.20,.15),(.13,.29),(.06,.33),(.10,.39),(0,.40)],(x*1.14,y*1.14,.14),('#f3cf8e','stoffa'),dolce=3,linea=.9)
        with gruppo((0,-.24,1.02),(6,0,-16),1.05): _maialino()

def nuvole(p=TINTE['cielo']):
    su=sat(p.t,1.45); giu=mx(p.t,'#fff6e4',.62); bi=mx('#ffffff',p.t,.04); om=mx(sat(p.t,1.45),'#8f86f0',.22)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.50),18,64,.62),sole=(-7.5,-5,5.4),forza=2650,luce='#fff3e0',ambiente=.80)
    X,Y,Z=_la(20,45,72); _chiazza(X,Y,19,19,.9,'#fff9df',z=Z,piatta=False); sole_tondo(X,Y-1,Z,2.7,'#fffbe6',1.45)
    # l'arcobaleno di caramella esce dalle nuvole e fa da cornice al pallone
    X,Y,Z=_la(74,58,30)
    for i,k in enumerate(('#ff7f86','#ffb27a','#ffe07a','#8fe0b0','#8fc8ff','#c3a8ff')): r=9.3-i*.62; tubo([(X+r,Y,Z-3)]+[(X+r*math.cos(a/40*math.pi),Y,Z+r*math.sin(a/40*math.pi)) for a in range(41)]+[(X-r,Y,Z-3)],.33,(k,'lucido'),dolce=0,linea=.45)
    # i cumuli lontani
    g=random.Random(5)
    for a,b,r,y,sm in((-2,46,4.2,40,1),(9,52,3.4,38,2),(33,53,2.6,42,3),(97,45,4.6,38,4),(86,53,3.2,36,5),(47,54,2.4,40,6)): x,y,z=_la(a,b,y); _banco([(x,y,z-r*.8,r),(x+r*.95,y+.5,z-r*1.15,r*.72),(x-r*.95,y+.5,z-r*1.2,r*.68)],om,bi,.24,sm,.6,8)
    with mobile('lontane','galleggia',5.5,quanto=7,intero=1):
        for a,b,q,K in((39,22,.58,('#46c79b','#fff6e6')),(9,27,.40,('#a083ec','#ffda48'))): x,y,z=_la(a,b,16); gg=gruppo((x,y,z),(0,0,20),q); gg.__enter__(); _mongolfiera(K,None,False,.7); gg.__exit__(None,None,None)
    # il mare di panna: tre file che scorrono una contro l'altra, con qualche sbuffo più alto
    def fila(n,y,z,r,sm,x0=-15): g=random.Random(sm); return [(x0+i*r*1.18+g.uniform(-.3,.3)*r,y+g.uniform(-.6,.6),z+(g.random()**2.2)*r*.95-.25*r,r*(.62+.62*g.random())) for i in range(n)]
    for n,y,z,r,d,q,sm in(('mare1',15,-.95,1.55,12,3.2,31),('mare2',10,-1.0,1.25,-9.5,3.4,17)):
        with mobile(n,'scorre',d,quanto=q): _banco(fila(18 if y>12 else 22,y,z,r,sm),om,bi,.10,sm,.7,7,-1.5,1.0)
    with mobile('mongolfiera','galleggia',3.6,pos=(3.15,4.2,.52),quanto=2.6,intero=1):
        with gruppo(rot=(0,3,12),scala=1.0): _mongolfiera(('#ff6f52','#ffd23c','#fff6e6','#4f97ee'),lambda i,t: (2+i%2) if .44<t<.63 else i%2)
        _sciarpa([(.12,1.20),(.56,1.32),(.94,1.13),(1.34,1.30),(1.74,1.16)],.23,'#4f97ee')
    with mobile('mare3','scorre',7.5,quanto=3.4): _banco(fila(17,6.4,-1.0,1.0,5,-9.5),om,bi,.08,13,.8,7,-1.5,.35)
    with mobile('soffice','fermo'):
        g=random.Random(8); P=[(-7+i*1.9+(j%2)*.95+g.uniform(-.45,.45),-6+j*1.5+g.uniform(-.45,.45),-2.60+g.uniform(-.06,.05),2.7*g.uniform(.96,1.05),2.4,2.62) for i in range(8) for j in range(6)]
        o=_banco(P,om,bi,.12,3,.4,0,-1.1,-.12); S=o.modifiers.new('liscia','SMOOTH'); S.factor=.6; S.iterations=22
        P=[(x+g.uniform(-.3,.3),2.75+g.uniform(-.3,.3),-.66+.032*x*x*g.uniform(.6,1.3),r*g.uniform(.8,1.3)) for x,r in[(-6.8+i*1.0,.60+.010*(-6.8+i)**2) for i in range(15)]]+[(s_*(5.7+g.uniform(-.3,.4)),y,-.36+g.uniform(-.1,.25),.85*g.uniform(.8,1.2)) for s_ in(-1,1) for y in(-2.4,-1.1,.2,1.4)]
        _banco(P,om,bi,.08,4,.5,7,-1.1,.35)

# ---- binari
def _binario(P,z=0,gauge=1.12,passo=.62,k='#b9742f',ghiaia='#cdd3e2',rotaie=True,linea=.7):
    """un binario che segue i punti (x,y): ghiaia, traversine, rotaie lucide"""
    C=morbida(P,14); D=[0]
    for a,b in zip(C,C[1:]): D.append(D[-1]+math.hypot(b[0]-a[0],b[1]-a[1]))
    def a_(d):
        i=max(0,min(len(C)-2,next((j for j,q in enumerate(D) if q>=d),len(D)-1)-1)); t=(d-D[i])/max(1e-6,D[i+1]-D[i]); a,b=C[i],C[i+1]; l=math.hypot(b[0]-a[0],b[1]-a[1]) or 1; return a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/l,(b[1]-a[1])/l
    f=lambda x,y: z; _nastro(P,f,gauge*2.05,ghiaia,.07,linea*.7,14); bm=bmesh.new(); n=int(D[-1]/passo)
    for i in range(n+1):
        x,y,dx,dy=a_(min(D[-1]-.01,(i+.5)*passo)); M=Matrix.Translation((x,y,z+.12))@Matrix.Rotation(math.atan2(dy,dx),4,'Z')@Matrix.Diagonal((.27,gauge*1.62,.13,1)); bmesh.ops.create_cube(bm,size=1,matrix=M)
    me=bpy.data.meshes.new('traversine'); bm.to_mesh(me); bm.free(); studio._metti(bpy.data.objects.new('traversine',me),(0,0,0),(0,0,0),(k,'legno'),linea,.03,2)
    for s in(-1,1): tubo([(x-dy*s*gauge/2,y+dx*s*gauge/2,z+.235) for x,y,dx,dy in[a_(D[-1]*j/60) for j in range(61)]],.062,('#e6edf8','argento'),dolce=0,linea=linea*.8)
def _littorina(p,L=8.2):
    """la littorina: due musi uguali, così va e torna. Il centro sta a (0,0), le ruote toccano z=0"""
    ro,cr,gr,az=('#f2503f','lucido'),('#fff1cf','lucido'),('#c9d2e4','metallo'),('#aee0fb','lucido'); prof=[(.0,.86),(.40,.98),(.62,1.0),(1.18,1.0),(1.46,.985),(1.86,.90),(2.10,.74),(2.24,.46),(2.30,.0)]; N=40; X=[]; H=L/2
    for i in range(N+1): u=-1+2*i/N; X.append(H*math.sin(u*math.pi/2)**1 if abs(u)<1 else H*u)
    V=[]; m=len(prof); q=2*m-1
    for x in X:
        e=max(0,(abs(x)-(H-1.25))/1.25); nd=(1-e**2.6)**.5 if e<1 else 0.0; nd=max(.0,nd)*.98+.02; giu=.62*e**2.2
        ring=[(-.78*w*nd,z) for w,z in[(b,a+.34) for a,b in prof]]; V+=[(x,y,.34+(z-.34)*(1-.20*e**2.4)) for y,z in ring]+[(x,-y,.34+(z-.34)*(1-.20*e**2.4)) for y,z in ring[:-1][::-1]]
    F=[(i*q+j,i*q+q+j,i*q+q+j+1,i*q+j+1) for i in range(N) for j in range(q-1)]+[(i*q+q-1,i*q+q+q-1,i*q+q,i*q) for i in range(N)]
    o=_nasce('carrozza',V,F,ro,1.1,fuori=True,angolo=35)
    for k,t in(cr,gr): o.data.materials.append(mat(k,t)); o.data.materials.append(studio._nera(scuro(k,.42)))
    for f in o.data.polygons: z=f.center.z; f.material_index=0 if z<1.36 or abs(f.normal.z)<-2 else 2 if z<2.10 else 4
    # la fascia gialla, i finestrini, la porta, le teste dei viaggiatori
    for s in(-1,1): scatola((L-2.7,.05,.10),(0,s*.785,1.37),('#ffd23c','lucido'),.02,linea=.4)
    g=random.Random(2)
    for i,x in enumerate((-2.72,-1.84,-.96,.96,1.84,2.72)):
        scatola((.72,.07,.58),(x,-.775,1.50),('#fffaf0','plastica'),.10,linea=.7); scatola((.60,.07,.46),(x,-.80,1.56),az,.09,linea=0)
        if i in(0,2,4): k=('#ffb38a','','#ff9fb8','','#c9a27a','')[i]; _pasta([(x,-.80,1.70,.19,.07,.18),(x-.13,-.80,1.86,.065,.05,.075),(x+.13,-.80,1.86,.065,.05,.075),(x,-.80,1.56,.24,.06,.09)],k,.022,linea=.5); [sfera(.026,(x+.04+s*.075,-.872,1.72),('nero','lucido'),linea=0) for s in(-1,1)]; sfera(.036,(x+.04,-.872,1.655),(scuro(k,.45),'opaco'),scala=(1.2,.5,.8),linea=0)
        lastra('M-22 -8L-10 -8L-22 10ZM0 -8L12 -8L-6 18L-14 18Z',.012,.008,(x+.12,-.842,1.82),('#ffffff','plastica'),.003,linea=0) if i in(1,3,5) else None
    scatola((.86,.07,1.38),(0,-.775,.62),('#ffd23c','lucido'),.08,linea=.8); [scatola((.28,.07,.56),(s*.18,-.80,1.34),az,.06,linea=.4) for s in(-1,1)]; scatola((.03,.08,1.30),(0,-.78,.66),('#c98a1a','plastica'),.005,linea=0)
    # i musi: vetri che girano intorno, fari, respingenti
    for s in(-1,1):
        for v in(-1,1):
            for d,y,a,w in((.52,.690,22,.46),(.20,.490,46,.42)): scatola((w,.07,.50),(s*(H-d),v*y,1.50),('#fffaf0','plastica'),.08,rot=(-v*7,0,-s*v*a),linea=.7); scatola((w-.12,.07,.38),(s*(H-d+.012),v*(y+.028),1.56),az,.07,rot=(-v*7,0,-s*v*a),linea=0)
            n=s*50 if v<0 else 180-s*50; cilindro(.15,.12,(s*(H-.20),v*.45,1.04),('#fff1cf','plastica'),rot=(90,0,n),smusso=.03,linea=.8); cilindro(.105,.05,(s*(H-.12),v*.53,1.04),(mat('#fff0a8','luce',forza=2.4)),rot=(90,0,n),smusso=.01,linea=0)
        cilindro(.12,.34,(s*(H-.12),0,.62),('ferro','plastica'),rot=(0,s*90,0),smusso=.03,linea=.7)
    for x in(-2.55,-1.75,1.75,2.55): cilindro(.36,.14,(x,-.46,.36),('#5a6382','metallo'),rot=(90,0,0),smusso=.03,linea=.9); cilindro(.15,.20,(x,-.46,.36),('#ffd23c','plastica'),rot=(90,0,0),smusso=.03,linea=.5)
    for x in(-2.15,2.15): scatola((1.5,.12,.20),(x,-.62,.40),('#454d6b','plastica'),.05,linea=.8)
    for x in(-1.7,0,1.7): scatola((.9,.5,.16),(x,0,2.62),gr,.06,linea=.7)
def _segnale(alto=4.4,k='#ff5a4d'):
    """il segnale col disco rosso, la lanterna e la scaletta"""
    cilindro(.30,.18,(0,0,0),('#8d97b5','opaco'),smusso=.05); cilindro(.085,alto,(0,0,.1),('#fff6e6','plastica'),smusso=.02); [cilindro(.092,.42,(0,0,z),(k,'plastica'),smusso=.005,linea=.4) for z in(.7,1.6,2.5)]
    with gruppo((0,-.10,alto+.02)): cilindro(.56,.14,(0,0,0),(k,'lucido'),rot=(90,0,0),smusso=.05); cilindro(.36,.06,(0,-.12,0),('#ffffff','lucido'),rot=(90,0,0),smusso=.02,linea=.5); cilindro(.17,.06,(0,-.16,0),(k,'lucido'),rot=(90,0,0),smusso=.02,linea=.5)
    scatola((.46,.32,.94),(0,-.06,alto-1.62),('#3a4262','plastica'),.10); [cilindro(.17,.12,(0,-.20,z),('#262c48','plastica'),rot=(90,0,0),smusso=.02,linea=.4) for z in(alto-1.38,alto-.94)]; cilindro(.125,.05,(0,-.27,alto-.94),('#8a3a44','lucido'),rot=(90,0,0),linea=0)
def _cane(k='#d98a4a',o='#8a4a2c',c='#fff1d8'):
    """il cane seduto che aspetta, guarda verso +x. La coda è uno strato suo"""
    _pasta([(-.10,0,.40,.40,.34,.42),(.08,0,.78,.29,.27,.40),(.12,0,1.05,.22,.21,.24),(-.22,-.20,.24,.30,.20,.25),(-.22,.20,.24,.30,.20,.25)],k,.035,linea=1); sfera(.22,(.24,0,.72),(c,'opaco'),scala=(.62,.85,1.5),linea=0)
    for s in(-1,1): cilindro(.10,.62,(.27,s*.15,0),(k,'opaco'),r2=.115,smusso=.04,linea=.9); sfera(.13,(.35,s*.15,.07),(c,'opaco'),scala=(1.25,.9,.62),linea=.9); sfera(.14,(.04,s*.30,.07),(c,'opaco'),scala=(1.5,.75,.6),linea=.9)
    tornio([(.215,0),(.265,.03),(.265,.11),(.215,.14)],(.13,0,1.06),('#f2503f','lucido'),dolce=3,rot=(0,12,0),linea=.8); moneta(.105,(.40,-.04,.86),(0,0,72),linea=.6)
    with gruppo((.17,0,1.44),(0,-7,0)):
        _pasta([(0,0,.04,.33,.31,.30),(.30,0,-.07,.22,.17,.15),(.42,0,-.06,.13,.14,.12)],k,.03,linea=1); sfera(.18,(.33,0,-.10),(c,'opaco'),scala=(1.18,1.0,.72),linea=0); sfera(.075,(.545,0,.0),('#33284d','lucido'),scala=(.85,1.15,.85),linea=.4); sfera(.12,(.16,0,.24),(c,'opaco'),scala=(1.1,.55,.7),linea=0)
        for s in(-1,1): _pasta([(-.06,s*.30,.12,.15,.08,.13),(-.10,s*.35,-.10,.14,.07,.20),(-.10,s*.355,-.26,.13,.065,.13)],o,.03,linea=.9); sfera(.056,(.255,s*.165,.09),('nero','lucido'),scala=(.75,.8,1.2),linea=0); sfera(.018,(.290,s*.180,.12),('bianco','luce'),linea=0)
        tubo([(.44,-.13,-.14),(.36,-.165,-.19),(.27,-.17,-.165)],.018,('#7a3f34','opaco'),linea=0)
def _valigia(k='#4f97ee'):
    scatola((1.15,.42,.80),(0,0,.03),(k,'opaco'),.10); [scatola((.13,.45,.82),(s*.34,0,.02),('#a8622a','opaco'),.03,linea=.6) for s in(-1,1)]; [scatola((.17,.05,.11),(s*.34,-.225,.50),('#ffd02e','oro'),.02,linea=.5) for s in(-1,1)]; tubo([(-.17,0,.82),(-.15,0,1.0),(.15,0,1.0),(.17,0,.82)],.045,('#a8622a','opaco'),linea=.8); cilindro(.13,.02,(.08,-.215,.32),('#ffda48','carta'),rot=(90,0,0),smusso=.003,linea=.4); scatola((.24,.02,.17),(-.08,-.222,.56),('#ff8f8f','carta'),.02,rot=(0,-12,0),linea=.4)
def _galleria(k,buio='#3b3a63'):
    """il portale della galleria: muro di pietra, corona di conci, bocca scura"""
    def bocca(r,h=1.15): return [(-r*100,0)]+[(-r*100*math.cos(i/18*math.pi),-(h+r*math.sin(i/18*math.pi))*100) for i in range(19)]+[(r*100,0)]
    lastra('M-215 0V-196Q-190 -250 -120 -268Q0 -300 120 -268Q190 -250 215 -196V0Z',.8,.01,(0,.1,0),(k,'opaco'),.06,centro=(0,0)); lastra([bocca(1.12)],.10,.01,(0,-.33,0),(buio,'opaco'),.01,centro=(0,0),linea=.5); lastra([bocca(.92,1.05)],.06,.01,(.10,-.37,0),(scuro(buio,.35),'opaco'),.01,centro=(0,0),linea=0)
    for i in range(9): a=math.radians(i*22.5); _concio(1.30,a,mx(k,'#ffffff',.18+.22*(i%2)))
    for z in(.0,.40,.80): [scatola((.40,.34,.37),(s_*1.30,-.34,z),(mx(k,'#ffffff',.18+.22*(round(z/.4)%2)),'opaco'),.05,linea=.7) for s_ in(-1,1)]
def _concio(q,a,k):
    with gruppo((q*math.cos(a),-.34,1.15+q*math.sin(a)),(0,-math.degrees(a),0)): scatola((.44,.34,.46),(0,0,-.23),(k,'opaco'),.05,linea=.7)

def binari(p=TINTE['cielo']):
    su=sat(p.t,1.4); giu=mx(p.t,'#ffffff',.70); A=mx('#54bf73',p.t,.12); B=mx('#a6df72',p.t,.12); pie=mx('#f6d9ad',p.t,.12); gh=mx('#c3c9dc',p.t,.18)
    fondale(su,giu,aria=(mx(p.t,'#ffffff',.52),19,60,.62),sole=(-7.5,-5,6.5),forza=2950,luce='#ffefcf',ambiente=.72)
    R=[(-2.6,4.95),(.2,5.15),(2.5,5.95),(4.35,7.7),(5.15,10.2),(5.05,12.9),(4.55,15.6),(4.3,18.2)]; fz=-.36; Q=morbida(R,5)
    def trincea(x,y):
        if y>17.2 or y<4: return 1
        d=min(math.hypot(x-a,y-b) for a,b in Q); t=min(1,max(0,(d-1.35)/1.9)); return t*t*(3-2*t)
    f=lambda x,y: -.42+trincea(x,y)*(_gobba(x,y,6.2,21.0,6.8,4.6,4.5)+_gobba(x,y,-9,19,8,5,2.0)+_gobba(x,y,-1,25,6,4,1.1)+.10*math.sin(x*.8)*math.sin(y*.6)*min(1,max(0,(y-7.5)/3)))
    _sfuma(_terra(f,-20,20,-3,32,A,120,100),B,.2,3.2,.6,.25)
    for x,y,rx,rz,t in((-14,46,12,3.8,.22),(2,54,15,3.2,.34),(21,46,12,4.4,.24)): colle(x,y,rx,rz,mx('#62bf8a',p.t,t),4)
    # la linea principale e lo scambio che porta alla galleria
    _binario(R,fz,1.12,.66,ghiaia=gh); _binario([(-14,4.9),(-5,4.9),(5,4.9),(14,4.9)],fz+.012,1.12,.62,ghiaia=gh)
    with gruppo((4.42,16.7,-.42),(0,0,6),1.12): _galleria(mx('#cfc6d8',p.t,.15))
    # pali del telegrafo in fila verso il fondo, alberi, cespugli
    T=[(-.2,8.0),(1.75,11.4),(2.55,15.6)]
    for x,y in T: z=f(x,y); cilindro(.10,3.6,(x,y,z-.1),('#b06f3d','legno'),smusso=.02,linea=.8); [scatola((w,.10,.12),(x,y-.06,z+u),('#b06f3d','legno'),.02,linea=.6) for u,w in((2.85,1.0),(3.2,1.3))]; [sfera(.08,(x+a,y-.06,z+u),('#fff6e6','lucido'),linea=.4) for a,u in((-.42,2.98),(.42,2.98),(-.56,3.40),(.56,3.40))]
    for (x,y),(x2,y2) in zip([(-7,5.6)]+T,T): [tubo([(x+a,y,f(x,y)+u),((x+x2)/2+a,(y+y2)/2,(f(x,y)+f(x2,y2))/2+u-.38),(x2+a,y2,f(x2,y2)+u)],.022,('#5d6880','plastica'),linea=0,lati=8) for a,u in((-.56,3.42),(.56,3.42))]
    with gruppo((-9.6,45,2.9),scala=1.1): _borgo('#ffe9c9','#e8743f')
    for x,y,q in((8.6,12.0,1.3),(7.6,13.8,1.0),(-6.2,11.6,1.15),(-7.8,12.6,1.45),(-4.6,13.2,.95),(9.8,14.0,1.5),(4.6,20.6,.8),(5.8,20.9,1.05),(7.2,20.7,.85),(1.3,18.5,.8)): alberello(x,y,f(x,y)-.05,q,mx('#3fae66',p.t,.10))
    with mobile('nuvola1','scorre',34,quanto=10,intero=1): _nube(1.5,seme=3,pos=(-4.4,36,9.6))
    with mobile('nuvola2','scorre',-42,quanto=9,intero=1): _nube(1.25,seme=5,pos=(6.8,40,12.2),largo=1.15)
    with mobile('treno','scorre',9,pos=(-4.6,4.9,-.10),quanto=62,intero=1): _littorina(p)
    with mobile('banchina','fermo'):
        for i in range(-6,7):
            for j in range(6): scatola((1.44,1.28,.5),(i*1.46+(j%2)*.73,-5.2+j*1.3+.65,-.5),(mx(pie,('#ffffff','#c9b7a4')[(i*3+j)%2],.12),'opaco'),.05,linea=.5)
        scatola((26,.34,.52),(0,2.78,-.51),(mx('#ffffff',pie,.35),'opaco'),.05,linea=.8); scatola((26,.26,.03),(0,2.30,-.004),('#ffd23c','opaco'),.01,linea=.4)
        with gruppo((4.42,1.75,0)): _segnale(4.25)
        with gruppo((-3.95,1.25,0),(0,0,-16),1.12): _cane()
        with gruppo((-5.15,1.45,0),(0,0,-10),1.05): _valigia()
    with mobile('coda','dondola',.32,pos=(-4.42,1.42,.26),quanto=17): tubo([(0,0,0),(-.26,.02,.12),(-.42,.02,.42),(-.40,.02,.72)],.095,('#d98a4a','opaco'),raggi=[1,1,.8,.45],linea=.9)
    with mobile('verde','pulsa',1.3): x,y,z=4.42,1.47,2.87; cilindro(.13,.05,(x,y,z),(mat('#7dffb0','luce',forza=2.2)),rot=(90,0,0),linea=0); _chiazza(x,y-.1,.62,.62,.55,'#a8ffc8',z=z,piatta=False)
