# Soldi, vetri, acqua e uova. In cima gli aiuti: il vetro, il contorno che si vede anche dentro il vetro, le etichette che girano attorno, i colori che sfumano.
from studio import *
import studio as S, random
ORO=('#ffd02e','oro'); BRUNO=('#e79a00','oro'); LAMPO=('bianco','luce')

# ------------------------------------------------------------------ materiali di casa
def _nodi(ch):
    m=bpy.data.materials.new(str(ch)); m.use_nodes=True; m.node_tree.nodes.clear(); S._mat[ch]=m; return m,m.node_tree.nodes,m.node_tree.links

def _vetro():
    """vetro da giocattolo: limpido davanti, bianco sui fianchi. Dietro ci vuole la fodera, se no sparisce"""
    ch='vetro'
    if ch in S._mat: return S._mat[ch]
    m,N,L=_nodi(ch); o=N.new('ShaderNodeOutputMaterial'); a,b=N.new('ShaderNodeBsdfPrincipled'),N.new('ShaderNodeBsdfPrincipled')
    for n,v in(('Base Color',(1,1,1,1)),('Transmission Weight',1),('Roughness',.01),('IOR',1.22),('Coat Weight',1),('Coat Roughness',.03)): a.inputs[n].default_value=v
    for n,v in(('Base Color',rgb('#f4fbff')),('Roughness',.12),('Coat Weight',1),('Emission Color',rgb('#f4fbff')),('Emission Strength',.25)): b.inputs[n].default_value=v
    f,p,r,x,y,t,l=[N.new('ShaderNode'+n) for n in('LayerWeight','Math','MapRange','MixShader','MixShader','BsdfTransparent','LightPath')]
    p.operation='POWER'; p.inputs[1].default_value=4; r.inputs[4].default_value=.75; t.inputs[0].default_value=rgb('#f3f8ff')
    for u,w in((f.outputs['Facing'],p.inputs[0]),(p.outputs[0],r.inputs[0]),(r.outputs[0],x.inputs[0]),(a.outputs[0],x.inputs[1]),(b.outputs[0],x.inputs[2]),(l.outputs['Is Shadow Ray'],y.inputs[0]),(x.outputs[0],y.inputs[1]),(t.outputs[0],y.inputs[2]),(y.outputs[0],o.inputs[0])): L.new(u,w)
    return m

def _sfuma(basso,alto,z0=0,z1=1,luce=.16,ruvido=.14,metallo=0):
    """un colore lucido che sfuma dal basso in alto: bibite, acqua, oro"""
    ch=('sfuma',basso,alto,z0,z1,luce,ruvido,metallo)
    if ch in S._mat: return S._mat[ch]
    m,N,L=_nodi(ch); o,p,c,x,r,q=[N.new('ShaderNode'+n) for n in('OutputMaterial','BsdfPrincipled','TexCoord','SeparateXYZ','MapRange','ValToRGB')]
    r.inputs[1].default_value=z0; r.inputs[2].default_value=z1; q.color_ramp.elements[0].color=rgb(basso); q.color_ramp.elements[1].color=rgb(alto)
    for n,v in(('Roughness',ruvido),('Metallic',metallo),('Coat Weight',.9),('Coat Roughness',.05),('Emission Strength',luce)): p.inputs[n].default_value=v
    for u,w in((c.outputs['Object'],x.inputs[0]),(x.outputs[2],r.inputs[0]),(r.outputs[0],q.inputs[0]),(q.outputs[0],p.inputs['Base Color']),(q.outputs[0],p.inputs['Emission Color']),(p.outputs[0],o.inputs[0])): L.new(u,w)
    return m

def _lustro(ch,tappe,luce=.34,ruvido=.20,su=(0,.3,.35),sale=(0,0,0),righe=None,smalto=.7):
    """metallo da vetrina: il colore lo decide il riflesso (da che parte guarda), con bande nette e sempre pulite. tappe = [(da -1 a 1, colore), …]; su = quanto conta da che parte guarda la faccia; sale = quanto schiarisce spostandosi sul pezzo; righe = (quante, spessore della moneta, colore): la zigrinatura dipinta sul bordo"""
    if ch in S._mat: return S._mat[ch]
    m,N,L=_nodi(ch); n=lambda t,op=None,*v:_nodo(N,t,op,*v)
    o,p,c,q=[N.new('ShaderNode'+k) for k in('OutputMaterial','BsdfPrincipled','TexCoord','ValToRGB')]; g=N.new('ShaderNodeNewGeometry')
    a,b,d=n('VectorMath','DOT_PRODUCT'),n('VectorMath','DOT_PRODUCT'),n('VectorMath','DOT_PRODUCT'); a.inputs[1].default_value=Vector((-.5,0,.86)).normalized(); b.inputs[1].default_value=su; d.inputs[1].default_value=sale
    u,w,r=n('Math','ADD'),n('Math','ADD'),N.new('ShaderNodeMapRange'); r.inputs[1].default_value=-1; e=q.color_ramp.elements
    for i,(x,k) in enumerate(tappe):
        if i<2: e[i].position=(x+1)/2; e[i].color=rgb(k)
        else: e.new((x+1)/2).color=rgb(k)
    for x,y in((c.outputs['Reflection'],a.inputs[0]),(g.outputs['Normal'],b.inputs[0]),(c.outputs['Object'],d.inputs[0]),(a.outputs['Value'],u.inputs[0]),(b.outputs['Value'],u.inputs[1]),(u.outputs[0],w.inputs[0]),(d.outputs['Value'],w.inputs[1]),(w.outputs[0],r.inputs[0]),(r.outputs[0],q.inputs[0])): L.new(x,y)
    k=q.outputs[0]
    if righe:
        z,t,f,h=N.new('ShaderNodeSeparateXYZ'),n('Math','ARCTAN2'),n('Math','MULTIPLY',None,righe[0]),n('Math','COSINE'); v,zz,za,zb=N.new('ShaderNodeMapRange'),n('Math','MULTIPLY',None,1/righe[1]),n('Math','SUBTRACT',None,.5),n('Math','ABSOLUTE'); fz,ns,na,fn=N.new('ShaderNodeMapRange'),N.new('ShaderNodeSeparateXYZ'),n('Math','ABSOLUTE'),N.new('ShaderNodeMapRange'); m1,m2=n('Math','MULTIPLY'),n('Math','MULTIPLY'); x=N.new('ShaderNodeMix'); x.data_type='RGBA'; x.inputs[7].default_value=rgb(righe[2])
        for i,(da,a1) in((v,(-.30,-.62)),(fz,(.235,.225)),(fn,(.6,.5))): i.inputs[1].default_value=da; i.inputs[2].default_value=a1
        v.inputs[3].default_value=.22
        for i,j in((c.outputs['Object'],z.inputs[0]),(z.outputs[1],t.inputs[0]),(z.outputs[0],t.inputs[1]),(t.outputs[0],f.inputs[0]),(f.outputs[0],h.inputs[0]),(h.outputs[0],v.inputs[0]),(z.outputs[2],zz.inputs[0]),(zz.outputs[0],za.inputs[0]),(za.outputs[0],zb.inputs[0]),(zb.outputs[0],fz.inputs[0]),(c.outputs['Normal'],ns.inputs[0]),(ns.outputs[2],na.inputs[0]),(na.outputs[0],fn.inputs[0]),(v.outputs[0],m1.inputs[0]),(fz.outputs[0],m1.inputs[1]),(m1.outputs[0],m2.inputs[0]),(fn.outputs[0],m2.inputs[1]),(m2.outputs[0],x.inputs[0]),(k,x.inputs[6])): L.new(i,j)
        k=x.outputs[2]
    for i,v in(('Roughness',ruvido),('Specular IOR Level',smalto*.7),('Coat Weight',smalto),('Coat Roughness',.05),('Emission Strength',luce)): p.inputs[i].default_value=v
    for i,j in((k,p.inputs['Base Color']),(k,p.inputs['Emission Color']),(p.outputs[0],o.inputs[0])): L.new(i,j)
    return m

