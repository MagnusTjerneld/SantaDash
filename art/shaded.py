import numpy as np, math
from PIL import Image
from scipy import ndimage as nd
from traced import base
X0,Y0,W,H=-13,20,104,60
hx=lambda s:np.array([int(s[i:i+2],16) for i in(0,2,4)])
RAMP={k:[hx(c) for c in v.split()] for k,v in {
 'R':'4d0f2b 7d1230 ab1a30 d42a35 ee4a3f ff8260',
 'W':'6d7ba3 97a6c8 c0cde3 dfe7f3 f6f9fd ffffff',
 'K':'1c1220 2c1d2d 3d2a3a 523a4a 6c505c 8b6c72',
 'N':'12101f 1d1b30 2a2942 3c3e5c 565c7e 7d88a8',
 'S':'8a5040 b47555 d79a70 efbd8e fbd9ae ffeccb'}.items()}
def part(x,y,k):
    if k=='K' and y<=51 and not(y>=50 and x>=28): return 'sack'
    if k=='N':
        if y>=58: return 'bootA' if (y<=66 and x<=18 or x<=10) else 'bootB'
        if x>=74: return 'fist'
        if 53<=x<=62 and y<=45: return 'ink'
        return 'mitt'
    if k=='S': return 'ear' if x<=50 else 'face'
    if y<=34 and k=='R' and x<=58: return 'hat'
    if k=='W' and x<=39 and y<=30: return 'pom'
    if k=='W' and 40<=x<=66 and y<=57 and not(x+y>=101 and y>=50 and x<49):
        if y<=32 or y<=37-(x-43)*.4: return 'brim'
        if y<=51 or (y<=54 and x>=54): return 'beard' if x>=43 or y<42 else 'cuff'
    if k=='W' and 36<=x<=41 and y<=49: return 'cuff'
    if k=='W' and x>=70: return 'cuffB'
    if k=='R' and x<=42 and 41<=y<=56 and x>=25 and y<50+(x-31)*.8: return 'sleeve'
    if k=='R' and x>=48 and x+y>107: return 'far'
    if k=='R' and x<=14: return 'cape'
    hem=50+(x-22)*.55
    if k=='R' and y>hem+1 and x<=44 : return 'skirt'
    return 'torso'
P={};
for (x,y),k in base.items(): P[x,y]=part(x,y,k)
names=sorted(set(P.values()));I=np.zeros((H,W),int);C=np.full((H,W),' ')
for (x,y),k in base.items(): I[y-Y0,x-X0]=names.index(P[x,y])+1;C[y-Y0,x-X0]=k
yy,xx=np.mgrid[0:H,0:W]
LGT=np.array([.38,-.72,.58]);LGT/=np.linalg.norm(LGT)
CFG={'sack':(12,1.25,.41),'hat':(6,1.1,.55),'torso':(9,1.2,.42),'skirt':(8,1.2,.42),'far':(6,1.1,.5),'sleeve':(6,1.2,.55),'beard':(8,1.0,.72),'brim':(3,.9,.75),'face':(4,.35,.6),'cape':(5,.9,.42)}
tone=np.zeros((H,W))
for i,n in enumerate(names,1):
    m=I==i;R,b,bias=CFG.get(n,(3.5,1.0,.55))
    d=np.minimum(nd.distance_transform_edt(np.pad(m,1))[1:-1,1:-1],R)/R
    h=np.sqrt(np.clip(1-(1-d)**2,0,1))*R          # rounded section
    s=max(.7,R/5);w=nd.gaussian_filter(m.astype(float),s);h=np.where(m,nd.gaussian_filter(h*m,s)/np.maximum(w,1e-3),0)
    gy=np.where(m,nd.gaussian_filter(h,.6,order=(1,0)),0);gx=np.where(m,nd.gaussian_filter(h,.6,order=(0,1)),0)
    # overall roll of the volume, so it is lit from above and not evenly around the rim
    ys,xs=np.nonzero(m);cy=(yy-ys.mean())/(np.ptp(ys)/2+1);cx=(xx-xs.mean())/(np.ptp(xs)/2+1)
    nx=-gx*b*.6+cx*.45;ny=-gy*b*.6+cy*.75;L=1/np.sqrt(nx*nx+ny*ny+1)
    l=(nx*LGT[0]+ny*LGT[1]+LGT[2])*L
    tone=np.where(m,bias+(l-LGT[2])*.62,tone)
