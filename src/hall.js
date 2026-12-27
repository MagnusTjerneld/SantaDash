// ---------- the great hall behind Deck the Halls ----------
// Painted the 16-bit way: every pixel has a material and a brightness, lamps and fire add to the brightness,
// and only then is it matched to a six-colour ramp with ordered dithering. Heights count up from the floor.
const RAMP=[null,...[
 '1a0e1e 27132a 361a34 47213d 5b2c46 744050', // 1 wallpaper
 '140b14 25131a 391d20 512a27 6e3f30 915a3f', // 2 wood
 '2b1a1c 4f2e20 7a4b27 a87335 cfa04e eed28a', // 3 gold
 '1e1721 342934 4d3e49 6b5a5d 8b7870 ad9c88', // 4 stone
 '09171b 0e2726 143930 1d4e3a 2d6845 48854f', // 5 green
 '1d0a18 360f20 561629 792133 9b363f bd5a50', // 6 red
 '0e1226 18203c 263353 374a6e 4f6b8b 7793a8', // 7 blue
 '2a2230 463c48 695c63 8f807a b7a893 dccfb4', // 8 cream
 '08060e 110e1a 1c1828 2b273b 454360 777994', // 9 black lacquer
 '1c0f0f 38180f 5d2817 86401f ad6230 cf8c4c', // 10 leather
 'c4502c e8812f ffc860 fff0b8',               // 11 flame, gives light and takes none
 '05030a 0c070f 170c14 24121a 3a1c1c 5c2c20', // 12 soot
 'a8434a c49a48 4f86a8 b9bfcc',               // 13 small lights on the tree
 '1c2748 324570 55709c 86a2c6 b8cee4 e6f1fa', // 14 snow
 '1c0f18 341a22 52272a 6f3632 8a4839 a8624a', // 15 brick
].map(r=>r.split(' ').map(c=>[0,2,4].map(k=>parseInt(c.slice(k,k+2),16))))];
const [_,WALLP,WOOD,GOLD,STONE,GREEN,RED,BLUE,CREAM,LACQ,LEATH,FLAME,SOOT,BULB,SNOW,BRICK]=Array(16).keys();
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
function plate(w,h){const M=new Uint8Array(w*h),V=new Float32Array(w*h),G=new Float32Array(w*h);
  const at=(x,y)=>(h-1-Math.round(y))*w+((Math.round(x)%w)+w)%w,ok=y=>Math.round(y)>=0&&Math.round(y)<h;
  const P={w,h,p(x,y,m,v){if(ok(y)){const i=at(x,y);M[i]=m;V[i]=v}},add(x,y,d){if(ok(y))V[at(x,y)]+=d},
    area(x,y,a,b,f){for(let j=0;j<b;j++)for(let i=0;i<a;i++){const q=f(i,j);if(q)P.p(x+i,y+j,q[0],q[1])}},
    // a block with a lit top and left edge and a shaded bottom and right edge; negative bevel is sunk in
    box(x,y,a,b,m,v,e=1){const s=Math.sign(e)*.2;e=Math.abs(e);P.area(x,y,a,b,(i,j)=>[m,v+(j>=b-e||i<e&&j>=i?s:0)-(j<e||i>=a-e&&j<b-(a-i)?s:0)])},
    shade(x,y,a,b,f){for(let j=0;j<b;j++)for(let i=0;i<a;i++)P.add(x+i,y+j,f(i,j))},
    light(x,y,r,a){for(let j=-r;j<=r;j++)if(ok(y+j))for(let i=-r;i<=r;i++){const d=Math.hypot(i,j)/r;if(d<1)G[at(x+i,y+j)]+=a*(1-d)*(1-d)}},
    done(){const[c,x]=mk(w,h),im=x.createImageData(w,h);for(let i=0;i<M.length;i++){const r=RAMP[M[i]];if(!r)continue;const lit=M[i]==FLAME||M[i]==BULB,v=Math.max(0,Math.min(1,V[i]+(lit?0:G[i]))),b=BAYER[(i/w&3)*4+(i%w&3)];
      const k=Math.max(0,Math.min(r.length-1,Math.floor(v*(r.length-1)+.5+(lit?0:(b-.5)*.62)))),q=r[k];im.data.set([q[0],q[1],q[2],255],i*4)}x.putImageData(im,0,0);return c}};return P}
