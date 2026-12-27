/*ENGINE*/
// ---------- rules: one button, everything timed in beats ----------
// Dash: tap = a jump that lasts exactly one beat. Flight: tap = switch between climbing and diving.
const FIELD=312,STEP=1/120,BPM=150,COL=8,U=36,JH=95,TB=60/BPM,V0=4*JH/TB,GR=2*V0/TB,FV=256,OR=13,PR=24;
const BOX={dash:{l:-28,r:24,t:-14,b:26},fly:{l:-18,r:18,t:-10,b:12}};
// Charts: one letter per HALF beat, spaces ignored.
//  D  . rest   x jump one spike   X jump two   w jump a block   u / U land one / two blocks higher   n / N drop one block / to the ground
//     r jump that starts a spike field   o star in mid air (tap it)   p launch pad   s low icicle, do not jump   g gift above (optional jump)
//  T  tunnel flight, B bauble flight:  u climb   d dive   (a tap falls wherever the letter changes)
const LEVELS=[
{id:'first',name:'First Flight',tag:'Hard',speed:320,key:0,tint:null,gap:68,hint:true,chart:[
 ['D','........ ....x... x...x... x...u... x...n... x.x..... ro...... u...u... x...N... x.x.x... ..g..... ....'],
 ['T','uuu dd uuu dd u dd uuu ddd uu d uu dd uu ddd'],
 ['D','........ p....... x.x..... w...w... s...x... g....... ro.o.... x.x..... u...x... U...x... N... x...x.x.....'],
 ['B','uuu dd uuu ddd uuu dd u dd uuu ddd'],
 ['D','........ x.x.x... g....... ro.o.o.. ..x.x... x.......']]},
{id:'chimney',name:'Present Rush',tag:'Harder',speed:350,key:-2,tint:['#ff7a4a',.3],gap:64,chart:[
 ['D','........ x...x.x. x...X... u.x.u.x. N...x.x. x.x..... g....... ro.o.... X...X... p....... x.x.x... s...x...'],
 ['T','uuu dd u d uuu d u ddd uu d u d uu ddd uu d'],
 ['D','........ w.w.w... u...U... x.x.n... x...N... x.X..... g....... ro.o.o.o .....X.. x.x..... p...... x.x..... s...X...'],
 ['B','uuu d u dd uuu dd u d uu ddd uu d'],
 ['D','........ X...x.x. x...ro.o .....x.x g....... u.u.x... N...x.x. X...X... x.......']]},
{id:'aurora',name:'Northern Lights',tag:'Brutal',speed:390,key:3,tint:['#1a1658',.62],gap:62,chart:[
 ['D','........ x.x.X... x.x.x.X. u.x.X... U...x.x. N...X.X. g....... ro.o.o.. ..X.x.X. p...... X.x.X... s...X.X.'],
 ['T','uu d uu d u dd uuu d u dd u d uu ddd u d u d uuu dd u d u dd u'],
 ['D','........ X.X.x... w.X.w... u.u.X... x.n.n... X.X..... g....... ro.o.o.o .....X.X ..x.p... ..x.X... s...U... X.X.N... X.x.X.x.....'],
 ['B','uuu d u dd u d uuu d u dd u d uu ddd u d u d u'],
 ['D','........ X.X.X... ro.o.... x.X.x.X. g....... U.x.X... N...ro.o .o......x.X.X.X. x.......']]}];
const reset=()=>({x:0,y:FIELD-26,vy:0,mode:'dash',dir:-1,ground:true,sec:0,ring:-1,pad:-1,buf:0});
const roof=(l,a,b)=>{let h=0;const q=l.segs;for(let i=q.length;i--;){if(q[i].x>=b)continue;h=Math.max(h,q[i].h);if(q[i].x<=a)break}return h};
// one 1/120 s step; returns true when he crashes. s.act tells the page what the tap did
function step1(l,s,tap,held){s.x+=l.speed*STEP;s.act='';
  while(l.secs[s.sec+1]&&s.x>=l.secs[s.sec+1].x){const q=l.secs[++s.sec];if(q.m!=s.mode)s.vy=s.dir*FV*.5;if(q.m=='fly')s.dir=-1;s.mode=q.m;s.ground=false;s.act='portal'}
  const B=BOX[s.mode];
  if(s.mode=='fly'){if(tap){s.dir*=-1;s.act='flip'}s.y=Math.max(-B.t,Math.min(FIELD-B.b,s.y+s.dir*FV*STEP));
    for(let k=Math.floor((s.x+B.l)/COL);k<=Math.floor((s.x+B.r)/COL);k++){const c=l.cols.get(k);if(c&&(s.y+B.t<c[0]||s.y+B.b>c[1]))return true}
  }else{
    const i=tap?l.rings.findIndex((r,j)=>j>s.ring&&Math.abs(r.x-s.x)<38&&Math.abs(r.y-s.y)<46):-1;
    if(i>=0){s.ring=i;s.vy=-V0;s.ground=false;s.act='ring'}
    else if(s.ground&&(tap||held||s.buf>0)){s.buf=0;s.vy=-V0;s.ground=false;s.act='jump'}
    else if(tap)s.buf=13; // a tap just before landing still counts
    s.buf--;
    const p=l.pads.findIndex((q,j)=>j>s.pad&&s.x>=q.x&&s.x<q.x+24);if(p>=0&&s.y+B.b>FIELD-l.pads[p].h-8){s.pad=p;s.vy=-V0*1.5;s.act='pad'}
    s.vy+=GR*STEP;s.y+=s.vy*STEP;const f=FIELD-roof(l,s.x+B.l,s.x+B.r),b=s.y+B.b;
    if(b>f+14)return true;
    if(s.vy>=0&&b>=f){s.y=f-B.b;s.vy=0;s.ground=true}else s.ground=false}
  const L=s.x+B.l,R=s.x+B.r,T=s.y+B.t,D=s.y+B.b;
  for(const q of l.spk)if(q.x+7>L&&q.x-7<R&&D>FIELD-q.h-24&&T<FIELD-q.h)return true;
  for(const q of l.hang)if(q.x+8>L&&q.x-8<R&&T<q.y)return true;
  for(const o of l.o){const dx=o.x-Math.max(L,Math.min(o.x,R)),dy=o.y-Math.max(T,Math.min(o.y,D));if(dx*dx+dy*dy<OR*OR)return true}
  return false}
