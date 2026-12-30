/*ENGINE*/
// ---------- rules: he is always flying, one button, everything timed in beats ----------
// Santa stays on the lines. Two lines: he moves between them. One line: there is gravity. No line: he zigzags.
// S switch: two altitudes, a tap sweeps him to the other one in half a beat
// V gravity: one line, a tap leaps and gravity brings him back to it in exactly one beat
// T / B zigzag: he comes in level, the tap in the wreath sends him off, then every tap flips between climbing and diving
const FIELD=312,STEP=1/120,BPM=150,COL=8,U=36,TB=60/BPM,DIP=100,V0=4*DIP/TB,GR=2*V0/TB,FV=205,OR=13,PR=26,LANE=[214,92],LINE=214,LT=22,EASE=24;
const HB={l:-18,r:18,t:-10,b:12};
// Charts: one letter per HALF beat, spaces ignored.
//  S  . rest   t tap (the altitude he leaves gets blocked)   - the other altitude is blocked, stay   g bell in the other altitude
//  V  . rest   x leap over a tower   X over a double   r leap over a whole row   o star in the air (tap it)   s ball overhead, stay down   g bell above
//  T B  u climb   d dive   (a tap in the wreath starts the first move, then one wherever the letter changes)
const LEVELS=[
{id:'jolly-1',sky:'workshop',song:'jolly',name:'Toy Workshop',tag:'Easy',speed:285,key:2,gap:82,off:.68,wide:.84,good:.12,chart:[
 ['S','........ ........ t....... t....... t.-.t.-. t.-.t...'],
 ['V','x.g.x... x...x... x...x... x.g.x...'],
 ['T','uuuudddd uuuudddd uuuudddd uuuudddd'],
 ['S','....t.-. t.-.t.-. t.t.t.-. t.-.t...'],
 ['V','x...x... x.x.x... x...x... x...x.g.'],
 ['S','t.-.t.-. t.t.t.-. t.-.t.-. t.t.t... t....... ........']]},
{id:'wences-1',sky:'castle',song:'wences',name:'Castle Gate',tag:'Medium',speed:300,key:-1,gap:76,off:.66,wide:.8,good:.092,chart:[
 ['S','........ ........ t.-.t.-. t.t.t.-. t.-.t.-. t.t.t...'],
 ['V','x.g.x... x.x.x... x...x... x.x.x...'],
 ['T','uuuudddd uuuudddd uudduuuu dddduuuu'],
 ['S','....t.-. t.t.t.-. t.t.t.t. t.-.t...'],
 ['V','ro..x.g. x...x... ro..x... x...x.g.'],
 ['S','t.-.t.-. t.t.t.t. t.t.t.-. t.t.t...'],
 ['B','uuuudddd uuuudddd uudduuuu dduudddd'],
 ['S','....t.-. t.t.t.t. t.t.t.-. t.t.t.t. t....... ........']]},
{id:'housetop-1',sky:'roofs',song:'housetop',name:'Rooftop Run',tag:'Medium',speed:310,key:1,gap:72,off:.65,wide:.78,good:.092,chart:[
 ['S','........ ........ t.t.t.-. t.-.t.-. t.t.t.-. t.-.t...'],
 ['V','x.x.x.g. ro..x... x...x... x.x.x...'],
 ['T','uuuudddd uudduuuu dddduuuu dddduuuu'],
 ['S','....t.t. t.t.t.-. ttt.t.-. t.t.t...'],
 ['V','x...x... ro..x.g. x.x.x... ro..x...'],
 ['S','t.t.t.-. ttt.t.-. t.t.t.-. t.-.t...'],
 ['B','uuuudddd uudduuuu dduudddd uuuudddd'],
 ['V','....x... x.x.x... ro..x... x...x.g.'],
 ['S','t.t.t.-. ttt.t.-. t.t.t.-. ttt.t... t....... ........']]},
{id:'first-3',sky:'first',song:'jingle',name:'First Flight',tag:'Hard',speed:320,key:0,gap:62,off:.62,chart:[
 ['S','........ ........ t.t.t.-. t.t.t.-. t.t.t.t. t.-.t...'],
 ['V','....x.g. x...x... x.x.x... x...x...'],
 ['T','uuuudddd uuuudddd uudduudd uuuudddd'],
 ['S','....t.t. t.t.t.-. ttt.t.-. t.t.t...'],
 ['V','x.g.x... ro..x... x.x.x... ro..x...'],
 ['S','t.t.t.-. t.ttt.-. t.t.t.-. ttt.ttt.'],
 ['B','uuuudddd uudduuuu dddduuuu dduudddd'],
 ['V','....x... x.x.x.x. ro..ro.. x...x.g.'],
 ['S','ttt.ttt. t.t.t.-. ttt.ttt. t.t.t... t....... ........']]},
{id:'chimney-4',sky:'chimney',song:'deck',name:'Present Rush',tag:'Harder',speed:350,key:-2,gap:58,off:.58,chart:[
 ['S','........ ........ t.t.t.t. t.t.t.t. ttttt.-. t.t.t...'],
 ['V','x.x.x.x. ro..x.x. x.x.x.g. ro..x...'],
 ['T','uuuudduu dduudduu dduudddd uudduudd'],
 ['S','....t.t. t.t.t.t. ttttt.-. t.t.t...'],
 ['V','ro..ro.. x.x.x.x. ro..ro.. x.g.x.g.'],
 ['S','ttt.ttt. t.t.t.t. ttttt.-. t.t.t...'],
 ['B','uuuudduu dudduduu dduudddd uduududd'],
 ['S','....ttt. t.t.t.t. ttttt.-. t.t.t... t....... ........']]},
{id:'aurora-4',sky:'aurora',song:'godrest',name:'Northern Lights',tag:'Brutal',speed:390,key:3,gap:58,off:.56,chart:[
 ['S','........ ........ t.t.t.t. t.t.t.t. t.t.t.t. t.-.t...'],
 ['V','x.x.x.x. ro..ro.. x.x.x.g. ro..x...'],
 ['T','uuuududd uduududd ududuudd uduududd'],
 ['S','....t.t. ttt.ttt. t.t.t.t. t.-.t...'],
 ['V','ro..ro.. x.x.ro.. ro..ro.. x.g.x...'],
 ['B','uuuududd uduududd uduudddd uduududd'],
 ['V','....x.x. ro..ro.. x.x.x.x. ro..x.g.'],
 ['S','t.t.t.t. ttttt.t. ttt.ttt. t.-.t...'],
 ['T','uuuududd ududuudd uduududd ududuudd'],
 ['S','....ttt. ttt.ttt. ttttt.t. t.t.t... t....... ........']]},
// The tutorial. Third value: half beat where the guide stops and the move is repeated without it. Fourth: the caption.
{id:'school',name:'Flight School',tut:true,sky:'school',song:'jingle',speed:285,key:0,tint:null,gap:78,off:.68,chart:[
 ['S','........ ........ t....... t....... t...t... ........ t...t... t.t.....',48,'Two lines: tap to move between them'],
 ['V','........ x....... x...x... ........ x...x... x.x.....',32,'One line: tap to leap, gravity does the rest'],
 ['V','........ ro...... ro...... ........ ro...... ro..ro..',32,'Tap the star to leap again'],
 ['T','uuuudddd uudduudd uuuudddd uudduudd',16,'No line: tap to turn'],
 ['S','........ t...t... t.-.t... ....g... ....t.t. ........',0,'On your own. Bells are extra']]}];
