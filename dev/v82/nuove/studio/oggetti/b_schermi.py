# Schermi, tessere e strumenti: telefoni, computer, bancomat, carte, calcolatrice, chip, orologi, termometro, tachimetro
import random
from studio import *
from studio import _metti,_punti

M=('#8ea3cf','argento'); A=('#cfd8e6','argento'); O=('#ffd02e','oro'); N=('notte','lucido'); W=('bianco','lucido'); R=('rosso','lucido')

# ------------------------------------------------------------------ i ferri di questo file. Qui i punti sono (x, z) con z in su, in unità.
# Regola del contorno: un pezzo appoggiato su una faccia ne sta staccato di circa .04, così la linea nera gli gira tutta attorno
def _cerchio(r,x=0,z=0,da=0,a=360,n=48): return [(x+r*math.cos(math.radians(da+(a-da)*i/n)),z+r*math.sin(math.radians(da+(a-da)*i/n))) for i in range(n+(abs(a-da)<360))]
def _rett(w,h,r,z=0,x=0): return [p for cx,cz,a in ((w/2-r,h-r,0),(-w/2+r,h-r,90),(-w/2+r,r,180),(w/2-r,r,270)) for p in _cerchio(r,x+cx,z+cz,a,a+90,7)]
def _tondo(P,r,n=6):
    """arrotonda gli spigoli di un poligono (r uguale per tutti o uno per spigolo)"""
    U=[]
    for i,p in enumerate(P):
        a,b,c=Vector(P[i-1]),Vector(p),Vector(P[(i+1)%len(P)]); q=r[i] if isinstance(r,(list,tuple)) else r; u=(a-b).normalized()*min(q,(a-b).length/2); v=(c-b).normalized()*min(q,(c-b).length/2)
        U+=[tuple(b+u*(1-k/n)**2+v*(k/n)**2) for k in range(n+1)]
    return U
def _forma(P,s,pos,m,smusso=.03,rot=(0,0,0),linea=1):
    """una lastra spessa s con il contorno P; più contorni uno dentro l'altro = buchi. Le facce restano piatte, gli spigoli morbidi"""
    P=[[q for i,q in enumerate(p) if math.dist(q,p[i-1])>1e-4] for p in ([P] if isinstance(P[0][0],(int,float)) else P)]
    o=lastra([[(x,-z) for x,z in p] for p in P],s,1,pos,m,smusso,rot,linea,centro=(0,0)); w=o.modifiers.new('normali','WEIGHTED_NORMAL'); w.keep_sharp=False; w.weight=80; return o
def _placca(w,h,s,pos,m,r=.12,smusso=.03,rot=(0,0,0),linea=1): return _forma(_rett(w,h,r),s,pos,m,smusso,rot,linea)
def _sfuma(alto,basso,luce=.45,asse=1,ruvido=.14):
    """un materiale che sfuma dal basso in alto ed è un po' acceso: gli schermi"""
    m=bpy.data.materials.new('sfuma'); m.use_nodes=True; T=m.node_tree.nodes; L=m.node_tree.links; T.clear(); u=T.new('ShaderNodeOutputMaterial'); p=T.new('ShaderNodeBsdfPrincipled'); tc=T.new('ShaderNodeTexCoord'); sp=T.new('ShaderNodeSeparateXYZ'); cr=T.new('ShaderNodeValToRGB')
    L.new(p.outputs[0],u.inputs[0]); L.new(tc.outputs['Generated'],sp.inputs[0]); L.new(sp.outputs[asse],cr.inputs[0]); e=cr.color_ramp.elements; e[0].color=rgb(basso); e[1].color=rgb(alto); I=p.inputs
    for k in('Base Color','Emission Color'): L.new(cr.outputs[0],I[k])
    I['Emission Strength'].default_value=luce; I['Roughness'].default_value=ruvido; I['Coat Weight'].default_value=.8; I['Coat Roughness'].default_value=.04; return m
def _velo(P,y,q=.26):
    """un riflesso disegnato: luce che non fa ombra, se no sul bianco diventa una macchia grigia"""
    o=_forma(P,.004,(0,y,0),mat('bianco','alone',velo=q,forza=1.5),.001,linea=0); o.visible_shadow=o.visible_diffuse=o.visible_glossy=False; return o
def _lampi(w,h,z,y,q=.3):
    """le due strisce di luce di traverso su un vetro largo w e alto h che comincia a z"""
    for a,b in((-.36,.16),(-.14,.055)): _velo([(w*a,z),(w*(a+b),z),(w*(a+b)+h*.30,z+h),(w*a+h*.30,z+h)],y,q)
def _dadi(L,m,r=.02,linea=0):
    """tanti dadi in un pezzo solo: i tasti. L = [(largo,profondo,alto,x,y,z), …]"""
    me=bpy.data.meshes.new('dadi'); bm=bmesh.new()
    for w,d,h,x,y,z in L:
        for v in bmesh.ops.create_cube(bm,size=1)['verts']: v.co=Vector((v.co.x*w+x,v.co.y*d+y,(v.co.z+.5)*h+z))
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('dadi',me),(0,0,0),(0,0,0),m,linea,r,3)
def _terra(giu=.022):
    """si chiama alla fine: un granello nero nascosto nel contorno abbassa il pavimento di un pelo, così la riga di sotto resta intera"""
    bpy.context.view_layer.update(); p=min(_punti(),key=lambda q:q.z); scatola((.012,.012,.006),(p.x,p.y,p.z-giu),('nero','opaco'),.001,linea=0)
