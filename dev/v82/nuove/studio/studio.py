# Lo studio 3D di Centcraft: forme morbide, materiali, luci, contorno nero, foto pronte per l'app.
# Un modello è una funzione che mette giù dei pezzi. Unità: 1 = circa metà altezza di un oggetto. X destra, Y lontano, Z alto.
# Le posizioni sono sempre il centro della BASE del pezzo, così impilare è facile.
import bpy, bmesh, json, math, os, re, sys, time
from contextlib import contextmanager
from mathutils import Vector, Matrix, Euler

QUI = os.path.dirname(os.path.abspath(__file__))
PAL = dict(nero='#191b21', menta='#85eabe', smeraldo='#46c79b', bosco='#1f8f69', giallo='#ffda48', arancio='#ffb332', cielo='#8fc5ff',
  blu='#4f97ee', mare='#2f6fd6', lilla='#cebcff', viola='#a083ec', prugna='#6f52c4', pesca='#ffab8a', corallo='#ff7a4d', rosso='#f9504f',
  rosa='#ff9fba', bianco='#ffffff', crema='#fff0c9', legno='#e39a45', legnos='#a8622a', cuoio='#8a4a24', nebbia='#dfe5ef', grigio='#9aa6bb', ferro='#5d6880', notte='#1b2747',
  caffe='#6b3a1e', prato='#5fc25a', foglia='#3fa653', carta='#fffaf0')
_mat = {}
LINEA = .036          # spessore del contorno, in unità
_gruppi = []          # pila dei gruppi aperti
ARIA = None           # (colore, da, a, quanto): nei fondali le cose lontane sfumano nel colore dell'aria
COLORATA = False      # nei fondali il contorno è una tinta scura del colore, non nero: così gli oggetti davanti staccano

# ------------------------------------------------------------------ colori
def _lin(c): return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
def rgb(c, a=1):
    c = PAL.get(c, c).lstrip('#'); c = ''.join(x + x for x in c) if len(c) == 3 else c
    return (*[_lin(int(c[i:i + 2], 16) / 255) for i in (0, 2, 4)], a)
def mescola(a, b, t):
    p, q = [[int(PAL.get(c, c).lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)] for c in (a, b)]
    return '#' + ''.join('%02x' % round(x + (y - x) * t) for x, y in zip(p, q))
def scuro(c, t=.25): return mescola(c, '#2a1840', t)
def chiaro(c, t=.35): return mescola(c, '#ffffff', t)

# ------------------------------------------------------------------ materiali
def mat(colore, tipo='plastica', **k):
    """tipi: plastica (di serie), lucido, opaco, carta, stoffa, gomma, oro, argento, rame, metallo, vetro, liquido, legno, luce"""
    if hasattr(colore, 'node_tree'): return colore
    ch = (colore, tipo, tuple(sorted(k.items())))
    if ch in _mat: return _mat[ch]
    m = bpy.data.materials.new(f'{colore}-{tipo}'); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; N.clear()
    out = N.new('ShaderNodeOutputMaterial'); p = N.new('ShaderNodeBsdfPrincipled'); L.new(p.outputs[0], out.inputs[0])
    I = p.inputs; base = rgb(colore)
    P = dict(rough=.36, coat=.35, coatr=.12, metal=0, sss=0, sheen=0, spec=.5, emis=.06)
    P.update({'lucido': dict(rough=.16, coat=.9, coatr=.05), 'opaco': dict(rough=.72, coat=0), 'carta': dict(rough=.85, coat=0, spec=.2, emis=.10), 'stoffa': dict(rough=.9, coat=0, sheen=.6, spec=.15),
      'gomma': dict(rough=.55, coat=.1), 'oro': dict(rough=.23, coat=.5, metal=.8, emis=.10), 'argento': dict(rough=.18, coat=.4, metal=.85, emis=.05), 'rame': dict(rough=.24, coat=.4, metal=.8, emis=.08),
      'metallo': dict(rough=.3, coat=.3, metal=.55, emis=.06), 'legno': dict(rough=.5, coat=.22, coatr=.2)}.get(tipo, {})); P.update({a: b for a, b in k.items() if a in P})
    I['Roughness'].default_value = P['rough']; I['Coat Weight'].default_value = P['coat']; I['Coat Roughness'].default_value = P['coatr']; I['Metallic'].default_value = P['metal']; I['Specular IOR Level'].default_value = P['spec']
    if P['sheen']: I['Sheen Weight'].default_value = P['sheen']; I['Sheen Roughness'].default_value = .4
    if tipo == 'alone': # un velo di luce trasparente: aloni del sole e delle lampade
        e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = base; e.inputs[1].default_value = k.get('forza', 1.2); t = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = k.get('velo', .25); L.new(t.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0]); _mat[ch] = m; return m
    if tipo == 'luce':
        e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = base; e.inputs[1].default_value = k.get('forza', 2.2); L.new(e.outputs[0], out.inputs[0]); _mat[ch] = m; return m
    if tipo == 'vetro':
        I['Transmission Weight'].default_value = 1; I['Roughness'].default_value = .02; I['IOR'].default_value = k.get('ior', 1.18); I['Base Color'].default_value = base; I['Coat Weight'].default_value = 1; I['Coat Roughness'].default_value = .02
        # le ombre passano: un vetro non deve fare buio dentro
        tr = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader'); lp = N.new('ShaderNodeLightPath'); tr.inputs[0].default_value = rgb(chiaro(colore, .7))
        L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(p.outputs[0], mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0]); _mat[ch] = m; return m
    # colore di fondo, eventualmente con la venatura del legno
    col = N.new('ShaderNodeRGB'); col.outputs[0].default_value = base; colore_n = col.outputs[0]
    if tipo == 'legno':
        tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = k.get('vena', (1.2, 5, 9)); L.new(tc.outputs['Object'], mp.inputs[0])
        no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.6; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = 1.1; L.new(mp.outputs[0], no.inputs[0])
        cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .38; cr.color_ramp.elements[1].position = .62; cr.color_ramp.elements[0].color = rgb(scuro(colore, .2)); cr.color_ramp.elements[1].color = rgb(chiaro(colore, .10)); L.new(no.outputs[0], cr.inputs[0]); colore_n = cr.outputs[0]
    L.new(colore_n, I['Base Color'])
    if P['emis']: L.new(colore_n, I['Emission Color']); I['Emission Strength'].default_value = P['emis']
    _aria(N, L, p, out); _mat[ch] = m; return m