def _nodo(N,t,op=None,a=None,b=None):
    n=N.new('ShaderNode'+t)
    if op: n.operation=op
    for i,v in enumerate((a,b)):
        if v is not None: n.inputs[i].default_value=v
    return n

ORI=((-1,'#e39200'),(-.80,'#f7a90a'),(-.50,'#ffc31c'),(-.20,'#ffd12e'),(.04,'#ffda40'),(.10,'#fff8d0'),(.18,'#fff8d0'),(.25,'#ffe350'),(.48,'#ffd632'),(.66,'#ffeb64'),(1,'#fffbe0'))
BRUNI=((-1,'#b85a00'),(-.5,'#d97800'),(-.1,'#ee9408'),(.08,'#ffc04a'),(.20,'#ffc04a'),(.30,'#ee9408'),(.55,'#e98a02'),(.8,'#ffb838'),(1,'#ffdc90'))
TONDI=((-1,'#dc8600'),(-.62,'#f7a80e'),(-.22,'#ffc828'),(.30,'#ffd93e'),(.62,'#ffea6a'),(1,'#fff8cc'))
LINGO=((-1,'#c97800'),(-.55,'#f0a010'),(-.15,'#ffc62a'),(.16,'#ffe46a'),(.26,'#fff6c8'),(.38,'#ffd93e'),(.70,'#ffe778'),(1,'#fff3b4'))
CROMI=((-1,'#d9e4f4'),(-.68,'#c9d7ec'),(-.63,'#8197c4'),(-.59,'#3f5590'),(-.43,'#4c639c'),(-.33,'#7f95c0'),(-.18,'#a6b8d6'),(-.03,'#b9c8e0'),(.07,'#dbe6f4'),(.12,'#ffffff'),(.29,'#ffffff'),(.35,'#93a9cf'),(.45,'#5b73ab'),(.55,'#879dc8'),(.68,'#cddaee'),(1,'#ffffff'))
def _lustri():
    """da qui in poi l'oro e l'argento dello studio diventano quelli da vetrina: vale anche per moneta()"""
    S._mat[('#ffd02e','oro',())]=_lustro('oro+',ORI); S._mat[('#e79a00','oro',())]=_lustro('bruno+',BRUNI); S._mat[('#cfd8e6','argento',())]=_lustro('cromo+',CROMI,.24,.12,(0,0,0))

def _china(ob,t=.016):
    """il contorno di quello che sta DENTRO un vetro: quello di serie, attraverso il vetro, non si vede"""
    if 'china' not in S._mat:
        m,N,L=_nodi('china'); o,e,tr,g,l,a,b,c,x=[N.new('ShaderNode'+n) for n in('OutputMaterial','Emission','BsdfTransparent','NewGeometry','LightPath','Math','Math','Math','MixShader')]
        e.inputs[0].default_value=rgb('nero'); a.operation='MAXIMUM'; b.operation='SUBTRACT'; b.inputs[0].default_value=1; c.operation='MULTIPLY'
        for u,w in((l.outputs['Is Camera Ray'],a.inputs[0]),(l.outputs['Is Transmission Ray'],a.inputs[1]),(g.outputs['Backfacing'],b.inputs[1]),(a.outputs[0],c.inputs[0]),(b.outputs[0],c.inputs[1]),(c.outputs[0],x.inputs[0]),(tr.outputs[0],x.inputs[1]),(e.outputs[0],x.inputs[2]),(x.outputs[0],o.inputs[0])): L.new(u,w)
    ob['linea']=0.; ob.data.materials[1]=S._mat['china']; e=ob.modifiers.new('china','SOLIDIFY'); e.thickness=t; e.offset=1; e.use_flip_normals=True; e.use_quality_normals=True; e.use_rim=False; e.material_offset=1; return ob

# ------------------------------------------------------------------ forme di casa
@contextmanager
def _storto(f):
    """i pezzi che nascono qui dentro si piegano: ogni loro punto (x,y,z) va in f(x,y,z)"""
    prima={o.name for o in bpy.data.objects}; yield
    bpy.context.view_layer.update(); G=S._gruppi[-1].matrix_world.inverted() if S._gruppi else Matrix()
    for o in bpy.data.objects:
        if o.type=='MESH' and o.name not in prima:
            M=G@o.matrix_world; I=M.inverted()
            for v in o.data.vertices: v.co=I@Vector(f(*(M@v.co)))

def _attorno(R): return lambda x,y,z:((R-y)*math.sin(x/R),-(R-y)*math.cos(x/R),z)
def _su(R,a,z): a=math.radians(a); return (R*math.sin(a),-R*math.cos(a),z)     # un punto sul fianco: a = gradi da davanti verso destra

def _etichetta(t,R,z,w,h,alto):
    """un'etichetta di carta incollata attorno a un barattolo di raggio R"""
    with _storto(_attorno(R)): foglio(w,h,(0,0,z),('carta','carta'),spessore=.03,r=h*.17,linea=.6,tagli=30); testo(t,alto,(0,-.03,z+(h-alto)/2),'notte',.035)

def _vaso(P,bocca=.45,fondo='#b4daff'):
    """un recipiente di vetro: P è il profilo, prima fuori e poi dentro. Dietro ha una fodera chiara e piena, così si vede su ogni fondo e i colori dentro restano accesi"""
    n=max(range(len(P)),key=lambda i:P[i][1]); F=[(max(0,r-.012),z+(.012 if z<.01 else 0)) for r,z in P[:n+1]]
    f=tornio(F,m=_sfuma(fondo,'#eef8ff',0,P[n][1]*.9,.62,.3),linea=0,angolo=60); bm=bmesh.new(); bm.from_mesh(f.data)
    bmesh.ops.delete(bm,geom=[q for q in bm.faces if q.calc_center_median().y<0 and q.calc_center_median().z>.02],context='FACES'); bm.to_mesh(f.data); bm.free()
    # fuori e dentro sono due pezzi: così il bordo ha una riga sottile (bocca) e la sagoma quella piena
    tornio(P[:n+1],m=_vetro(),angolo=60); d=tornio(P[n:],m=_vetro(),angolo=60,linea=bocca); q=max(d.data.polygons,key=lambda q:q.center.z)
    if q.normal.x*q.center.x+q.normal.y*q.center.y>0: d.data.flip_normals()
    cilindro(P[-2][0],.004,(0,0,P[-1][1]+.003),mat('#a9d4ff','lucido',emis=.5),linea=0,smusso=0); return d     # il fondo, visto da sopra

def _lampo(pos,r,rot=(0,0,0)): return lastra('M0 -50Q7 -7 50 0Q7 7 0 50Q-7 7 -50 0Q-7 -7 0 -50Z',.02,r/50,pos,LAMPO,.004,rot,linea=0,centro=(0,0))     # il luccichio dell'oro