def _spezzata(P,y,r,m,palla=1.35,linea=.8):
    """una linea grossa che sale e scende, con una pallina a ogni punto"""
    for a,b in zip(P,P[1:]): tubo([(a[0],y,a[1]),(b[0],y,b[1])],r,m,dolce=0,linea=linea)
    for p in P: sfera(r*palla,(p[0],y,p[1]),m,linea=linea)

# ------------------------------------------------------------------ i telefoni
TW,TH,TD=1.14,2.12,.26          # il telefono; lo schermo è largo SW, alto SH e comincia a SZ; la sua faccia sta a y=TY
SW,SH,SZ,TY=TW-.19,TH-.21,.105,-TD/2-.035
def _telefono(schermo):
    _placca(TW,TH,TD,(0,0,0),M,.26,.075)
    for z,h in((1.50,.15),(1.12,.32)): scatola((.08,.10,h),(TW/2+.01,.01,z),M,.035,linea=.8)
    _placca(TW-.06,TH-.06,.05,(0,-TD/2,.03),N,.235,.02,linea=0)
    if schermo: _placca(SW,SH,.03,(0,-TD/2-.02,SZ),schermo,.16,.008,linea=0)
def _isola(): _placca(.33,.10,.03,(0,TY-.012,SZ+SH-.18),('nero','lucido'),.049,.01,linea=0); sfera(.026,(.10,TY-.026,SZ+SH-.13),('blu','lucido'),scala=(1,.5,1),linea=0)

def telefono():
    with gruppo(rot=(0,0,-18)), gruppo(rot=(-7,0,0)):
        _telefono(_sfuma('#ffffff','#d5e5ff'))
        # la testata blu con la moneta, due righe, il bottone verde
        h=SZ+SH; P=[(-SW/2+SW*i/16,h-.70-.13*math.sin(i/16*math.pi)) for i in range(17)]+_cerchio(.16,SW/2-.16,h-.16,0,90,8)+_cerchio(.16,-SW/2+.16,h-.16,90,180,8)
        _forma(P,.02,(0,TY-.005,0),_sfuma('#78b6ff','#3a7de3',.3),.004,linea=0); _isola(); _lampi(SW*.92,SH*.94,SZ+.06,TY-.02,.24)
        moneta(.295,(.03,TY-.12,SZ+.95),linea=.85,spessore=.12)
        for z,l in((SZ+.765,.64),(SZ+.585,.42)): scatola((l,.05,.105),(0,TY-.01,z),('#9db0d0','opaco'),.05,linea=0)
        _placca(.76,.35,.17,(.045,TY-.125,SZ+.12),('smeraldo','lucido'),.16,.06,linea=.85)
        for a,b in(((-.085,.305),(.005,.215)),((.005,.215),(.195,.395))): tubo([(a[0],TY-.215,SZ+a[1]),(b[0],TY-.215,SZ+b[1])],.038,W,dolce=0,linea=0)
    _terra()

def _mezzo(P,q,n):
    """la parte di un poligono che sta oltre il punto q nel verso n"""
    U=[]; D=[(p[0]-q[0])*n[0]+(p[1]-q[1])*n[1] for p in P]
    for i,b in enumerate(P):
        a=P[i-1]; u,v=D[i-1],D[i]
        if (u>=0)!=(v>=0): t=u/(u-v); U.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
        if v>=0: U.append(b)
    return U
def _stringi(P,d):
    """un poligono convesso più piccolo di d da ogni lato"""
    s=1 if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(P,P[1:]+P[:1]))>0 else -1; U=P
    for a,b in zip(P,P[1:]+P[:1]):
        l=math.hypot(b[0]-a[0],b[1]-a[1])
        if l>1e-6 and U: n=(-(b[1]-a[1])/l*s,(b[0]-a[0])/l*s); U=_mezzo(U,(a[0]+n[0]*d,a[1]+n[1]*d),n)
    return U
def _schegge(w,h,r,colpo,angoli,anelli,g):
    """un vetro spezzato con gli angoli tondi r: crepe dritte che partono dal colpo e cerchi storti attorno"""
    V=[[(colpo[0]+q*k*math.cos(math.radians(a)),colpo[1]+q*k*math.sin(math.radians(a))) for a,k in zip(angoli,[1+(g.random()-.5)*.5*(q<3) for _ in angoli])] for q in anelli+[4]]; U=[]
    lati=[((-w/2,0),(1,0)),((w/2,0),(-1,0)),((0,0),(0,1)),((0,h),(0,-1))]+[((x+r*math.cos(math.radians(a+b)),z+r*math.sin(math.radians(a+b))),(-math.cos(math.radians(a+b)),-math.sin(math.radians(a+b)))) for x,z,a in((w/2-r,h-r,0),(-w/2+r,h-r,90),(-w/2+r,r,180),(w/2-r,r,270)) for b in(22,45,68)]
    for j in range(len(V)):
        for i in range(len(angoli)):
            P=([colpo] if j==0 else [V[j-1][i-1],V[j-1][i]])+[V[j][i],V[j][i-1]]
            for q,m in lati: P=_mezzo(P,q,m) if P else P
            if len(P)>2: U.append((j,i,P))
    return U