// The carols: one letter per 1/8 in the tune, one chord per beat in the harmony (small letters are minor chords there).
// Every tune note belongs to its chord or passes between two that do. Both start after a two-bar count-in, home chord then the chord that leads back; pickup is the note on its last beat.
const SONGS={
 jolly:{title:'Jolly Old Saint Nicholas',intro:'CCCCGGGG',tune:'E.E.E.E.D.D.D...C.C.C.C.E.......a.a.a.a.g.g.C...D.C.D.E.D.......E.E.E.E.D.D.D...C.C.C.C.E.......a.a.a.a.g.g.C...D.C.D.E.C.......',
  harm:'CCCCGGGGaaaaeeeeFFFFCCCCddGGGGGGCCCCGGGGaaaaeeeeFFFFCCCCddGGCCCC'},
 wences:{title:'Good King Wenceslas',intro:'CCCCGGGG',tune:'C.C.C.D.C.C.g...a.g.a.b.C...C...C.C.C.D.C.C.g...a.g.a.b.C...C...G.F.E.D.E.D.C...a.g.a.b.C...C...g.g.a.b.C.C.D...G.F.E.D.C.F.C...',
  harm:'CCCGCCCCFCFGCCFCCCCGCCCCFCFGCCFCCFCGCGaaFCFGCCFCCCFGaaGGCFCGaFCC'},
 housetop:{title:'Up on the Housetop',intro:'CCCCGGGG',tune:'G.GAG.E.C.E.G...A.A.G.E.D.G.G...G.GAG.EDC.E.G...A.AAGGE.D.G.C...F.F.A...G.GGE...D.F.F...E.GGC.E.G.GAG.E.F.G.A...G.GAG.EED.G.C...',
  harm:'CCCCCCCCFFCCGGGGCCCCCCCCFFCCGGCCFFFFCCCCddGGCCCCCCCCFCFFCCCCGGCC'},
 jingle:{title:'Jingle Bells',intro:'CCCCGGGG',tune:'E.E.E...E.E.E...E.G.C..DE.......F.F.F..FF.E.E.EEE.D.D.E.D...G...E.E.E...E.E.E...E.G.C..DE.......F.F.F..FF.E.E.EEG.G.F.D.C.......',
  harm:'CCCCCCCCFFFFCCCCddddGGGGCCCCGGGGCCCCCCCCFFFFCCCCGGGGCCCCCCCCCCCC'},
 deck:{title:'Deck the Halls',intro:'CCCCGGGG',tune:'G..FE.D.C.D.E.C.DEFDE..DC.b.C...G..FE.D.C.D.E.C.DEFDE..DC.b.C...D..EF.D.E..FG.D.EfG.ABc.B.A.G...G..FE.D.C.D.E.C.AAAAG..FE.D.C...',
  harm:'CCCGadCCGGCCCGCCCCCGadCCGGCCCGCCGGGGCCCGCGaDGDGGCCCGadCCFFCCCGCC'},
 godrest:{title:'God Rest Ye Merry',intro:'aaaaEEEE',pickup:'a',tune:'a.E.E.D.C.b.a.g.a.b.C.D.E.....a.a.E.E.D.C.b.a.g.a.b.C.D.E.....E.F.D.E.F.G.A.E.D.C.a.b.C.D...C.D.E...F.E.E.D.C.b.a...Cba.D...C.D.E.F.G.A.E.D.C.b.a.............a.',
  harm:'aaadCGaGFGadEEEaaaadCGaGFGadEEEEddCFCFCGaFGCGGaGCCFCaGFEaaaaddaGCdCFaGFEaaaaaaaa'}};
