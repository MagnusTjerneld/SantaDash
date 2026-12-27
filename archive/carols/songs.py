# Builds the charts from the songs: every tap sits on a note of the carol, or on a fill between its notes.
import json
JB='E.E.E...|E.E.E...|E.G.C..D|E.......|F.F.F..F|F.E.E.EE|E.D.D.E.|D...G...|E.E.E...|E.E.E...|E.G.C..D|E.......|F.F.F..F|F.E.E.EE|G.G.F.D.|C.......'
DH='G..FE.D.|C.D.E.C.|DEFDE..D|C.b.C...|G..FE.D.|C.D.E.C.|DEFDE..D|C.b.C...|D..EF.D.|E..FG.D.|EfG.ABc.|B.A.G...|G..FE.D.|C.D.E.C.|AAAAG..F|E.D.C...'
GR='a.E.E.D.|C.b.a.g.|a.b.C.D.|E.....a.|a.E.E.D.|C.b.a.g.|a.b.C.D.|E.....E.|F.D.E.F.|G.A.E.D.|C.a.b.C.|D...C.D.|E...F.E.|E.D.C.b.|a...Cba.|D...C.D.|E.F.G.A.|E.D.C.b.|a.......|......a.'
SONG={'jingle':(JB,'CCCCFCDGCCCCFCGC'),'deck':(DH,'CCGCCCGCGCGGCCFC'),'godrest':(GR,'AAFEAAFEdCAdCEAdCEAA')}
def zig(want,y0,n,quiet):
    # choose the turns that follow the song best while keeping him inside the cave
    st={(y0,-1 if y0>150 else 1,0):(0,'')};S=51.2
    for h in range(n):
        nx={}
        for (y,d,g),(sc,p) in st.items():
            for tap in ([0,1] if h>=quiet else [0]):
                nd=-d if tap else d;ny=round(y+nd*S,1)
                if not 52<=ny<=256: continue
                gap=0 if tap else g+1
                v=sc+(want[h] if tap else 0)
                k=(ny,nd,min(gap,3))
                if k not in nx or nx[k][0]<v: nx[k]=(v,p+('d' if nd>0 else 'u'))
        st=nx
    (y,d,g),(sc,p)=max(st.items(),key=lambda q:q[1][0]);return p,y
def build(id,modes,fills,quiet):
    tune=''.join(SONG[id][0].split('|'));N=len(tune);out=[];y=214;cand=[]
    for i,m in enumerate(modes):
        a=i*32;t=[tune[(a+k)%N]!='.' for k in range(32)];f=(fills[i] or '........')*4
        on=[t[k] or f[k]=='x' for k in range(32)] if not (fills[i] or '').startswith('-') else [t[k] and (k%2==0) for k in range(32)]
        if m in'TB':
            w=[(2 if t[k] else 1 if on[k] else (-.4 if k%2==0 else -1.2)) for k in range(32)];p,y=zig(w,y,32,2);out.append([m,p]);continue
        c=['.']*32;last=-9;star=-9
        if m=='S':
            for k in range(32):
                if on[k] and k>=quiet: c[k]='t'
            taps=[k for k in range(32) if c[k]=='t'];lane=len(taps)%2;y=92 if lane else 214
            for p,q in zip(taps,taps[1:]+[34]):
                if q-p>=7 and p+3<31: cand.append((i,p+3))
                elif 4<=q-p and p+2<32: c[p+2]='-'
        else:
            k=quiet if quiet>2 else 0
            while k<32:
                if on[k]:
                    if k+1<32 and on[k+1] and k+4<=32:
                        c[k]='r';c[k+1]='o';e=k+1
                        while e+2<30 and on[e+2] and len([1 for z in c[k:e+3] if z=='o'])<3 and fills[i]: c[e+2]='o';e+=2
                        k=e+4;continue
                    if k<=30: c[k]='x'
                    k+=2;continue
                k+=1
            taps=[k for k in range(32) if c[k]in'xro'];y=214
            for p,q in zip(taps,taps[1:]+[32]):
                if c[p]=='x' and 4<=q-p<6 or c[p]=='o' and q-p>=7: cand.append((i,p+(2 if c[p]=='x' else 4)))
                elif q-p>=6 and c[p]=='x': c[p+4 if q-p>6 else p+3]='s'
        out.append([m,c])
    pick=[cand[round(j*(len(cand)-1)/2)] for j in range(3)] if len(cand)>2 else cand
    for i,k in pick: out[i][1][k]='g'
    for o in out: o[1]=''.join(o[1])
    m=3-len(pick) # short of bells: hide them in the band's intro and outro
    out[0][1]=('........g.......' if m>1 else '.'*16)+out[0][1];out[-1][1]+='......g.........' if m>0 else '.'*16
    print(id,'bells',pick);return out
