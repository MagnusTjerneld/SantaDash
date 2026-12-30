// ---------- the worlds of the three gentle levels, painted the same way as the great hall ----------
for(const r of['24130f 40231a 623a26 8a5735 b07a4a d3a36c','0b0f22 151b38 222b52 344270 4d6090 7d93ba','130c22 21153a 352450 503768 735085 a07ca6','2a1a2c 4a2c3c 754248 a85f4c d48a58 f4c380'])RAMP.push(r.split(' ').map(c=>[0,2,4].map(k=>parseInt(c.slice(k,k+2),16))));
const PINEW=16,SLATE=17,DUSK=18,GLOWY=19;
// round things with a lit upper left side
const ball=(P,x,y,r,m,v)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)P.p(x+i,y+j,m,v+(j-i)/r*.16)};
// a small colourless skyline helper: roof, wall and lit windows
function gable(P,x,y,w,h,roof,wm,rm,wv,rv,seed2,snow=true){P.box(x,y,w,h,wm,wv,1);P.shade(x,y,w,h,(i,j)=>-(i/w)*.08);const n=roof;for(let j=0;j<n;j++){const k=(w/2+4)*(1-j/n);for(let i=-k;i<=k;i++)P.p(x+w/2+i,y+h+j,rm,rv+(j%4==0?-.1:0)-(i>0?.08:0)+(Math.abs(i)>k-2?.12:0));if(snow)for(let i=0;i<3;i++){P.p(x+w/2-k+i,y+h+j+1,SNOW,.6);P.p(x+w/2+k-i,y+h+j+1,SNOW,.46)}}
  const cols=Math.max(1,Math.floor((w-6)/13));for(let c=0;c<cols;c++)for(let r=0;r<Math.floor((h-6)/16);r++){const a=x+6+c*((w-12)/cols)+2,b=y+8+r*16,lit=(c*7+r*5+seed2)%5<3;P.box(a-1,b-1,8,10,wm,wv-.2,0);P.box(a,b,6,8,lit?FLAME:SLATE,lit?.42:.22,0);P.box(a+3,b,1,8,wm,wv-.2,0);if(lit)P.light(a+3,b+4,15,.2)}}
const fence=(P,y,f)=>{for(let x=0;x<P.w;x++)f(x,y)};

// ===== Toy Workshop =====
// toys, each standing on (x,y)
const TOY={
 bear(P,x,y,v=.5){ball(P,x,y+7,6,LEATH,v);ball(P,x,y+16,5,LEATH,v+.05);ball(P,x-4,y+20,2,LEATH,v);ball(P,x+4,y+20,2,LEATH,v);ball(P,x-6,y+9,2,LEATH,v+.08);ball(P,x+6,y+9,2,LEATH,v-.05);ball(P,x-4,y+2,3,LEATH,v+.1);ball(P,x+5,y+2,3,LEATH,v);P.box(x-1,y+14,3,2,CREAM,.7,0);P.p(x-2,y+17,SOOT,0);P.p(x+2,y+17,SOOT,0);P.box(x-3,y+11,7,2,RED,.6,0)},
 train(P,x,y){P.box(x,y+4,16,8,RED,.5,1);P.box(x+10,y+12,7,7,RED,.55,1);P.box(x+12,y+14,3,3,SOOT,.3,0);P.box(x+2,y+12,3,6,GOLD,.55,1);P.box(x+9,y+19,9,2,GOLD,.6,0);for(const a of[3,9,15])ball(P,x+a,y+3,2,GOLD,.55);for(let k=0;k<2;k++){const a=x+21+k*16;P.box(a,y+4,13,7,k?BLUE:GREEN,.52,1);P.box(a-3,y+5,3,1,SOOT,.5,0);for(const b of[3,10])ball(P,a+b,y+3,2,GOLD,.5);for(let i=0;i<3;i++)P.box(a+1+i*4,y+11,3,3,[GOLD,RED,CREAM][i],.55,0)}},
 drum(P,x,y){P.area(x,y,18,14,(i,j)=>[j<2||j>11?GOLD:RED,.62-Math.abs(i-6)*.03+(j>11?.1:0)]);for(let k=0;k<3;k++)for(let j=0;j<9;j++){P.p(x+k*6+j*.33*1,y+2+j,CREAM,.7);P.p(x+k*6+6-j*.33,y+2+j,CREAM,.6)}},
 robot(P,x,y){P.box(x+3,y,4,5,SLATE,.6,1);P.box(x+10,y,4,5,SLATE,.55,1);P.box(x+1,y+5,15,11,SLATE,.7,2);P.box(x+4,y+17,9,7,SLATE,.75,1);P.box(x+6,y+20,2,2,FLAME,.6,0);P.box(x+10,y+20,2,2,FLAME,.6,0);P.box(x+5,y+9,7,4,GOLD,.5,1);P.box(x+8,y+24,1,3,SLATE,.7,0);P.box(x-1,y+7,2,8,SLATE,.6,0);P.box(x+16,y+7,2,8,SLATE,.5,0)},
 horse(P,x,y){for(let i=-14;i<=14;i++)P.box(x+i,y+(i*i)*.035,1,2,RED,.55,0);P.box(x-8,y+3,2,8,PINEW,.6,0);P.box(x+7,y+3,2,8,PINEW,.5,0);P.area(x-9,y+10,19,7,(i,j)=>(i<1||i>17)&&(j<1||j>5)?0:[PINEW,.62-i*.008+j*.02]);for(let j=0;j<10;j++)P.box(x+5+j*.4,y+15+j,6,1,PINEW,.66,0);P.box(x+9,y+22,9,4,PINEW,.68,1);P.p(x+13,y+25,SOOT,0);for(let j=0;j<10;j++)P.box(x+3+j*.4,y+15+j,2,1,SOOT,.7,0);P.box(x-3,y+16,7,3,RED,.62,1);P.box(x-12,y+9,3,7,SOOT,.7,0)},
 doll(P,x,y){for(let j=0;j<12;j++)P.box(x-6+j*.3,y+j,13-j*.6,1,BLUE,.62-j*.01,0);ball(P,x,y+16,4,CREAM,.68);P.box(x-5,y+17,11,4,LEATH,.55,1);P.p(x-1,y+16,SOOT,0);P.p(x+2,y+16,SOOT,0)},
 boat(P,x,y){for(let j=0;j<6;j++)P.box(x-9-j*.7,y+j,19+j*1.4,1,j>3?RED:PINEW,.6,0);P.box(x,y+6,1,17,PINEW,.6,0);for(let j=0;j<14;j++){P.box(x+2,y+8+j,10-j*.7,1,CREAM,.72,0);P.box(x-1-(8-j*.55),y+8+j,8-j*.55,1,CREAM,.6,0)}},
 stack(P,x,y){[[RED,0,0],[BLUE,11,0],[GREEN,5,10]].forEach(([m,a,b])=>{P.box(x+a,y+b,10,10,m,.55,1);P.box(x+a+3,y+b+3,4,4,CREAM,.65,0)})}};