def _aria(N, L, p, out):
    if not ARIA: return
    k, da, a, q = ARIA; cd = N.new('ShaderNodeCameraData'); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = da; mr.inputs[2].default_value = a; mr.inputs[4].default_value = q; L.new(cd.outputs['View Z Depth'], mr.inputs[0])
    lp = N.new('ShaderNodeLightPath'); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L.new(mr.outputs[0], mu.inputs[0]); L.new(lp.outputs['Is Camera Ray'], mu.inputs[1]); e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = rgb(k); mx = N.new('ShaderNodeMixShader'); L.new(mu.outputs[0], mx.inputs[0]); L.new(p.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0])

def _nera(colore='nero'):
    ch = 'linea-' + colore
    if ch in _mat: return _mat[ch]
    m = bpy.data.materials.new(ch); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; N.clear()
    o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission'); t = N.new('ShaderNodeBsdfTransparent'); g = N.new('ShaderNodeNewGeometry'); lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); ma = N.new('ShaderNodeMath'); sb = N.new('ShaderNodeMath')
    e.inputs[0].default_value = rgb(colore); e.inputs[1].default_value = 1; sb.operation = 'SUBTRACT'; sb.inputs[0].default_value = 1; L.new(g.outputs['Backfacing'], sb.inputs[1]); ma.operation = 'MULTIPLY'; L.new(sb.outputs[0], ma.inputs[0]); L.new(lp.outputs['Is Camera Ray'], ma.inputs[1])
    L.new(ma.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0]); _mat[ch] = m; return m

# ------------------------------------------------------------------ gruppi: tutto quello che nasce dentro si sposta insieme
@contextmanager
def gruppo(pos=(0, 0, 0), rot=(0, 0, 0), scala=1):
    e = bpy.data.objects.new('gruppo', None); bpy.context.collection.objects.link(e); e.location = pos; e.rotation_euler = Euler([math.radians(a) for a in rot]); e.scale = (scala,) * 3 if isinstance(scala, (int, float)) else scala
    if _gruppi: e.parent = _gruppi[-1]
    _gruppi.append(e)
    try: yield e
    finally: _gruppi.pop()

def _metti(ob, pos, rot, m, linea, smusso, seg, liscio=True, angolo=40):
    if ob.name not in bpy.context.collection.objects: bpy.context.collection.objects.link(ob)
    ob.location = pos; ob.rotation_euler = Euler([math.radians(a) for a in rot])
    if _gruppi: ob.parent = _gruppi[-1]
    ob.data.materials.clear(); ob.data.materials.append(mat(m) if not isinstance(m, tuple) else mat(*m)); ob.data.materials.append(_nera(scuro((m[0] if isinstance(m, tuple) else m) if not hasattr(m, 'node_tree') else 'ferro', .42) if COLORATA else 'nero'))
    if ob.type == 'MESH':
        if liscio:
            for f in ob.data.polygons: f.use_smooth = True
            ob.data.set_sharp_from_angle(angle=math.radians(angolo)) if hasattr(ob.data, 'set_sharp_from_angle') else None
        if smusso:
            b = ob.modifiers.new('smusso', 'BEVEL'); b.width = smusso; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(35); b.harden_normals = False
            for f in ob.data.polygons: f.use_smooth = True
            for e in ob.data.edges: e.use_edge_sharp = False
            w = ob.modifiers.new('normali', 'WEIGHTED_NORMAL'); w.keep_sharp = False; w.weight = 80
    ob['linea'] = float(linea); return ob

# ------------------------------------------------------------------ le forme
def scatola(dim, pos=(0, 0, 0), m='legno', r=.05, rot=(0, 0, 0), linea=1, seg=4):
    """un parallelepipedo con gli spigoli morbidi. dim = (larghezza, profondità, altezza); r = quanto è tondo lo spigolo"""
    w, d, h = dim; me = bpy.data.meshes.new('scatola'); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * d, (v.co.z + .5) * h))
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('scatola', me), pos, rot, m, linea, min(r, w * .49, d * .49, h * .49), seg)

def cilindro(r, h, pos=(0, 0, 0), m='giallo', r2=None, smusso=.03, rot=(0, 0, 0), linea=1, lati=72):
    """r in basso, r2 in alto (se diverso è un tronco di cono)"""
    me = bpy.data.meshes.new('cilindro'); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=lati, radius1=r, radius2=r if r2 is None else r2, depth=h)
    for v in bm.verts: v.co.z += h / 2
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('cilindro', me), pos, rot, m, linea, min(smusso, h * .49, r * .9), 4)

def sfera(r, pos=(0, 0, 0), m='giallo', scala=(1, 1, 1), rot=(0, 0, 0), linea=1):
    """pos è il CENTRO della sfera"""
    me = bpy.data.meshes.new('sfera'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=56, v_segments=32, radius=r)
    for v in bm.verts: v.co = Vector((v.co.x * scala[0], v.co.y * scala[1], v.co.z * scala[2]))
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('sfera', me), pos, rot, m, linea, 0, 0, angolo=180)

def morbida(punti, passi=10, chiusa=False):
    """fa passare una curva dolce per i punti dati (2D o 3D)"""
    P = [Vector(p) for p in punti]; n = len(P); R = []
    for i in range(n if chiusa else n - 1):
        a, b, c, d = (P[(i - 1) % n] if chiusa or i > 0 else P[0] * 2 - P[1]), P[i], P[(i + 1) % n], (P[(i + 2) % n] if chiusa or i + 2 < n else P[-1] * 2 - P[-2])
        for k in range(passi):
            t = k / passi; R.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not chiusa: R.append(P[-1])
    return [tuple(p) for p in R]

