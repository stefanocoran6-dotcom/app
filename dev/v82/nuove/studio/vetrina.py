# Un foglio solo con tante foto, grandi e a misura vera (come si vedono nella lezione, su un fondo colorato).
# python vetrina.py [-o cartella] USCITA.png nome nome …      (oggetti)          python vetrina.py USCITA.png luogo-mare luogo-monti …   (luoghi, con gli strati montati)
import sys,json,os
from PIL import Image,ImageDraw,ImageFont
from dove import *
a=sys.argv[1:]; D=LAVORO+'/bozze'
if a[:1]==['-o']: D=a[1]; a=a[2:]
out,nomi=a[0],a[1:]; F=ImageFont.truetype(QUI+'/caratteri/bricolage-800.ttf',19)
def luogo(n):
    b=Image.open(f'{D}/{n}.png').convert('RGBA'); W=b.width
    for s in json.load(open(f'{D}/{n}.json'))['strati']:
        i=Image.open(f'{D}/{s["f"]}.png').convert('RGBA'); w=max(1,round(s['w']*W)); i=i.resize((w,max(1,round(i.height*w/i.width))),Image.LANCZOS); t=Image.new('RGBA',b.size); t.paste(i,(round(s['x']*W),round(s['y']*W))); b=Image.alpha_composite(b,t)
    return b.convert('RGB')
if nomi[0].startswith('luogo-'):
    L=520; C=min(3,len(nomi)); R=-(-len(nomi)//C); T=Image.new('RGB',(C*(L+10)+10,R*(L+34)+10),'#777')
    for i,n in enumerate(nomi):
        x,y=10+i%C*(L+10),10+i//C*(L+34); T.paste(luogo(n).resize((L,L),Image.LANCZOS),(x,y)); d=ImageDraw.Draw(T); d.text((x+6,y+L+3),n[6:],font=F,fill='white')
        # la fascia che si vede dentro una lezione sta fra le due righe
        for q in(.35,.935): d.line([(x,y+q*L),(x+L,y+q*L)],fill='#ff3b6b',width=2)
else:
    W,H=300,330; C=min(6,len(nomi)); R=-(-len(nomi)//C); T=Image.new('RGB',(C*W,R*H),'#9fdcc4')
    for i,n in enumerate(nomi):
        x,y=i%C*W,i//C*H; d=ImageDraw.Draw(T); d.rectangle([x,y,x+W,y+H],fill=('#a9e6cf','#ffd9a6','#bfe0ff','#d9ccff','#2f3578')[(i%C+i//C)%5]); g=Image.open(f'{D}/{n}.png').convert('RGBA')
        q=min(212/g.height,280/g.width); a1=g.resize((round(g.width*q),round(g.height*q)),Image.LANCZOS); T.paste(a1,(x+(W-a1.width)//2,y+214-a1.height),a1)
        q=min(84/g.height,126/g.width); a2=g.resize((round(g.width*q),round(g.height*q)),Image.LANCZOS); T.paste(a2,(x+W-a2.width-14,y+H-a2.height-8),a2); d.text((x+10,y+H-30),n,font=F,fill='#191b21' if (i%C+i//C)%5<4 else 'white')
T.save(out)