function shopWall(){const T=720,P=plate(1280,T);seed=21;
  // log wall
  P.area(0,0,1280,T,(i,j)=>{const r=Math.floor(j/22),u=(j%22)/22,k=(i+r*173)%310;return[PINEW,.33+Math.sin(u*Math.PI)*.17-(u<.09?.24:0)+Math.sin(i*.045+r*3+Math.sin(i*.01)*4)*.025+(k<2?-.2:0)-Math.max(0,j-250)*.0011+((i*7+r*131)%97==0?-.1:0)]});
  P.box(0,0,1280,10,WOOD,.36,2);
  // windows onto the snow, with panes and a sill
  for(const cx of[190,830]){const w=54,b=132,h=104;P.box(cx-w-9,b-9,2*w+18,h+18,WOOD,.5,3);P.area(cx-w,b,2*w,h,()=>[0,0]);P.box(cx-2,b,5,h,WOOD,.52,1);for(const y of[34,68])P.box(cx-w,b+y,2*w,4,WOOD,.52,1);
    for(let i=-w;i<w;i++)if(Math.abs(i)>2)for(const y of[0,38,72]){const q=4+3*Math.sin(i*.2+y)+Math.abs(i)*.08;for(let j=0;j<q;j++)P.p(cx+i,b+y+j,SNOW,.6+j/q*.28)}
    P.box(cx-w-16,b-16,2*w+32,8,WOOD,.62,2);for(const d of[-1,1])for(let j=0;j<h+6;j++){const k=16-9*Math.sin(Math.min(1,j/80)*Math.PI/2)+(j>80?(j-80)*.5:0);for(let i=0;i<k;i++)P.p(cx+d*(w-i),b+j,(Math.floor(i/4)+Math.floor(j/4))%2?RED:CREAM,(Math.floor(i/4)+Math.floor(j/4))%2?.5:.42)}
    P.area(cx-w-14,b+h-6,2*w+28,20,(i,j)=>{const u=i%18/18;if(j<8-Math.sin(u*Math.PI)*8)return;return(Math.floor(i/6)+Math.floor(j/5))%2?[RED,.52]:[CREAM,.44]});
    fir(P,cx-w-20,cx+w+20,q=>b+h+17+2*Math.sin(q*.3),4,15)}
  // shelves full of toys
  const names=Object.keys(TOY);let n=3;for(const[x,w]of[[320,190],[540,150],[960,180],[1130,120]])for(const y of[124,176,228,280]){if(y>270&&w<130)continue;P.box(x-4,y-7,w+8,7,WOOD,.62,2);P.shade(x-4,y-13,w+8,6,()=>-.14);for(const a of[x+8,x+w-14])for(let j=0;j<9;j++)P.box(a,y-8-j,5-j*.4,1,WOOD,.4,0);
    let a=x+14;while(a<x+w-18){let k=names[n++%8];if(k=='train'&&a>x+w-62)k=names[n++%8]=='train'?'bear':'stack';if(k=='train'){TOY.train(P,a-8,y);a+=58}else if(k=='horse'){if(a+20>x+w-8){TOY.bear(P,a,y);a+=24;continue}TOY.horse(P,a+6,y);a+=42}else{TOY[k](P,k=='drum'||k=='robot'||k=='stack'?a-9:a,y);a+=28+(n%3)*3}}}
  // tools on the wall, and a long list of names
  {const x=46;P.box(x-8,150,84,70,WOOD,.4,2);for(let i=0;i<4;i++){const a=x+4+i*19;P.box(a+1,212,2,4,SOOT,.5,0);P.box(a,166,4,44,PINEW,.64,1);if(i==0)P.box(a-5,196,14,9,SLATE,.6,1);if(i==1){for(let j=0;j<30;j++)P.box(a-1-(j>14?1:0),162+j,7+(j%4<2?1:0),1,SLATE,.66,0)}if(i==2){P.box(a-3,158,10,16,SLATE,.62,1);P.box(a,158,4,8,PINEW,.3,0)}if(i==3)P.box(a-1,160,6,18,SLATE,.7,2)}}
  {const x=724;P.box(x,128,44,122,CREAM,.62,1);P.box(x-4,246,52,8,PINEW,.62,2);P.box(x-4,122,52,8,PINEW,.6,2);for(let j=0;j<14;j++)P.box(x+7,236-j*8,18+((j*7)%14),2,SOOT,.85,0),P.box(x+34,236-j*8,4,3,(j%5==3)?RED:GREEN,.6,0)}
  // bunting under the beam, and lamps with their pools of light
  P.box(0,336,1280,18,WOOD,.46,3);for(let i=0;i<1280;i+=160)P.box(i+60,300,12,36,WOOD,.42,2);
  for(let i=0;i<1280;i+=20){const u=(i%160)/160,y=334-52*u*(1-u);for(let j=0;j<13;j++)P.box(i+3+j*.5,y-j,14-j,1,[RED,GREEN,GOLD,BLUE][i/20%4],.52-j*.008,0);P.box(i,y,20,1,CREAM,.6,0)}
  for(const x of[285,610,925,1250]){P.box(x,318,2,20,SOOT,.6,0);for(let j=0;j<9;j++)P.box(x-12+j*1.2,310+j,26-j*2.4,1,GREEN,.62-j*.01,0);P.box(x-4,306,10,4,FLAME,.8,0);P.light(x+1,300,135,.3)}
  P.area(0,365,1280,T-365,(i,j)=>[WOOD,(i%90<16?.34:.13)+(i%90==0?.14:0)-j*.0003]);return P.done()}