def tornio(profilo, pos=(0, 0, 0), m='bianco', dolce=0, lati=80, rot=(0, 0, 0), linea=1, angolo=40, smusso=0):
    """una forma fatta girare attorno all'asse verticale: tazze, vasi, campane, barattoli. profilo = [(raggio, altezza), …] dal basso in alto (fuori e poi dentro, se è cavo)"""
    P = morbida(profilo, dolce) if dolce else profilo; me = bpy.data.meshes.new('tornio'); bm = bmesh.new(); anelli = []
    for r, z in P:
        anelli.append([bm.verts.new((0, 0, z))] if r < 1e-5 else [bm.verts.new((r * math.cos(a / lati * math.tau), r * math.sin(a / lati * math.tau), z)) for a in range(lati)])
    for A, B in zip(anelli, anelli[1:]):
        for i in range(lati):
            j = (i + 1) % lati
            if len(A) == 1 and len(B) == 1: break
            if len(A) == 1: bm.faces.new((A[0], B[i], B[j])[::-1])
            elif len(B) == 1: bm.faces.new((A[i], A[j], B[0]))
            else: bm.faces.new((A[i], A[j], B[j], B[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('tornio', me), pos, rot, m, linea, smusso, 3, angolo=angolo)

def tubo(punti, r, m='nero', dolce=8, chiuso=False, pos=(0, 0, 0), rot=(0, 0, 0), linea=1, raggi=None, lati=16):
    """un tubo che segue dei punti: manici, fili, cornici. raggi = spessore relativo punto per punto (per punte che si assottigliano)"""
    P = morbida(punti, dolce, chiuso) if dolce else punti; cu = bpy.data.curves.new('tubo', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = max(2, lati // 4); cu.use_fill_caps = True
    s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = chiuso
    for i, p in enumerate(P):
        s.points[i].co = (*p, 1)
        if raggi: t = i / max(1, len(P) - 1) * (len(raggi) - 1); a = int(t); s.points[i].radius = raggi[a] + (raggi[min(a + 1, len(raggi) - 1)] - raggi[a]) * (t - a)
    return _da_curva(cu, pos, rot, m, linea, 0, 180, [P[0], P[-1]] if not chiuso and not raggi else [], r)

def _da_curva(cu, pos, rot, m, linea, smusso, angolo, capi=(), r=0):
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    bm = bmesh.new(); bm.from_mesh(me)
    for c in capi: # i capi sono tondi
        z = bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=r * .999); bmesh.ops.translate(bm, verts=z['verts'], vec=Vector(c))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('forma', me), pos, rot, m, linea, smusso, 3, angolo=angolo)

def _tratti(d, passi=14):
    """legge il tracciato di un SVG (M L H V C S Q T A Z, anche minuscole) e lo trasforma in spezzate"""
    T = re.findall(r'[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.\d*|\.\d+|\d+)(?:e-?\d+)?', d); i = 0; x = y = sx = sy = 0; cx = cy = None; R = []; cur = []; c = ''
    def n():
        nonlocal i; v = float(T[i]); i += 1; return v
    while i < len(T):
        if T[i].isalpha(): c = T[i]; i += 1
        r = c.islower(); C = c.upper(); ox, oy = (x, y) if r else (0, 0)
        if C == 'M':
            if cur: R.append((cur, False))
            x, y = n() + ox, n() + oy; sx, sy = x, y; cur = [(x, y)]; c = 'l' if r else 'L'
        elif C == 'Z':
            R.append((cur, True)); cur = []; x, y = sx, sy; cur = []
            if i < len(T) and not T[i].isalpha(): break
            if i < len(T) and T[i].upper() != 'M': cur = [(x, y)]
        elif C in 'LHV':
            x, y = (n() + ox, n() + oy) if C == 'L' else (n() + ox, y) if C == 'H' else (x, n() + oy); cur.append((x, y))
        elif C in 'CS':
            if C == 'C': x1, y1 = n() + ox, n() + oy
            else: x1, y1 = (2 * x - cx, 2 * y - cy) if cx is not None else (x, y)
            x2, y2, x3, y3 = n() + ox, n() + oy, n() + ox, n() + oy
            for k in range(1, passi + 1): t = k / passi; u = 1 - t; cur.append((u**3*x + 3*u*u*t*x1 + 3*u*t*t*x2 + t**3*x3, u**3*y + 3*u*u*t*y1 + 3*u*t*t*y2 + t**3*y3))
            cx, cy, x, y = x2, y2, x3, y3; continue
        elif C in 'QT':
            if C == 'Q': x1, y1 = n() + ox, n() + oy
            else: x1, y1 = (2 * x - cx, 2 * y - cy) if cx is not None else (x, y)
            x3, y3 = n() + ox, n() + oy
            for k in range(1, passi + 1): t = k / passi; u = 1 - t; cur.append((u*u*x + 2*u*t*x1 + t*t*x3, u*u*y + 2*u*t*y1 + t*t*y3))
            cx, cy, x, y = x1, y1, x3, y3; continue
        elif C == 'A':
            rx, ry, phi, fa, fs = abs(n()), abs(n()), math.radians(n()), n(), n(); x3, y3 = n() + ox, n() + oy
            if rx and ry and (x, y) != (x3, y3):
                co, si = math.cos(phi), math.sin(phi); dx, dy = (x - x3) / 2, (y - y3) / 2; a, b = co * dx + si * dy, -si * dx + co * dy; q = (a / rx) ** 2 + (b / ry) ** 2
                if q > 1: rx *= math.sqrt(q); ry *= math.sqrt(q)
                k = max(0, (rx * ry) ** 2 - (rx * b) ** 2 - (ry * a) ** 2) / ((rx * b) ** 2 + (ry * a) ** 2); k = math.sqrt(k) * (1 if fa != fs else -1); u, v = k * rx * b / ry, -k * ry * a / rx
                ux, uy = co * u - si * v + (x + x3) / 2, si * u + co * v + (y + y3) / 2; t1 = math.atan2((b - v) / ry, (a - u) / rx); t2 = math.atan2((-b - v) / ry, (-a - u) / rx); dt = t2 - t1
                if fs and dt < 0: dt += math.tau
                if not fs and dt > 0: dt -= math.tau
                N = max(6, int(abs(dt) / math.tau * passi * 5))
                for z in range(1, N + 1): t = t1 + dt * z / N; cur.append((ux + rx * math.cos(t) * co - ry * math.sin(t) * si, uy + rx * math.cos(t) * si + ry * math.sin(t) * co))
            x, y = x3, y3
        cx = cy = None
    if cur and len(cur) > 1: R.append((cur, False))
    return R

def lastra(d, spessore=.12, scala=.02, pos=(0, 0, 0), m='giallo', smusso=.02, rot=(0, 0, 0), linea=1, centro=None, seg=3):
    """un tracciato SVG che diventa un pezzo spesso, in piedi davanti a te. d = tracciato (o lista di punti), scala = unità per pixel dell'SVG.
    centro = il punto dell'SVG che va in pos (di serie il centro in basso). Un tracciato dentro l'altro fa un buco"""
    T = [(p, True) for p in ([d] if isinstance(d[0][0], (int, float)) else d)] if not isinstance(d, str) else _tratti(d)
    X = [p[0] for t, _ in T for p in t]; Y = [p[1] for t, _ in T for p in t]; c = centro or ((min(X) + max(X)) / 2, max(Y))
    cu = bpy.data.curves.new('lastra', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = max(.001, spessore / 2 - smusso); cu.bevel_depth = smusso; cu.bevel_resolution = seg; cu.offset = -smusso
    for t, _ in T:
        if len(t) > 2 and (Vector(t[0]) - Vector(t[-1])).length < 1e-6: t = t[:-1]
        s = cu.splines.new('POLY'); s.points.add(len(t) - 1); s.use_cyclic_u = True
        for i, p in enumerate(t): s.points[i].co = ((p[0] - c[0]) * scala, -(p[1] - c[1]) * scala, 0, 1)
    with gruppo(pos, rot): return _da_curva(cu, (0, 0, 0), (90, 0, 0), m, linea, 0, 50)

_font = {}
def testo(t, alto=.3, pos=(0, 0, 0), m='nero', spessore=.03, rot=(0, 0, 0), linea=0, peso='800', allinea='CENTER'):
    """una scritta in piedi davanti a te, con il carattere dell'app. alto = altezza delle maiuscole; pos = centro della base"""
    f = f'{QUI}/caratteri/bricolage-{peso}.ttf'; _font.setdefault(f, None)
    if not _font[f]: _font[f] = bpy.data.fonts.load(f)
    cu = bpy.data.curves.new('testo', 'FONT'); cu.body = t; cu.font = _font[f]; cu.size = alto / .69; cu.align_x = allinea; cu.extrude = max(.0005, spessore / 2 - .004); cu.bevel_depth = min(.006, spessore / 4); cu.bevel_resolution = 1
    with gruppo(pos, rot): return _da_curva(cu, (0, 0, 0), (90, 0, 0), m, linea, 0, 50)

def scava(ob, taglio):
    """toglie da ob la forma di taglio, che sparisce"""
    b = ob.modifiers.new('buco', 'BOOLEAN'); b.object = taglio; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; taglio.hide_render = True; taglio['nascosto'] = 1
    M = list(ob.modifiers); i = next((k for k, x in enumerate(M) if x.type == 'BEVEL'), None)
    if i is not None: ob.modifiers.move(len(M) - 1, i)
    return ob

# ------------------------------------------------------------------ i pezzi che tornano sempre
SEGNO = 'M4 -4A5.6 5.6 0 1 0 4 4'
def moneta(r=.4, pos=(0, 0, 0), rot=(0, 0, 0), m='oro', spessore=None, linea=1):
    """la moneta di Centcraft, in piedi e di faccia: bordo rialzato e la C in rilievo. pos = centro della base"""
    k = {'oro': ('#ffd02e', 'oro'), 'argento': ('#cfd8e6', 'argento'), 'rame': ('#e8935a', 'rame')}[m]; sc = {'oro': ('#e79a00', 'oro'), 'argento': ('#8e9ab0', 'argento'), 'rame': ('#a9562a', 'rame')}[m]; h = spessore or r * .26
    with gruppo(pos, rot):
        with gruppo((0, 0, r), (90, 0, 0)):
            tornio([(0, -h / 2 + .06 * r), (r * .76, -h / 2 + .06 * r), (r * .8, -h / 2), (r * .95, -h / 2), (r, -h / 2 + .05 * r), (r, h / 2 - .05 * r), (r * .95, h / 2), (r * .8, h / 2), (r * .76, h / 2 - .06 * r), (0, h / 2 - .06 * r)], m=k, linea=linea, angolo=30)
            P = [(r * .5 * math.cos(math.radians(a)), r * .5 * math.sin(math.radians(a)), h / 2 - .05 * r) for a in range(48, 313, 8)]
            tubo(P, r * .13, sc, dolce=0, linea=0)

def monete(n, r=.4, pos=(0, 0, 0), m='oro', storto=.05, seme=3):
    """una pila di n monete coricate"""
    import random; g = random.Random(seme); h = r * .3
    for i in range(n):
        k = {'oro': ('#ffd02e', 'oro'), 'argento': ('#cfd8e6', 'argento'), 'rame': ('#e8935a', 'rame')}[m]; dx, dy = [(g.random() - .5) * 2 * storto * r for _ in 'ab']; z = pos[2] + i * h
        tornio([(0, 0), (r * .94, 0), (r, .05 * r), (r, h - .06 * r), (r * .94, h), (r * .8, h), (r * .76, h - .05 * r), (0, h - .05 * r)], (pos[0] + dx, pos[1] + dy, z), k, linea=1 if r > .25 else .7, angolo=30)

def piega(ob, angolo=30, asse='X', tagli=24, verso='Z'):
    """curva un pezzo sottile, come un foglio che si arriccia"""
    s = ob.modifiers.new('tagli', 'SUBSURF'); s.subdivision_type = 'SIMPLE'; s.levels = s.render_levels = 4; ob.modifiers.move(len(ob.modifiers) - 1, 0)
    b = ob.modifiers.new('piega', 'SIMPLE_DEFORM'); b.deform_method = 'BEND'; b.deform_axis = verso; b.angle = math.radians(angolo); return ob

def onda(ob, alto=.05, lungo=1.2, asse='X', fase=0):
    """muove i vertici come una bandiera: serve una forma con abbastanza tagli (foglio, banconota)"""
    for v in ob.data.vertices: v.co.y += alto * math.sin((v.co.x if asse == 'X' else v.co.z) / lungo * math.tau + fase)
    return ob

def foglio(w, h, pos=(0, 0, 0), m=('carta', 'carta'), spessore=.03, r=.05, rot=(0, 0, 0), linea=1, curva=0, tagli=28, fase=0, lungo=None):
    """un foglio in piedi davanti a te, con gli angoli tondi. curva = quanto ondeggia"""
    N = 6; P = []
    for cx, cz, a0 in ((w / 2 - r, h - r, 0), (-w / 2 + r, h - r, 90), (-w / 2 + r, r, 180), (w / 2 - r, r, 270)):
        P += [(cx + r * math.cos(math.radians(a0 + 90 * k / N)), cz + r * math.sin(math.radians(a0 + 90 * k / N))) for k in range(N + 1)]
    me = bpy.data.meshes.new('foglio'); bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, 0, z)) for x, z in P])
    for i in range(1, tagli): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(-w / 2 + w * i / tagli, 0, 0), plane_no=(1, 0, 0))
    for i in range(1, 10): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, h * i / 10), plane_no=(0, 0, 1))
    bm.normal_update(); e = bmesh.ops.extrude_face_region(bm, geom=bm.faces[:]); bmesh.ops.translate(bm, verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, spessore, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for v in bm.verts:
        v.co.y -= spessore / 2
        if curva: v.co.y += curva * math.sin(v.co.x / (lungo or w) * math.tau + fase)
    bm.to_mesh(me); bm.free(); return _metti(bpy.data.objects.new('foglio', me), pos, rot, m, linea, 0, 0, angolo=50)

def su_foglio(w, curva, x, fase=0, lungo=None): return curva * math.sin(x / (lungo or w) * math.tau + fase)

def riga(w, x, z, y=-.02, m='ferro', h=.05, curva=0, foglio_w=1, fase=0):
    """una riga di testo finto su un foglio in piedi"""
    return foglio(w, h, (x, y, z), m, .012, h * .45, linea=0, tagli=12)

def banconota(w=1.7, h=.86, pos=(0, 0, 0), rot=(0, 0, 0), valore='100', m='#5fdca6', curva=.05, linea=1, fase=.6):
    """una banconota di Centcraft, in piedi: cornice, valore ai due angoli e moneta al centro"""
    with gruppo(pos, rot):
        foglio(w, h, m=(m, 'carta'), spessore=.03, r=.07, curva=curva, linea=linea, fase=fase)
        y = lambda x: su_foglio(w, curva, x, fase); ver = '#1f7a55'
        for z, a in ((.085 * h, 0), (h - .085 * h - .022, 0)): tubo([(x, y(x) - .02, z + .011) for x in [-w / 2 + .09 * w + i * w * .82 / 12 for i in range(13)]], .011, ver, linea=0)
        for x in (-w * .41, w * .41): tubo([(x, y(x) - .02, .1 * h), (x, y(x) - .02, .9 * h)], .011, ver, dolce=0, linea=0)
        for x, z in ((-w * .27, h * .6), (w * .27, h * .16)):
            t = testo(valore, h * .22, (x, y(x) - .022, z), ver, .014, rot=(0, 0, math.degrees(math.atan(curva * math.tau / w * math.cos(x / w * math.tau + fase)))))
        moneta(h * .25, (0, y(0) - .03, h * .25), m='oro', linea=.7, spessore=.05)

# ------------------------------------------------------------------ la foto
def pulisci():
    bpy.ops.wm.read_factory_settings(use_empty=True); _mat.clear(); _font.clear(); _gruppi.clear()

def _luci(notte=False):
    w = bpy.data.worlds.new('mondo'); bpy.context.scene.world = w; w.use_nodes = True; N = w.node_tree.nodes; L = w.node_tree.links
    # due cieli: uno morbido che illumina, uno a contrasto che si vede solo nei riflessi (l'oro e il vetro brillano perché hanno qualcosa da riflettere)
    def cielo(tappe, forza):
        cr = N.new('ShaderNodeValToRGB'); L.new(mr.outputs[0], cr.inputs[0]); e = cr.color_ramp.elements; e[0].position, e[0].color = tappe[0][0], rgb(tappe[0][1]); e[1].position, e[1].color = tappe[-1][0], rgb(tappe[-1][1])
        for a, b in tappe[1:-1]: x = e.new(a); x.color = rgb(b)
        b = N.new('ShaderNodeBackground'); L.new(cr.outputs[0], b.inputs[0]); b.inputs[1].default_value = forza; return b
    tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0]); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; L.new(sp.outputs[2], mr.inputs[0]); N.remove(N['Background'])
    piano = cielo([(0, '#e8c0a4'), (.47, '#f4e4d8'), (.56, '#c9d6f0'), (1, '#ffffff')], .52); vivo = cielo([(0, '#6b4a3a'), (.44, '#a9754f'), (.495, '#fff6e2'), (.56, '#ffffff'), (.62, '#8ea4cc'), (.80, '#5f78a8'), (.90, '#ffffff'), (1, '#ffffff')], .95)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); L.new(piano.outputs[0], mx.inputs[1]); L.new(vivo.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['World Output'].inputs[0])
    def area(pos, forza, col, lato, guarda=(0, 0, .9)):
        l = bpy.data.lights.new('luce', 'AREA'); l.energy = forza; l.color = rgb(col)[:3]; l.size = lato; o = bpy.data.objects.new('luce', l); bpy.context.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(guarda) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); return o
    area((-4.2, -5.2, 6.4), 900, '#fff1dc', 1.9); area((3.6, 5.2, 5.2), 760, '#e4f1ff', 2.2)

