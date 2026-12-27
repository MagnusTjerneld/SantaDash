let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]};
const R=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};
// ---------- parallax layers: each a seamless tile, stuck to the bottom ----------
const L=640,TAU=Math.PI*2;
const wave=(x,a)=>a.reduce((s,[amp,n,p])=>s+amp*Math.sin(x/L*TAU*n+p),0);
function mountains(){const[c,x]=mk(L,190);
  const pk=[[60,150,1],[190,105,1],[300,165,1],[430,120,1],[550,140,1]];
  for(let i=0;i<L;i++){let h=0,best=null;
    for(const p of pk)for(const o of[-L,0,L]){const d=i-p[0]-o,v=p[1]-Math.abs(d)*1.05;if(v>h){h=v;best=[p,d]}}
    h=Math.max(h,34);const top=Math.round(190-h+wave(i,[[2,23,0],[1.5,61,1]]));
    if(!best){R(x,'#b9b3a8',i,top,1,190);continue}
    const lit=best[1]+wave(top,[[5,40,0]])<0;
    R(x,lit?'#cfc9bd':'#a39d96',i,top,1,190-top);
    const cap=190-best[0][1]*.62+wave(i,[[5,29,0],[4,53,2]]);
    if(cap>top)R(x,lit?'#ffffff':'#ccd9ea',i,top,1,cap-top);
    if((i%7)<2)R(x,lit?'#c0baae':'#948f8a',i,Math.max(cap,top)+12+(i*13%40),1,10)}
  return c}
function clouds(n,cA,cB,s){const[c,x]=mk(L,170);
  for(let i=0;i<n;i++){const cx=i*L/n+rnd()*40,cy=30+rnd()*110,w=(26+rnd()*26)*s;
    for(const o of[-L,0,L])for(const[k,col]of[[2,cB],[0,cA]])for(const[dx,dy,r]of[[-.7,0,.32],[-.25,-.22,.45],[.25,-.12,.4],[.7,.02,.28]]){
      const rr=r*w*.8;for(let y=-rr;y<=Math.min(rr,4);y++){const q=Math.sqrt(rr*rr-y*y);R(x,col,cx+o+dx*w-q,cy+dy*w+y+k,Math.round(q*2),1)}}}
  return c}
function pine(x,cx,by,h,a,b,sn){for(let y=0;y<h;y++){const t=y/h,s=(t*4)%1,w=Math.round((.12+t*.3+s*.12)*h*.75);
    for(const o of[-L,0,L]){R(x,a,cx+o-w,by-h+y,w*2+1,1);R(x,b,cx+o+Math.round(w*.2),by-h+y,Math.round(w*.8)+1,1);
      if(sn&&s<.3&&t>.05)R(x,'#fff',cx+o-w,by-h+y,Math.round(w*.9)+1,1);if(y==0&&sn)R(x,'#fff',cx+o,by-h,1,2)}}
  for(const o of[-L,0,L])R(x,'#4a3340',cx+o-1,by,3,4)}
function hills(H,base,w,[hi,mid,lo],trees,th,ca,cb,sn){const[c,x]=mk(L,H),top=i=>Math.round(H-base-wave(i,w));
  for(let i=0;i<trees;i++){const cx=Math.round((i+rnd()*.8)*L/trees);pine(x,cx,top(cx)+2,th*(.7+rnd()*.6)|0,ca,cb,sn)}
  for(let i=0;i<L;i++){const t=top(i);R(x,mid,i,t,1,H);R(x,hi,i,t,1,3+(i%2));R(x,lo,i,t+22+Math.round(wave(i,[[4,9,1]])),1,H)}
  for(let i=0;i<70;i++){const a=rnd()*L|0;R(x,lo,a,top(a)+8+rnd()*12,3,1)}
  return c}
const STAR=['....#....','....#....','...###...','#########','.#######.','..#####..','..#####..','.###.###.','.#.....#.'];