function shopRoom(){const P=plate(1280,360);seed=6;
  const bench=(x,w)=>{for(const a of[x+8,x+w-22]){P.box(a,0,14,46,WOOD,.42,2)}P.box(x+14,14,w-28,7,WOOD,.36,1);P.box(x-4,46,w+8,10,PINEW,.6,2);P.shade(x,46,w,10,(i,j)=>Math.sin(i*.3+j)*.03);P.box(x+30,34,40,12,WOOD,.5,2);P.box(x+47,39,6,3,GOLD,.6,0);P.box(x+80,34,40,12,WOOD,.48,2);P.box(x+97,39,6,3,GOLD,.6,0)};
  // bench one: a rocking horse being painted, pots and brushes
  bench(40,190);TOY.horse(P,100,56);[[RED,140],[GREEN,154],[BLUE,168]].forEach(([m,a])=>{P.box(a,56,11,10,SLATE,.6,1);P.box(a,64,11,3,m,.66,0);P.box(a+4,66,1,10,PINEW,.6,0);P.box(a+3,75,3,4,m,.6,0)});P.box(195,56,18,14,SLATE,.5,2);P.box(200,70,8,3,SLATE,.6,1);
  // the stove, with a kettle
  {const x=300;P.box(x-6,0,72,5,STONE,.5,1);P.box(x,8,60,56,SOOT,.75,2);for(const a of[x+4,x+48])P.box(a,4,8,6,SOOT,.6,1);P.box(x+14,18,32,24,SOOT,.35,-2);P.area(x+17,21,26,18,(i,j)=>[FLAME,Math.max(.05,.75-j*.045+Math.sin(i*.9)*.18)]);for(let i=0;i<4;i++)P.box(x+18+i*7,21,2,18,SOOT,.4,0);P.box(x-4,64,68,6,SOOT,.85,2);P.box(x+22,70,14,290,SOOT,.6,3);for(const y of[96,140,200,262,320])P.box(x+20,y,18,4,SOOT,.85,1);P.area(x+42,70,18,13,(i,j)=>Math.abs(i-9)<9-j*.3?[RED,.62-i*.015]:0);P.box(x+49,83,4,3,GOLD,.6,0);P.light(x+30,30,120,.4)}
  // a machine that wraps, all wheels and pipes
  {const x=430,wheel=(a,b,r)=>{for(let k=0;k<r*2.2;k++){const w=k/(r*2.2)*TAU;P.box(a+Math.cos(w)*(r+1)-1,b+Math.sin(w)*(r+1)-1,3,3,GOLD,.5,0)}ball(P,a,b,r,GOLD,.42);ball(P,a,b,r-3,WOOD,.3);for(let k=0;k<3;k++)for(let q=-r+2;q<r-2;q++)P.box(a+Math.cos(k*TAU/6)*q,b+Math.sin(k*TAU/6)*q,2,2,GOLD,.5,0);ball(P,a,b,2,GOLD,.6)};
    P.box(x,0,150,10,WOOD,.4,2);P.box(x+6,10,60,62,BLUE,.5,2);P.box(x+12,46,48,18,BLUE,.36,-2);for(let i=0;i<3;i++){P.box(x+16+i*15,49,11,11,CREAM,.7,1);P.box(x+21+i*15,54,1,5,RED,.6,0)}wheel(x+22,27,10);wheel(x+45,24,7);P.box(x+30,72,8,26,GOLD,.5,2);P.box(x+30,94,40,8,GOLD,.55,2);P.box(x+66,56,8,46,GOLD,.5,2);
    P.box(x+66,26,84,8,SOOT,.7,2);for(let a=x+72;a<x+150;a+=12)ball(P,a,24,3,SLATE,.55);P.box(x+140,0,8,26,WOOD,.44,1);[[RED,GOLD,84],[GREEN,CREAM,112]].forEach(([m,r,a])=>{P.box(x+a,34,18,15,m,.45,1);P.box(x+a+7,34,4,15,r,.5,0);P.box(x+a+4,49,4,3,r,.55,0);P.box(x+a+10,49,4,3,r,.5,0)})}
  // Santa's sleigh, half painted
  {const x=660;for(let i=0;i<150;i++){const c=i>126?(i-126)**2*.045:0;P.box(x+i,5+c,1,4,GOLD,.6,0)}for(const a of[x+28,x+70,x+108])P.box(a,8,4,14,GOLD,.5,1);
    P.area(x,20,140,58,(i,j)=>{const back=i<44?56-Math.max(0,i-12)*.9:i>104?20+(i-104)**1.25*.42:26;if(j>back||j<(i<14?(14-i)*1.1:0)||i>104&&j<(i-104)*.5)return;const raw=i>84+Math.sin(j*.5)*5;return[raw?PINEW:RED,.52-(j<4?.15:0)+(j>back-3?.2:0)+Math.sin(i*.05)*.05]});for(let i=8;i<84;i+=2)P.box(x+i,34+Math.sin(i*.22)*4,2,2,GOLD,.6,0);
    P.box(x+92,0,12,12,SLATE,.6,1);P.box(x+92,10,12,3,RED,.7,0)}
  // bench two: trains and dolls, and a lamp
  bench(880,200);TOY.train(P,896,56);TOY.doll(P,972,56);TOY.robot(P,990,56);TOY.drum(P,1018,56);{const t=1062;P.box(t-5,56,12,3,GOLD,.6,1);P.box(t,59,2,20,GOLD,.55,0);P.area(t-9,76,20,13,(i,j)=>Math.abs(i-10)<9-j*.4?[FLAME,.5-Math.abs(i-9)*.03]:0);P.light(t,76,80,.36)}
  // a basket of wood, a sack, and a very big bear
  P.area(1120,0,44,26,(i,j)=>Math.abs(i-22)<17+j*.2?[LEATH,.5+((i>>2)+(j>>2))%2*.16-i*.004]:0);for(let k=0;k<4;k++)P.box(1124+k*9,24+k%2*4,12,8,PINEW,.6,2);
  P.area(1180,0,46,56,(i,j)=>{const u=(i-23)/(j<44?22-Math.max(0,j-20)*.45:11+(j-44)*.4);return Math.abs(u)<1?[LEATH,.46-u*.16+Math.sin(i*.7+j*.05)*.05]:0});P.box(1190,42,26,4,GOLD,.55,1);
  const img=P.done();return img}
