from PIL import Image
# One entry per knitted row of the photo: colour + first-last stitch. K sack/belt, N mitts/boots, R red, W white, S skin.
# Stitches left of 0 were outside the photo and are filled in.
ROWS='''23 R43-52
24 R40-54
25 R38-56
26 K3-13 W36-37 R38-57
27 K-3-20 W34-38 R39-58
28 K-5-24 W34-39 R40-56 W57-60
29 K-6-26 W34-38 R41-53 W54-62
30 K-7-28 W35-37 R42-51 W52-63
31 K-8-30 R43-49 W50-63
32 K-9-32 R44-48 W49-62
33 K-9-34 W43-43 R44-46 W47-53 S54-62 W63-63
34 K-10-36 W43-52 S53-63 N54-55 N60-61 N78-81
35 K-10-37 W42-52 S53-64 N54-55 N60-61 N76-83
36 K-10-38 W42-46 S47-49 W50-52 S53-64 N54-55 N60-61 R67-70 W71-72 N76-85
37 K-10-38 W42-45 S46-50 W51-53 S54-58 W59-60 S61-64 R65-72 W73-74 N77-86
38 K-10-40 R41-43 W44-45 S46-50 W51-64 R65-73 W74-75 N76-85
39 K-10-36 N37-43 W44-45 S46-50 W51-64 R65-74 W75-76 N77-84
40 K-10-35 N36-44 W45-46 S47-49 W50-65 N60-60 R66-75 W76-77 N78-84
41 K-10-31 R32-35 N36-45 W46-65 N59-61 R66-75 W76-77 N79-83
42 K-10-29 R30-35 N36-46 W47-65 N57-57 N59-61 R66-75 W76-77 N80-81
43 K-10-29 R30-35 W36-37 N38-47 W48-66 N55-59 R67-76 W77-78
44 K-9-28 R29-35 W36-37 N38-47 W48-66 N56-56 N58-58 R67-76 W77-78
45 K-9-27 R28-35 W36-38 N39-47 W48-66 R67-77
46 K-8-27 R28-36 W37-39 N40-48 W49-65 R66-76
47 K-7-27 R28-36 W37-40 N41-48 W49-65 R66-75
48 K-6-27 R28-38 W39-41 N42-48 W49-64 R65-73
49 K-4-24 R25-40 N41-49 W50-63 R64-72
50 R-8-7 K8-21 W22-23 R24-27 K28-31 R32-41 N42-48 R49-51 W52-60 R61-70
51 R-11-12 K13-18 W19-23 R24-27 K28-32 R33-41 N42-47 R48-51 W52-58 R59-69
52 R-11-19 W20-23 R24-28 K29-33 R34-42 N43-47 R48-53 W54-57 R58-67
53 R-9-20 W21-24 R25-29 K30-34 R35-50 W51-52 R53-54 W55-56 R57-66
54 R-6-21 W22-24 R25-29 K30-35 R36-49 W50-51 R52-64
55 R-8-21 W22-24 R25-30 K31-37 R38-48 W49-50 R51-62
56 R-10-22 W23-26 R27-31 K32-38 R39-47 W48-49 R50-61
57 R-10-23 W24-27 R28-33 K34-40 R41-46 W47-48 R49-60
58 R-7-12 N13-15 R16-24 W25-27 R28-34 K35-41 W42-45 R46-59
59 R-4-10 N11-16 R17-24 W25-28 R29-34 K35-42 W43-45 R46-57
60 N9-16 R17-24 W25-29 R30-37 W38-38 K39-43 W44-46 R47-47 K48-55
61 N7-16 R17-26 W27-31 R32-38 W39-39 K40-45 W46-47 K48-55
62 N6-16 R17-27 W28-32 R33-39 W40-40 K41-44 W45-46 K47-53
63 N5-17 R18-31 W32-36 R37-40 W41-44 R45-48 K49-52
64 N4-18 R19-31 W32-36 R37-49 K50-51
65 N4-19 R20-35 W36-38 R39-50
66 N3-10 N12-21 R22-35 W36-42 R43-49
67 N3-9 N19-23 R24-37 W38-42
68 N3-9 N19-24 R25-38 W39-40
69 N3-8 N18-24 R25-38
70 N16-24 R25-36
71 N15-25 R26-34
72 N14-26 R27-32
73 N14-27 R28-31
74 N14-21 N25-27
75 N14-20
76 N14-18'''
import re
COL={'K':(47,34,41),'N':(41,38,52),'R':(196,20,32),'W':(238,240,246),'S':(203,180,148)};OUT=(20,14,26)
base={}
for ln in ROWS.split('\n'):
    y,*rs=ln.split()
    for r in rs:
        k,a,b=re.match(r'(\w)(-?\d+)-(-?\d+)$',r).groups()
        for x in range(int(a),int(b)+1): base[x,int(y)]=k
OX,OY=12,21;W,H=100,58
def frame(pom=0,cape=0,kick=0,blink=0,outline=True):
    d={}
    def put(x,y,k): d[x,y]=k
    for (x,y),k in base.items():
        if x<=2 and y>=50 and k=='R':                 # loose end of the cape
            for e in range(0,2): put(x,y+(cape if x<-3 else 0),k)
        elif k=='N' and y>=58 and x<=28: put(x,y+(kick if x<14 or y<66 else -kick),k)
        elif 34<=x<=39 and 26<=y<=30 and k=='W': put(x,y+pom,k)
        elif blink and k=='N' and 34<=y<=35 and x in(54,55,60,61): put(x,y,'S')
        else: put(x,y,k)
    if cape or pom or kick:                           # close one-stitch gaps left by a shift
        for (x,y),k in base.items():
            if (x,y) not in d and (x,y-1) in d and (x,y+1) in d: d[x,y]=k
    im=Image.new('RGBA',(W,H));p=im.load()
    if outline:
        for x,y in d:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) not in d: p[x+a+OX,y+b+OY-1]=OUT+(255,)
    for (x,y),k in d.items(): p[x+OX,y+OY-1-0]=COL[k]+(255,)
    return im
OY=-21
def mk():
    return [frame(),frame(1,1,0),frame(1,0,1),frame(0,-1,0),frame(blink=1)]
if __name__=='__main__':
    fr=mk();s=Image.new('RGBA',(W*5,H))
    for i,f in enumerate(fr): s.paste(f,(i*W,0))
    s.save('super-santa-sheet.png');fr[0].resize((W*12,H*12),0).save('super-santa.png')
    ph=Image.open('sock-photo.jpg').convert('RGB')
    P=16.275;pv=Image.new('RGB',(1500,1500),(85,150,218))
    c=ph.crop((0,int(20*P),ph.width,int(79*P)));z=8;c=c.resize((int(ph.width/P*z),59*z));pv.paste(c,(100,0))
    for i,f in enumerate([frame(outline=False),fr[0]]):
        b=f.resize((W*z,H*z),0);pv.paste(b,(4+0,490+i*480),b)
    for i in(1,2,3,4):
        b=fr[i].resize((W*4,H*4),0);pv.paste(b,(900+(i%2)*0,20+(i-1)*300),b)
    pv.save('pv.png')