def _cerotto(l=1.02,h=.31):
    """un cerotto, in piedi davanti a te e centrato in (0,0,0)"""
    _placca(l,h,.07,(0,0,-h/2),('#ffa67d','gomma'),h*.49,.03,linea=.85); _placca(l*.34,h-.03,.03,(0,-.04,-h/2+.015),('#ffdcc8','stoffa'),.03,.01,linea=0)
    for s in(-1,1):
        for x,z in((0,-.065),(0,.065),(.09,0)): sfera(.027,(s*(l*.27+x),-.036,z),('#d8683c','opaco'),scala=(1,.4,1),linea=0)

def telefonoRotto():
    g=random.Random(7)
    # è caduto: pende da un lato e sotto lo spigolo ha una scheggia del suo vetro
    with gruppo(rot=(0,0,-18)), gruppo(rot=(-7,0,0)), gruppo((-.05,0,.052),(0,9,0)):
        _telefono(None)
        # vicino al colpo il vetro è bianco e sminuzzato, lontano è azzurro e a pezzi grandi
        for j,i,P in _schegge(SW,SH,.15,(.10,1.30),[6,40,86,121,166,207,246,274,306,338],[.25,.62],g):
            P=_stringi(P,(.020,.018,.016)[j])
            if len(P)<3 or (j,i) in((0,3),(0,4),(1,4)): continue
            x,z=sum(p[0] for p in P)/len(P),sum(p[1] for p in P)/len(P); q=(12,8,3)[j]; k=mescola('#5fabfb','#ffffff',(.88,.46,.02)[j]+g.random()*.12)
            _forma([(a-x,b-z) for a,b in P],.06,(x,-TD/2-.04-.06*g.random()*(j<2),SZ+z),(k,'lucido'),.014,rot=(g.uniform(-q,q),0,g.uniform(-q,q)),linea=0)
        with gruppo((.03,-.305,.50),(0,-27,0)): _cerotto()
    # le schegge cadute: una fa da zeppa, una sta appoggiata al telefono, due per terra
    for x,y,z,b,a,P,k in((-.42,-.05,.045,-90,12,[(-.30,-.20),(.32,-.15),(.04,.24)],'#7fbcff'),(.64,-.40,.035,-34,-32,[(-.20,0),(.24,0),(.09,.46),(-.08,.30)],'#cfe8ff'),(-.10,-.60,.04,-82,40,[(-.15,-.11),(.17,-.07),(.02,.17)],'#e3f2ff'),(.28,-.66,.04,-84,-10,[(-.12,-.09),(.13,-.06),(.0,.12)],'#8fc5ff')): _forma(P,.09,(x,y,z),(k,'lucido'),.022,rot=(b,0,a),linea=.85)
    _terra()