# shadows cast down-left by whatever sits in front
def cast(front,back,n,amt):
    f=np.isin(I,[names.index(a)+1 for a in front]);b=np.isin(I,[names.index(a)+1 for a in back])
    for s in range(1,n+1): 
        sh=np.roll(np.roll(f,s,0),-(s//2),1)&b&~f;tone[sh]-=amt/n
cast(['beard'],['torso','far','mitt'],3,.28);cast(['sack'],['cape','torso','skirt','sleeve'],3,.3);cast(['brim'],['face','beard','ear'],2,.26)
cast(['mitt'],['torso','sleeve'],3,.25);cast(['sleeve','cuff'],['torso'],3,.28);cast(['torso'],['skirt'],1,.12);cast(['hat','pom'],['sack'],2,.1);cast(['skirt'],['bootB','bootA'],2,.15)
def line(pts,dv,parts):
    ids=[names.index(p)+1 for p in parts]
    for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
        n=int(max(abs(x2-x1),abs(y2-y1)))
        for t in range(n+1):
            x=round(x1+(x2-x1)*t/n)-X0;y=round(y1+(y2-y1)*t/n)-Y0
            if I[y,x] in ids: tone[y,x]+=dv
# cloth: sack folds gathered at the mitt, creases in coat, sleeve and hat
for p in([(36,39),(28,35),(18,34),(8,36)],[(35,41),(27,41),(17,43),(8,46)],[(33,37),(26,31),(17,29)],[(30,43),(22,46),(15,48)]):
    line(p,-.17,['sack']);line([(x,y+1) for x,y in p],.11,['sack'])
for p in([(47,31),(44,28),(41,26)],[(50,29),(48,26)]): line(p,-.16,['hat']);line([(x+1,y) for x,y in p],.1,['hat'])
for p in([(31,51),(34,48)],[(36,53),(38,50)]): line(p,-.16,['sleeve']);line([(x+1,y) for x,y in p],.08,['sleeve'])
for p in([(24,61),(29,68)],[(22,56),(19,62)],[(33,67),(30,72)]): line(p,-.17,['skirt']);line([(x+1,y) for x,y in p],.1,['skirt'])
for p in([(64,43),(69,46)],[(60,55),(65,50)]): line(p,-.15,['far']);line([(x,y-1) for x,y in p],.1,['far'])
for p in([(13,53),(4,53),(-6,53)],[(12,56),(3,56),(-5,57)]): line(p,-.2,['cape']);line([(x,y-1) for x,y in p],.12,['cape'])
# beard locks and moustache
for p in([(51,44),(50,47)],[(54,47),(54,50)],[(58,46),(58,49)],[(62,43),(61,46)],[(47,43),(48,45)]): line(p,-.2,['beard'])
line([(52,41),(54,42),(56,41)],-.16,['beard']);line([(59,39),(62,41),(64,40)],-.13,['beard'])
STEP=np.array([.17,.32,.48,.64,.82])
bay=np.array([[0,.5],[.75,.25]])-.375
img=np.zeros((H,W,3),int)
for y in range(H):
    for x in range(W):
        if C[y,x]!=' ':
            t=tone[y,x]+(bay[y%2,x%2]*.05 if names[I[y,x]-1] in('sack','skirt','torso') else 0)
            img[y,x]=RAMP[C[y,x]][int((t>STEP).sum())]
def ink(x,y,c): img[y-Y0,x-X0]=hx(c)
# dark seams where two parts of the same colour meet
for y in range(1,H-1):
    for x in range(1,W-1):
        a=names[I[y,x]-1] if I[y,x] else ''
        for dy,dx in((-1,0),(0,1),(0,-1)):
            b=names[I[y+dy,x+dx]-1] if I[y+dy,x+dx] else ''
            if (a,b) in {('torso','sleeve'),('sack','mitt'),('sack','sleeve'),('torso','far'),('skirt','cape')} and C[y,x]!='W' : img[y,x]=RAMP[C[y,x]][0]
# face
for x0 in(54,60):
    for y in(34,35,36): ink(x0,y,'1a1424');ink(x0+1,y,'2d2540')
    ink(x0+1,34,'ffffff')
for x in(53,54,55,56): ink(x,33,'c0cde3')
for x in(59,60,61,62): ink(x,33,'c0cde3')
for x,y,c in((57,36,'fbd9ae'),(58,36,'ffeccb'),(57,37,'efbd8e'),(58,37,'ffd0a8'),(59,37,'e89a78'),(57,38,'c9785c'),(58,38,'c9785c'),(59,38,'b06050'),(54,37,'f0967a'),(55,37,'f0967a'),(62,37,'f0967a'),(63,37,'e88a70')): ink(x,y,c)
for x,y in((48,38),(48,39),(49,38)): ink(x,y,'b47555')
for (x,y),k in base.items():
    if P[x,y]=='ink' and y>=40: ink(x,y,'241a2b')
# metal buckle, still pale like the yarn
for (x,y),k in base.items():
    if k=='W' and 38<=x<=47 and 58<=y<=62 and P[x,y]=='torso': ink(x,y,'fff3c4' if y<=59 else 'e2c777' if y<=61 else 'b08a48')
cols={(x,y):tuple(img[y-Y0,x-X0]) for (x,y) in base}
def frame(ph,pom=0,kick=0,blink=0):
    d={}
    for q,c in cols.items():
        x,y=q;n=P[q]
        if n=='cape': continue
        if n in('bootA','bootB'): y+=kick if n=='bootA' else -kick
        if n=='pom': y+=pom
        d[x,y]=c;
    for q,c in cols.items():                               # cape ripples behind everything else
        if P[q]=='cape':
            x,y=q;o=round(math.sin(ph-x*.42)*1.5*min(1,(13-x)/14));
            for e in((0,1) if o<0 else (0,-1) if o>0 else (0,)):
                d.setdefault((x,y+o+e),c)
    for q,c in cols.items():
        x,y=q
        if q not in d and (x,y-1) in d and (x,y+1) in d: d[q]=c
    if blink:
        for x0 in(54,60):
            for y in(34,35): 
                for x in(x0,x0+1): d[x,y]=tuple(RAMP['S'][3])
            for x in(x0,x0+1): d[x,36]=tuple(hx('6b3a34'))
    im=Image.new('RGBA',(W,H));p=im.load()
    for x,y in d:                                          # outline tinted by its neighbour
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            q=(x+a,y+b)
            if q not in d:
                u,v=q[0]-X0,q[1]-Y0
                if 0<=u<W and 0<=v<H and p[u,v][3]==0: p[u,v]=tuple(int(c*.16+e*.84) for c,e in zip(d[x,y],(20,13,28)))+(255,)
    for (x,y),c in d.items():
        if 0<=x-X0<W and 0<=y-Y0<H: p[x-X0,y-Y0]=tuple(int(v) for v in c)+(255,)
    return im
fr=[frame(0),frame(1.57,1,1),frame(3.14,1,0),frame(4.71,0,-1),frame(0,blink=1)]
s=Image.new('RGBA',(W*5,H));[s.paste(f,(i*W,0)) for i,f in enumerate(fr)]
s.save('super-santa-sheet.png');fr[0].resize((W*12,H*12),0).save('super-santa.png')
pv=Image.new('RGB',(1530,1140),(85,150,218));b=fr[0].resize((W*12,H*12),0);pv.paste(b,(0,0),b)
f=Image.open('flat-sheet.png').crop((0,0,100,58)).resize((300,174),0);pv.paste(f,(1225,20),f)
for i,q in enumerate(fr):
    b=q.resize((W*5,H*5),0);pv.paste(b,((i%3)*510,730+(i//3)*200),b)
pv.save('pv.png')