def _punti():
    dg = bpy.context.evaluated_depsgraph_get(); R = []
    for o in bpy.context.scene.objects:
        if o.type != 'MESH' or o.hide_render or o.get('ombra'): continue
        e = o.evaluated_get(dg); M = e.matrix_world; R += [M @ Vector(c) for c in e.bound_box] if len(e.data.vertices) > 40000 else [M @ v.co for v in e.data.vertices]
    return R

SEGNI = {}            # dopo una foto: dove sono finiti i punti segnati con punto(), in pixel
BOZZA = os.environ.get('BOZZA') == '1'
def ritocca(a, vivo=1.10, bordo=True, alfa=False):
    """dalla luce vera al colore da disegno: i chiari si schiacciano dolcemente invece di bruciarsi, i colori restano vivi, l'ombra a terra sfuma prima del bordo"""
    import numpy as np
    from PIL import Image
    c, t = a[..., :3], a[..., 3:]; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4) * 2 ** 1.3
    M = c.max(-1, keepdims=True); k = .72; q = np.where(M > k, k + (1 - k) * (1 - np.exp(-(M - k) / (1 - k) / 1.15)), M); c = c * q / np.maximum(M, 1e-5)
    c = np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 0) ** (1 / 2.4) - .055); g = (c * [.3, .59, .11]).sum(-1, keepdims=True); c = g + (c - g) * vivo
    if not bordo: return Image.fromarray((np.clip(np.concatenate([c, t if alfa else np.ones_like(t)], -1), 0, 1) * 255).round().astype('uint8'), 'RGBA')
    H, W = t.shape[:2]; y, x = np.mgrid[0:H, 0:W]; b = np.minimum(np.minimum(x, W - 1 - x) / (W * .12), 1) * np.minimum(np.minimum(y, H - 1 - y) / (H * .12), 1); b = b[..., None]; b = b * b * (3 - 2 * b)
    pieno = np.clip((t - .55) / .3, 0, 1); t = t * (pieno + (1 - pieno) * b)
    return Image.fromarray((np.clip(np.concatenate([c, t], -1), 0, 1) * 255).round().astype('uint8'), 'RGBA')