def _soldo(r=.6,pos=(0,0,0),rot=(0,0,0),h=None,m=None,s=BRUNO,lati=144,tacche=24,linea=1,facce=1):
    """una moneta grassa e coricata: bordo zigrinato e la C in rilievo sopra (facce=2: anche sotto)"""
    h=h or r*.40; e=.05*r; m=m or _lustro(('oro a righe',tacche,round(h,4)),ORI,righe=(tacche,h,'#d67a00'))
    with gruppo(pos,rot):
        o=tornio([(0,e),(.59*r,e),(.80*r,0),(.94*r,0),(r,.05*r),(r,.24*h),(r,.26*h),(r,.74*h),(r,.76*h),(r,h-.05*r),(.94*r,h),(.80*r,h),(.59*r,h-e),(0,h-e)],m=m,lati=lati,angolo=50,linea=linea)
        for v in o.data.vertices:
            if tacche and math.hypot(v.co.x,v.co.y)>.99*r and .25*h<v.co.z<.75*h: k=1-.014*(.5-.5*math.cos(math.atan2(v.co.y,v.co.x)*tacche)); v.co.x*=k; v.co.y*=k
        for z in(h-e,e)[:facce]: tubo([(r*.44*math.cos(math.radians(a)),r*.44*math.sin(math.radians(a))*(1 if z>e else -1),z) for a in range(48,313,12)],.12*r,s,dolce=0,linea=0,lati=8 if lati<90 else 16)
    return o

# monete fatte cadere davvero (con la fisica) in un barattolo di raggio 100: x, y, z del centro e i tre angoli
_CADUTE=[[4,49,6,0,0,-144],[-35,-30,6,0,0,59],[40,-40,13,-10,2,-91],[45,40,19,0,0,-88],[-53,-29,19,0,0,124],[-34,49,19,0,0,-16],[-43,-26,32,0,0,164],[-10,49,32,0,0,-22],[60,9,34,-175,14,-58],[39,-45,35,-4,14,-94],[-18,-83,40,-93,-164,-11],[-45,-30,45,0,0,69],[-12,43,45,0,0,-19],[34,-48,56,-25,0,-177],[36,25,58,1,-1,119],[-45,-31,58,0,0,108],[-83,18,61,88,-53,-101],[-29,52,65,-9,167,-74],[40,76,66,-89,16,-28],[-44,-26,71,0,0,45],[85,-13,78,87,23,81],[41,15,79,12,-179,11],[-24,55,79,3,15,151],[-42,-24,84,180,0,54],[35,-66,90,-37,-124,-12],[-21,56,93,-3,15,127],[21,-55,96,63,-10,41],[-44,-21,97,0,0,48],[2,-48,100,-157,61,-28],[-38,46,107,-6,13,98],[-42,-74,117,-82,2,150],[45,-66,117,-68,-157,25],[-59,-10,121,-13,-170,-67],[31,29,121,119,33,80],[-15,58,122,7,13,152],[-18,57,135,-3,14,113],[44,72,146,73,-125,-18],[-10,-34,148,160,-2,-52]]
_CADUTE2=[[39,-38,8,0,0,142],[17,36,19,4,12,126],[-30,-45,20,-14,-6,79],[13,52,32,172,10,70],[-32,-43,37,2,-15,2],[-67,45,46,89,-67,57],[74,12,46,-113,12,95],[-66,17,46,90,43,-124],[-37,-39,53,-14,-5,81],[39,-39,54,37,22,64],[27,46,71,143,3,48],[8,53,79,16,-34,-74],[-45,-26,88,19,9,-21],[52,-12,99,26,8,13],[-36,-39,101,-21,5,-162],[-11,-53,113,2,159,100],[-11,77,116,-112,133,-9],[-20,31,116,-17,34,72],[-7,-54,131,-19,10,-147],[-75,27,138,-79,28,76],[61,-37,138,-59,35,-98],[-16,-52,150,-20,-174,-10],[-5,54,166,-8,21,-113],[68,43,167,-81,-41,117],[-19,-51,169,-163,12,-29],[-9,-53,186,21,-2,9],[68,-40,188,101,-17,-124],[12,34,190,-154,21,7],[-44,35,194,-27,-18,-170],[26,-9,220,-121,-3,100],[-49,-20,221,-156,6,-9]]
def _mucchio(T,R,r,h,alto,gira=0,k='#ffcf24',k2='#e08a00',tipo='oro',riga=.014):
    """le monete cadute, dentro un barattolo di raggio interno R, fino all'altezza data. Ognuna gira su se stessa finché la C si legge quasi dritta"""
    g=random.Random(4); m,s=(_lustro('oro nel vetro',ORI,.46),_lustro('bruno nel vetro',BRUNI,.44)) if tipo=='oro' else (mat(k,tipo,emis=.34),mat(k2,tipo,emis=.28))
    with gruppo(rot=(0,0,gira)):
        for x,y,z,a,b,c in T:
            M=(Euler((0,0,math.radians(gira))).to_matrix()@Euler([math.radians(q) for q in(a,b,c)]).to_matrix()); f=math.degrees(math.atan2(M[0][1],M[0][0]))+g.uniform(-28,28)
            if z*R/100<alto:
                with gruppo((x*R/100,y*R/100,z*R/100),(a,b,c)): _china(_soldo(r*R,(0,0,-h*R/2),(0,0,f),h=h*R,m=m,s=s,lati=40,tacche=0,facce=2),riga)

# ------------------------------------------------------------------ barattoli e bicchieri
def barattoloTfr():
    _lustri()
    R=.70
    with gruppo((0,0,.09)): _mucchio(_CADUTE,R,.40,.13,.98,gira=0)
    _vaso([(0,0),(.62,0),(.72,.04),(.76,.13),(.76,1.24),(.73,1.36),(.62,1.45),(.59,1.49),(.59,1.62),(.54,1.62),(.54,1.47),(.67,1.35),(.71,1.23),(.71,.15),(.67,.09),(0,.08)])
    _etichetta('TFR',.768,.24,1.02,.50,.27)
    v=tornio([(0,0),(.64,0),(.68,.03),(.68,.27),(.64,.32),(.55,.335),(.52,.32),(0,.32)],(0,0,1.50),('viola','lucido'),lati=144,angolo=50)
    for p in v.data.vertices:
        if math.hypot(p.co.x,p.co.y)>.66: k=1-.035*(.5-.5*math.cos(math.atan2(p.co.y,p.co.x)*24)); p.co.x*=k; p.co.y*=k
    with gruppo((0,0,1.80),(0,0,-16)): scatola((.98,.30,.055),(0,0,0),('prugna','lucido'),.05,linea=.5); scatola((.86,.17,.055),(0,0,.006),('notte','opaco'),.05,linea=0); moneta(.34,(0,0,-.14),(0,14,0))
    tubo([_su(.775,-54,z) for z in(1.20,.62)],.034,LAMPO,dolce=0,linea=0); tubo([_su(.775,-54,z) for z in(.46,.38)],.034,LAMPO,dolce=0,linea=0)
    return dict(alza=15)

def bicchieri():
    for x,y,k,liv in((-.79,.14,('#0b62f2','#38b2ff'),1.245),(0,-.30,('#ff8a00','#ffe22e'),.78),(.79,.14,None,0)):
        with gruppo((x,y,0)):
            q=lambda z:.262+.118*(z-.12)/1.18; t=lambda z:.305+.112*z/1.3
            if k:
                _china(tornio([(0,.125),(q(.125)-.03,.125),(q(.16),.16),(q(liv),liv),(0,liv)],m=_sfuma(*k,.1,liv,.55),angolo=50),.016); tornio([(0,0),(q(liv)-.03,0),(q(liv)-.004,.014),(q(liv)-.004,.0)],(0,0,liv+.002),mat(chiaro(k[1],.5),'lucido',emis=.5),linea=0)
                for a,z,r in((14,.30,.040),(31,.50,.028),(-10,.60,.034),(24,.90,.038),(2,1.02,.026),(-22,.36,.024)):
                    if z<liv-.08: sfera(r,_su(q(z)-.005,a,z),mat(chiaro(k[1],.75),'lucido',emis=.7),linea=0)
            _vaso([(0,0),(.235,0),(.275,.012),(.30,.05),(.306,.09),(.42,1.29),(.417,1.32),(.39,1.32),(.382,1.29),(.272,.15),(.245,.11),(0,.11)])
            tubo([_su(t(z)+.01,-46,z) for z in(1.10,.62)],.034,LAMPO,dolce=0,linea=0); tubo([_su(t(z)+.01,-46,z) for z in(.46,.38)],.034,LAMPO,dolce=0,linea=0); tubo([_su(t(z)+.01,52,z) for z in(1.12,.90)],.018,LAMPO,dolce=0,linea=0)
    return dict(alza=17)