const shopFloor=()=>{const P=plate(128,72);P.area(0,0,128,72,(i,j)=>{const y=71-j,r=Math.floor(y/11),k=(i+r*41)%64;return[PINEW,.44-(k==0?.25:0)-(y%11==0?.22:0)+(y%11==1?.12:0)+Math.sin((i+r*31)*.2+Math.sin(j*.6)*1.4)*.05+((r*5+Math.floor((i+r*41)/64)*3)%4)*.03-y*.001]});return P.done()};
const LETTER={S:['.###.','#...#','#....','.###.','....#','#...#','.###.'],A:['..#..','.#.#.','#...#','#...#','#####','#...#','#...#'],N:['#...#','##..#','##..#','#.#.#','#..##','#..##','#...#'],T:['#####','..#..','..#..','..#..','..#..','..#..','..#..'],X:['.#.#.','#####','#####','#####','.###.','..#..','.....']};
const toyBlock=i=>sprite(36,36,x=>{const[a,b,d]=[['#e23b46','#ff7a78','#9c1830'],['#2f7fd8','#7fb8ff','#1b4a90'],['#2aa35a','#74d894','#14663a'],['#f0a51e','#ffd873','#a8640a'],['#9a5fd8','#cda2ff','#5a2f92']][i];R(x,D,0,0,36,36);R(x,a,1,1,34,34);R(x,b,1,1,34,3);R(x,b,1,1,3,34);R(x,d,1,32,34,3);R(x,d,32,3,3,32);R(x,D,6,6,24,24);R(x,'#fff3d8',7,7,22,22);R(x,'#e2c9a0',7,27,22,2);LETTER['SANTX'[i]].forEach((r,y)=>[...r].forEach((k,q)=>k=='#'&&R(x,a,10+q*3+(q>2?0:0),8+y*3-1,3,3)))});
const toyTop=v=>sprite(34,46,x=>{if(v==0){ // a teddy
    for(const[a,b,r]of[[17,33,11],[17,17,10],[9,9,4],[25,9,4],[8,41,4],[26,41,4]])disc(x,D,a,b,r+1,R);for(const[a,b,r]of[[9,9,3],[25,9,3],[17,33,10],[17,17,9],[8,41,3],[26,41,3]])disc(x,'#b9793f',a,b,r-1,R);disc(x,'#d9a066',15,14,5,R);disc(x,'#e8c08a',17,35,5,R);disc(x,'#f2d8b0',17,20,3,R);R(x,D,12,14,3,3);R(x,D,20,14,3,3);R(x,D,16,18,3,2);R(x,'#d8232f',9,25,16,3);R(x,'#d8232f',12,27,4,5)}
  if(v==1){ // a robot
    R(x,D,16,0,3,6);R(x,'#ffd34d',16,0,3,3);R(x,D,7,5,20,15);R(x,'#8fb4d8',8,6,18,13);R(x,'#c4dcf2',8,6,18,2);R(x,D,10,10,6,5);R(x,D,19,10,6,5);R(x,'#9df5b8',11,11,4,3);R(x,'#9df5b8',20,11,4,3);R(x,D,12,16,10,2);R(x,D,4,20,26,17);R(x,'#6f97c2',5,21,24,15);R(x,'#a9c8e6',5,21,24,2);R(x,'#ffd34d',9,25,5,5);R(x,'#d8232f',16,25,4,5);R(x,'#2aa35a',22,25,4,5);R(x,D,9,37,6,9);R(x,D,19,37,6,9);R(x,'#6f97c2',10,37,4,7);R(x,'#6f97c2',20,37,4,7)}
  if(v==2){ // a jack in the box that has jumped out
    R(x,D,16,0,3,4);disc(x,D,17,13,10,R);disc(x,'#ffd9b8',17,14,8,R);for(let j=0;j<9;j++){R(x,'#8b3aa8',9+j*.6,9-j,8-j*.6,1);R(x,'#1fa7a0',17,9-j,8-j*.6,1)}R(x,'#ffd34d',7,2,3,3);R(x,'#ffd34d',24,2,3,3);R(x,D,13,13,2,3);R(x,D,20,13,2,3);disc(x,'#d8232f',17,17,1,R);for(let k=0;k<6;k++){R(x,D,9+(k%2)*2,24+k*4-1,15,4);R(x,k%2?'#ffd34d':'#fff',10+(k%2)*2,24+k*4,13,2)}}});
const toyBall=i=>sprite(32,38,x=>{const C=[['#e23b46','#fff'],['#2f7fd8','#ffd34d'],['#2aa35a','#fff'],['#f0a51e','#e23b46'],['#9a5fd8','#fff']][i];R(x,D,12,0,8,8);R(x,'#ffe07a',14,2,4,5);disc(x,D,16,21,14,R);for(let y=-12;y<=12;y++)for(let q=-12;q<=12;q++)if(Math.hypot(q,y)<12.6){const w=((Math.atan2(y+3,q+3)/TAU*6+12)%2)<1;R(x,C[w?0:1],16+q,21+y,1,1)}for(let y=4;y<=12;y++)R(x,'#00000030',16-Math.sqrt(156-y*y),21+y,2*Math.sqrt(156-y*y),1);disc(x,'#ffe07a',13,18,2,R);R(x,'#fff',8,13,4,3)});