const GOOD=.085,goodOf=l=>l.good||GOOD; // seconds: a tap this close to the beat is Good, and a Good tap can never crash him. The gentle levels allow more
const reset=()=>({x:0,y:LANE[0],mode:'S',lane:0,y0:LANE[0],y1:LANE[0],u:99,off:0,v:0,dir:-1,sec:0,ring:-1,buf:0,act:'',np:0,on:false,lead:0,err:0});
const smooth=f=>f>=1?1:f*f*(3-2*f);
// one 1/120 s step; returns true when he crashes. s.act tells the page what the tap did
// Follow the perfect flight: after a tap within GOOD he starts his move at once and eases into the timing the level was built for.
const FIELDS=['lane','y0','y1','u','off','v','dir','ring'];
const letGo=(l,s)=>{const r=l.ref[Math.max(0,Math.min(l.ref.length-1,l.at[s.np]??1e9,Math.round(s.x/l.speed/STEP)+Math.round(s.lead)))];for(const f of FIELDS)s[f]=r[f];s.on=false;s.buf=0};
function catchTap(l,s){const i=Math.round(s.x/l.speed/STEP);let j=-1,b=goodOf(l)/STEP+.01;for(let k=s.np;k<l.at.length&&l.at[k]<=i+b;k++)if(Math.abs(l.at[k]-i)<b){b=Math.abs(l.at[k]-i);j=k}
  if(j<0)return false;const r=l.ref[l.at[j]];if(!s.on&&s.mode==r.mode&&(s.mode=='S'&&s.lane!=r.lane||s.mode=='Z'&&s.dir!=r.dir))return false;
  s.on=true;s.lead=l.at[j]-i;s.err=s.y-r.y;s.np=j+1;s.act=l.kind[j];return true}