def zero():
    with gruppo((-.36,0,0),(0,0,-18)), gruppo(rot=(-7,0,0)):
        _telefono(_sfuma('#ffffff','#c3dbff')); _isola()
        for i,k in enumerate(('blu','menta','corallo','lilla','rosa','cielo','menta','blu','giallo')): scatola((.225,.08,.225),(-.285+i%3*.285,TY-.01,SZ+1.27-i//3*.30),(k,'lucido'),.06,linea=0)
        _placca(.84,.31,.03,(0,TY-.01,SZ+.09),('#a9c8f5','plastica'),.10,.01,linea=0)
        for i,k in enumerate(('smeraldo','bianco','rosso')): scatola((.20,.07,.20),(-.26+i*.26,TY-.03,SZ+.145),(k,'lucido'),.055,linea=0)
    # il cartellino del prezzo, con l'occhiello e lo spago
    with gruppo((.46,-.56,.98),(0,9,-8),1.13):
        _forma([_tondo([(-.68,0),(-.40,.36),(.72,.36),(.72,-.36),(-.40,-.36)],[.10,.10,.09,.09,.10]),_cerchio(.062,-.47,0,n=24)],.15,(0,0,0),('giallo','lucido'),.035)
        with gruppo((-.47,-.075,0)): tubo([(.09*math.cos(a/24*math.tau),0,.09*math.sin(a/24*math.tau)) for a in range(24)],.032,('#e79a00','oro'),dolce=0,chiuso=True,linea=.4)
        testo('0%',.42,(.15,-.08,-.21),'notte',.05)
    tubo([(-.055,-.50,1.03),(-.12,-.66,1.16),(-.22,-.46,1.60),(-.28,-.20,2.03),(-.29,.05,2.18),(-.26,.30,2.0)],.036,('rosso','plastica'),linea=.7)
    _terra()

def pc():
    with gruppo(rot=(0,0,-18)):
        with gruppo((0,.22,0),scala=(1,.62,1)): cilindro(.66,.11,(0,0,0),A,smusso=.05)
        _forma([(-.25,.05),(.25,.05),(.18,.62),(-.18,.62)],.15,(0,.28,0),A,.03)
        with gruppo((0,.06,.42),(-4,0,0)):
            w,h=2.62,1.74; _placca(w,h,.24,(0,.06,0),M,.22,.075); _placca(w-.06,h-.06,.05,(0,-.075,.03),N,.20,.02,linea=0); _placca(w-.30,h-.40,.03,(0,-.105,.25),_sfuma('#f2faff','#7dc0ff'),.09,.008,linea=0)
            for z in(.56,.90,1.24): scatola((w-.52,.014,.028),(0,-.125,z),W,.006,linea=0)
            _lampi(w-.34,h-.44,.27,-.128,.34); _spezzata([((X-55.5)*.0288,(60-Z)*.0288+.30) for X,Z in((24,50),(38,38),(50,44),(68,26),(88,34))],-.27,.078,('smeraldo','lucido'),1.36)
            sfera(.036,(0,-.11,.135),('menta','luce'),linea=0)
            with gruppo((1.09,-.19,1.27),(5,-8,0)): foglio(.44,.44,m=('giallo','carta'),spessore=.03,r=.02,curva=.03,fase=2,linea=.75); [scatola((l,.02,.05),(-.14+l/2,-.05,z),('#e79a00','opaco'),.01,linea=0) for l,z in((.28,.28),(.19,.16))]
        # tastiera e mouse: pochi tasti grossi, bassi e distanziati, se no da qui si fondono
        with gruppo((-.20,-.90,0)):
            _forma(_tondo([(-.38,0),(.38,0),(.38,.29),(-.38,.10)],.035),1.78,(0,0,0),('blu','lucido'),.03,rot=(0,0,90))
            with gruppo((0,0,.195),(14,0,0)):
                c=[-.70+i*.28 for i in range(6)]; K=lambda L,m: _dadi([(a,b,.06,x,y,-.022) for a,b,x,y in L],m,.025)
                K([(.205,.145,x,y) for y in(.225,0) for x in c if (x,y)!=(c[5],0)]+[(.205,.145,x,-.225) for x in(c[0],c[4])]+[(.765,.145,c[2],-.225)],W); K([(.205,.37,c[5],-.1125)],('giallo','lucido'))
        with gruppo((1.08,-.88,0),(0,0,-34)):
            sfera(.25,(0,0,.14),W,scala=(.72,1.22,.56)); y=lambda t: .14+.14*math.sqrt(max(0,1-(t/.305)**2))
            tubo([(0,t,y(t)+.002) for t in(-.02,.06,.14,.22,.28)],.012,('ferro','opaco'),dolce=0,linea=0); cilindro(.058,.075,(-.0375,.05,y(.05)-.012),('blu','lucido'),rot=(0,90,0),smusso=.018,linea=.35)
    _terra(); return dict(alza=17)

def grafico():
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-7,0,0)):
        w,h=2.42,1.90; _placca(w,h,.26,(0,.07,0),('#d5e3f8','lucido'),.24,.06,linea=1.15); _placca(w-.26,h-.26,.03,(0,-.055,.13),_sfuma('#e6f2ff','#93c3fb',.22),.10,.006,linea=0); _forma([_rett(w-.04,h-.04,.22,.02),_rett(w-.34,h-.34,.10,.17)],.17,(0,-.08,0),W,.06,linea=0)
        for z in(.74,1.08,1.42): scatola((w-.36,.02,.034),(0,-.075,z),mat('#fbfdff','luce',forza=1.05),.008,linea=0)
        _lampi(w-.36,h-.35,.175,-.09,.42)
        # l'area è un blocco vero, la linea ci corre sopra
        P=[(.05+(X-56)*.0222,.085+(84-Z)*.0262) for X,Z in((16,66),(36,48),(52,58),(74,30),(96,40))]
        _forma([(P[0][0],.30)]+P+[(P[-1][0],.30)],.16,(0,-.22,0),_sfuma('#2fbd86','#a2f4d3',.12),.03,linea=.7)
        _spezzata(P,-.44,.096,('smeraldo','lucido'),1.3); sfera(.20,(P[3][0],-.47,P[3][1]),O)
        tubo([(-.92,-.37,.29),(1.02,-.37,.29)],.058,N,dolce=0,linea=.8)
    _terra()

# ------------------------------------------------------------------ banca e tessere
def _euro(h,pos,m,s=.03):
    """il segno dell'euro: un arco e due trattini"""
    with gruppo(pos):
        r,g=h/2,h*.19; _forma(_cerchio(r,0,r,42,318,30)+_cerchio(r-g,0,r,318,42,30),s,(0,0,0),m,.004,linea=0)
        for z in(-.17,.03): _placca(r*1.25,h*.14,s,(-r*.62,0,r+z*h),m,.01,.004,linea=0)
def _nota(w,h):
    """una banconota senza cifre, che si arriccia"""
    foglio(w,h,m=('#5fdca6','carta'),spessore=.035,r=.05,curva=.03,fase=.6); y=lambda x: su_foglio(w,.03,x,.6)-.024
    for z in(.10*h,.90*h): tubo([(x*w,y(x*w),z) for x in(-.41,-.2,0,.2,.41)],.015,'#1f7a55',linea=0)
    for x in(-.41,.41): tubo([(x*w,y(x*w),.10*h),(x*w,y(x*w),.90*h)],.015,'#1f7a55',dolce=0,linea=0)
    moneta(h*.27,(0,y(0)-.075,h*.18),linea=.7,spessore=.08)