def barattoli():
    _lustri()
    for i,(t,k,s,liv) in enumerate((('casa','#3f8cf5','#1d5fd0',.90),('cibo','#ffd02e','#e79a00',.60),('auto','#ff7d4d','#d84a22',.38))):
        with gruppo((-.80+i*.80,-.30 if i==1 else .12,0)):
            with gruppo((0,0,.07)): _mucchio(_CADUTE2,.345,.46,.17,liv,gira=(0,120,200)[i],k=k,k2=s,tipo='oro' if i==1 else 'plastica',riga=.012)
            _vaso([(0,0),(.31,0),(.37,.03),(.39,.09),(.39,.98),(.37,1.04),(.33,1.08),(.33,1.16),(.30,1.16),(.30,1.08),(.34,1.03),(.355,.97),(.355,.10),(.33,.065),(0,.06)],fondo=mescola('#d8ecff',k,.22))
            _etichetta(t,.397,.50,.71,.36,.195)
            tornio([(0,0),(.40,0),(.43,.03),(.43,.17),(.40,.20),(0,.21)],(0,0,1.08),mat('legno','legno',vena=(2,8,12)),angolo=50)
            tubo([_su(.40,-58,z) for z in(.44,.24)],.026,LAMPO,dolce=0,linea=0); tubo([_su(.40,-58,z) for z in(.15,.13)],.026,LAMPO,dolce=0,linea=0)
    return dict(alza=15)

# ------------------------------------------------------------------ monete, banconota, lingotti
def _torre(n,r=.64,seme=2,storto=.045):
    """monete impilate: fra una e l'altra c'è una riga scura, così si contano anche da lontano"""
    g=random.Random(seme); h=r*.40
    for i in range(n):
        x,y=g.uniform(-1,1)*storto,g.uniform(-1,1)*storto; _soldo(r,(x,y,i*h),(0,0,g.uniform(-30,30)))
        if i: cilindro(r*.965,.036,(x,y,i*h-.018),('#3a2205','opaco'),linea=0,smusso=0)

def pila():
    _lustri(); _torre(7)
    with gruppo((.74,-.56,0),(-17,0,-20)): moneta(.42,(0,0,0),(0,8,0))
    _soldo(.37,(-.74,-.52,0),(0,0,25),tacche=20); _lampo((-.36,-.68,1.72),.17,(0,8,0))
    return dict(alza=20)

def pilina():
    _lustri(); _torre(2,.78,5,.05)
    with gruppo((.86,-.62,0),(-17,0,-22)): moneta(.40,(0,0,0),(0,10,0))
    _lampo((-.40,-.86,.49),.16,(0,8,0))
    return dict(alza=22)

def _tagli(ob,p,n,passo,quanti):
    """tagli paralleli: servono dove il foglio si deve arricciare"""
    bm=bmesh.new(); bm.from_mesh(ob.data); n=Vector(n).normalized()
    for i in range(quanti): bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=Vector(p)+n*passo*i,plane_no=n)
    bm.to_mesh(ob.data); bm.free(); return ob

def _cornice(w,h,r,z0=0,n=26):
    """i punti di un rettangolo con gli angoli tondi, fitti abbastanza da potersi piegare"""
    P=[]
    for (cx,cz,a0),(dx,dz,l) in zip(((w/2-r,h-r,0),(-w/2+r,h-r,90),(-w/2+r,r,180),(w/2-r,r,270)),((-1,0,w-2*r),(0,-1,h-2*r),(1,0,w-2*r),(0,1,h-2*r))):
        P+=[(cx+r*math.cos(math.radians(a0+q*15)),0,z0+cz+r*math.sin(math.radians(a0+q*15))) for q in range(7)]; x,_,z=P[-1]; P+=[(x+dx*l*i/n,0,z+dz*l*i/n) for i in range(1,n)]
    return P

def _raggiera(r0,w,h,zc,y,m,n=36,passi=9):
    """i raggi stampati sulla banconota: partono dal tondo e arrivano alla cornice"""
    me=bpy.data.meshes.new('raggi'); bm=bmesh.new()
    for i in range(n):
        A=[]
        for a in((i-.25)/n*math.tau,(i+.25)/n*math.tau): c,q=math.cos(a),math.sin(a); R=min(w/2/max(1e-6,abs(c)),h/2/max(1e-6,abs(q))); A.append([bm.verts.new(((r0+(R-r0)*k/passi)*c,y,zc+(r0+(R-r0)*k/passi)*q)) for k in range(passi+1)])
        for k in range(passi): bm.faces.new((A[0][k],A[0][k+1],A[1][k+1],A[1][k]))
    for f in bm.faces: f.normal_update(); f.normal_flip() if f.normal.y>0 else None
    bm.to_mesh(me); bm.free(); return S._metti(bpy.data.objects.new('raggi',me),(0,0,0),(0,0,0),m,0,0,0,liscio=False)

def cento():
    _lustri(); W,H=2.30,1.26; V=('#04523a','opaco'); D=.60; t=Vector((.80,0,.60)); N=Vector((0,-1,0)); C=Vector((W/2-.02,0,H-.02))-t*D
    def arriccia(x,y,z,q=.155): # l'angolo in alto a destra si arrotola verso di te, poi tutto il foglio ondeggia. Il bordo sotto resta a terra
        p=Vector((x,0,z)); d=(p-C).dot(t); f=0
        if d>0: f=min(d/q,3.7); e=d-f*q; p=p-t*d+(t*math.sin(f)+N*(1-math.cos(f)))*q+(t*math.cos(f)+N*math.sin(f))*e
        p+=(N*math.cos(f)-t*math.sin(f))*-y; o=p.x/W*math.tau; p.y+=.17*math.sin(o+.5); p.z+=.07*math.sin(o+1.9)*p.z/H; return p
    with gruppo(rot=(0,0,-16)), gruppo(rot=(-9,0,0)), _storto(arriccia):
        f=_tagli(foglio(W,H,(0,0,0),('#4fd6a0','carta'),spessore=.05,r=.10,tagli=44),C,t,.028,30); f.data.materials.append(mat('#dcfbee','carta')); f.data.materials.append(S._nera())
        for v in f.data.polygons: v.material_index=2 if v.normal.y>.5 else 0
        foglio(W-.26,H-.26,(0,-.029,.13),('#7fe6bd','carta'),spessore=.012,r=.05,linea=0,tagli=44); _raggiera(.46,W-.34,H-.34,H/2,-.0375,('#a6f3d4','carta'))
        tubo(_cornice(W-.26,H-.26,.06,.13),.021,V,dolce=0,chiuso=True,linea=0,lati=8).location.y=-.032
        for x,z in((-W*.330,H*.585),(W*.330,H*.150)): testo('100',.31,(x,-.046,z),V,.030)
        cilindro(.455,.03,(0,-.025,H/2),('#f2fff9','carta'),rot=(90,0,0),linea=0,smusso=.01); moneta(.385,(0,-.075,H/2-.385),spessore=.11,linea=.7)
    return dict(alza=15)

