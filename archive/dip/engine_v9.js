/*ENGINE*/
// ---------- rules: he is always flying, one button, everything timed in beats ----------
// He rides streams of light. Two streams: he changes stream. One: it pulls him back. None: he cannot level out.
// S switch: two altitudes, a tap sweeps him to the other one in half a beat
// V swoop:  he cruises high, a tap dives and pulls him back up in exactly one beat
// T / B zigzag: he climbs or dives at a fixed angle, a tap flips the direction
const FIELD=312,STEP=1/120,BPM=150,COL=8,U=36,TB=60/BPM,DIP=100,V0=4*DIP/TB,GR=2*V0/TB,FV=256,OR=13,PR=26,LANE=[214,92],CRUISE=72,LT=22,EASE=24;
const HB={l:-18,r:18,t:-10,b:12};
// Charts: one letter per HALF beat, spaces ignored.
//  S  . rest   t tap (the altitude he leaves gets blocked)   - the other altitude is blocked, stay   g bell in the other altitude
//  V  . rest   x dive under a ball   X under two   r dive under a whole row   o star at the bottom (tap it)   s tower below, stay up   g bell below
//  T B  u climb   d dive   (a tap falls wherever the letter changes)
const LEVELS=[
{id:'first',name:'First Flight',tag:'Hard',speed:320,key:0,tint:null,gap:68,off:.62,chart:[
 ['S','........ t...t... t...t... t.-.t.-. t.t..... t.t.t.t. ....'],
 ['T','uu d uu dd u dd uuu dd uu ddd'],
 ['V','........ x...x... x...x... x.x..... s...x... ..g..... ro...... x.x.x... ....'],
 ['S','........ t.t..... tt...... tt..tt.. t.-.t.-. ....g... ....t.t. t.t.....'],
 ['B','uu d u dd uu d uu ddd u d'],
 ['V','........ x.x.x... ro.o.... x.x..... x...s... ..g..... x.x.x... ....'],
 ['S','........ t.t.t.t. t.tt.t.. tt.tt.t. t.......']]},
{id:'chimney',name:'Present Rush',tag:'Harder',speed:350,key:-2,tint:['#ff7a4a',.3],gap:64,off:.58,chart:[
 ['S','........ t.t.t.t. tt..tt.. t.-.t.-. t.tt.t.. ....g... ....t.t. tt.tt.t. t...'],
 ['T','uu d u d uu d u dd uu ddd uuu d u ddd'],
 ['V','........ x.x.x... X...x... ro.o.... x.X..... s...x.x. ro...... X...X... ....'],
 ['S','........ tt.t.t.. tt.tttt. t.-.t.-. tt.tt.tt .t.t.... tttt.... ....'],
 ['B','uuu d u dd uu d u d u ddd uu d u dd'],
 ['V','........ X.x.X... ro.o.o.. ..x.x... ..g..... s...X.x. ro.o.... x... ....'],
 ['S','........ t.tt.tt. t.t.tt.t .tttt.t. t.g..... t.t.t... t.......']]},
{id:'aurora',name:'Northern Lights',tag:'Brutal',speed:390,key:3,tint:['#1a1658',.62],gap:60,off:.56,chart:[
 ['S','........ t.tt.t.. tt.tt.tt .t.tttt. t.-.tt.. ....g... ....tttt .t.tt.t. ....'],
 ['T','uuu d u d u dd uu d u ddd uuu dd u d u dd'],
 ['V','........ X.x.X... x.X.x.X. ro.o.o.. ..X.X... s...X.X. ..g..... ro.o.... X.x.X...'],
 ['S','........ tttttt.. t.tt.tt. t.tttt.t t.-.t... tt.tt.t. t.t.t.tt .t...... ....'],
 ['B','uu d u d uu d u dd u d uu ddd uuu d u d u ddd'],
 ['V','........ X.X.X.x. ro.o.o.o .....X.. s...X.x. X.x.X... ..g..... X.X.X... ....'],
 ['S','........ tt.tt.t. tttt.t.t .tttttt. t.tt.tt. tt.tt.tt tt......']]},
// The tutorial. Third value: half beat where the guide stops and the move is repeated without it. Fourth: the caption.
{id:'school',name:'Flight School',tut:true,speed:285,key:0,tint:null,gap:78,off:.68,chart:[
 ['S','........ t....... t....... t...t... ........ t...t... t.t.....',40,'Two streams: tap to change'],
 ['V','........ x....... x...x... ........ x...x... x.x.....',32,'One stream: tap to dip, it pulls you back'],
 ['V','........ ro...... ro...... ........ ro...... ro.o....',32,'Tap the star to stay down longer'],
 ['T','ddd uu dd u d uuu dd',8,'No stream: tap to turn'],
 ['S','........ t...t... t.-.t... ....g... ....t.t. ........',0,'On your own. Bells are extra']]}];
