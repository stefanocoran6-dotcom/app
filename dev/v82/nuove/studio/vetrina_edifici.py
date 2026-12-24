# La vetrina dei palazzi: il palazzo a colori, il modellino di gesso accanto e a misura vera sotto.   python vetrina_edifici.py [-o cartella] USCITA.png nome …
import sys,json
from PIL import Image,ImageDraw,ImageFont
from dove import *
a=sys.argv[1:]; D=LAVORO+'/bozze'
if a[:1]==['-o']: D=a[1]; a=a[2:]
out,nomi=a[0],a[1:]; F=ImageFont.truetype(QUI+'/caratteri/bricolage-800.ttf',22); W,H=560,560; C=min(3,len(nomi)); R=-(-len(nomi)//C); T=Image.new('RGB',(C*W,R*H)); d=ImageDraw.Draw(T)
for i,n in enumerate(nomi):
    x,y=i%C*W,i//C*H; scura=i%5==4; d.rectangle([x,y,x+W,y+H],fill=('#a5d8ff','#ffcfae','#96e9cb','#d6c6ff','#2a2f6d')[i%5]); c=Image.open(f'{D}/{n}.png').convert('RGBA'); g=Image.open(f'{D}/{n}-gesso.png').convert('RGBA'); J=json.load(open(f'{D}/{n}.json'))
    def metti(im,cx,base,alto,larg):
        q=min(alto/im.height,larg/im.width); b=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS); T.paste(b,(round(x+cx-b.width/2),round(y+base-b.height)),b); return x+cx-b.width/2,y+base-b.height,q
    X,Y,q=metti(c,190,500,470,370)
    if J.get('insegna'): u,v,r=J['insegna']; d.ellipse([X+(u-r)*q,Y+(v-r)*q,X+(u+r)*q,Y+(v+r)*q],outline='#ff2f6d',width=3)
    metti(g,460,330,190,180); metti(c,460,520,120,170); d.text((x+14,y+H-38),n,font=F,fill='white' if scura else '#191b21')
T.save(out)