def bancomat():
    C=('cielo','lucido'); B=('blu','lucido'); w,h=1.76,2.42
    with gruppo(rot=(0,0,-20)):
        # il corpo e la cornice blu che fa da nicchia
        _placca(w,h+.08,.86,(0,.10,.02),C,.22,.07); _forma([_rett(w,h+.08,.22,.02),_rett(w-.30,1.70,.11,.38)],.20,(0,-.36,0),B,.055)
        _forma(_rett(.56,1.92,.12,z=.36,x=.14),.03,(w/2,0,0),('#b9dcff','lucido'),.012,rot=(0,0,90),linea=0)
        # l'insegna con la moneta e la luce sotto
        moneta(.225,(.02,-.51,2.08),linea=.85); scatola((w-.36,.10,.045),(0,-.37,2.02),mat('#fff3c0','luce',forza=2.4),.01,linea=0)
        with gruppo((0,-.36,1.27),(-4,0,0)):
            _placca(w-.36,.74,.08,(0,0,0),N,.10,.03,linea=.6); _placca(w-.48,.62,.03,(0,-.04,.06),_sfuma('#2f5fb4','#12264a',.55),.07,.008,linea=0)
            m=mat('#7dffcb','luce',forza=1.5); testo('0',.44,(-.28,-.085,.15),m,.03); _euro(.44,(.31,-.085,.15),m)
        # la mensola inclinata con i tasti
        _forma(_tondo([(-.30,.82),(-.30,1.26),(-.42,1.26),(-.86,.97),(-.86,.82)],[.02,.02,.03,.05,.05]),w+.08,(0,0,0),C,.03,rot=(0,0,90),linea=.9)
        with gruppo((0,-.64,1.115),(33.4,0,0)):
            for j in range(3):
                for i in range(3): scatola((.21,.115,.08),(-.52+i*.255,-.155+j*.155,-.01),W,.035,linea=.45)
                scatola((.38,.115,.08),(.43,-.155+j*.155,-.01),(('smeraldo','giallo','rosso')[j],'lucido'),.035,linea=.45)
        # la bocca scura e la banconota che esce
        scatola((w-.34,.10,.44),(0,-.31,.38),('#101a33','opaco'),.03,linea=0)
        with gruppo((.12,-.90,.08),(-24,0,0)): _nota(1.16,.72)
    _terra()

def _chipino(w,h):
    """i contatti dorati di una carta"""
    _placca(w,h,.05,(0,0,0),('#9a5a00','opaco'),.07,.012,linea=.55); a,b=(w-.05)/2,(h-.06)/3
    for i in(-1,1):
        for j in range(3): _placca(a-.012,b-.014,.05,(i*a/2,-.02,.03+j*b+.007),O,.03,.012,linea=0)
    _placca(w*.36,h*.46,.05,(0,-.035,h*.27),O,.04,.012,linea=.25)

