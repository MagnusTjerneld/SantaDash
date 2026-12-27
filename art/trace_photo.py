from PIL import Image;import numpy as np
a=np.asarray(Image.open('sock-photo.jpg').convert('RGB')).astype(float);H,W,_=a.shape
g=a.mean(2)
# needle pitch: refine, and phase from dark gaps between ribs
s=g[1000:1200,1000:1400].mean(0);s=s-s.mean();xs=np.arange(1000,1400)
P2=max(np.arange(30,36,.05),key=lambda p:abs((s*np.exp(-2j*np.pi*xs/p)).sum()));z=(s*np.exp(-2j*np.pi*xs/P2)).sum()
P=P2/2;ph=(-np.angle(z)/(2*np.pi)*P2)%P
print('pitch',P,'phase',ph)
x0=ph-P if ph>P/2 else ph
PAL={'.':[(75,140,210),(95,160,225),(60,120,195)],'b':[(188,182,172),(170,165,155),(205,200,192)],'W':[(232,232,238),(245,245,250),(215,220,232)],'R':[(200,15,20),(170,30,45),(225,20,20),(150,25,35)],'K':[(45,32,38),(60,48,55),(35,30,45)],'S':[(190,170,140),(170,160,135)],'P':[(225,150,150)]}
ks=[];cs=[]
for k,v in PAL.items():
    for c in v: ks.append(k);cs.append(c)
cs=np.array(cs,float)
C=int((W-x0)/P);Rn=int(H/P)
rows=[];raw=np.zeros((Rn,C,3),np.uint8)
for r in range(Rn):
    t=''
    for c in range(C):
        q=a[int(r*P+2):int((r+1)*P-2),int(max(0,x0+c*P+3)):int(x0+(c+1)*P-3)].reshape(-1,3);m=np.median(q,0) if len(q) else np.zeros(3)
        raw[r,c]=m;t+=ks[int(((cs-m)**2).sum(1).argmin())]
    rows.append(t)
print('    '+''.join(str(i//10%10) for i in range(C)));print('    '+''.join(str(i%10) for i in range(C)))
for i,t in enumerate(rows): print('%3d '%i+t)
Image.fromarray(raw).resize((C*14,Rn*14),0).save('raw.png')