def _lingotto(pos,gira=0,L=1.18,D=.76,h=.52):
    """un lingotto d'oro fuso: sopra chiaro, davanti pieno, il fianco d'ambra, gli spigoli che prendono luce e il marchio incavato"""
    with gruppo(pos,(0,0,gira)):
        me=bpy.data.meshes.new('lingotto'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=5,use_grid_fill=True)
        for v in bm.verts:
            p=Vector(v.co)
            for i in range(3): # le facce sono appena gonfie: così la luce ci scorre sopra
                a,b=[p[j] for j in range(3) if j!=i]
                if abs(p[i])>.999: v.co[i]*=1+.07*(1-a*a)*(1-b*b)
            z=(v.co.z+1)/2; v.co=Vector((v.co.x*L/2*(1-.23*z),v.co.y*D/2*(1-.40*z),z*h))
        bm.to_mesh(me); bm.free(); S._metti(bpy.data.objects.new('lingotto',me),(0,0,0),(0,0,0),_lustro('lingotto',LINGO,.34,.30,sale=(0,0,.5),smalto=.22),1,.055,4)
        with gruppo((0,-D/2*.83-.028,h*.25),(-16.5,0,0)):
            scatola((.64,.05,.28),(0,0,0),('#e08a00','opaco'),.07,linea=0); scatola((.58,.05,.22),(0,-.008,.03),('#f7ae14','opaco'),.05,linea=0)
            for x,z,l in((0,.15,.42),(-.09,.07,.24)): scatola((l,.05,.05),(x,-.022,z),('#fff0a0','luce'),.024,linea=0).data.materials[0]=mat('#fff0a0','lucido',emis=.4)
            for x,l in((.40,5),(.485,2.4)): lastra([(0,0),(l,0),(l+9,-34),(9,-34)],.012,.01,(x-.09,-.012,-.03),('#fffbe6','luce'),.003,linea=0,centro=(0,0))

def lingotto():
    _lustri()
    with gruppo(rot=(0,0,-20)):
        _lingotto((-.62,0,0),3); _lingotto((.62,-.02,0),-2); _lingotto((.02,.03,.535),-5)
    _lampo((-.36,-.62,1.12),.19,(0,8,0))
    return dict(alza=17)

# ------------------------------------------------------------------ salvadanaio e cassaforte
def _fondi(pezzi,m,passo=.032,giri=9,linea=1):
    """fonde più pezzi in uno solo, con gli attacchi morbidi come la ceramica"""
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); G=S._gruppi[-1].matrix_world.inverted() if S._gruppi else Matrix(); bm=bmesh.new()
    for o in pezzi: q=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); q.transform(G@o.matrix_world); bm.from_mesh(q)
    me=bpy.data.meshes.new('fuso'); bm.to_mesh(me); bm.free()
    for o in pezzi: bpy.data.objects.remove(o)
    o=bpy.data.objects.new('fuso',me); bpy.context.collection.objects.link(o); r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=passo; q=o.modifiers.new('s','SMOOTH'); q.iterations=giri; q.factor=.6
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); return S._metti(bpy.data.objects.new('fuso',me),(0,0,0),(0,0,0),m,linea,0,0,angolo=180)

def _macchia(c,abc,n,rx,ry,m=LAMPO,gira=0,alto=.25,fuori=0,linea=0):
    """una goccia di colore (riflesso, guancia, occhio) appoggiata su un uovo di centro c e raggi abc, nella direzione n"""
    n=Vector(n).normalized(); q=Vector([a*a*b for a,b in zip(abc,n)]); q=q/math.sqrt(sum(a*b for a,b in zip(q,n))); R=(n.to_track_quat('Z','Y')@Euler((0,0,math.radians(gira))).to_quaternion()).to_euler()
    return sfera(1,Vector(c)+q+n*fuori,m,scala=(rx,ry,min(rx,ry)*alto),rot=[math.degrees(a) for a in R],linea=linea)

def salvadanaio():
    _lustri(); P=('#ff9dba','lucido'); F=('#ff6f97','lucido'); B=((-.08,0,.80),(.86,.70,.66)); T=(.50,-.14,1.00); E=((0,0,0),(.56,.58,.53)); GT=(0,0,-46)
    with gruppo(rot=(0,0,-30)):
        pz=[sfera(1,B[0],P,scala=B[1]),sfera(1,(.24,-.04,.88),P,scala=(.60,.62,.60))]
        for x in(-.50,.40):
            for y in(-.36,.36): pz.append(tornio([(0,.03),(.18,.03),(.21,.08),(.225,.5),(0,.5)],(x,y,0),P,angolo=60))
        orecchio='M-19 0Q-19 -20 2 -40Q20 -22 19 0Z'; O=lambda q:(gruppo((-.06,q*.34,.36),(0,0,90+q*30)),gruppo(rot=(-8,q*20,0)))
        with gruppo(T,GT):
            pz+=[sfera(1,E[0],P,scala=E[1]),sfera(1,(.44,0,-.12),P,scala=(.24,.29,.24))]
            for q in(-1,1):
                a,b=O(q)
                with a,b: pz.append(lastra(orecchio,.16,.0118,(0,0,-.06),P,.05,centro=(0,0)))
        _fondi(pz,P)
        for x in(-.50,.40):
            for y in(-.36,.36): tornio([(0,0),(.18,0),(.215,.03),(.226,.13),(.20,.15),(0,.15)],(x,y,0),F,linea=.9,angolo=60)
        with gruppo(T,GT): # il muso guarda te: si vedono i due occhi
            for q in(-1,1):
                a,b=O(q)
                with a,b: lastra(orecchio,.05,.0074,(0,-.075,.025),F,.02,linea=0,centro=(0,0))
                _macchia(*E,(.80,q*.50,.34),.092,.122,('#101218','plastica'),alto=.6); _macchia(*E,(.80,q*.50-.06,.50),.038,.038,alto=.5,fuori=.055); _macchia(*E,(.66,q*.80,-.10),.115,.082,('#ff6f86','opaco'),alto=.15)
            with gruppo((.63,0,-.11),(0,84,0),(1,1.16,1)): tornio([(0,0),(.215,0),(.245,.03),(.25,.07),(.225,.105),(0,.115)],m=F,angolo=70,linea=.9)
            for q in(-1,1): sfera(.056,(.745,q*.10,-.095),('#a82a55','lucido'),scala=(.45,.8,1.3),linea=0)
            tubo([tuple(Vector((math.cos(math.radians(a))*math.cos(math.radians(e))*.56,math.sin(math.radians(a))*math.cos(math.radians(e))*.58,math.sin(math.radians(e))*.53))*1.005) for a,e in((-44,-24),(-36,-33),(-20,-40),(0,-42),(20,-40),(36,-33),(44,-24))],.020,('#b0305c','opaco'),linea=0)
        tubo([(-.82,0,.90),(-1.00,0,.92),(-1.18,.01,.98),(-1.31,.03,1.13),(-1.24,.05,1.31),(-1.06,.07,1.33),(-.97,.07,1.17),(-1.07,.04,1.02),(-1.26,-.02,.93),(-1.44,-.06,.98)],.052,P,linea=.8)
        # la fessura e la moneta
        cx=-.40; su=lambda x,y:B[0][2]+B[1][2]*math.sqrt(1-((x-B[0][0])/B[1][0])**2-(y/B[1][1])**2); O2=[(cx+.33*math.cos(a/40*math.tau),.10*math.sin(a/40*math.tau)) for a in range(40)]
        tubo([(x,y,su(x,y)+.01) for x,y in O2],.042,F,dolce=0,chiuso=True,linea=.6); sfera(1,(cx,0,su(cx,0)-.02),('#5b1734','opaco'),scala=(.32,.09,.045),rot=(0,-21,0),linea=0); moneta(.39,(cx,0,1.25),(0,-10,0))
        _macchia(*B,(-.50,-.70,.52),.17,.085,LAMPO,gira=20,alto=.12); _macchia(*B,(-.76,-.58,.34),.05,.045,LAMPO,alto=.15)
    return dict(alza=14)