L={}
L['jingle']=build('jingle','SVTSVBSV',['-','-','','','','x...x...','..x...x.','..x.....'],4)
L['deck']=build('deck','STVSBSVS',['','','','x...x..x','..x..x..','xx.xx.x.','x.......','x.xx..x.'],2)
L['godrest']=build('godrest','STVSBVSTVS',['','.....x..','','xx..x...','...x....','.....x..','xx.xx.x.','x..xx...','...x..x.','xx.xxxx.'],2)
json.dump(L,open('charts.json','w'))
def fmt(p): return ' '.join(p[k:k+8] for k in range(0,len(p),8))
def js(id): return 'chart:[\n'+',\n'.join(f" ['{m}','{fmt(p)}']" for m,p in L[id])+']'
s=open('engine_v9.js').read()
def r(a,b):
    global s
    assert a in s,a[:80]
    s=s.replace(a,b)
i=s.index("{id:'first'");j=s.index("// The tutorial. Third value")
s=s[:i]+f"""{{id:'jingle',name:'Jingle Bells',tag:'Hard',sky:'first',speed:320,key:0,gap:68,off:.62,{js('jingle')}}},
{{id:'deck',name:'Deck the Halls',tag:'Harder',sky:'chimney',speed:350,key:-2,gap:64,off:.58,{js('deck')}}},
{{id:'godrest',name:'God Rest Ye',tag:'Brutal',sky:'aurora',speed:390,key:0,gap:60,off:.56,{js('godrest')}}},
"""+s[j:]
r("{id:'school',name:'Flight School',tut:true,","{id:'school',name:'Flight School',tut:true,sky:'school',song:'jingle',")
r("'Two streams: tap to change'","'Two lines: tap to move between them'");r("'One stream: tap to dip, it pulls you back'","'One line: tap to leap, gravity does the rest'");r("'Tap the star to stay down longer'","'Tap the star to leap again'")
r("'ddd uu dd u d uuu dd',8,'No stream: tap to turn'","'uuu dd uu d u ddd uu dd',10,'No line: tap to turn'")
r("CRUISE=72","LINE=214")
r("// V swoop:  he cruises high, a tap dives and pulls him back up in exactly one beat","// V gravity: one line, a tap leaps and gravity brings him back to it in exactly one beat")
r("// He rides streams of light. Two streams: he changes stream. One: it pulls him back. None: he cannot level out.","// Santa stays on the lines. Two lines: he moves between them. One line: there is gravity. No line: he zigzags.")
r("x dive under a ball   X under two   r dive under a whole row   o star at the bottom (tap it)   s tower below, stay up   g bell below","x leap over a tower   r leap over a whole row   o star in the air (tap it)   s ball overhead, stay down   g bell above")
r("s.y1=CRUISE","s.y1=LINE");r("smooth(s.u/EASE)+s.off}","smooth(s.u/EASE)-s.off}")
r("ball=x=>l.o.push({x,y:CRUISE,s:1})","tower=x=>l.tw.push({x,n:3})")
r("tap='xXro'.includes(k);if(k=='x')ball(X+hb);if(k=='X'){ball(X+hb-14);ball(X+hb+14)}","tap='xro'.includes(k);if(k=='x')tower(X+hb);")
r("if(k=='s')l.tw.push({x:X,n:4});if(k=='g')l.p.push({x:X+hb,y:CRUISE+DIP+8})}","if(k=='s')l.o.push({x:X,y:LINE-66,s:1});if(k=='g')l.p.push({x:X+hb,y:LINE-DIP-8})}")
r("q+=30)ball(q);field=0","q+=36)tower(q);field=0")
i=s.index("if(t=='S'&&lane)l.err");j=s.index("}\n  l.w=n*hb");s=s[:i]+s[j:]
r("&&i>8)block","&&i>8&&l.tut)block")
# songs travel with the levels
r("const reset=()=>","const SONGS="+json.dumps({k:{'tune':v[0].replace('|',''),'harm':v[1]} for k,v in SONG.items()},separators=(',',':'))+";\nconst reset=()=>")
open('engine.js','w').write(s)