const grab=(p,s)=>{const B=BOX[s.mode],dx=p.x-Math.max(s.x+B.l,Math.min(p.x,s.x+B.r)),dy=p.y-Math.max(s.y+B.t,Math.min(p.y,s.y+B.b));return dx*dx+dy*dy<PR*PR};
// A perfect player flies each chart once, and the level is built around that flight. So every level is on the beat and can be beaten.
function compile(l){const b=l.ppb=l.speed*TB,hb=b/2;Object.assign(l,{segs:[{x:-1e4,h:0}],spk:[],hang:[],rings:[],pads:[],o:[],cols:new Map(),secs:[],press:[],p:[],err:[]});
  const s=reset();let n=0,h=0,field=0;
  for(const[t,str]of l.chart){let c=str.replace(/\s/g,'');if(c.length%2)c+=t=='D'?'.':c.at(-1);const fly=t!='D',X0=n*hb;l.secs.push({x:X0,m:fly?'fly':'dash',t});if(fly&&h){h=0;l.segs.push({x:X0,h})}
    let prev='u';
    [...c].forEach((k,i)=>{const X=n*hb;let tap=false;
      if(fly){tap=k!=prev;prev=k}
      else{tap='xXwuUro'.includes(k);
        if(k=='x')l.spk.push({x:X+hb,h});if(k=='X')l.spk.push({x:X+hb-14,h},{x:X+hb+14,h});
        if(k=='w')l.segs.push({x:X+hb-18,h:h+U},{x:X+hb+18,h});
        if(k=='u')l.segs.push({x:X+b*.55,h:h+=U});if(k=='U')l.segs.push({x:X+b*.5,h:h+=2*U});
        if(k=='n')l.segs.push({x:X+16,h:h-=U});if(k=='N')l.segs.push({x:X+16,h:h=0});
        if(k=='r'||k=='p')field=X+b*.42;if(k=='p')l.pads.push({x:X,h});if(k=='o')l.rings.push({x:X,y:s.y});
        if(k=='s')l.hang.push({x:X,y:FIELD-h-62});if(k=='g')l.p.push({x:X+hb,y:FIELD-h-26-JH-6})}
      if(tap){l.press.push(X);if(!fly&&k!='o'&&!s.ground)l.err.push('not grounded at '+n/2+' '+c.slice(Math.max(0,i-12),i+1))}
      for(let j=0;j<24;j++){if(step1(l,s,tap&&j==0,false)){l.err.push('dead at beat '+(n/2+j/48).toFixed(2)+' '+k)}
        if(field&&s.ground&&s.x>field+12){for(let q=field;q<=s.x-b*.4;q+=28)l.spk.push({x:q,h});field=0}
        if(fly){const y=s.y,g=l.gap;if(i>2&&i<c.length-2&&(y<44||y>262))l.err.push('path at '+Math.round(y)+' in '+c.slice(0,i+1));const kx=Math.floor(s.x/COL);if(!l.cols.has(kx))l.cols.set(kx,t=='B'?[14,i<3?FIELD:FIELD-14]:i<2?[Math.max(0,y-g-30),FIELD]:[Math.round(y-g),Math.round(y+g)]);
          if(t=='B'&&i>1&&j==12)for(const d of[-1,1]){const oy=y+d*(g+OR+4);if(oy>20&&oy<FIELD-20)l.o.push({x:s.x,y:oy})}}}
      n++})}
  l.w=n*hb;for(const q of l.secs)if(Math.round(q.x/hb)%2)l.err.push('section off the beat at '+q.x/b);l.beats=n/2}
LEVELS.forEach(compile);
/*END*/