// ===== Castle Gate =====
function castleFar(){const P=plate(1280,250);seed=12;
  for(let i=0;i<1280;i++){const h=62+34*Math.abs(Math.sin(i*TAU/1280*3+.6))+16*Math.sin(i*TAU/1280*8)+7*Math.sin(i*TAU/1280*31)+3*Math.sin(i*TAU/1280*77);const f=Math.sin(i*TAU/1280*17)+Math.sin(i*TAU/1280*41)*.6;for(let j=0;j<h;j++)P.p(i,j,h-j<12+5*Math.sin(i*.4)?SNOW:SLATE,h-j<12+5*Math.sin(i*.4)?.34+f*.06:.34+f*.09-(h-j)*.001)}
  // the king's castle on its hill
  const wall=(x,y,w,h,v)=>{P.area(x,y,w,h,(i,j)=>[SLATE,v+(i<2?.14:0)-(i>w-4?.14:0)+((j%9==0||(i+(Math.floor(j/9)%2)*7)%14==0)?-.07:0)-i/w*.06]);for(let a=0;a<w;a+=8){P.box(x+a,y+h,5,6,SLATE,v+.05,1);P.box(x+a,y+h+6,5,1,SNOW,.62,0)}};
  const spire=(x,y,w,h,v,n)=>{wall(x,y,w,h,v);for(let j=0;j<n;j++){const k=(w/2+3)*(1-j/n);for(let i=-k;i<=k;i++)P.p(x+w/2+i,y+h+6+j,DUSK,.5-i/k*.14+(j%5==0?-.08:0));for(let q=0;q<2;q++)P.p(x+w/2-k+q,y+h+7+j,SNOW,.6)}P.box(x+w/2,y+h+6+n,1,9,GOLD,.6,0);P.box(x+w/2+1,y+h+10+n,8,5,RED,.6,0)},lit=(x,y,w=4,h=8)=>{P.box(x-1,y-1,w+2,h+2,SLATE,.12,0);P.box(x,y,w,h,FLAME,.5,0);P.p(x,y+h-1,SLATE,.12);P.p(x+w-1,y+h-1,SLATE,.12);P.light(x+w/2,y+h/2,17,.26)};
  for(const[o,s]of[[330,1],[1000,.7]]){for(let i=-150;i<150;i++){const h=58*s*Math.cos(i/150*Math.PI/2)**.7;for(let j=0;j<h;j++)P.p(o+i,j,j>h-4?SNOW:SLATE,j>h-4?.6:.3+Math.sin(i*.2+j*.3)*.03)}
    const b=50*s;wall(o-74*s,b,148*s,34*s,.42);spire(o-90*s,b-6,26*s,62*s,.46,34*s);spire(o+66*s,b-6,26*s,56*s,.42,32*s);wall(o-36*s,b,72*s,66*s,.46);spire(o-14*s,b+20,28*s,84*s,.5,44*s);spire(o-44*s,b+10,18*s,66*s,.48,28*s);spire(o+28*s,b+10,18*s,60*s,.44,26*s);
    P.area(o-11*s,b,22*s,30*s,(i,j)=>{const u=i-11*s;return j<20*s||u*u+(j-20*s)**2<(11*s)**2?[SOOT,.4]:0});P.area(o-8*s,b,16*s,24*s,(i,j)=>[FLAME,.24+(i%4==0?-.2:0)+(j%6==0?-.2:0)]);P.light(o,b+8,50,.3);
    for(const[a,c]of[[-80,28],[-80,44],[76,26],[76,40],[-26,44],[-10,48],[12,48],[-3,76],[-3,92],[-37,60],[35,56],[-56,18],[48,18]])lit(o+a*s,b+c*s,Math.max(2,4*s),Math.max(4,8*s))}
  return P.done()}
function castleMid(){const P=plate(1280,190);seed=44;const hill=i=>26+9*Math.sin(i*TAU/1280*2+1)+5*Math.sin(i*TAU/1280*5)+2*Math.sin(i*TAU/1280*13);
  // the road wall: battlements, banners and torches
  for(const[x,w]of[[60,330],[720,300]]){P.area(x,0,w,92,(i,j)=>{const r=Math.floor(j/12),k=(i+(r%2)*13)%26;return[STONE,.3+((i*3+r*17)%5)*.012+(k==0||j%12==0?-.12:j%12==11?.07:0)-(92-j)*.0009]});P.box(x-3,88,w+6,6,STONE,.46,2);for(let a=0;a<w;a+=26){P.box(x+a,94,17,15,STONE,.36,2);P.box(x+a-1,109,19,3,SNOW,.66,1)}
    for(const t of[0,w-40]){P.area(x+t-6,0,52,138,(i,j)=>{const r=Math.floor(j/12),k=(i+(r%2)*9)%18;return[STONE,.42-Math.abs(i-18)*.007+(k==0||j%12==0?-.11:j%12==11?.06:0)]});P.box(x+t-10,132,60,7,STONE,.5,2);for(let a=0;a<60;a+=15){P.box(x+t-10+a,139,10,12,STONE,.42,2);P.box(x+t-11+a,151,12,3,SNOW,.68,1)}P.box(x+t+16,96,8,20,SOOT,.3,-1);P.box(x+t+18,98,4,16,FLAME,.34,0);P.light(x+t+20,104,34,.2)}
    for(let a=64;a<w-60;a+=66){ // a banner, then a torch
      P.box(x+a-3,84,28,3,GOLD,.55,1);P.area(x+a,42,22,42,(i,j)=>j<Math.abs(i-11)*.7?0:[a%132<66?RED:BLUE,.5+Math.sin(i*.5)*.08-(i<2||i>19?-.1:0)]);P.box(x+a+9,58,4,14,GOLD,.6,0);P.box(x+a+5,63,12,4,GOLD,.6,0);
      const t=x+a+40;P.box(t,56,4,14,WOOD,.5,1);P.box(t-2,68,8,4,GOLD,.5,1);[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[1,2],[2,2],[1,3],[2,3],[1,4],[2,5]].forEach(([i,j])=>P.p(t+i,72+j,FLAME,j<2?.9:.55));P.light(t+2,74,52,.42)}}
  for(let i=0;i<1280;i++){const h=hill(i);for(let j=0;j<h;j++)P.p(i,j,SNOW,.56+(j>h-3?.2:0)-(h-j)*.006+Math.sin(i*.07+j*.2)*.02)}
  // firs heavy with snow, blue so that nobody takes them for obstacles
  for(const[x,s]of[[20,74],[42,54],[440,88],[472,62],[505,96],[540,70],[600,58],[640,84],[676,64],[1060,78],[1092,98],[1130,66],[1180,86],[1225,60],[1254,92]]){const y=hill(x)-3;P.box(x-2,y,4,8,WOOD,.3,0);for(let j=0;j<s;j++){const u=j/s,k=(1-u)*s*.27*(.62+.38*(1-(u*6%1)))+1;for(let i=-k;i<=k;i++){const top=(u*6%1)<.3;P.p(x+i,y+6+j,top?SNOW:SLATE,top?.46-i/k*.12:.34-i/k*.1)}}}
  // a page's footprints and a peasant with his wood are gone home, but a cottage is lit
  for(const x of[560,1160]){const y=hill(x)-6;gable(P,x,y,46,20,24,STONE,SLATE,.36,.4,2);P.box(x+32,y+30,7,16,STONE,.42,1);P.box(x+31,y+46,9,2,SNOW,.7,0)}
  return P.done()}