// a soft pool of light in dithered steps, laid over everything behind the game
const glowPool=(r,[a,b,c],top)=>sprite(r*2,r*2,x=>{const im=x.createImageData(r*2,r*2);for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const d=Math.hypot(i-r,j-r)/r;if(d>=1)continue;const s=(1-d)*(1-d)*5,k=Math.floor(s+BAYER[(j&3)*4+(i&3)]);im.data.set([a,b,c,k/5*top*255],(j*r*2+i)*4)}x.putImageData(im,0,0)});
// fir garland along a curve: needles in tufts, light on top and dark underneath
function fir(P,x0,x1,f,z=5,bulbs=14){for(let x=x0;x<x1;x++){const y=f(x);for(let k=-z;k<=z;k++){const n=Math.sin(x*1.9+k*2.3)+Math.sin(x*.73-k);if(Math.abs(k)>z-1.6&&n<.1)continue;P.p(x,y+k+(n>1?1:0),GREEN,.42+k*.055+n*.09)}}
  for(let x=x0+7;x<x1;x+=bulbs){const y=f(x)-1;P.p(x,y,BULB,(x*7%4)/3);P.p(x+1,y,BULB,(x*7%4)/3);P.p(x,y-1,BULB,(x*7%4)/3);P.light(x,y,7,.25)}}
function bow(P,x,y,s=1){for(const d of[-1,1]){for(let i=0;i<9*s;i++){const h=Math.round((2+Math.sin(i/(9*s)*Math.PI)*3.4)*s);for(let k=-h;k<=h;k++)P.p(x+d*(i+1),y+k,RED,.62+k*.05-(i<2?.25:0)-(Math.abs(k)==h?.18:0))}
    for(let j=0;j<15*s;j++)for(let k=0;k<4*s;k++)P.p(x+d*(2+j*.32)+k*d,y-2-j,RED,.6-j*.012-(k==0?.18:0))}P.box(x-2,y-3,5,6,RED,.72,1)}