const reset=()=>({x:0,y:LANE[0],mode:'S',lane:0,y0:LANE[0],y1:LANE[0],u:99,off:0,v:0,dir:-1,sec:0,ring:-1,buf:0,act:''});
const smooth=f=>f>=1?1:f*f*(3-2*f);
// one 1/120 s step; returns true when he crashes. s.act tells the page what the tap did
function step1(l,s,tap){s.x+=l.speed*STEP;s.act='';
  while(l.secs[s.sec+1]&&s.x>=l.secs[s.sec+1].x){const q=l.secs[++s.sec];s.act='portal';s.mode=q.m;s.y0=s.y;s.u=0;s.off=s.v=0;s.buf=0;
    if(q.m=='S'){s.lane=0;s.y1=LANE[0]}if(q.m=='V')s.y1=CRUISE;if(q.m=='Z')s.dir=q.dir}
  if(s.mode=='Z'){if(tap){s.dir*=-1;s.act='flip'}s.y=Math.max(-HB.t,Math.min(FIELD-HB.b,s.y+s.dir*FV*STEP))}
  else if(s.mode=='S'){
    if(s.u>=LT&&(tap||s.buf>0)){s.lane^=1;s.y0=s.y;s.y1=LANE[s.lane];s.u=0;s.buf=0;s.act='switch'}else if(tap)s.buf=13; // a tap just before he arrives still counts
    s.buf--;if(s.u<LT){s.u++;s.y=s.y0+(s.y1-s.y0)*smooth(s.u/LT)}}
  else{const i=tap?l.rings.findIndex((r,j)=>j>s.ring&&Math.abs(r.x-s.x)<38&&Math.abs(r.y-s.y)<46):-1;
    if(i>=0){s.ring=i;s.v=V0;s.act='star'}else if(s.off<=0&&(tap||s.buf>0)){s.v=V0;s.buf=0;s.act='swoop'}else if(tap)s.buf=13;
    s.buf--;if(s.v||s.off>0){s.v-=GR*STEP;s.off+=s.v*STEP;if(s.off<=0)s.off=s.v=0}
    s.u++;s.y=s.y0+(s.y1-s.y0)*smooth(s.u/EASE)+s.off}
  const L=s.x+HB.l,R=s.x+HB.r,T=s.y+HB.t,D=s.y+HB.b;
  if(s.mode=='Z')for(let k=Math.floor(L/COL);k<=Math.floor(R/COL);k++){const c=l.cols.get(k);if(c&&(T<c[0]||D>c[1]))return true}
  for(const q of l.tw){const y=FIELD-q.n*U;if(q.x+17>L&&q.x-17<R&&D>y||q.x+6>L&&q.x-6<R&&D>y-24)return true}
  for(const o of l.o){const dx=o.x-Math.max(L,Math.min(o.x,R)),dy=o.y-Math.max(T,Math.min(o.y,D));if(dx*dx+dy*dy<OR*OR)return true}
  return false}