function step1(l,s,tap){const caught=tap&&l.ref&&catchTap(l,s),did=caught?s.act:'';if(caught)tap=false;else if(tap&&s.on)letGo(l,s);
  s.x+=l.speed*STEP;s.act=did;if(l.ref)while(s.np<l.at.length&&l.at[s.np]<s.x/l.speed/STEP-goodOf(l)/STEP-1)s.np++;
  while(l.secs[s.sec+1]&&s.x>=l.secs[s.sec+1].x){const q=l.secs[++s.sec];if(!did)s.act='portal';s.mode=q.m;s.y0=s.y;s.u=0;s.off=s.v=0;s.buf=0;
    if(q.m=='S'){s.lane=0;s.y1=LANE[0]}if(q.m!='Z'&&Math.abs(s.y-LANE[0])<3){s.y=s.y0=LANE[0];s.u=99}if(q.m=='V')s.y1=LINE;if(q.m=='Z')s.dir=0}
  if(s.on){s.lead-=Math.sign(s.lead)*Math.min(Math.abs(s.lead),.5);s.err*=.86;const k=Math.round(s.x/l.speed/STEP)+Math.round(s.lead);
    if(k>(l.at[s.np]??1e9)||k>=l.ref.length)letGo(l,s);else s.y=l.ref[Math.max(0,k)].y+s.err}
  if(s.on);else if(s.mode=='Z'){if(tap){s.dir=s.dir?-s.dir:l.secs[s.sec].dir;s.act='flip'}s.y=Math.max(-HB.t,Math.min(FIELD-HB.b,s.y+s.dir*FV*STEP))}
  else if(s.mode=='S'){
    if(s.u>=LT&&(tap||s.buf>0)){s.lane^=1;s.y0=s.y;s.y1=LANE[s.lane];s.u=0;s.buf=0;s.act='switch'}else if(tap)s.buf=13; // a tap just before he arrives still counts
    s.buf--;if(s.u<LT){s.u++;s.y=s.y0+(s.y1-s.y0)*smooth(s.u/LT)}}
  else{const i=tap?l.rings.findIndex((r,j)=>j>s.ring&&Math.abs(r.x-s.x)<38&&Math.abs(r.y-s.y)<46):-1;
    if(i>=0){s.ring=i;s.v=V0;s.act='star'}else if(s.off<=0&&(tap||s.buf>0)){s.v=V0;s.buf=0;s.act='swoop'}else if(tap)s.buf=13;
    s.buf--;if(s.v||s.off>0){s.v-=GR*STEP;s.off+=s.v*STEP;if(s.off<=0)s.off=s.v=0}
    s.u++;s.y=s.y0+(s.y1-s.y0)*smooth(s.u/EASE)-s.off}
  const L=s.x+HB.l,R=s.x+HB.r,T=s.y+HB.t,D=s.y+HB.b;
  if(s.mode=='Z')for(let k=Math.floor(L/COL);k<=Math.floor(R/COL);k++){const c=l.cols.get(k);if(c&&(T<c[0]||D>c[1])){s.hit={what:c[2]?'the garland':'the cave wall',x:k*COL+COL/2,y:T<c[0]?c[0]:c[1],r:16};return true}}
  for(const q of l.tw){const y=FIELD-q.n*U;if(q.x+14>L&&q.x-14<R&&D>y||q.x+6>L&&q.x-6<R&&D>y-24){s.hit={what:'the presents',x:q.x,y:y-4,r:30};return true}}
  for(const o of l.o){const dx=o.x-Math.max(L,Math.min(o.x,R)),dy=o.y-Math.max(T,Math.min(o.y,D));if(dx*dx+dy*dy<OR*OR){s.hit={what:'a ball',x:o.x,y:o.y,r:22};return true}}
  return false}