function candle(P,x,y,h,pool=34){for(let j=0;j<h;j++)for(let i=0;i<4;i++)P.p(x+i,y+j,CREAM,.78-i*.13+j/h*.2);P.p(x+4,y+h-3,CREAM,.6);P.p(x+1,y+h,SOOT,.4);[[1,2],[1,3],[2,2],[2,3],[0,3],[3,3],[1,4],[2,4],[1,5],[2,5],[1,6]].forEach(([i,j])=>P.p(x+i,y+h+j-1,FLAME,j<4&&i>0&&i<3?1:j<5?.62:.35));P.light(x+1,y+h+3,pool,.42)}
const MOTIF=['#...........','##..........','###.........','#.##........','#..##.......','##..##...##.','###..##.####','####..####.#','#.###..##..#','#..###.....#','##..###...##','###..######.','####..####..','#####.......','##.###...#..','#...###.###.','#.#..#####..','###...###...','####........','##.##...##..','#...##.####.','##...####.##','.##...##...#','..##......##','...##...###.','....#####...','##...###....','###.........','.##.........','#...........'];
function hallWall(){const T=720,P=plate(1280,T);seed=31;
  // wallpaper with a damask, darker up under the ceiling
  P.area(0,0,1280,T,(i,j)=>{const c=Math.floor(i/32),a=i%32,b=(j+(c%2)*20)%40,q=MOTIF[34-b],on=q&&q[Math.abs(a-16)]=='#';return[WALLP,.33+(on?.17:0)-Math.max(0,j-250)*.0016]});
  // panelling
  P.box(0,0,1280,104,WOOD,.36,0);P.shade(0,0,1280,104,(i,j)=>Math.sin(i*.9+Math.sin(j*.11+i*.05)*2)*.035);
  for(let i=0;i<1280;i+=64){P.box(i+7,20,50,70,WOOD,.27,-2);P.box(i+13,26,38,58,WOOD,.41,2);P.shade(i+13,26,38,58,(a,b)=>b*.0022-.05)}
  P.box(0,0,1280,13,WOOD,.3,2);P.box(0,100,1280,5,WOOD,.55,1);P.box(0,105,1280,2,GOLD,.42,0);P.box(0,96,1280,3,WOOD,.18,0);P.shade(0,108,1280,8,(i,j)=>-.02*(8-j));
  const win=cx=>{const b=118,h=196,w=48,arch=(d,j)=>j<h-w?w+d:Math.sqrt(Math.max(0,(w+d)**2-(j-h+w)**2));
    P.area(cx-w-14,b-4,2*w+28,h+22,(i,j)=>{const u=i-w-14+.5,y=j-4,o=arch(12,y),n=arch(0,y);if(y<0||Math.abs(u)>o)return;if(Math.abs(u)<n)return[0,0];const e=(Math.abs(u)-n)/Math.max(1,o-n);return[WOOD,.62-Math.abs(e-.45)*.55+(u<0?.08:-.1)]});
    const mun=(x,y,a,c)=>P.area(x,y,a,c,(i,j)=>[WOOD,.5+(i==0||j==c-1?.18:0)-(i==a-1||j==0?.2:0)]);mun(cx-2,b,4,h);for(const y of[46,92,138])mun(cx-w,b+y,2*w,3);
    for(const d of[-1,1])for(let k=0;k<40;k++)mun(cx+d*(k*.86),b+141+k*.78,2,2); // the fan in the arch
    for(let i=-w;i<w;i++){const q=Math.round(5+3*Math.sin(i*.21+cx)+Math.abs(i)*.1);for(const y of[0,49,95])for(let j=0;j<(y?q*.5:q);j++)if(Math.abs(i)>2)P.p(cx+i,b+y+j,SNOW,.62+j/q*.3-(i>0?.06:0))} // snow in the corners of the panes
    P.box(cx-w-20,b-10,2*w+40,8,WOOD,.62,2);P.box(cx-w-14,b-15,2*w+28,5,WOOD,.36,1);
    // curtains: heavy folds, gathered by a gold cord
    for(const d of[-1,1])for(let j=-22;j<h+8;j++){const t=(j+22)/(h+30),tie=.36,g=t>tie?1-Math.pow((t-tie)/(1-tie),.75)*0-.0:1,wd=t>tie?16+34*Math.pow((t-tie)/(1-tie),.8):16+13*Math.pow((tie-t)/tie,.8);
      for(let i=0;i<wd;i++){const f=i/wd*5.2,v=.46+.24*Math.cos(f*TAU*.93+.6)+(i/wd-.5)*-.12-(1-t)*.08;P.p(cx+d*(w+24-i),b+j,RED,v)}}
    for(const d of[-1,1])P.area(cx+d*(w+16)-10,b+64,20,5,(i,j)=>[GOLD,.62-Math.abs(j-2)*.16+(i%3?0:-.15)]),P.box(cx+d*(w+22)-2,b+48,4,16,GOLD,.5,1);
    // pelmet with a fringe
    P.area(cx-w-34,b+h-14,2*w+68,42,(i,j)=>{const u=i/(2*w+68)*4%1,low=12-Math.sin(u*Math.PI)*12;if(j<low)return;if(j<low+4)return[GOLD,.5+(i%3?.12:-.12)];return[RED,.42+.2*Math.sin(u*TAU*3+j*.12)+(j>36?.1:0)]});P.box(cx-w-38,b+h+26,2*w+76,6,GOLD,.52,2)};
  win(160);win(800);
  { // the library
    const x=404,w=152,h=262;P.box(x-8,0,w+16,h,WOOD,.4,2);P.box(x-14,h,w+28,6,WOOD,.56,2);P.box(x-18,h+6,w+36,5,WOOD,.62,2);P.box(x-10,0,w+20,12,WOOD,.32,2);
    for(let k=0;k<2;k++){const a=x+k*76;P.box(a+2,18,72,56,WOOD,.28,-2);P.box(a+8,24,60,44,WOOD,.42,2);P.box(a+(k?10:60),44,4,7,GOLD,.6,1)}
    P.box(x-10,78,w+20,6,WOOD,.55,1);
    for(let s=0;s<5;s++)for(let k=0;k<2;k++){const a=x+k*76+2,y=86+s*35,W1=72;P.area(a,y,W1,31,(i,j)=>[SOOT,.52-j*.012]);P.box(a-2,y+31,W1+4,4,WOOD,.5,1);
      let i=1;while(i<W1-6){const z=rnd();if(z<.09&&i<W1-20){const v=rnd();if(v<.5){P.area(a+i+2,y,12,17,(q,j)=>{const r=j<11?3+Math.sin(j/11*Math.PI)*3:j<14?2:3.4;return Math.abs(q-6)<r?[BLUE,.68-(q-6)*.07]:0})}else{P.box(a+i+2,y,14,3,WOOD,.6,1);P.box(a+i+4,y+3,10,9,GOLD,.5,1);P.box(a+i+7,y+12,4,3,GOLD,.6,1)}i+=18;continue} // a vase or a casket between the books
        const m=[RED,GREEN,BLUE,LEATH,RED,LEATH,CREAM][rnd()*7|0],b=3+(rnd()*5|0),t=18+(rnd()*10|0),v=.34+rnd()*.2-(m==CREAM?.12:0),lean=rnd()<.07?.22:0;
        P.area(a+i,y,b+(lean?7:0),t,(q,j)=>{const u=q-j*lean;if(u<0||u>=b)return;const band=b>3&&(j==4||j==t-5||j==t-7);return band?[GOLD,.5-u/b*.2]:[m,v+.16-u/b*.3]});i+=b+(lean?7:0)+(rnd()<.12?3:0)}
      P.shade(a,y+18,W1,13,(q,j)=>-j*.012)}
    P.box(x+72,84,6,178,WOOD,.52,2);fir(P,x-20,x+w+20,q=>h+10+3*Math.sin(q*.2)-((q-x+20)%64-32)**2*.004,5,17)}
  { // the big painting between two sconces: the village, by some great-grandfather
    const x=1050,y=164,w=140,h=88;P.box(x-10,y-10,w+20,h+20,GOLD,.5,3);P.box(x-6,y-6,w+12,h+12,GOLD,.34,-2);P.shade(x-10,y-10,w+20,h+20,(i,j)=>(i+j)%6<2?.09:0);
    P.area(x,y,w,h,(i,j)=>{const hill=20+7*Math.sin(i*.05+1),far=36+10*Math.abs(Math.sin(i*.043+.4))+3*Math.sin(i*.31);if(j<hill)return[SNOW,.36+j/hill*.22+.05*Math.sin(i*.2+j)];if(j<far)return[BLUE,.34+(j-hill)*.006];const au=62+7*Math.sin(i*.06)+3*Math.sin(i*.15+2),k=j-au;if(k>-2&&k<20&&(i*3)%7<5)return[GREEN,.62-k*.028];if((i*37+j*91)%211==0)return[SNOW,.8];return[BLUE,.16+Math.max(0,60-j)*.007]});
    for(const[a,s]of[[22,1],[56,.8],[94,1.2]]){const b=y+15+4*Math.sin(a*.05+1);P.box(x+a,b,18*s,11*s,WOOD,.4,1);for(let j=0;j<9*s;j++)for(let i=-1;i<19*s+1-j*1.6;i++)P.p(x+a+i+j*.8,b+11*s+j,SNOW,.74-i*.008);P.box(x+a+4*s,b+3,3,4,FLAME,.6,0);P.box(x+a+11*s,b+3,3,4,FLAME,.6,0)}
    for(const a of[12,46,84,120,130])for(let j=0;j<24;j++){const k=(24-j)*.24+(j%6<3?1:0);for(let i=-k;i<=k;i++)P.p(x+a+i,y+13+j,GREEN,.36-i*.03)}
    P.shade(x,y,w,h,(i,j)=>-.05-(Math.min(i,w-i,j,h-j)<4?.08:0));
    P.box(x+w/2-20,y+h+14,40,4,GOLD,.6,1);P.box(x+w/2-1,y+h+10,3,6,GOLD,.5,0);P.light(x+w/2,y+h+6,70,.2);
    for(const a of[x-44,x+w+36]){P.box(a-3,150,14,24,GOLD,.46,2);P.box(a+2,144,4,40,GOLD,.55,1);for(const d of[-10,10]){for(let k=0;k<10;k++)P.p(a+3+d*k/10,158+Math.sin(k/10*Math.PI)*-4+k*.3,GOLD,.6),P.p(a+3+d*k/10,157+Math.sin(k/10*Math.PI)*-4+k*.3,GOLD,.4);P.box(a+d,161,8,2,GOLD,.68,0);candle(P,a+d+2,163,9,46)}}
    P.box(x-12,0,w+24,0,WOOD,.4,0)}
  // fluted pilasters between the bays, with fir wound around them
  for(const x of[0,320,640,960]){P.box(x-20,0,40,26,WOOD,.42,3);P.area(x-15,26,30,300,(i,j)=>[WOOD,.5-Math.abs(i-12)*.012+(i%6<2?-.2:i%6==2?.1:0)]);P.box(x-18,26,36,6,WOOD,.55,2);P.box(x-18,318,36,8,WOOD,.55,2);P.box(x-22,326,44,12,GOLD,.42,3);
for(let y=122;y<300;y+=44)fir(P,x-18,x+19,q=>y+(q-x+18)*.5-5*Math.sin((q-x+18)/37*Math.PI),4,11);
    P.shade(x+16,104,12,220,(i)=>-.12*(1-i/12))}
  // cornice, and the timber ceiling for tall screens
  P.box(0,338,1280,9,WOOD,.5,2);P.box(0,347,1280,4,GOLD,.42,1);P.box(0,351,1280,14,WOOD,.42,3);for(let i=0;i<1280;i+=16)P.box(i+3,352,8,9,WOOD,.55,2);P.area(0,365,1280,T-365,(i,j)=>[WOOD,(i%80<14?.34:.14)+(i%80==0?.14:0)-(i%80==14?.12:0)-j*.0004]);
  fir(P,0,1280,i=>{const u=(i%80)/80;return 340-64*u*(1-u)},5,13);for(let i=0;i<1280;i+=80)bow(P,i,341);
  P.light(480,150,150,.1);return P.done()}