def cassaforte():
    _lustri()
    V=('viola','lucido'); L=('lilla','lucido'); A=('#cfd8e6','argento')
    with gruppo(rot=(0,0,-22)):
        for x in(-.68,.68):
            for y in(-.42,.42): tornio([(0,0),(.15,0),(.18,.03),(.15,.22),(0,.22)],(x,y,0),('prugna','lucido'),angolo=60)
        scatola((1.94,1.40,1.74),(0,0,.16),V,.17); scatola((1.62,.10,1.42),(0,-.69,.32),('prugna','lucido'),.12,linea=.5); scatola((1.48,.20,1.28),(.02,-.73,.39),L,.11)
        for z in(.62,1.22): cilindro(.085,.32,(-.79,-.80,z),A,smusso=.03,linea=.8)
        for x in(-.52,.62):
            for z in(.53,1.53): sfera(.05,(x,-.835,z),A,scala=(1,.6,1),linea=.5)
        with gruppo((.07,-.83,1.03),(90,0,0)):
            tornio([(0,0),(.50,0),(.50,.05),(.46,.09),(.42,.07),(.40,.05),(0,.05)],m=('bianco','lucido'),angolo=40,linea=.8)
            for i in range(24):
                with gruppo(rot=(0,0,i*15)): scatola((.018 if i%6 else .03,.05 if i%6 else .075,.012),(0,.355-(0 if i%6 else .012),.048),'notte',.003,linea=0)
            with gruppo((0,0,.05),(0,0,14)):
                tornio([(0,0),(.12,0),(.12,.10),(.17,.13),(.17,.19),(.12,.23),(0,.24)],m=ORO,angolo=40,linea=.7)
                for i in range(5):
                    with gruppo((0,0,.15),(0,0,i*72)): tubo([(0,0,0),(0,.36,0)],.05,ORO,dolce=0,linea=.7); sfera(.095,(0,.42,0),ORO,linea=.7)
    return dict(alza=14)

# ------------------------------------------------------------------ acqua
def _gel(a='#1d6fe8',b='#58b4ff',c='#b9f0ff',luce=.34):
    """acqua da cartone: scura verso la luce, chiara dalla parte opposta, come una goccia vera che la raccoglie sul fondo"""
    ch=('gel',a,b,c)
    if ch in S._mat: return S._mat[ch]
    m,N,L=_nodi(ch); o,p,g,d,r,q=[N.new('ShaderNode'+n) for n in('OutputMaterial','BsdfPrincipled','NewGeometry','VectorMath','MapRange','ValToRGB')]
    d.operation='DOT_PRODUCT'; d.inputs[1].default_value=Vector((.62,-.18,-.76)).normalized(); r.inputs[1].default_value=-.70; r.inputs[2].default_value=.80; e=q.color_ramp.elements; e[0].color=rgb(a); e[1].color=rgb(c); e.new(.52).color=rgb(b)
    for n,v in(('Roughness',.08),('Coat Weight',1),('Coat Roughness',.03),('Emission Strength',luce)): p.inputs[n].default_value=v
    for u,w in((g.outputs['Normal'],d.inputs[0]),(d.outputs['Value'],r.inputs[0]),(r.outputs[0],q.inputs[0]),(q.outputs[0],p.inputs['Base Color']),(q.outputs[0],p.inputs['Emission Color']),(p.outputs[0],o.inputs[0])): L.new(u,w)
    return m

def _goccia(r,pos=(0,0,0),alto=2.75,virgola=.16,linea=1,rot=(0,0,0),riflessi=True):
    """una goccia che sta in piedi: tonda sotto, con la punta che piega un poco"""
    H=alto*r; f=math.radians(26); P=[(r*math.cos(math.radians(a)),r+r*math.sin(math.radians(a))) for a in range(-90,26,7)]; P[0]=(0,0); A=Vector((r*math.cos(f),r+r*math.sin(f))); B=A+Vector((-math.sin(f),math.cos(f)))*.62*r; C=Vector((.085*r,H-.62*r)); D=Vector((0,H))
    P+=[tuple(A*(1-t)**3+B*3*t*(1-t)**2+C*3*t*t*(1-t)+D*t**3) for t in [i/18 for i in range(19)]]
    with gruppo(pos,rot):
        g=tornio(P,m=_gel(),linea=linea,angolo=180)
        for v in g.data.vertices: v.co.x+=virgola*r*max(0,(v.co.z-1.1*r)/(H-1.1*r))**2
        if riflessi:
            su=lambda a,q:(q*r*math.cos(math.radians(a)),-r*math.sqrt(1-q*q)*1.01,r+q*r*math.sin(math.radians(a)))
            tubo([su(a,.74) for a in range(188,247,6)],.065*r,LAMPO,dolce=0,linea=0); _macchia((0,0,r),(r,r,r),(-.36,-.78,.50),.25*r,.17*r,gira=62,alto=.15)
    return g

def _pozza(r,pos=(0,0,0),linea=1,onde=2,seme=0):
    """una pozza d'acqua dal bordo gonfio e irregolare, con i cerchi"""
    P=[(0,.035*r),(.10*r,.045*r)]
    for i in range(onde): a=.28+i*.27; P+=[(a*r,.02*r),((a+.10)*r,.075*r),((a+.19)*r,.03*r)]
    g=tornio(P+[(.86*r,.045*r),(.93*r,.10*r),(r,.075*r),(1.01*r,.02*r),(.98*r,0)],pos,_gel('#2a7df0','#5db6ff','#a5e6ff'),dolce=5,linea=linea,angolo=180)
    for v in g.data.vertices:
        a=math.atan2(v.co.y,v.co.x)+seme; q=math.hypot(v.co.x,v.co.y)/r; k=1+(.07*math.sin(3*a+1)+.045*math.sin(5*a))*max(0,q-.6)/.4; v.co.x*=k; v.co.y*=k
    return g

def goccia():
    _pozza(.98,(0,0,.03)); _goccia(.74,(0,0,.07))
    for x,y,r in((-1.02,-.34,.15),(1.02,-.42,.11)): sfera(r,(x,y,r*.62),_gel(),scala=(1,1,.72),linea=.8); _macchia((x,y,r*.62),(r,r,r*.72),(-.4,-.6,.6),r*.22,r*.16,alto=.2)
    return dict(alza=15)