function castleNear(){const P=plate(1280,46);for(let i=0;i<1280;i++){const h=15+6*Math.sin(i*TAU/1280*4)+4*Math.sin(i*TAU/1280*9+1)+Math.sin(i*TAU/1280*37);for(let j=0;j<h;j++)P.p(i,j,SNOW,.74+(j>h-2?.2:0)-(h-j)*.012)}
  for(let x=20;x<1280;x+=64)if((x*7)%5<3){const h=15+6*Math.sin(x*TAU/1280*4)+4*Math.sin(x*TAU/1280*9+1);for(let k=0;k<3;k++){P.box(x+k*12,h-3,4,16+k%2*2,WOOD,.42,1);P.box(x+k*12-1,h+13+k%2*2,6,2,SNOW,.9,0)}P.box(x-3,h+3,34,3,WOOD,.4,1)}return P.done()}
const castleBlock=i=>sprite(36,36,x=>{R(x,D,0,0,36,36);R(x,'#7f8aa8',1,1,34,34);const B=[[1,6,16,9],[18,6,17,9],[1,16,9,9],[11,16,15,9],[27,16,8,9],[1,26,18,9],[20,26,15,9]];for(const[a,b,w,h]of B){const v=(a*3+b+i*7)%3;R(x,'#4c5674',a,b,w,h);R(x,['#8c97b6','#98a3c0','#808bab'][v],a,b,w-1,h-1);R(x,'#b8c2da',a,b,w-1,1)}R(x,'#4c5674',1,34,34,1);R(x,'#f4faff',1,1,34,4);R(x,'#c3d6ea',1,5,34,1);for(let k=0;k<5;k++)R(x,'#f4faff',3+k*7+(i%3),5,3,2+(k+i)%3);if(i==1){R(x,D,14,15,8,14);R(x,'#ffb84a',15,16,6,12);R(x,'#ffe58a',16,18,4,8);R(x,D,17,16,2,12)}if(i==3){R(x,'#d8232f',12,11,12,17);R(x,'#93142c',12,11,2,17);R(x,'#ffd34d',17,14,2,10);R(x,'#ffd34d',14,17,8,2);R(x,'#7f8aa8',12,26,3,2);R(x,'#7f8aa8',21,26,3,2)}});
const castleTop=v=>sprite(34,46,x=>{if(v==0){ // a knight's helmet
    R(x,D,8,10,18,30);R(x,D,6,14,22,22);R(x,'#aab6d0',9,12,16,26);R(x,'#dfe8f6',9,12,5,24);R(x,'#6f7c9c',22,14,3,24);R(x,D,9,21,16,3);R(x,D,16,18,2,18);for(let k=0;k<3;k++)R(x,D,11,28+k*3,4,1),R(x,D,19,28+k*3,4,1);R(x,'#ffd34d',7,38,20,3);R(x,D,6,41,22,5);R(x,'#aab6d0',7,41,20,3);for(let j=0;j<11;j++){R(x,D,12-j*.6,j,11,1);R(x,j%3?'#d8232f':'#ff6a5e',13-j*.6,j,9,1)}}
  if(v==1){ // a burning brazier
    R(x,D,15,30,4,16);R(x,D,8,43,18,3);R(x,D,6,24,22,8);R(x,'#59627e',7,25,20,5);R(x,'#8f9ab8',7,25,20,1);for(let i=-9;i<=9;i++){const h=Math.round((20-Math.abs(i)*1.7)*(1+.25*Math.sin(i*2.1)));R(x,'#c9402a',17+i,25-h,1,h);R(x,'#f59a38',17+i,25-h*.7,1,h*.7);R(x,'#ffe58a',17+i,25-h*.4,1,h*.4)}}
  if(v==2){ // a banner on a pole
    R(x,D,15,0,5,46);R(x,'#c79a45',16,2,3,44);disc(x,D,17,3,3,R);disc(x,'#ffd34d',17,3,1,R);R(x,D,4,7,26,3);R(x,D,5,9,24,26);R(x,'#2f62c4',6,10,22,20);for(let j=0;j<5;j++){R(x,'#2f62c4',6,30+j,11-j*2.2,1);R(x,'#2f62c4',17+j*2.2,30+j,11-j*2.2,1)}R(x,'#6f9cf0',6,10,3,20);R(x,'#ffd34d',10,20,14,5);for(const a of[10,16,22])R(x,'#ffd34d',a,15,2,6)}});
const castleBall=i=>sprite(32,38,x=>{const[a,b,d]=[['#d0303c','#ff8a86','#7c1024'],['#2f62c4','#86aaff','#163070'],['#8b3aa8','#d08af0','#4c1a62'],['#23834b','#74d49a','#0f4a2a'],['#d98a1e','#ffd27a','#8a4e08']][i];disc(x,D,16,21,14,R);disc(x,d,16,21,12,R);disc(x,a,15,20,11,R);disc(x,b,11,15,3,R);R(x,'#fff',9,13,3,2);R(x,D,4,19,25,6);R(x,'#ffd34d',5,20,23,4);R(x,'#fff3b0',5,20,23,1);for(let k=0;k<4;k++)R(x,'#c0303a',7+k*6,21,2,2);R(x,D,9,1,14,8);R(x,'#ffd34d',10,5,12,3);for(const q of[10,15,20])R(x,'#ffd34d',q,2,2,4)}); // an orb with a crown