const hallOut=()=>sprite(640,340,x=>{const col=['#070b22','#0b1231','#101b45','#17285c','#213a75','#33538f'];for(let y=0;y<340;y++)for(let i=0;i<640;i+=1){const v=y/250*5,k=Math.max(0,Math.min(5,Math.floor(v+BAYER[(y&3)*4+(i&3)]*.9)));x.fillStyle=col[k];x.fillRect(i,y,1,1)}
  seed=5;for(let i=0;i<130;i++)R(x,rnd()<.3?'#dfe8ff':'#7f93c8',rnd()*640,rnd()*190,1,1);
  const lay=(im,y,c,a)=>{const[n,q]=mk(640,im.height);q.drawImage(im,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=a;q.fillStyle=c;q.fillRect(0,0,640,400);x.drawImage(n,0,y)};
  lay(RAW[1].i,72,'#172a5e',.72);lay(farH,102,'#1f3a70',.6);x.drawImage(farGlow,0,102);lay(nearH,128,'#2a4a80',.5);x.drawImage(nearGlow,0,128)});
// the furniture stands a little closer to us than the wall does
function hallRoom(){const P=plate(1280,250);seed=77;const FIRE=[215,18];
  const ground=(x,w)=>P.area(x,0,w,3,(i,j)=>Math.abs(i-w/2)<w/2-j*3?[SOOT,.2]:0);
  { // the fireplace
    const c=215;ground(c-112,224);
    P.box(c-86,126,172,92,WOOD,.4,3);P.box(c-76,134,152,76,WOOD,.3,-2);P.box(c-92,218,184,6,WOOD,.55,2);P.box(c-96,224,192,5,WOOD,.6,2); // overmantel with an old mirror
    P.box(c-62,140,124,64,GOLD,.46,3);P.shade(c-62,140,124,64,(i,j)=>(i*3+j)%7<2?.1:0);P.area(c-56,146,112,52,(i,j)=>[BLUE,.2+((i+j*1.2)%46<9?.13:0)+((i+j*1.2)%46>13&&(i+j*1.2)%46<16?.1:0)+j*.002]);
    P.box(c-96,0,192,114,STONE,.42,2);for(let j=0;j<9;j++)for(let i=0;i<9;i++){const x=c-94+i*22-(j%2)*11,a=Math.max(x,c-94),b=Math.min(x+21,c+94);if(b>a)P.box(a,2+j*12,b-a,11,STONE,.38+((i*5+j*3)%4)*.05,1)}
    for(const d of[-1,1]){const x=c+d*76-16;P.box(x,0,32,14,STONE,.52,2);P.box(x+3,14,26,82,STONE,.5,2);P.box(x+8,22,16,66,STONE,.36,-2);for(let j=26;j<84;j+=10)P.box(x+13,j,6,6,STONE,.56,1);P.box(x-1,96,34,10,STONE,.58,2)}
    P.area(c-50,0,100,82,(i,j)=>{const u=i-50,top=66+Math.sqrt(Math.max(0,1-(u/50)**2))*14;if(j>top)return;const b=((i+(Math.floor(j/7)%2)*7)%14==0||j%7==0);return[SOOT,.75-j*.007-Math.abs(u)*.006-(b?.14:0)]}); // brick firebox, glowing at the bottom
    for(let a=0;a<=60;a++){const w=a/60*Math.PI,u=Math.cos(w)*54,v=66+Math.sin(w)*18;P.box(c+u-3,v-2,6,6,STONE,.62-Math.cos(w)*-.08,1)}P.box(c-7,78,14,20,STONE,.68,2);P.box(c-4,82,8,11,GOLD,.5,1);
    P.box(c-58,0,116,5,STONE,.6,1);for(const d of[-34,31]){P.box(c+d,5,4,20,GOLD,.45,1);P.box(c+d-1,25,6,5,GOLD,.62,1)}
    P.box(c-102,106,204,6,WOOD,.5,2);P.box(c-108,112,216,8,WOOD,.62,2);P.shade(c-96,98,192,8,(i,j)=>-.03*j);
    fir(P,c-108,c+108,x=>118-10*Math.sin(((x-c+108)%54)/54*Math.PI)*.9,5,11);for(const x of[-108,-54,0,54,108])bow(P,c+x*.97,117,.7);
    [[-82,RED],[-28,GREEN],[27,RED],[80,BLUE]].forEach(([d,m])=>{const x=c+d-5,y=72; // stockings
      P.area(x-2,y,20,30,(i,j)=>{if(j>=23)return i>0&&i<13?[CREAM,.78-i*.03-(j%2?.08:0)]:0;const leg=i>=2&&i<12&&j>=5,foot=j<10&&i>=2&&i<19-(j>7?(j-7)*2.5:0)-(j<1?2:0);if(!leg&&!foot)return;return[(i>14||j<4&&i<6)?CREAM:m,.6-(i-2)*.025-(j<2?.15:0)+(j%8==0?.08:0)]})});
    for(const[d,h]of[[-88,15],[-78,10],[76,10],[86,16]])candle(P,c+d,121,h,30);
    P.box(c-13,121,26,17,WOOD,.5,2);P.box(c-9,124,18,11,CREAM,.6,1);P.p(c,129,SOOT,.1);P.p(c,130,SOOT,.1);P.p(c,131,SOOT,.1);P.p(c+1,129,SOOT,.1);P.p(c+2,129,SOOT,.1);P.box(c-9,138,18,3,WOOD,.6,1);
    for(let i=0;i<14;i++)P.box(c+116+i%2,2,1,30-i,GOLD,.4,0);P.box(c+110,0,16,3,GOLD,.5,1);P.light(FIRE[0],10,150,.42)}
  { // wing chair, with a lamp and a book beside it
    const x=388;ground(x-34,72);for(const d of[-24,20])P.box(x+d,0,5,9,WOOD,.45,1);
    P.area(x-27,16,54,78,(i,j)=>{const u=(i-27)/27,top=68+9*Math.cos(u*1.5);if(j>top)return;const a=(i+(Math.floor(j/12)%2)*6)%12,b=j%12,t=j>26&&Math.abs(u)<.72?((a==0&&b==0)?-.35:-.09*Math.cos(a/12*TAU)-.07*Math.cos(b/12*TAU)):0;return[LEATH,.5-u*.16+t+(j>top-2?.18:0)]});
    for(const d of[-1,1])P.area(x+d*28-8,14,16,70,(i,j)=>{const w=j<34?8:7-(j-34)*.09,u=(i-8+.5)/w;if(Math.abs(u)>1||j>66-(i-8)*d*.8)return;return[LEATH,.58-u*.24+(j>30&&j<35?.12:0)-(j<31&&j>28?.16:0)]});
    P.area(x-22,22,44,14,(i,j)=>[LEATH,.55+(j>10?.16:0)-(j<2?.22:0)-(i-22)*.004]);P.box(x-28,8,56,14,LEATH,.42,2);
    for(let i=0;i<26;i++)for(let j=0;j<22;j++)if((i+j)%2||j>3)P.p(x+6+i,46+j-i*.35,RED,.5+.14*((Math.floor(i/5)+Math.floor(j/5))%2)); // plaid over the arm
    const t=x+58;ground(t-20,40);P.box(t-18,40,36,4,WOOD,.62,1);P.box(t-3,8,6,32,WOOD,.5,1);P.box(t-14,3,28,5,WOOD,.45,2);P.box(t-16,44,17,4,RED,.5,1);P.box(t-15,48,15,3,BLUE,.55,1);
    P.box(t+4,44,10,3,GOLD,.55,1);P.box(t+7,47,4,14,GOLD,.55,1);P.area(t-6,60,30,20,(i,j)=>Math.abs(i-15)<14-j*.36?[FLAME,.55-Math.abs(i-13)*.035+(j<3?-.25:0)]:0);P.light(t+9,64,84,.4)}
  { // the tree: boughs laid from the bottom up, each one lit on top and dark beneath
    const c=580,H=196;ground(c-74,148);P.box(c-6,0,12,24,WOOD,.35,1);P.area(c-56,0,112,13,(i,j)=>Math.abs(i-56)<56-j*2.4?[RED,.44+.16*Math.cos(i*.32)-(j<2?-.15:0)]:0);
    for(let k=0;k<15;k++){const y=20+k*(H-34)/15,w=72*Math.pow(1-k/15.6,.86)+3,n=Math.max(3,Math.round(w/4.2));
      P.area(c-w*.8,y,w*1.6,18,(i,j)=>Math.abs(i-w*.8)<w*.8-j*.7?[GREEN,.12]:0);
      for(let q=0;q<=n*2;q++){const o=q<=n?q:n*2-q+.5,s=(q%2?1:-1)*(1-(q>>1)/n),len=10+w*.17,bx=c+s*w*.86,by=y+8+(1-Math.abs(s))*4+rnd()*4;
        for(let a=0;a<len;a++){const u=a/len,X=bx+s*a*.85+Math.sin(a+q)*.5,Y=by-a*.42-u*u*3,z=Math.round((1-u)*4+1.5);for(let j=-z-1;j<=z;j++){if(j<-z+1&&(a+q)%3)continue;P.p(X,Y+j,GREEN,.36+j*.075-s*.12+(k/15)*.06+((a*7+j*5+q)%5==0?.13:0))}}}}
    for(let j=0;j<16;j++)for(let i=-1-(16-j)*.3;i<=1+(16-j)*.3;i++)P.p(c+i,H-16+j,GREEN,.5-i*.08);
    for(let r=0;r<6;r++)for(let a=-1;a<1;a+=.012){const y=36+r*25-a*8-(1-a*a)*9,w=68*Math.pow(Math.max(.05,1-(y-14)/(H-8)),.9);if((a*83|0)%3)P.p(c+a*w,y,GOLD,.62-a*.25)} // tinsel
    P.bulbs=[];for(let k=0;k<62;k++){const y=24+(k*37%160),w=70*Math.pow(Math.max(.05,1-(y-12)/(H-6)),.9),X=Math.round(c+Math.sin(k*2.39)*w*.92),v=(k%4)/3;P.p(X,y,BULB,v);P.p(X+1,y,BULB,v);P.p(X,y+1,BULB,v);P.p(X+1,y+1,BULB,v);P.light(X,y,9,.26);P.bulbs.push([X,y,k%4])}
    for(let j=0;j<14;j++){const w=j<4?j*.6+1:3.4-(j-4)*.34;for(let i=-w;i<=w;i++)P.p(c+i,H-3+j,GOLD,.75-i*.1)}P.light(c,H+3,30,.3);
    [[-62,26,20,BLUE,GOLD],[-38,20,14,RED,CREAM],[30,28,17,GREEN,GOLD],[52,18,24,LEATH,CREAM],[-16,24,11,CREAM,RED]].forEach(([x,w,h,m,r])=>{P.box(c+x,0,w,h,m,.42,1);P.box(c+x+w/2-2,0,4,h,r,.5,1);P.box(c+x+w/2-6,h,5,3,r,.55,1);P.box(c+x+w/2+1,h,5,3,r,.45,1)})}
  { // longcase clock
    const x=712;ground(x-4,58);P.box(x,0,50,34,WOOD,.42,2);P.box(x+7,7,36,20,WOOD,.32,-2);P.box(x-3,0,56,7,WOOD,.36,2);P.box(x+6,34,38,88,WOOD,.46,2);P.box(x+12,42,26,72,SOOT,.34,-2);P.box(x-2,120,54,5,WOOD,.6,2);P.box(x,125,50,46,WOOD,.48,2);P.box(x+8,131,34,34,GOLD,.42,2);P.box(x+11,134,28,28,CREAM,.5,0);
    for(let k=0;k<12;k++)P.p(x+24.5+Math.sin(k*TAU/12)*11,148+Math.cos(k*TAU/12)*11,SOOT,.2);for(let j=0;j<9;j++)P.p(x+24,148+j,SOOT,0);for(let j=0;j<6;j++)P.p(x+24+j,148+j*.4,SOOT,0);
    P.box(x-3,171,56,5,WOOD,.62,2);P.area(x,176,50,16,(i,j)=>{const u=Math.abs(i-25);return u<25-j*.2&&j<15*Math.pow(u/25,1.4)+2?[WOOD,.56-(i-25)*.006+(j>15*Math.pow(u/25,1.4)?.16:0)]:0});P.box(x+23,178,4,14,GOLD,.6,1);P.box(x+24,64,2,48,GOLD,.55,0);P.box(x+20,58,10,8,GOLD,.62,1);P.box(x+15,76,4,16,GOLD,.45,1);P.box(x+31,84,4,16,GOLD,.45,1)}
  { // the grand piano, lid up, candles lit
    const x=812,w=184;ground(x+4,w);const leg=a=>{P.box(a,4,8,34,LACQ,.42,1);P.box(a-2,32,12,10,LACQ,.5,2);P.box(a+1,0,6,4,GOLD,.5,1)};leg(x+16);leg(x+w-26);P.box(x+74,8,3,32,LACQ,.45,1);P.box(x+88,8,3,32,LACQ,.45,1);P.box(x+70,4,25,5,LACQ,.5,1);for(let k=0;k<3;k++)P.box(x+76+k*5,1,3,3,GOLD,.6,0);
    P.area(x+22,64,w-24,88,(i,j)=>{const u=i/(w-24),top=84*Math.pow(1-u,.62)*(.93+.07*Math.cos(u*3))+3;if(j>top||j<u*4)return;const e=top-j<3;return[LACQ,e?.8:.3+((i*1.1+j)%70<13?.2:0)+((i*1.1+j)%70>17&&(i*1.1+j)%70<20?.14:0)-j*.0012]});
    P.area(x+26,62,w-34,8,(i,j)=>[GOLD,.52-j*.05+(i%5==0?-.14:0)]);for(let j=0;j<62;j++)P.box(x+126-j*.42,64+j*.62,2,2,LACQ,.75,0);
    P.area(x,40,w,24,(i,j)=>{const u=(i-w+20)/20;if(u>0&&Math.abs(j-12)>12*Math.sqrt(1-u*u))return;return[LACQ,.3+(j>21?.42:0)+(j>15&&j<18?.2:0)-(j<2?.16:0)]});
    P.box(x-10,48,34,5,LACQ,.45,1);P.area(x-8,53,30,4,(i,j)=>[i%7>4&&j>1?LACQ:CREAM,i%7>4&&j>1?.1:.82]);P.box(x-12,53,4,10,LACQ,.5,1);P.box(x+22,56,5,18,LACQ,.55,1);P.box(x+27,74,20,16,CREAM,.72,1);for(let j=0;j<4;j++)P.box(x+30,77+j*3,14,1,CREAM,.3,0);
    P.box(x-58,26,38,7,RED,.5,2);P.box(x-60,22,42,4,LACQ,.5,1);P.box(x-56,0,4,22,LACQ,.42,1);P.box(x-26,0,4,22,LACQ,.42,1);ground(x-62,48);
    P.light(x+30,86,70,.12)}
  { // the Christmas buffet
    const x=1062,w=164;ground(x-6,w+12);P.area(x,0,w,54,(i,j)=>{const f=i%27/27;return j<3+2*Math.sin(f*Math.PI)?0:[CREAM,.5+.17*Math.cos(f*TAU)-(54-j)*.0035+(j>50?.14:0)]});P.area(x+58,2,48,52,(i,j)=>[i<3||i>44||j<5?GOLD:RED,.48+.12*Math.cos(i*.42)+(j>50?.12:0)]);P.box(x-5,54,w+10,4,CREAM,.82,1);
    fir(P,x,x+w,q=>50-7*Math.sin(((q-x)%41)/41*Math.PI),4,10);
    { const a=x+82;P.box(a-9,58,18,3,GOLD,.6,1);P.box(a-2,61,4,26,GOLD,.6,1);for(const d of[-22,-11,0,11,22]){for(let k=0;k<=10;k++)P.box(a+d*k/10-1,72+(k/10)**2*8*(d?1:0),2,2,GOLD,.55,0);P.box(a+d-3,d?81:87,6,2,GOLD,.7,0);candle(P,a+d-2,d?83:89,11,40)}}
    { const a=x+34;[[20,9],[15,8],[10,7]].reduce((y,[r,h],k)=>{P.area(a-r,y,r*2,h,(i,j)=>[k==1?RED:CREAM,.7-(i-r)*.016-(j<2?.2:0)+(j>h-3?.12:0)]);for(let i=0;i<r*2;i+=5)P.box(a-r+i,y+h-3-(i%2),3,3,CREAM,.95,0);return y+h},61);P.box(a-12,58,24,3,GOLD,.6,1);P.box(a-2,85,4,6,GREEN,.6,1)} // cake
    { const a=x+132;P.area(a-17,58,34,20,(i,j)=>Math.abs(i-17)<9+Math.sqrt(j)*1.9?[BLUE,.5-(i-17)*.014+(j>17?.25:0)+(i==8||i==9?.25:0)]:0);P.area(a-14,70,28,6,()=>[RED,.6]);P.box(a+20,58,6,18,GREEN,.5,1);P.box(a+21,76,4,8,GREEN,.6,1);P.box(a+20,62,6,7,CREAM,.6,0);P.box(a+20,84,6,3,GOLD,.6,0)}}
  const img=P.done();return{img,bulbs:P.bulbs,fire:FIRE}}
const FIRES=()=>Array.from({length:6},(_,f)=>sprite(84,64,x=>{const c=['#8a2a22','#d9502a','#f59a38','#ffd76a','#fff4c4'];
  for(let i=0;i<84;i++){const u=(i-42)/36;if(Math.abs(u)>1)continue;const e=Math.pow(1-u*u,.7),a=f/6*TAU,h=e*(27+8*Math.sin(i*.42+a)+7*Math.sin(i*.23-a*2+1)+5*Math.sin(i*.91+a));[1,.8,.58,.38,.2].forEach((k,n)=>R(x,c[n],i,56-h*k,1,Math.max(0,h*k)))}
  for(let k=0;k<5;k++){const y=(f*7+k*13)%42;R(x,k%2?'#f59a38':'#ffd76a',18+(k*23+f*3)%50,30-y*.7,1,1)}
  for(const[a,y,w]of[[12,52,60],[20,46,46]])for(let i=0;i<w;i++){R(x,'#1a0d12',a+i,y,1,7);R(x,(i*7)%11<4?'#5c2c20':'#3a1c1c',a+i,y+1,1,2);if((i*5+f)%9<3)R(x,'#d9502a',a+i,y+4,1,1)}
  for(let i=8;i<76;i++)R(x,(i+f)%4?'#8a2a22':'#f59a38',i,60+(i%2),1,3)}));
const hallFloor=()=>{const P=plate(128,96);
  // a woven runner, then polished boards
  P.area(0,0,128,72,(i,j)=>{const r=Math.floor((71-j)/12),k=(i+r*37)%64;return[WOOD,.5-(k==0?.25:0)-((71-j)%12==0?.22:0)+(((71-j)%12)==1?.1:0)+Math.sin((i+r*50)*.16+Math.sin(j*.7)*1.2)*.05+((r*5+Math.floor((i+r*37)/64)*3)%4)*.03]});
  P.area(0,72,128,24,(i,j)=>{const y=23-j,a=Math.abs(i%32-16)+Math.abs(y-12)*1.5;if(y==1||y==22)return[RED,.36];if(y<4||y>19)return[GOLD,y==2||y==20?.66:.5];return a<4?[GOLD,.6]:a<7?[BLUE,.4]:a<9?[GOLD,.45]:[RED,a>17?.36:.5]});
  return P.done()};
// old chimney brick: every brick its own shade, worn corners, soot here and there
const hallBrick=()=>{const P=plate(64,96);seed=41;P.area(0,0,64,96,(i,j)=>[BRICK,.1+((i*5+j*3)%7==0?.08:0)]);
  for(let r=0;r<8;r++)for(let k=0;k<2;k++){const x=k*32+(r%2)*16,y=r*12,v=.36+rnd()*.2,wear=rnd()*TAU;P.area(x+1,y+1,30,10,(i,j)=>{if((i==0||i==29)&&(j==0||j==9))return;return[BRICK,v+(j==9?.2:j==8?.08:0)-(j==0?.2:0)+(i==0?.1:i==29?-.14:0)+.07*Math.sin(i*.35+j*.8+wear)+((i*13+j*29+r*7)%37==0?-.2:0)]})}
  return P.done()};