def carta():
    w,h=2.36,1.50
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-9,0,0)):
        # dietro, un'altra carta vista dal retro: la banda magnetica sta lì
        with gruppo((.16,.20,.30),(0,-9,0)): _placca(w,h,.10,(0,0,0),('lilla','lucido'),.18,.035); scatola((w+.004,.02,.31),(0,-.05,h-.45),N,.004,linea=0)
        _placca(w,h,.13,(0,0,0),_sfuma('#ba99ff','#7a55e2',.12,ruvido=.18),.18,.04)
        # due onde chiare nell'angolo (i numeri restano sul viola pieno), i contatti, le onde del pagamento, i numeri a rilievo, la moneta
        e=w/2-.037; t=h-.037
        for y,k,P in((-.066,'#c2a7ff',[(.02,t),(.16,1.20),(.60,1.08),(e,.76)]),(-.074,'#ddceff',[(.46,t),(.60,1.30),(.90,1.20),(e,1.02)])): _forma(morbida(P,8)+_cerchio(.143,e-.143,t-.143,0,90,8),.010,(0,y,0),(k,'lucido'),.003,linea=0)
        with gruppo((-.73,-.115,.84)): _chipino(.54,.43)
        for r in(.10,.19,.28): tubo([(-.37+x,-.08,1.055+z) for x,z in _cerchio(r,0,0,-42,42,10)],.029,W,dolce=0,linea=0)
        for i in range(16): sfera(.047,(-.94+(i%4)*.114+i//4*.545,-.07,.665),W,scala=(1,.7,1),linea=0)
        for l,x in((.66,-.66),(.30,-.10)): scatola((l,.03,.085),(x,-.068,.24),('#dccdff','lucido'),.03,linea=0)
        moneta(.235,(.87,-.145,.06),linea=.85,spessore=.09)
    _terra()

def tessera():
    w,h=2.36,1.56; u=.76
    with gruppo(rot=(0,0,-17)), gruppo(rot=(-8,0,0)):
        _forma([_rett(w,h,.21),_rett(.38,.12,.055,h-.235,u)],.15,(0,0,0),_sfuma('#9df5cf','#6fe0b0',.10),.045)
        _forma([[(-w/2+.045,h-.42)]+[(w/2-.045,h-.42)]+_cerchio(.165,w/2-.21,h-.21,0,90,8)+_cerchio(.165,-w/2+.21,h-.21,90,180,8),_rett(.42,.16,.07,h-.255,u)],.02,(0,-.075,0),('smeraldo','lucido'),.005,linea=0)
        scatola((.70,.03,.11),(-.64,-.088,h-.275),('#d6fff0','lucido'),.05,linea=0)
        _forma(morbida([(-w/2+.045,.90),(-.78,.86),(-.34,.50),(.04,.045)],8)+_cerchio(.165,-w/2+.21,.21,270,180,8),.012,(0,-.077,0),('#c4fbe4','lucido'),.003,linea=0)
        # il manubrio, che sporge dalla tessera
        with gruppo((-.50,-.30,.58),(0,-13,0),(1,.5,1)):
            cilindro(.075,1.28,(-.64,0,0),A,rot=(0,90,0),smusso=.03,linea=.9,lati=40)
            for s in(-1,1):
                for x,r,l,k in((.345,.36,.17,N),(.515,.25,.13,('corallo','lucido'))): cilindro(r,l,(s*x-l/2,0,0),k,rot=(0,90,0),smusso=.055)
        testo('12',.49,(.60,-.10,.545),'notte',.05); testo('mesi',.285,(.60,-.10,.165),'notte',.05)
        # il laccetto
        tubo([(u,-.08,h-.18),(u+.02,-.20,h-.04),(u+.16,-.22,h+.17),(u+.42,-.12,h+.25),(u+.65,.02,h+.08),(u+.65,.15,h-.18),(u+.48,.21,h-.36),(u+.24,.22,h-.32),(u+.06,.18,h-.23),(u,.08,h-.18)],.06,('corallo','lucido'),linea=.9)
    _terra()

def calcolatrice():
    with gruppo(rot=(0,0,-19)), gruppo(rot=(-11,0,0)):
        w,h=1.64,2.26; _placca(w,h,.36,(0,.07,0),('prugna','lucido'),.23,.08); _placca(w-.02,h-.02,.16,(0,-.13,.01),_sfuma('#b397ff','#9270e6',.08),.22,.05,linea=.6)
        _placca(w-.24,.63,.06,(0,-.275,h-.77),N,.12,.025,linea=.7); _placca(w-.40,.46,.03,(0,-.30,h-.685),_sfuma('#d2ffeb','#68dfae',.42),.06,.008,linea=0)
        testo('25',.33,(.51,-.328,h-.62),'notte',.03,allinea='RIGHT'); _lampi(w-.44,.44,h-.675,-.322,.5)
        for i,j in((0,0),(1,0),(2,0),(0,1),(1,1),(0,2),(1,2)): scatola((.37,.20,.32),(-.465+i*.465,-.345,1.02-j*.425),R if i==2 else W,.085,linea=.85)
        scatola((.37,.22,.745),(.465,-.355,.17),('giallo','lucido'),.085,linea=.85)
        for z in(.455,.575): scatola((.20,.03,.06),(.465,-.47,z),('notte','opaco'),.02,linea=0)
    _terra()

def chip():
    q=1.66; F=[-.555+i*.37 for i in range(4)]
    with gruppo(rot=(0,0,-20)), gruppo(rot=(-13,0,0)):
        _placca(q,q,.32,(0,0,0),_sfuma('#5fe0b6','#2fae86',.08),.18,.06); _placca(q-.17,q-.17,.03,(0,-.155,.085),_sfuma('#84f2cf','#4bcda2',.10),.12,.01,linea=0)
        # un lato alla volta: i piedini d'oro escono dal fianco, le piste sono verde su verde, piatte e dritte (tonde e storte sembrano zampe)
        for a in(0,90,180,270):
            with gruppo((0,0,q/2),(0,a,0)):
                for u in F: l=.42 if abs(u)<.3 else .255; scatola((.20,.18,.36),(u,.02,q/2-.12),O,.06,linea=.9); _placca(.085,l,.016,(u,-.172,q/2-.02-l),('#2bb285','lucido'),.02,.004,linea=0)
                sfera(.07,(F[3],-.172,F[3]),O,scala=(1,.45,1),linea=0)
        # il cuore: il blocco scuro, l'oro, la luce
        _placca(.94,.94,.18,(0,-.31,.36),N,.11,.045,linea=.9); _placca(.54,.54,.08,(0,-.46,.56),O,.09,.028,linea=.7); _placca(.34,.34,.04,(0,-.505,.66),mat('#fff0a8','luce',forza=1.7),.06,.012,linea=0); sfera(.048,(-.345,-.40,1.17),O,scala=(1,.4,1),linea=0)
    _terra()

# ------------------------------------------------------------------ orologi e strumenti
def _tondino(P,z,m,y=0,**k):
    """un tornio girato di faccia: P = [(raggio, quanto viene verso di te), …], z = altezza del centro"""
    with gruppo((0,y,z),(90,0,0)): return tornio(P,m=m,**k)
def _lancetta(gradi,l,larga,y,z,m,coda=.16,punta=.35,s=.05,linea=.4):
    """parte dal centro (0,z) e punta verso i gradi, in senso orario dal 12"""
    with gruppo((0,y,z),(0,gradi,0)): return _forma(_tondo([(-larga/2,-coda),(-larga*punta/2,l),(larga*punta/2,l),(larga/2,-coda)],larga*.24),s,(0,0,0),m,.012,linea=linea)
def _tacche(z,y,r,grande=.16,piccola=.08):
    for i in range(12):
        l=piccola if i%3 else grande
        with gruppo((0,y,z),(0,i*30,0)): scatola((.05 if i%3 else .08,.03,l),(0,0,r-l),'notte',.018,linea=0)
def _riflesso(r,z,y,da=106,a=158,largo=.085,q=.92):
    """la virgola di luce su un vetro tondo"""
    _velo([(x,b+z) for x,b in _cerchio(r,0,0,da,a,16)+_cerchio(r-largo,0,0,a,da,16)],y,q); c=math.radians(a+11); _velo([(x,b+z) for x,b in _cerchio(largo*.52,(r-largo/2)*math.cos(c),(r-largo/2)*math.sin(c),n=20)],y,q)
VETRO=dict(alto='#a9cdfd',basso='#ffffff',luce=.12)

def cronometro():
    z=.98
    with gruppo(rot=(0,0,-18)), gruppo(rot=(-8,0,0)):
        # la cassa, la ghiera cromata, l'anello blu, il quadrante
        _tondino([(0,-.23),(.74,-.23),(.86,-.19),(.94,-.11),(.97,-.02),(.96,.06),(.92,.11),(0,.11)],z,A,angolo=60); _tondino([(.945,.05),(.935,.12),(.905,.17),(.865,.19),(.835,.175),(.82,.14),(.82,.08)],z,A,linea=0,angolo=60)
        _tondino([(.825,.165),(.715,.125),(.71,.10),(.83,.10)],z,('blu','lucido'),linea=0,angolo=60); _forma(_cerchio(.72,0,z),.02,(0,-.112,0),_sfuma(**VETRO),.004,linea=0)
        # il tempo passato, le tacche, la lancetta, il riflesso sul vetro
        _forma([(0,z)]+[(x,b+z) for x,b in _cerchio(.52,0,0,90,44,16)],.02,(0,-.127,0),('giallo','lucido'),.004,linea=0); _tacche(z,-.127,.67); _riflesso(.66,z,-.15)
        _lancetta(46,.62,.14,-.195,z,R,linea=.5); _tondino([(0,0),(.105,0),(.11,.03),(.08,.075),(0,.09)],z,O,-.215,linea=.45,angolo=60)
        # la corona in cima e il pulsante di lato
        cilindro(.13,.22,(0,0,z+.90),A,smusso=.02,linea=.8); cilindro(.245,.24,(0,0,z+1.08),R,smusso=.08)
        with gruppo((0,0,z),(0,40,0)): cilindro(.08,.16,(0,0,.92),A,smusso=.02,linea=.8); cilindro(.14,.16,(0,0,1.05),R,smusso=.055)
    _terra()

def _guscio(P,da,a,m,n=40):
    """un pezzo di tornio, da un angolo all'altro: la parete di fondo di un vetro"""
    me=bpy.data.meshes.new('guscio'); bm=bmesh.new(); V=[[bm.verts.new((r*x,r*y,z)) for x,y in _cerchio(1,0,0,da,a,n)] for r,z in P]
    for U,T in zip(V,V[1:]): [bm.faces.new((U[i],U[i+1],T[i+1],T[i])) for i in range(n)]
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('guscio',me),(0,0,0),(0,0,0),m,0,0,0,angolo=180)

def clessidra():
    L=('#c25a30','legno'); H=2.34
    with gruppo(rot=(0,0,-20)):
        for z,a in((0,0),(H,180)):
            with gruppo((0,0,z),(a,0,0)): cilindro(.80,.18,(0,0,0),L,smusso=.07); tornio([(0,.16),(.50,.16),(.525,.20),(.51,.26),(.455,.30),(.40,.29),(0,.29)],m=O,angolo=60,linea=.7)
        for a in(0,180,90): tornio([(0,.18),(.095,.18),(.095,.25),(.06,.31),(.055,.55),(.075,.80),(.10,.98),(.075,1.05),(.12,1.09),(.135,1.17),(.12,1.25),(.075,1.29),(.10,1.36),(.075,1.54),(.055,1.79),(.06,2.03),(.095,2.09),(.095,2.16),(0,2.16)],(.63*math.cos(math.radians(a)),.63*math.sin(math.radians(a)),0),L,dolce=2,angolo=60,linea=.85)
        P=[(.02,.22),(.34,.22),(.46,.33),(.49,.54),(.42,.80),(.21,1.03),(.08,1.17),(.21,1.31),(.42,1.54),(.49,1.80),(.46,2.01),(.34,2.12),(.02,2.12)]
        _guscio([(max(.01,r-.012),z) for r,z in morbida(P,5)],14,206,mat('#bfe2ff','opaco',emis=.85)); tornio([(0,.22)]+P[1:-1]+[(0,2.12)],m=('#e6f4ff','vetro'),dolce=5,angolo=180,linea=.8)
        S=mat('#ffc21a','opaco',emis=.55)
        tornio([(0,.235),(.32,.235),(.43,.335),(.462,.52),(.43,.63),(.27,.79),(.10,.93),(0,.96)],m=S,dolce=4,angolo=180,linea=0); tornio([(0,1.10),(.05,1.17),(.19,1.32),(.39,1.55),(.445,1.69),(.42,1.75),(.22,1.68),(0,1.58)],m=S,dolce=4,angolo=180,linea=0); cilindro(.036,.40,(0,0,.85),S,linea=0,smusso=0)
        # la luce sul vetro
        for z0,z1 in((1.55,2.0),(.36,.80)): tubo([((r+.012)*math.cos(math.radians(-112)),(r+.012)*math.sin(math.radians(-112)),z) for r,z in morbida(P,5) if z0<z<z1],.034,('bianco','luce'),dolce=0,linea=0,raggi=[.35,1,1,1,.35])
    _terra()

def sveglia():
    z=.98
    with gruppo(rot=(0,0,-19)):
        for s in(-1,1):
            with gruppo((s*.50,.02,.34),(0,s*-32,0)): tornio([(0,-.42),(.08,-.42),(.135,-.35),(.105,-.25),(.07,-.14),(.085,.10),(0,.10)],m=O,dolce=4,angolo=180)
            with gruppo((s*.52,.02,z+.75),(0,s*33,0)): cilindro(.055,.24,(0,0,-.16),A,linea=.7); tornio([(0,.03),(.28,.03),(.36,0),(.415,.01),(.415,.07),(.385,.18),(.30,.305),(.16,.385),(0,.405)],m=O,dolce=3,angolo=180); sfera(.08,(0,0,.44),R,linea=.85)
        _tondino([(0,-.36),(.52,-.36),(.72,-.29),(.85,-.15),(.895,.02),(.875,.14),(.83,.215),(.77,.245),(.72,.22),(.70,.16),(.70,.10),(0,.10)],z,R,angolo=60)
        with gruppo((0,-.20,z)): tubo([(.705*x,0,.705*c) for x,c in _cerchio(1)],.035,O,dolce=0,chiuso=True,linea=0)
        _forma(_cerchio(.70,0,z),.02,(0,-.115,0),_sfuma(**VETRO),.004,linea=0); _tacche(z,-.13,.62,.15,.07); _riflesso(.62,z,-.15)
        _lancetta(0,.46,.13,-.18,z,N,coda=.05,punta=.6,linea=0); _lancetta(120,.35,.15,-.23,z,N,coda=.05,punta=.6,linea=0); _tondino([(0,0),(.08,0),(.085,.03),(.06,.06),(0,.07)],z,O,-.25,linea=.4,angolo=60)
        # il martelletto fra le due campane
        cilindro(.055,.42,(0,.02,z+.84),A,linea=.8); cilindro(.13,.46,(-.23,.02,z+1.27),N,rot=(0,90,0),smusso=.055)
    _terra()

def termometro():
    K=mat('nero','luce',forza=1); I=('bianco','luce'); u=-.07; S=lambda R,q,z: _cerchio(R,0,.66,90+math.degrees(math.asin(q/R)),450-math.degrees(math.asin(q/R)),48)+_cerchio(q,0,z,0,180,24)
    with gruppo(rot=(0,0,-17)):
        cilindro(.66,.20,(0,0,0),('blu','lucido'),smusso=.08); cilindro(.48,.07,(0,0,.18),O,smusso=.03,linea=.6)
        with gruppo((0,0,.18),(-5,0,0)):
            # il guscio blu, la faccia bianca; i contorni del tubo sono sagome nere appena dietro
            _forma(S(.66,.47,2.02),.40,(0,0,0),('blu','lucido'),.11); _forma(S(.575,.385,2.02),.06,(0,-.195,0),mat('#eaf2ff','lucido',emis=.16),.025,linea=0)
            _forma(_cerchio(.215,u,1.98,0,180,16)+[(u-.215,.80),(u+.215,.80)],.02,(0,-.226,0),K,.004,linea=0); _forma(_cerchio(.475,0,.66),.02,(0,-.228,0),K,.004,linea=0)
            tubo([(u,-.22,.80),(u,-.22,1.98)],.150,('#a9d3ff','lucido'),dolce=0,linea=0,lati=32); cilindro(.178,.98,(u,-.235,.66),R,smusso=.035,linea=0); sfera(.43,(0,-.22,.66),R,linea=0)
            for i in range(5): scatola((.13 if i%2 else .20,.06,.075),(.235 if i%2 else .270,-.235,1.12+i*.215),'notte',.03,linea=0)
            # i riflessi
            tubo([(u-.085,-.40,1.12),(u-.085,-.40,1.90)],.030,I,dolce=0,linea=0); sfera(.10,(-.17,-.60,.82),I,scala=(1,.3,1.5),rot=(0,28,0),linea=0); sfera(.045,(-.29,-.52,.58),I,scala=(1,.4,1.3),linea=0)
    _terra()

def tachimetro():
    q=1.24; z=.44
    with gruppo(rot=(0,0,-17)):
        # la mezzaluna bianca, il filo d'oro, il quadrante blu notte
        D=lambda e,r: _cerchio(q-e,0,z,0,180,48)+_cerchio(r,-q+e+r,e+r,180,270,6)+_cerchio(r,q-e-r,e+r,270,360,6)
        _forma(D(0,.15),.48,(0,.12,0),_sfuma('#ffffff','#c6dafa',.12),.06,linea=1.15); _forma([D(.03,.13),D(.18,.04)],.18,(0,-.13,0),W,.05,linea=0)
        _forma(D(.15,.06),.02,(0,-.125,0),_sfuma('#3a5cc0','#172864',.30),.004,linea=0); _forma([D(.165,.05),D(.210,.03)],.12,(0,-.16,0),O,.015,linea=0)
        for a,b,k in((123,179,'smeraldo'),(63,117,'giallo'),(1,57,'rosso')): _forma(_cerchio(.99,0,z,a,b,12)+_cerchio(.62,0,z,b,a,8),.15,(0,-.24,0),(k,'lucido'),.04,linea=.8)
        for a in range(0,181,30):
            with gruppo((0,-.135,z),(0,90-a,0)): scatola((.055,.03,.11),(0,0,.44),W,.014,linea=0)
        _velo([(x,c) for x,c in _cerchio(.95,0,z,104,166,18)+_cerchio(.885,0,z,166,104,18)],-.33,.42)
        _lancetta(41,.90,.22,-.43,z,W,coda=.10,punta=.26,s=.09,linea=.85); _tondino([(0,-.12),(.21,-.12),(.22,-.02),(.19,.07),(.11,.12),(0,.13)],z,O,-.45,angolo=60)
    _terra()