// ===== Rooftop Run =====
function townFar(){const P=plate(1280,230);seed=8;
  for(let i=0;i<1280;i++){const h=66+12*Math.sin(i*TAU/1280*3)+8*Math.sin(i*TAU/1280*7+2);for(let j=0;j<h;j++)P.p(i,j,DUSK,.2+(j>h-3?.12:0))}
  let x=0,n=0;while(x<1260){const w=26+rnd()*30|0,h=44+rnd()*44|0;gable(P,x,0,Math.min(w,1278-x),h,14+rnd()*16|0,DUSK,DUSK,.36+rnd()*.06,.46,n++,false);if(n%3==0){P.box(x+w*.7,h+8,6,18,DUSK,.42,1)}x+=w+(rnd()*6|0)-2}
  for(const[a,s]of[[300,1],[930,.8]]){ // church spires and a clock tower
    P.box(a,0,30*s,130*s,DUSK,.42,2);for(let j=0;j<70*s;j++){const k=(17*s)*(1-j/(70*s));for(let i=-k;i<=k;i++)P.p(a+15*s+i,130*s+j,DUSK,.54-i/k*.12)}P.box(a+15*s,200*s,1,10,GOLD,.6,0);P.box(a+15*s-3,206*s,7,1,GOLD,.6,0);P.box(a+9*s,96*s,12*s,18*s,FLAME,.3,0);P.box(a+14*s,96*s,2,18*s,DUSK,.3,0);P.light(a+15*s,104*s,34,.2)}
  P.light(620,10,300,.12);return P.done()}
function townMid(){const P=plate(1280,176);seed=52;
  const roof=(x,w,h,n,m,k)=>{ // a house front: timber, plaster, a row of windows, and a big snowy roof
    P.box(x,0,w,h,m,.4,1);P.shade(x,0,w,h,(i,j)=>-i/w*.1-(j>h-7?.12:0));for(const a of[0,w/2-2,w-5])P.box(x+a,0,5,h,WOOD,.42,1);P.box(x,h-5,w,5,WOOD,.44,1);P.box(x,h/2-2,w,4,WOOD,.42,1);
    for(let c=0;c<2;c++){const a=x+w*(c?.75:.25)-9,b=h/2+6;P.box(a-2,b-2,22,h/2-14,WOOD,.55,1);const lit=(k+c)%3;P.area(a,b,18,h/2-18,(i,j)=>[lit?FLAME:SLATE,lit?.36+j*.006:.25]);P.box(a+8,b,2,h/2-18,WOOD,.5,0);P.box(a,b+8,18,2,WOOD,.5,0);P.box(a-3,b-5,24,4,WOOD,.6,1);P.box(a-3,b-1,24,2,SNOW,.7,0);if(lit){P.light(a+9,b+8,46,.26);P.box(a+4,b,2,6,CREAM,.8,0)}for(const d of[-7,20])P.box(a+d,b-1,5,h/2-15,[GREEN,RED,BLUE][k%3],.46,1)}
    for(let j=0;j<n;j++){const q=(w/2+9)*(1-j/n);for(let i=-q;i<=q;i++){const r=Math.floor(j/7),t=((i+400+(r%2)*6)%12)|0,snow=j>n*.55-6*Math.sin(i*.17+k)-Math.abs(i)*.12||j<4;P.p(x+w/2+i,h+j,snow?SNOW:SLATE,snow?.52-(i>0?.12:0)+(j>n*.55?.1:0):.42-(j%7==0||t==0?.13:0)-(i>0?.1:0))}}
    for(let i=-w/2-9;i<w/2+9;i++){const q=2+((i*13+k*7)%7+7)%7*((i&3)==0?1.1:.2);for(let j=0;j<q;j++)P.p(x+w/2+i,h-j,SNOW,.78-j*.05)} // icicles
    for(let i=-w/2-6;i<w/2+6;i+=9){const v=((i/9|0)+k+30)%4/3;P.p(x+w/2+i,h-3,BULB,v);P.p(x+w/2+i+1,h-3,BULB,v);P.light(x+w/2+i,h-3,8,.22)}
    if(n>40){const a=x+w/2-12,b=h+n*.22;P.box(a,b,24,20,m,.46,1);P.box(a+6,b+4,12,13,WOOD,.5,1);P.box(a+8,b+5,8,11,FLAME,.46,0);P.box(a+11,b+5,2,11,WOOD,.5,0);P.light(a+12,b+10,32,.26);for(let j=0;j<14;j++)P.box(a-4+j*1.15,b+20+j,32-j*2.3,1,SNOW,.66-j*.008,0)} // a dormer
    const a=x+w*.78,b=h+n*.3;P.box(a,b,15,n*.55,BRICK,.44,2);for(let j=4;j<n*.55;j+=5)P.box(a+1,b+j,13,1,BRICK,.24,0);P.box(a-2,b+n*.55,19,4,STONE,.5,1);P.box(a-2,b+n*.55+4,19,3,SNOW,.82,1)};
  let x=6,k=0;while(x<1190){const w=92+(k*37%44),h=46+(k*23%22);roof(x,Math.min(w,1268-x),h,42+(k*17%20),[CREAM,GLOWY,DUSK,STONE,BRICK][k%5],k);x+=w+16+(k*11%12);k++}
  for(let i=0;i<1280;i++)for(let j=0;j<7+2*Math.sin(i*TAU/1280*20);j++)P.p(i,j,SNOW,.5+j*.02);
  // street lamps between the houses
  for(let a=0;a<8;a++){const X=a*160+98;P.box(X,0,3,50,SOOT,.7,1);P.box(X-3,50,9,2,SOOT,.8,0);P.box(X-2,52,7,10,FLAME,.62,0);P.box(X-3,62,9,3,SOOT,.8,1);P.box(X-2,65,7,2,SNOW,.8,0);P.light(X+1,56,56,.34)}
  return P.done()}