def secchio():
    _lustri()
    K=('#8cc6ff','lucido'); A=('#cfd8e6','argento'); R=lambda z:.60+.30*z/1.38
    tornio([(0,0),(.57,0),(.60,.03),(.90,1.38),(.90,1.42),(.85,1.42),(.84,1.38),(.56,.07),(0,.07)],m=K,angolo=50)
    for z in(.30,1.06): tubo([(R(z)*math.cos(a/72*math.tau),R(z)*math.sin(a/72*math.tau),z) for a in range(72)],.036,K,dolce=0,chiuso=True,linea=.6)
    tubo([(.895*math.cos(a/72*math.tau),.895*math.sin(a/72*math.tau),1.41) for a in range(72)],.062,K,dolce=0,chiuso=True,linea=.9)
    # l'acqua: una goccia sta per toccarla e i cerchi si allargano
    tornio([(0,.03),(.10,.03),(.17,.0),(.25,.0),(.31,.075),(.38,.02),(.46,.0),(.54,.0),(.60,.07),(.67,.02),(.74,.01),(.85,.05)],(.02,-.03,1.29),_gel('#2a7df0','#5db6ff','#a5e6ff'),dolce=5,linea=.7,angolo=180)
    _goccia(.155,(.02,-.03,1.36),2.55,.1,.9)
    with gruppo((0,0,1.20),(0,0,-14)):
        for q in(-1,1): cilindro(.15,.10,(q*.90,0,0),('giallo','lucido'),rot=(0,90*q,0),linea=.8)
        with gruppo(rot=(24,0,0)):
            for a0,a1,r,m,l in((0,180,.045,A,.8),(66,114,.095,('giallo','lucido'),.9)): tubo([(.96*math.cos(math.radians(a)),0,.98*math.sin(math.radians(a))) for a in range(a0,a1+1,6)],r,m,dolce=0,linea=l)
    tubo([_su(R(z)+.012,-40,z) for z in(.96,.42)],.036,LAMPO,dolce=0,linea=0)
    return dict(alza=20)

def rubinetto():
    _lustri()
    A=('#cfd8e6','argento'); K=('rosso','lucido')
    with gruppo(rot=(0,0,-12)):
        with gruppo((-.50,0,0)):
            tornio([(0,0),(.46,0),(.49,.03),(.47,.10),(.36,.15),(.29,.24),(.27,.36),(.27,.78),(.31,.87),(.41,.97),(.45,1.12),(.42,1.27),(.33,1.36),(.25,1.40),(.25,1.46),(.32,1.48),(.32,1.60),(.22,1.64),(.13,1.68),(.12,1.80),(0,1.80)],m=A,angolo=55)
            with gruppo((0,0,1.80),(0,0,24)):
                for a in(0,90):
                    with gruppo(rot=(0,0,a)): tubo([(-.46,0,.07),(.46,0,.07)],.085,K,dolce=0,linea=.9,raggi=[1.15,.85,1,.85,1.15]); [sfera(.14,(q*.48,0,.07),K,linea=.9) for q in(-1,1)]
                tornio([(0,-.04),(.17,-.04),(.20,.0),(.20,.14),(.16,.20),(0,.21)],m=K,angolo=50,linea=.8); cilindro(.10,.03,(0,0,.205),('bianco','lucido'),linea=0)
        tubo([(-.34,0,1.13),(.04,0,1.27),(.44,0,1.29),(.76,0,1.15),(.84,0,.94)],.185,A)
        tornio([(0,0),(.18,0),(.22,.02),(.235,.05),(.235,.15),(.21,.18),(0,.18)],(.84,0,.80),A,angolo=50)
        _goccia(.185,(.84,-.01,.20),2.75,.1,.9); _pozza(.44,(.84,0,-.01),.9,1)
    return dict(alza=14)

def imbuto():
    _lustri(); K=('#4f97ee','lucido'); A=('#cfd8e6','argento')
    # il sostegno: base di legno, asta, anello che regge il cono
    scatola((1.62,1.04,.15),(.10,.02,0),('legno','legno'),.07); cilindro(.06,1.12,(.80,.16,.12),A,smusso=.01,linea=.8)
    tubo([(.80,.16,1.24),(.36,.06,1.24)],.05,A,dolce=0,linea=.8); sfera(.125,(.80,.16,1.25),('rosso','lucido'),linea=.8); _macchia((.80,.16,1.25),(.125,)*3,(-.45,-.62,.60),.034,.026,gira=60,alto=.2); tubo([(.36*math.cos(a/48*math.tau),.36*math.sin(a/48*math.tau),1.24) for a in range(48)],.05,A,dolce=0,chiuso=True,linea=.8)
    # l'imbuto: il collo stretto si deve vedere, è quello che lo fa riconoscere
    with gruppo((0,0,.74)):
        tornio([(.115,0),(.155,0),(.165,.02),(.20,.36),(.26,.46),(.98,1.10),(1.02,1.14),(1.02,1.26),(.98,1.30),(.94,1.26),(.93,1.16),(.22,.50),(.15,.34),(.115,.02)],m=K,angolo=45)
        tubo([(1.02*math.cos(a/72*math.tau),1.02*math.sin(a/72*math.tau),1.29) for a in range(72)],.065,K,dolce=0,chiuso=True,linea=.9)
        for x,y,z,k in((-.52,-.12,1.38,'rosso'),(.52,-.14,1.38,'smeraldo'),(.0,-.44,1.32,'viola'),(-.24,.38,1.44,'smeraldo'),(.32,.36,1.44,'viola'),(.0,.02,1.76,'#ff8fb4')): sfera(.34,(x,y,z),(k,'lucido'),linea=.9); _macchia((x,y,z),(.34,)*3,(-.40,-.62,.60),.085,.06,gira=60,alto=.15)
        tubo([_su(1.03-.73*u,-40,1.12-.66*u) for u in(.12,.50)],.036,LAMPO,dolce=0,linea=0); tubo([_su(.195,-36,.30),_su(.178,-36,.10)],.02,LAMPO,dolce=0,linea=0)
    # quella d'oro è passata: sta sul suo piattino
    tornio([(0,0),(.20,0),(.33,.05),(.35,.09),(.31,.09),(.18,.05),(0,.05)],(0,-.14,.15),('bianco','lucido'),angolo=60,linea=.8); sfera(.215,(0,-.14,.40),_lustro('oro tondo',TONDI),linea=.9); _macchia((0,-.14,.40),(.215,)*3,(-.45,-.62,.60),.06,.042,gira=60,alto=.2)
    return dict(alza=16)

# ------------------------------------------------------------------ uova
GUSCIO=('#fff1d2','lucido')
def _ovale(t,r=.7,alto=2.62):
    """il profilo di un uovo: t da 0 (sotto) a 1 (punta)"""
    a=math.pi*t; return (max(0,r*math.sin(a)*(1+.17*math.cos(a))),alto*r*(1-math.cos(a))/2)

def _uovo(r,pos=(0,0,0),rot=(0,0,0),m=GUSCIO,linea=1):
    with gruppo(pos,rot): return tornio([_ovale(i/30,r) for i in range(31)],m=m,linea=linea,angolo=180)

def _guscio(r,su,cr,pos=(0,0,0),rot=(0,0,0),m=GUSCIO,linea=1):
    """mezzo guscio con il bordo a denti: cr = le altezze (0-1) delle punte, una su e una giù, tutto attorno"""
    n=len(cr); L=n*6; R=14; me=bpy.data.meshes.new('guscio'); bm=bmesh.new(); G=[]
    for q in(1,.93): # fuori e dentro
        g=[]
        for i in range(L):
            u=i/6; k=int(u); c=cr[k]+(cr[(k+1)%n]-cr[k])*(u-k); a=i/L*math.tau; col=[]
            for j in range(R+1):
                t=(1-(1-c)*j/R) if su else c*j/R; x,z=_ovale(max(.012,min(.988,t)),r); zc=1.31*r; col.append(bm.verts.new((q*x*math.cos(a),q*x*math.sin(a),zc+(z-zc)*q)))
            g.append(col)
        G.append(g)
    for i in range(L):
        k=(i+1)%L
        for g in G:
            for j in range(R): bm.faces.new((g[i][j],g[k][j],g[k][j+1],g[i][j+1]))
        bm.faces.new((G[0][i][R],G[0][k][R],G[1][k][R],G[1][i][R]))
    for g in G: bm.faces.new([g[i][0] for i in range(L)])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return S._metti(bpy.data.objects.new('guscio',me),pos,rot,m,linea,0,0,angolo=50)

