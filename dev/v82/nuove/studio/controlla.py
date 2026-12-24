# Controlla i modelli senza fotografarli: pezzi che scendono sotto terra, misure, insegna.   python controlla.py e_citta e_viaggio …   (o b_soldi …)
import sys,importlib,traceback
from dove import *
sys.path[:0]=[QUI,QUI+'/edifici',QUI+'/oggetti']
import studio,bpy
for f in sys.argv[1:]:
    M=importlib.import_module(f)
    for k,v in list(vars(M).items()):
        if not callable(v) or getattr(v,'__module__','')!=f or k.startswith('_') or v.__code__.co_argcount: continue
        try:
            studio.pulisci(); v(); bpy.context.view_layer.update(); P=[]
            for o in bpy.context.scene.objects:
                if o.type=='MESH': z=min((o.matrix_world@c.co).z for c in o.data.vertices); P.append((z,o.name,tuple(round(a,2) for a in o.matrix_world.translation)))
            P.sort(); alto=max((o.matrix_world@c.co).z for o in bpy.context.scene.objects if o.type=='MESH' for c in o.data.vertices); g=[p for p in P if p[0]<-.012]; ins=[o for o in bpy.context.scene.objects if o.get('punto')=='insegna']
            print(f'{k}: alto {alto:.2f}, {len(P)} pezzi, insegna {len(ins)}'+(' SOTTO TERRA '+', '.join(f'{n} {z:.2f} {p}' for z,n,p in g[:4]) if g else ''))
        except Exception as e: print('GUAIO',k,e); traceback.print_exc()