const grab=(p,s)=>{const dx=p.x-Math.max(s.x+HB.l,Math.min(p.x,s.x+HB.r)),dy=p.y-Math.max(s.y+HB.t,Math.min(p.y,s.y+HB.b));return dx*dx+dy*dy<PR*PR};
// A perfect player flies each chart once, and the level is built around that flight. So every level is on the beat and can be beaten.
function compile(l){const b=l.ppb=l.speed*TB,hb=b/2;Object.assign(l,{tw:[],rings:[],o:[],cols:new Map(),secs:[],cps:[],press:[],pressY:[],path:[],p:[],err:[]});
  const s=reset(),ref=[{...s}],at=[],kind=[];l.ref=null;let n=0,field=0;
  // wreaths first. Between the line moves they stand a little before the bar, so a tap just ahead of the one counts in the new section
  {let h=0,was='';for(const[t,str,guide=0,cap='']of l.chart){const c=str.replace(/\s/g,''),zig=t=='T'||t=='B',lead=h&&was=='line'?14*STEP*l.speed:0;
    l.secs.push({x:h*hb-lead,hb:h,m:zig?'Z':t,t,y:0,dir:c[0]=='d'?1:-1,cap,guide:(h+guide)*hb});h+=c.length+c.length%2;was=zig?'zig':'line'}}
  const block=(x,lane)=>lane?l.o.push({x,y:LANE[1],s:1}):l.tw.push({x,n:3}),tower=(x,n=3)=>l.tw.push({x,n});
  for(const[t,str,guide=0,cap='']of l.chart){let c=str.replace(/\s/g,'');const zig=t=='T'||t=='B';if(c.length%2)c+=zig?c.at(-1):'.';
    l.secs.find(q=>q.hb==n).y=s.y;l.cps.push(n*hb);if(guide&&!zig)l.cps.push((n+guide-7)*hb);let prev=c[0],lane=0;
    [...c].forEach((k,i)=>{const X=n*hb;let tap=false;
      if(zig){tap=!i||k!=prev;prev=k}
      else if(t=='S'){if(k=='t'){tap=true;if(!(l.wide&&c[i+2]=='-'))block(X+b*(c[i+1]=='t'?Math.min(l.off,.56):l.wide&&c[i+2]!='t'?l.wide:l.off),lane);lane^=1;if(c[i-1]!='t'&&c[i-2]!='t'&&i>8)block(X-b*.62,lane)}
        if(k=='-')block(X,lane^1);if(k=='g')l.p.push({x:X,y:LANE[lane^1]})}
      else{tap='xXro'.includes(k);if(k=='x')tower(X+b*.6);if(k=='X'){tower(X+hb-10);tower(X+hb+26,2)}
        if(k=='r')field=X+b*.6;if(k=='o')l.rings.push({x:X,y:s.y});if(k=='s')l.o.push({x:X,y:LINE-66,s:1});if(k=='g')l.p.push({x:X+hb,y:LINE-DIP-8})}
      if(tap){at.push(n*24);kind.push(zig?'flip':t=='S'?'switch':k=='o'?'star':'swoop');l.press.push(X);l.pressY.push(s.y);if(t=='V'&&k!='o'&&s.off>0||t=='S'&&s.u<LT)l.err.push('busy at '+n/2+' '+c.slice(Math.max(0,i-12),i+1))}
      for(let j=0;j<24;j++){if(step1(l,s,tap&&j==0))l.err.push('dead at beat '+(n/2+j/48).toFixed(2)+' '+t+' '+c.slice(Math.max(0,i-12),i+1));
        ref.push({...s});if(j%6==0)l.path.push({x:s.x,y:s.y});
        if(field&&s.mode=='V'&&s.off<=0&&s.x>field+12){for(let q=field;q<=s.x-b*.4;q+=36)tower(q);field=0}
        if(zig){const y=s.y,g=l.gap,mouth=30*Math.max(0,1-(i*24+j)/60)**1.5; /* the entrance is a funnel */if(y<44||y>266)l.err.push('path at '+Math.round(y)+' in '+c.slice(0,i+1));
          const kx=Math.floor(s.x/COL);if(!l.cols.has(kx))l.cols.set(kx,t=='B'?[14,FIELD-14,1]:[Math.round(y-g-mouth),Math.min(FIELD,Math.round(y+g+mouth))]);
          if(t=='B'&&i>1&&j==12)for(const d of[-1,1]){const oy=y+d*(g+OR+4);if(oy>20&&oy<FIELD-20)l.o.push({x:s.x,y:oy})}}}
      n++});}
  Object.assign(l,{ref,at,kind});l.w=n*hb;l.beats=n/2}
LEVELS.forEach(compile);
/*END*/