def _paglia(n,R,alto,seme=1,r=.036,largo=.12,arco=(45,95),linea=.4):
    """fili di paglia intrecciati ad anello"""
    g=random.Random(seme)
    for i in range(n):
        a0=i/n*360+g.uniform(-12,12); q=g.uniform(*arco); R1=R+g.uniform(-1,1)*largo; z=g.uniform(.03,alto); d=g.uniform(-.10,.10); e=g.uniform(-.12,.12)
        tubo([_su(R1+e*(t-.5)*2*abs(t-.5)*2,a0+q*(t-.5),max(.03,z+d*(t-.5)*2)) for t in [k/6 for k in range(7)]],r*g.uniform(.85,1.2),(g.choice(('#ffcf5a','#f4b23c','#ffe08a','#eaa02e')),'opaco'),dolce=3,linea=linea,lati=8)

def _corda(R,z,r=.058,giro=.05,passo=15,m=('#eba545','opaco'),linea=.55,capi=3):
    """tre fili attorcigliati, chiusi ad anello"""
    for f in range(capi): tubo([_su(R+giro*math.cos(math.radians(a*passo+f*360/capi)),a,z+giro*math.sin(math.radians(a*passo+f*360/capi))) for a in range(0,360,3)],r,m,dolce=0,chiuso=True,linea=linea,lati=8)

def uovo():
    r=.72; g=random.Random(11); cr=[.475+(.050 if k%2 else -.050)*g.uniform(.75,1.2) for k in range(18)]; n=len(cr)*6; crepa=[]
    for i in range(n): k=i//6; c=cr[k]+(cr[(k+1)%18]-cr[k])*(i%6)/6; x,z=_ovale(c,r); crepa.append((x*1.004*math.cos(i/n*math.tau),x*1.004*math.sin(i/n*math.tau),z))
    cilindro(.78,.10,(0,0,.02),('#c9782a','opaco'),linea=0); _corda(.84,.10,.085,.07,11,linea=.7); _corda(.74,.25,.075,.06,12,('#f4b84f','opaco'),linea=.6); q=random.Random(4)
    for i in range(34): # i fili di paglia seguono la corda e scappano fuori con la punta
        a=i*360/34+q.uniform(-5,5); d=q.choice((-1,1))*q.uniform(34,54); z=q.uniform(.06,.33); e=q.uniform(-.12,.13); f=q.uniform(0,.10)
        tubo([_su(1.03-.50*(max(.03,z+e*t)-.05)+f*t**3,a+d*t,max(.03,z+e*t+f*.6*t**3)) for t in(0,.2,.4,.6,.8,1)],.025,(q.choice(('#ffcf5a','#ffe08a','#f4b23c')),'opaco'),dolce=3,linea=.36,lati=8,raggi=[.3,.9,1,1,.8,.15])
    with gruppo((0,0,.10)):
        N=('nero','opaco'); _guscio(r,False,cr); tubo(crepa,.015,N,dolce=0,chiuso=True,linea=0)
        with gruppo((.04,.03,1.74),(-10,7,0)), gruppo((0,0,-1.25),(0,0,20)): _guscio(r,True,cr); tubo(crepa,.015,N,dolce=0,chiuso=True,linea=0); _macchia((0,0,1.02),(.70,.70,.80),(-.70,-.46,.55),.13,.075,gira=70,alto=.12)
        # chi c'è dentro
        G=('#ffd630','opaco'); tornio([(q*(.93 if i<14 else .93-.10*min(1,(i-13)/6)),.08+z*1.02) for i,(q,z) in enumerate(_ovale(i/30,r) for i in range(31))],m=G,linea=.5,angolo=180)
        T=((0,0,1.06),(.665,.665,.74))
        for q in(-1,1): _macchia(*T,(q*.40,-1,.10),.102,.128,('#101218','plastica'),alto=.6); _macchia(*T,(q*.40-.05,-1,.18),.042,.042,LAMPO,alto=.5,fuori=.05); _macchia((0,0,.92),(.71,.71,.92),(q*.72,-1,-.03),.10,.13,G,gira=q*20,alto=.8,linea=.6)
        with gruppo((0,-.64,1.02)): lastra('M4 0H20Q26 0 23 5L15 17Q12 21 9 17L1 5Q-2 0 4 0Z',.13,.0088,(0,-.045,.040),('#ff8a2b','lucido'),.009,rot=(14,0,0),linea=.6,centro=(12,8))
    for a,t in((-30,.22),(24,.30),(-12,.28),(40,.24)): x,z=_ovale(t,r); sfera(.026,_su(x+.004,a,z+.10),('#e8bd82','opaco'),scala=(1,.35,1),rot=(0,0,a),linea=0)
    return dict(alza=12)

def _vimini(R0,R1,h,righe=5,pali=11,m=('#eba545','opaco'),m2=('#c9782a','opaco')):
    """un cestino intrecciato davvero: ogni filo passa davanti a un palo e dietro al successivo"""
    R=lambda z:R0+(R1-R0)*max(0,z/h)**.8; n=righe*7; o=tornio([(0,0),(R0-.05,0)]+[(R(i/n*h),i/n*h) for i in range(n+1)]+[(R1-.10,h),(R0-.10,.08),(0,.08)],m=m,lati=pali*12,angolo=180)
    for v in o.data.vertices:
        q=math.hypot(v.co.x,v.co.y); i=round(v.co.z/h*n)
        if q>1e-4 and abs(q-R(v.co.z))<.02 and i%7: a=math.atan2(v.co.y,v.co.x); b=math.sqrt(1-(2*(i%7)/7-1)**2); k=(q+b*(.030+.050*math.cos(pali*a+math.pi*(i//7))))/q; v.co.x*=k; v.co.y*=k
    for k in range(pali*2): a=k*180/pali-90; tubo([_su(R(z)+.022,a,z) for z in [h*j/6 for j in range(7)]],.040,m2,dolce=0,linea=.3,lati=8)
    _corda(R1+.02,h+.02,m=m)

def uova():
    h=.66; _vimini(.66,1.04,h); tornio([(0,.40),(.88,.44),(.90,.50),(.60,.58),(0,.60)],m=('#dc922c','opaco'),linea=0,angolo=180)
    with gruppo((0,0,.44)): _paglia(26,.74,.20,5,arco=(30,70)); _paglia(12,.40,.20,8,arco=(40,80))
    for x,y,z,a,b,k in((.02,.30,.60,-6,2,'#fff6e2'),(-.45,-.14,.50,4,-13,'#ffe9c4'),(.46,-.16,.50,4,12,'#fff1d2')):
        with gruppo((x,y,z),(a,b,0)): _uovo(.375,m=(k,'lucido')); _macchia((0,0,.50),(.372,.372,.47),Euler((math.radians(a),math.radians(b),0)).to_matrix().transposed()@Vector((-.52,-.70,.50)),.105,.055,gira=65,alto=.12)
    g=random.Random(9)
    for i in range(12): a=g.uniform(-75,75); d=g.uniform(-22,22); tubo([_su(.70,a,.62),_su(.86,a+d*.4,.76),_su(1.02+g.uniform(0,.1),a+d,.70+g.uniform(-.06,.06))],.034,(g.choice(('#ffcf5a','#f4b23c','#ffe08a')),'opaco'),linea=.4,lati=8)
    return dict(alza=17)