def leggi16(f):
    """il PNG a 16 bit, letto con Blender: PIL lo ridurrebbe a 8"""
    import numpy as np
    im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; im.alpha_mode = 'CHANNEL_PACKED'; W, H = im.size; a = np.empty(W * H * 4, dtype=np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im); return a.reshape(H, W, 4)[::-1].astype(float)

def rendi(dove, lato=440, prove=22, alza=13, lato_camera=0, ombra=True, linea=None, margine=.13, trasparente=True):
    """scatta la foto: contorno, luci, inquadratura che si stringe da sola. Restituisce (larghezza, altezza, dove sta il pavimento)"""
    from PIL import Image
    if BOZZA: lato, prove = 300, 7
    s = bpy.context.scene; L = LINEA if linea is None else linea; bpy.context.view_layer.update()
    P = _punti(); mn = [min(p[i] for p in P) for i in range(3)]; mx = [max(p[i] for p in P) for i in range(3)]; gr = max(mx[0] - mn[0], mx[2] - mn[2]); k = gr / 2
    for o in list(s.objects):
        if o.type == 'MESH' and o.get('linea') and not o.hide_render:
            e = o.modifiers.new('contorno', 'SOLIDIFY'); e.thickness = L * k * o['linea'] / max(1e-6, sum(o.matrix_world.to_scale()) / 3); e.offset = 1; e.use_flip_normals = True; e.use_quality_normals = True; e.use_rim = False; e.material_offset = 1
    if ombra:
        me = bpy.data.meshes.new('terra'); q = 40; me.from_pydata([(-q, -q, 0), (q, -q, 0), (q, q, 0), (-q, q, 0)], [], [(0, 1, 2, 3)]); t = bpy.data.objects.new('terra', me); bpy.context.collection.objects.link(t); t.location.z = mn[2] - L * k * .9; t.is_shadow_catcher = True; t['ombra'] = 1
    _luci()
    c = bpy.data.cameras.new('camera'); co = bpy.data.objects.new('camera', c); bpy.context.collection.objects.link(co); s.camera = co
    m = Vector([(a + b) / 2 for a, b in zip(mn, mx)]); el, az = math.radians(alza), math.radians(lato_camera); D = gr * 5.2; v = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))); co.location = m + v * D; co.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler(); bpy.context.view_layer.update()
    I = co.matrix_world.inverted(); Q = [I @ p for p in P]; x = [q.x / -q.z for q in Q]; y = [q.y / -q.z for q in Q]; x0, x1, y0, y1 = min(x), max(x), min(y), max(y); W, H = x1 - x0, y1 - y0; g = max(W, H) * margine; x0 -= g; x1 += g * 1.5; y0 -= g; y1 += g * .7; W, H = x1 - x0, y1 - y0
    c.sensor_fit = 'HORIZONTAL'; c.angle = 2 * math.atan(W / 2); px = lato / max(H - g * 1.7, (W - g * 2.5)); s.render.resolution_x = round(W * px); s.render.resolution_y = round(H * px); c.shift_x = (x0 + x1) / 2 / W; c.shift_y = (y0 + y1) / 2 / W
    r = s.render; r.engine = 'CYCLES'; cy = s.cycles; cy.samples = prove; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 5; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .04; cy.transparent_max_bounces = 24; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 5; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 4; cy.film_transparent_glass = True
    r.film_transparent = trasparente; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'; s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.view_settings.exposure = -1.3; r.filepath = dove + '.png'; r.threads_mode = 'AUTO'
    t0 = time.time(); bpy.ops.render.render(write_still=True)
    A = leggi16(dove + '.png'); Y, X = (A[..., 3] > .035).nonzero(); bb = (X.min(), Y.min(), X.max() + 1, Y.max() + 1); im = ritocca(A[bb[1]:bb[3], bb[0]:bb[2]])
    def dove_sta(v): q = I @ Vector(v); return [round((q.x / -q.z - x0) * px - int(bb[0]), 1), round((y1 - q.y / -q.z) * px - int(bb[1]), 1)]
    SEGNI.clear(); SEGNI['centro'] = dove_sta((m.x, m.y, mn[2]))
    for o in s.objects:
        if o.get('punto'): w0 = o.matrix_world; r0 = o.get('raggio', 0); a0 = dove_sta(w0.translation); b0 = dove_sta(w0.translation + Vector((0, 0, r0))); SEGNI[o['punto']] = a0 + ([round(a0[1] - b0[1], 1)] if r0 else [])
    p = I @ Vector((m.x, mn[1], mn[2])); fondo = ((y1 - p.y / -p.z) * px - bb[1]) / im.height; im.save(dove + '.png'); im.save(dove + '.webp', quality=86, method=6, alpha_quality=90)
    print(f'{os.path.basename(dove)}: {im.width}x{im.height}, pavimento {fondo:.3f}, {os.path.getsize(dove + ".webp") // 1024} KB, {time.time() - t0:.1f}s'); return im.width, im.height, round(min(1, fondo), 3)