const grab=(p,s)=>{const dx=p.x-Math.max(s.x+HB.l,Math.min(p.x,s.x+HB.r)),dy=p.y-Math.max(s.y+HB.t,Math.min(p.y,s.y+HB.b));return dx*dx+dy*dy<PR*PR};
// A perfect player flies each chart once, and the level is built around that flight. So every level is on the beat and can be beaten.
function compile(l){const b=l.ppb=l.speed*TB,hb=b/2;Object.assign(l,{tw:[],rings:[],o:[],cols:new Map(),secs:[],cps:[],press:[],pressY:[],path:[],p:[],err:[]});
  const s=reset();let n=0,field=0;
  const block=(x,lane)=>lane?l.o.push({x,y:LANE[1],s:1}):l.tw.push({x,n:3}),ball=x=>l.o.push({x,y:CRUISE,s:1});
  for(const[t,str,guide=0,cap='']of l.chart){let c=str.replace(/\s/g,'');const zig=t=='T'||t=='B';if(c.length%2)c+=zig?c.at(-1):'.';
    l.secs.push({x:n*hb,m:zig?'Z':t,t,y:s.y,dir:c[0]=='d'?1:-1,cap,guide:(n+guide)*hb});l.cps.push(n*hb);if(guide&&!zig)l.cps.push((n+guide-7)*hb);let prev=c[0],lane=0;
    [...c].forEach((k,i)=>{const X=n*hb;let tap=false;
      if(zig){tap=k!=prev;prev=k}
      else if(t=='S'){if(k=='t'){tap=true;block(X+b*(c[i+1]=='t'?Math.min(l.off,.5):l.off),lane);lane^=1;if(c[i-1]!='t'&&c[i-2]!='t'&&i>8)block(X-b*.62,lane)}
        if(k=='-')block(X,lane^1);if(k=='g')l.p.push({x:X,y:LANE[lane^1]})}
      else{tap='xXro'.includes(k);if(k=='x')ball(X+hb);if(k=='X'){ball(X+hb-14);ball(X+hb+14)}
        if(k=='r')field=X+b*.42;if(k=='o')l.rings.push({x:X,y:s.y});if(k=='s')l.tw.push({x:X,n:4});if(k=='g')l.p.push({x:X+hb,y:CRUISE+DIP+8})}
      if(tap){l.press.push(X);l.pressY.push(s.y);if(t=='V'&&k!='o'&&s.off>0||t=='S'&&s.u<LT)l.err.push('busy at '+n/2+' '+c.slice(Math.max(0,i-12),i+1))}
      for(let j=0;j<24;j++){if(step1(l,s,tap&&j==0))l.err.push('dead at beat '+(n/2+j/48).toFixed(2)+' '+t+' '+c.slice(Math.max(0,i-12),i+1));
        if(j%6==0)l.path.push({x:s.x,y:s.y});
        if(field&&s.mode=='V'&&s.off<=0&&s.x>field+12){for(let q=field;q<=s.x-b*.4;q+=30)ball(q);field=0}
        if(zig){const y=s.y,g=l.gap;if(y<44||y>266)l.err.push('path at '+Math.round(y)+' in '+c.slice(0,i+1));
          const kx=Math.floor(s.x/COL);if(!l.cols.has(kx))l.cols.set(kx,t=='B'?[14,FIELD-14,1]:i<2?[Math.max(0,y-g-30),FIELD]:[Math.round(y-g),Math.round(y+g)]);
          if(t=='B'&&i>1&&j==12)for(const d of[-1,1]){const oy=y+d*(g+OR+4);if(oy>20&&oy<FIELD-20)l.o.push({x:s.x,y:oy})}}}
      n++});if(t=='S'&&lane)l.err.push('switch section ends high: '+str.slice(0,20))}
  l.w=n*hb;l.beats=n/2}
LEVELS.forEach(compile);
/*END*/