const roofFloor=()=>{const P=plate(96,96);P.area(0,0,96,96,(i,j)=>{const y=95-j;if(y<9+2*Math.sin(i/96*TAU*3))return[SNOW,.94-y*.03];if(y<12+2*Math.sin(i/96*TAU*3))return[SNOW,.5];const r=Math.floor((y-12)/12),u=(i+(r%2)*8)%16,v=(y-12)%12,cut=v>8&&(u<(v-8)*1.4||u>16-(v-8)*1.4);return[SLATE,.5+((i+(r%2)*8>>4)*7+r*5)%4*.03-(cut||u==0?.22:0)+(v<2?-.12:v==7?.08:0)-y*.002]});return P.done()};
const roofBlock=i=>sprite(36,36,x=>{R(x,D,0,0,36,36);R(x,'#5a2226',1,1,34,34);for(let r=0;r<4;r++)for(let k=-1;k<3;k++){const a=1+k*16+(r%2)*8,b=2+r*8,l=Math.max(1,a),w=Math.min(35,a+15)-l;if(w<=0)continue;const v=(k*3+r*5+i*7+6)%4;R(x,['#c4533e','#b24636','#d2654a','#a63e34'][v],l,b,w,7);R(x,'#e98a66',l,b,w,1);R(x,'#8a3029',l,b+6,w,1)}R(x,'#ffffff18',1,1,4,34);R(x,'#00000028',29,1,6,34);if(i==2){R(x,'#f4faff',1,1,34,5);R(x,'#c3d6ea',1,6,34,1);for(let k=0;k<4;k++)R(x,'#f4faff',4+k*8,6,4,2+k%2*2)}if(i==4){for(let k=0;k<36;k+=1)R(x,k%6<3?'#2f7c55':'#1d5a3f',k,14+Math.round(5*Math.sin(k/35*Math.PI)),1,4);for(let k=3;k<34;k+=7)R(x,LIT[k%5],k,18+Math.round(5*Math.sin(k/35*Math.PI)),3,3)}});
const roofTop=v=>sprite(34,46,x=>{if(v==0){ // a chimney pot, smoking
    for(const[a,b,r]of[[21,6,6],[14,11,5],[18,17,4]]){disc(x,'#4a4a66',a,b,r,R);disc(x,'#d5dcec',a,b,r-1,R);disc(x,'#fff',a-1,b-2,Math.max(1,r-3),R)}R(x,D,9,21,16,25);R(x,'#d2784a',11,23,12,23);R(x,'#f0a070',11,23,3,23);R(x,'#9c4c30',20,23,3,23);R(x,D,7,20,20,6);R(x,'#e08a58',8,21,18,4);R(x,'#fff',8,20,18,2)}
  if(v==1){ // a weathercock
    R(x,D,16,16,3,30);R(x,'#c79a45',17,16,1,30);R(x,D,5,33,25,3);R(x,'#ffd34d',6,34,23,1);R(x,D,4,31,3,7);R(x,D,28,31,3,7);const m=['..............##..','.............####.','#............#####','##..........###...','###........####...','####......#####...','.####....######...','.#############....','..############....','...##########.....','....########......','.....######.......','.......##.........'];m.forEach((r,y)=>[...r].forEach((k,q)=>{if(k=='#'){R(x,D,7+q,2+y,3,3)}}));m.forEach((r,y)=>[...r].forEach((k,q)=>{if(k=='#')R(x,y<3&&q>12?'#d8232f':'#ffd34d',8+q,3+y,1,1)}));R(x,D,23,5,1,1)}
  if(v==2){ // Santa's boots, stuck in the chimney
    R(x,D,7,40,20,6);R(x,'#e08a58',8,41,18,5);for(const a of[8,18]){R(x,D,a,13,9,28);R(x,'#c9242f',a+1,20,7,20);R(x,'#ff6a5e',a+1,20,2,20);R(x,'#fff',a,17,9,4);R(x,D,a-(a<10?3:0),4,12,13);R(x,'#3a3550',a-(a<10?2:-1),5,10,11);R(x,'#6a6488',a-(a<10?2:-1),5,10,2)}}});
const lantern=i=>sprite(32,38,x=>{const[a,b,d]=[['#ff8a3a','#ffe08a','#b04a18'],['#ff5a5a','#ffc0a0','#a01e30'],['#ffc83a','#fff3b0','#b87a10'],['#5fc8a0','#d0ffe0','#1f7a5a'],['#e86ab0','#ffd0e8','#92306a']][i];R(x,D,11,0,10,9);R(x,'#c79a45',12,2,8,5);disc(x,D,16,21,14,R);disc(x,d,16,21,12,R);disc(x,a,16,20,11,R);disc(x,b,16,20,6,R);disc(x,'#fffbe0',16,20,3,R);for(const q of[-8,-4,4,8])for(let y=-10;y<=10;y++)R(x,d,16+q*Math.sqrt(1-(y/13)**2),21+y,1,1);R(x,D,11,31,10,4);R(x,'#c79a45',12,32,8,2)}); // paper lanterns, glowing
const stoneTile=()=>{const P=plate(64,96);seed=3;P.area(0,0,64,96,(i,j)=>[STONE,.08]);for(let r=0;r<6;r++)for(let k=0;k<2;k++){const x=k*32+(r%2)*13,y=r*16,v=.32+rnd()*.12,w=rnd()*6;P.area(x+1,y+1,30,14,(i,j)=>(i==0||i==29)&&(j==0||j==13)?0:[STONE,v+(j>11?.14:0)-(j<2?.13:0)+(i<2?.08:i>27?-.1:0)+.05*Math.sin(i*.4+j*.6+w)+((i*11+j*23+r)%41==0?-.16:0)]);if(rnd()<.4)P.area(x+4,y+11,12,3,(i,j)=>Math.sin(i*1.3+j)>-.2?[GREEN,.4]:0)}return P.done()};
const woodTile=()=>{const P=plate(64,96);seed=9;for(let r=0;r<4;r++)for(let k=0;k<2;k++){const x=k*32,y=r*24,m=[RED,BLUE,GREEN,GOLD][(r+k*2)%4];P.box(x,y,32,24,m,m==GOLD?.3:.36,2);P.box(x+7,y+5,18,14,m,m==GOLD?.2:.24,-1);P.box(x+13,y+9,6,6,CREAM,.4,1);P.shade(x,y,32,24,()=>-.03)}return P.done()};
const shingleTile=()=>{const P=plate(64,96);P.area(0,0,64,96,(i,j)=>{const y=95-j,r=Math.floor(y/12),u=(i+(r%2)*8)%16,v=y%12,cut=v>8&&(u<(v-8)*1.4||u>16-(v-8)*1.4);return[DUSK,.42+(((i+(r%2)*8)>>4)*7+r*5)%4*.04-(cut||u==0?.24:0)+(v<2?-.12:v==7?.1:0)]});return P.done()};
const nightOut=(cols,H0=340)=>x=>{for(let y=0;y<H0;y++)for(let i=0;i<640;i++){const v=y/H0*(cols.length-1),k=Math.min(cols.length-1,Math.floor(v+BAYER[(y&3)*4+(i&3)]*.9));x.fillStyle=cols[k];x.fillRect(i,y,1,1)}};