# ------------------------------------------------------------------ i fondali
# Quadro quadrato. Il pavimento sta in basso (l'ultimo quarto), gli oggetti della lezione poggiano verso y=0, larghezza inquadrata a y=0: 10 unità.
# In basso al centro niente: lì stanno gli oggetti. A sinistra, a mezza altezza, calma: lì sta il titolo. Il bello sta a destra, in alto e ai lati.
def fondale(sopra='#cfeeff', sotto='#ffffff', aria=None, sole=(-5, -7, 9), forza=2600, luce='#fff1dc', controluce='#e4f1ff', ambiente=.7, notte=False):
    """prepara cielo, luci e camera. Da chiamare PRIMA di mettere i pezzi. aria = (colore, da, a, quanto)"""
    global ARIA, COLORATA
    ARIA = aria; COLORATA = True; s = bpy.context.scene; w = bpy.data.worlds.new('mondo'); s.world = w; w.use_nodes = True; N = w.node_tree.nodes; L = w.node_tree.links; bg = N['Background']; bg.inputs[0].default_value = rgb(mescola(sopra, '#ffffff', 0 if notte else .55)); bg.inputs[1].default_value = ambiente * .66
    # quello che si vede dietro: una sfumatura fissa, dall'alto in basso
    tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); cr = N.new('ShaderNodeValToRGB'); L.new(tc.outputs['Window'], sp.inputs[0]); L.new(sp.outputs[1], cr.inputs[0]); e = cr.color_ramp.elements; e[0].position = .28; e[0].color = rgb(sotto); e[1].position = .95; e[1].color = rgb(sopra)
    b2 = N.new('ShaderNodeBackground'); L.new(cr.outputs[0], b2.inputs[0]); lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); L.new(bg.outputs[0], mx.inputs[1]); L.new(b2.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['World Output'].inputs[0])
    def area(pos, f, col, lato, guarda=(0, 2, 1.5)):
        l = bpy.data.lights.new('luce', 'AREA'); l.energy = f; l.color = rgb(col)[:3]; l.size = lato; o = bpy.data.objects.new('luce', l); bpy.context.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(guarda) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); return o
    # il sole è un sole: la stessa luce vicino e lontano, con ombre nette ma non taglienti. In più un pannello morbido davanti, per i riflessi
    def raggi(da, f, col, largo):
        l = bpy.data.lights.new('sole', 'SUN'); l.energy = f; l.color = rgb(col)[:3]; l.angle = math.radians(largo); o = bpy.data.objects.new('sole', l); bpy.context.collection.objects.link(o); o.rotation_euler = (-Vector(da)).to_track_quat('-Z', 'Y').to_euler()
    raggi(sole, 2.5 * forza / 2700, luce, 5)
    if controluce: raggi((7, 6, 6), .75 * forza / 2700, controluce, 12)
    area(sole, forza * .16, luce, 3.4)
    return area

@contextmanager
def mobile(nome, moto='gira', dura=40, perno=(0, 0, 0), pos=(0, 0, 0), **k):
    """quello che nasce qui dentro non sta nella foto di fondo: è uno strato a parte che l'app muove.
    moto: gira (attorno al perno; dura negativa = al contrario) · dondola · scorre · galleggia · pulsa · fermo (non si muove: è il primo piano che copre gli strati nati prima, per esempio la banchina davanti alle onde).
    perno è nelle coordinate del gruppo. Gli strati si coprono nell'ordine in cui nascono"""
    with gruppo(pos) as g:
        g['mobile'] = nome; g['moto'] = moto; g['dura'] = float(dura); g['perno'] = perno
        for a, b in k.items(): g[a] = b
        yield g

def punto(nome, pos):
    """segna un posto della scena (la lampada del faro, la palla specchiata): l'app sa dove sta e ci appoggia i suoi effetti di luce"""
    with gruppo(pos) as g: g['punto'] = nome

def onde(y, z, k, alto=.28, passo=1.6, x0=-9, x1=9, spessore=.5, fase=0, tipo='lucido', linea=.7):
    """una striscia d'acqua con la cresta a onde, in piedi davanti a te"""
    P = [(x0 + i * passo / 10, z + alto * .5 * (1 + math.sin(i / 10 * math.tau + fase))) for i in range(int((x1 - x0) / passo * 10) + 1)]; T = [(x * 100, -h * 100) for x, h in P] + [(x1 * 100, 360), (x0 * 100, 360)]
    return lastra(T, spessore, .01, (0, y, 0), (k, tipo), .05, centro=(0, 0), linea=linea)

def nuvola(pos, q=1, k='bianco'):
    with gruppo(pos, scala=q):
        for x, z, r in ((-1.0, 0, .55), (-.35, .28, .75), (.45, .16, .66), (1.05, -.04, .48), (0, -.12, .7)): sfera(r, (x, .1 * x, z), (k, 'opaco'), linea=0 if r == .7 else .6)

def _famiglia(g): return [o for o in bpy.context.scene.objects if o.type == 'MESH' and any(x == g for x in _avi(o))]
def _avi(o):
    while o.parent: o = o.parent; yield o

def lampada(pos, forza=60, colore='#ffd98a', r=.15):
    """una luce vera nella scena: un lampione, una finestra accesa"""
    l = bpy.data.lights.new('lume', 'POINT'); l.energy = forza; l.color = rgb(colore)[:3]; l.shadow_soft_size = r; o = bpy.data.objects.new('lume', l); bpy.context.collection.objects.link(o); o.location = pos
    if _gruppi: o.parent = _gruppi[-1]
    return o

def rendi_fondale(dove, lato=880, prove=16, alza=9, fuoco=0, guarda=4.0, linea=.030, distanza=17.5):
    from PIL import Image
    s = bpy.context.scene
    if BOZZA: lato, prove = 420, 8
    bpy.context.view_layer.update()
    for o in list(s.objects):
        if o.type == 'MESH' and o.get('linea') and not o.hide_render:
            e = o.modifiers.new('contorno', 'SOLIDIFY'); e.thickness = linea * 1.6 * o['linea'] / max(1e-6, sum(o.matrix_world.to_scale()) / 3); e.offset = 1; e.use_flip_normals = True; e.use_quality_normals = True; e.use_rim = False; e.material_offset = 1
    c = bpy.data.cameras.new('camera'); co = bpy.data.objects.new('camera', c); bpy.context.collection.objects.link(co); s.camera = co; el = math.radians(alza); m = Vector((0, 0, guarda)); v = Vector((0, -math.cos(el), math.sin(el))); co.location = m + v * distanza; co.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler(); c.angle = 2 * math.atan(5 / distanza); c.clip_end = 400
    if fuoco: c.dof.use_dof = True; c.dof.focus_distance = distanza - 1; c.dof.aperture_fstop = fuoco
    r = s.render; r.engine = 'CYCLES'; cy = s.cycles; cy.samples = prove; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 5; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .05; cy.transparent_max_bounces = 24; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 4; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 4
    r.film_transparent = False; r.resolution_x = r.resolution_y = lato; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'; s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.view_settings.exposure = -1.3; r.filepath = dove + '.png'
    import json
    t0 = time.time(); G = [o for o in s.objects if o.type == 'EMPTY' and o.get('mobile')]; tutti = [o for o in s.objects if o.type == 'MESH' and not o.hide_render]; fam = {g.name: _famiglia(g) for g in G}; mob = {o.name for F in fam.values() for o in F}
    for o in tutti:
        if o.name in mob: o.hide_render = True
    bpy.ops.render.render(write_still=True); A = leggi16(dove + '.png'); im = ritocca(A, bordo=False).convert('RGB'); im.save(dove + '.png'); im.save(dove + '.webp', quality=78, method=6)
    I = co.matrix_world.inverted(); q = math.tan(c.angle / 2); strati = []
    def pct(p): p = I @ p; return (.5 + p.x / -p.z / q / 2, .5 - p.y / -p.z / q / 2)
    for g in G:
        F = fam[g.name]
        for o in tutti: o.hide_render = o not in F
        X = [pct(o.matrix_world @ Vector(b)) for o in F for b in o.bound_box]; m = .012; x0, x1, y0, y1 = max(-.05, min(a for a, _ in X) - m), min(1.05, max(a for a, _ in X) + m), max(-.03, min(b for _, b in X) - m), min(1.05, max(b for _, b in X) + m)
        if g['moto'] in ('gira', 'dondola') or g.get('intero'): # il pezzo intero, anche la parte che esce dal quadro: girando si vedrà. L'inquadratura si allarga attorno a lui
            x0, x1, y0, y1 = min(a for a, _ in X) - m, max(a for a, _ in X) + m, min(b for _, b in X) - m, max(b for _, b in X) + m
        W, H = x1 - x0, y1 - y0; a0, sx, sy = c.angle, c.shift_x, c.shift_y; L = max(W, H); c.angle = 2 * math.atan(q * L); c.shift_x = ((x0 + x1) / 2 - .5) / L; c.shift_y = (.5 - (y0 + y1) / 2) / L; r.resolution_x, r.resolution_y = round(lato * W), round(lato * H); r.film_transparent = True; c.sensor_fit = 'AUTO'
        f = f'{dove}-{g["mobile"]}'; r.filepath = f + '.png'; bpy.ops.render.render(write_still=True); B = leggi16(f + '.png'); b = ritocca(B, bordo=False, alfa=True); b.save(f + '.png'); b.save(f + '.webp', quality=80, method=6, alpha_quality=88); px, py = pct(g.matrix_world @ Vector(g['perno']))
        strati.append(dict(f=os.path.basename(f), x=round(x0, 4), y=round(y0, 4), w=round(W, 4), h=round(H, 4), moto=g['moto'], dura=g['dura'], px=round((px - x0) / W, 4), py=round((py - y0) / H, 4), **{k: g[k] for k in ('quanto', 'vela') if k in g})); c.angle, c.shift_x, c.shift_y = a0, sx, sy; r.resolution_x = r.resolution_y = lato; r.film_transparent = False
    json.dump(dict(strati=strati, punti={o['punto']: [round(v, 4) for v in pct(o.matrix_world.translation)] for o in s.objects if o.get('punto')}), open(dove + '.json', 'w'))
    global ARIA, COLORATA; ARIA = None; COLORATA = False
    print(f'{os.path.basename(dove)}: {im.width}x{im.height}, {os.path.getsize(dove + ".webp") // 1024} KB, {time.time() - t0:.1f}s, fondale'); return im.width, im.height, 1
