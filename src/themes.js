// ---------- one look per level. Only paint lives here: nothing in this file can move an obstacle or change what he hits ----------
// layers: parallax tiles (f speed, up height above the ground). blocks 36x36 and toppers 34x46 make the towers, balls are 32x38.
// wall 64x96 and rim 64x13 (drawn for the lower edge, mirrored for the upper) make the caves; without them he flies the candy cane caves.
const W3=(x,c,a,b,w,h)=>{for(const o of[-L,0,L])R(x,c,a+o,b,w,h)};
const disc=(x,c,cx,cy,r,f=W3)=>{for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r+r*.6-y*y));f(x,c,cx-w,cy+y,w*2+1,1)}};
const tri=(x,c,cx,y,h,k)=>{for(let j=0;j<h;j++)W3(x,c,cx-j*k,y+j,j*k*2+1,1)};
const sprite=(w,h,f)=>{const[c,x]=mk(w,h);f(x);return c};
const swag=(x,y,n,d,bow)=>{const w=L/n;for(let i=0;i<L;i+=2){const u=(i%w)/w,q=y+Math.round(4*d*u*(1-u));R(x,'#174a35',i,q,3,9);R(x,'#2c7550',i,q+(i%8<4?1:4),2,3);if(i%20==0)R(x,LIT[(i/20)%5],i,q+7,3,4)}
  for(let i=0;i<n;i++){W3(x,bow,i*w-8,y-3,16,8);W3(x,'#6e1426',i*w-2,y-3,4,9);W3(x,bow,i*w-6,y+5,4,12);W3(x,bow,i*w+2,y+5,4,12)}};
const once=f=>{let v;return()=>v??=(seed=99,f())};
const LOOK={
first:()=>({layers:RAW,ground:['#dfe9f8','#fff','#b9cbe6'],blocks:GIFT,tops:TREES,balls:ORB,post:['#d8232f','#fff'],vine:['#1f7a45','#4fc47a','#ffe07a'],stars:true,flake:'#fff',names:{}}),
// Deck the Halls: inside the great hall, and the caves are chimneys
chimney:once(()=>{
  const T=720,wall=sprite(L,T,x=>{R(x,'#43192f',0,0,L,T);
    for(let j=0;j<40;j++)for(let i=0;i<20;i++){const a=i*32+(j%2)*16,b=j*18;W3(x,'#50213a',a-2,b,5,1);W3(x,'#50213a',a-1,b-3,3,7);W3(x,'#5c2a43',a,b-1,1,3)}
    R(x,'#2c1420',0,T-96,L,96);R(x,'#6b3d34',0,T-99,L,4);R(x,'#8a5443',0,T-99,L,1);for(let i=0;i<L;i+=40){R(x,'#3d1f28',i+5,T-86,30,72);R(x,'#4c2a30',i+5,T-86,30,2);R(x,'#22101a',i+5,T-16,30,2)}
    for(const cx of[110,430]){const y=T-318,h=196,w=88; // tall windows, with the winter night outside
      R(x,'#7a4a3c',cx-w/2-6,y+22,w+12,h);disc(x,'#7a4a3c',cx,y+38,50);
      for(let j=0;j<h;j++){const k=j<38?Math.sqrt(44*44-(38-j)**2):44;if(k>0)R(x,j<70?'#14215a':j<130?'#1f3a7c':'#3560a0',cx-k,y+j,k*2,1)}
      for(let i=0;i<16;i++)R(x,'#fff',cx-36+rnd()*72,y+22+rnd()*110,rnd()<.4?2:1,rnd()<.4?2:1);
      for(let i=-44;i<44;i++){const q=Math.round(20+8*Math.sin(i/13+cx));R(x,'#c9dcf2',cx+i,y+h-q,1,q)}
      for(const[a,q]of[[-22,34],[20,26]])for(let j=0;j<q;j++){const k=(j%9)*.7+j*.16;R(x,'#54789f',cx+a-k,y+h-14-q+j,k*2+1,1)}
      R(x,'#7a4a3c',cx-2,y-4,4,h+4);for(const j of[62,116])R(x,'#7a4a3c',cx-44,y+j,88,3);R(x,'#9c6650',cx-52,y+h,104,6);R(x,'#7a4a3c',cx-46,y+h+6,92,3);
      for(const d of[-1,1])for(let j=0;j<h+14;j++){const k=Math.round(20-9*Math.sin(Math.min(1,j/150)*Math.PI));for(let i=0;i<k;i++)R(x,i%6<2?'#6e1d30':i%6<4?'#8c2a3c':'#7b2335',d<0?cx-60+i:cx+59-i,y-2+j,1,1)}
      R(x,'#c79a45',cx-66,y-8,132,4)}
    for(const cx of[270,590]){ // paintings of the family: a snowman, and a reindeer
      const y=T-262;R(x,'#a87c37',cx-30,y,60,74);R(x,'#d9b25d',cx-30,y,60,2);R(x,'#23405e',cx-25,y+5,50,64);R(x,'#b9cde4',cx-25,y+52,50,17);
      if(cx<300){disc(x,'#dfe9f5',cx,y+50,13);disc(x,'#dfe9f5',cx,y+30,9);R(x,D,cx-4,y+27,2,2);R(x,D,cx+3,y+27,2,2);R(x,'#d98236',cx,y+30,6,2);R(x,'#7a2433',cx-8,y+38,16,3);R(x,D,cx-8,y+20,16,2);R(x,D,cx-5,y+11,10,9)}
      else{R(x,'#7d5138',cx-7,y+26,14,22);R(x,'#7d5138',cx-10,y+48,22,14);R(x,'#c0303a',cx-3,y+43,6,5);R(x,D,cx-5,y+32,2,3);R(x,D,cx+3,y+32,2,3);for(const d of[-1,1]){R(x,'#caa36f',cx+d*8-1,y+12,2,15);R(x,'#caa36f',cx+(d<0?-14:8),y+17,6,2)}}}
    for(const cx of[270,590])R(x,'#43192f80',cx-30,T-262,60,74);
    swag(x,T-352,8,22,'#b3263a')});
  const mid=sprite(L,250,x=>{const B=250;
    { // the fireplace
      const a=60;R(x,'#5a3a3a',a,B-104,140,104);for(let j=0;j<9;j++)for(let i=0;i<8;i++)R(x,(i*3+j*5)%4?'#7a4a44':'#694040',a+1+i*18-(j%2)*9+(i==0&&j%2?9:0),B-103+j*12,i==0&&j%2?8:Math.min(17,139-(i*18-(j%2)*9)),11);
      R(x,'#1a0d14',a+34,B-66,72,66);for(let i=-34;i<=34;i++){const h=Math.round((26+9*Math.sin(i*.55)+7*Math.sin(i*1.3))*(1-Math.abs(i)/42));R(x,'#c9402a',a+70+i,B-8-h,1,h);R(x,'#f08a34',a+70+i,B-8-h*.7,1,h*.7);R(x,'#ffd977',a+70+i,B-8-h*.4,1,h*.4)}R(x,'#4a2a24',a+44,B-10,52,7);
      R(x,'#96604a',a-8,B-114,156,10);R(x,'#b87c5c',a-8,B-114,156,2);for(let i=0;i<150;i+=3)R(x,i%6?'#1d5a3f':'#2f7c55',a-5+i,B-119+(i%9?0:2),4,7);
      ['#a82a38','#2c7550','#a82a38','#c79a45'].forEach((c,i)=>{const X=a+12+i*32;R(x,c,X,B-104,9,18);R(x,c,X,B-90,15,8);R(x,'#dfe3ec',X-1,B-105,11,5)});
      for(const X of[a+4,a+132]){R(x,'#e8dcc4',X,B-132,4,13);R(x,'#ffe58a',X,B-138,4,5)}}
    pine(x,330,B-12,205,'#1c5a48','#164a3e',0);for(let k=0;k<44;k++){const v=.1+k/44*.86,q=330+Math.sin(k*2.4)*v*205*.29;R(x,['#c04a4a','#d9b25d','#5a93c4','#dfe3ec'][k%4],q,B-217+v*205,k%3?3:5,k%3?3:5)}R(x,'#e8c25a',325,B-226,11,4);R(x,'#e8c25a',328,B-230,5,12);R(x,'#7a2433',310,B-14,42,14);
    for(const[a,w,h,c,r]of[[272,30,22,'#40608f','#d9b25d'],[366,26,28,'#7a3f7c','#dfe3ec'],[394,22,16,'#35704f','#c04a4a']]){R(x,c,a,B-h,w,h);R(x,r,a+w/2-2,B-h,4,h);R(x,'#ffffff30',a,B-h,w,2)}
    { // grandfather clock
      const a=500;R(x,'#4f2b28',a,B-172,44,172);R(x,'#6b3d34',a+3,B-168,38,164);R(x,'#4f2b28',a+8,B-112,28,76);R(x,'#c79a45',a+21,B-108,2,46);disc(x,'#d9b25d',a+22,B-58,7);disc(x,'#e8dcc4',a+22,B-144,15);R(x,D,a+21,B-155,2,12);R(x,D,a+22,B-145,8,2);tri(x,'#4f2b28',a+22,B-186,15,1.6)}
    { // a chair to fall asleep in
      const a=572;W3(x,'#2f5548',a,B-62,34,58);W3(x,'#3d6b5a',a+3,B-59,28,30);W3(x,'#264539',a-8,B-34,12,30);W3(x,'#264539',a+30,B-34,12,30);W3(x,'#477a67',a+3,B-28,28,9)}});
  const rail=sprite(L,40,x=>{for(let i=0;i<L;i+=16){R(x,'#331a22',i+5,8,5,32);R(x,'#4a2830',i+5,8,2,32);R(x,'#4a2830',i+4,20,7,5)}R(x,'#55302f',0,4,L,5);R(x,'#7a4a3c',0,4,L,1);for(let i=0;i<L;i++){const u=(i%80)/80,q=6+Math.round(40*u*(1-u));if(i%2==0)R(x,i%4?'#1d5a3f':'#174a35',i,q,3,5)}});
  const nut=v=>sprite(34,46,x=>{const c=['#c9242f','#2f62c4','#23834b'][v],d=['#8a1230','#1b3a86','#125031'][v]; // nutcrackers on guard
    R(x,D,10,0,14,46);R(x,D,7,17,20,16);R(x,'#22202e',11,1,12,8);R(x,'#ffe07a',11,7,12,2);R(x,'#ffe07a',16,3,2,3);R(x,'#ffd9b8',12,9,10,8);R(x,D,13,11,2,2);R(x,D,19,11,2,2);R(x,'#fff',13,14,8,4);R(x,D,15,15,4,1);R(x,c,8,18,18,13);R(x,d,20,18,6,13);R(x,'#ffe07a',8,18,4,2);R(x,'#ffe07a',22,18,4,2);R(x,'#ffe07a',16,20,2,9);R(x,'#fff',11,29,12,2);R(x,'#f4f4fa',11,31,5,9);R(x,'#cfd4e6',18,31,5,9);R(x,'#22202e',11,40,5,5);R(x,'#22202e',18,40,5,5)});
  return{layers:[{f:.1,i:wall},{f:.26,i:mid},{f:.55,i:rail}],blocks:GIFT,tops:[0,1,2].map(nut),balls:ORB,stars:false,flake:'#ffd98a',dust:true,
    floor:(gy,cam)=>{R(g,'#6e4030',-5,gy,W+10,H);R(g,D,-5,gy,W+10,2);R(g,'#b3263a',-5,gy+2,W+10,18);R(g,'#e0525a',-5,gy+2,W+10,2);R(g,'#ffd257',-5,gy+19,W+10,2);
      for(let y=gy+30,r=0;y<H;y+=11,r++){R(g,'#54302a',-5,y,W+10,1);for(let q=Math.floor((cam+r*37)/90);q*90-r*37<cam+W;q++)R(g,'#54302a',q*90-r*37-cam,y-10,1,10)}},
    wall:sprite(64,96,x=>{R(x,'#381b26',0,0,64,96);for(let j=0;j<8;j++)for(let i=-1;i<2;i++){const a=i*32+(j%2)*16,c=['#7d3a34','#8a4338','#733330'][(i+j*2+4)%3];R(x,c,a+1,j*12+1,30,10);R(x,'#a0574a',a+1,j*12+1,30,2);R(x,'#6e2f2e',a+1,j*12+9,30,2)}}),
    rim:sprite(64,13,x=>{R(x,D,0,0,64,13);for(let i=0;i<64;i+=32){R(x,'#ece0c8',i+1,2,30,9);R(x,'#fffaf0',i+1,2,30,2);R(x,'#b9a88c',i+1,9,30,2)}}),
    post:['#ece0c8','#b9a88c'],vine:['#b3263a','#ff7a6e','#ffe07a'],names:{'the cave wall':'the chimney','the garland':'the garland'}}}),
// God Rest Ye Merry: the frozen north, icebergs in a black sea under the big lights
aurora:once(()=>{
  const berg=(H,pk,lit,mid,dk,line)=>sprite(L,H,x=>{for(let i=0;i<L;i++){let h=0,b=null;for(const[c,t,w,k]of pk)for(const o of[-L,0,L]){const d=i-c-o,v=Math.min(t-(d>0?d*k*.14:-d*.1),(w-Math.abs(d))*3.1);if(v>h){h=v;b=d/w}}
      if(!b&&b!==0)continue;const q=Math.round(H-line-h),f=Math.sin(b*9+pk[0][0])+b*1.6;R(x,f<-.5?lit:f<.75?mid:dk,i,q,1,h);R(x,line<30?'#a9d6e6':'#6fa3c0',i,q,1,3+(i*7%4));if((i*13)%11<3)R(x,f<-.5?mid:dk,i,q+14+(i*29%31),1,Math.min(14,h*.3))}}); // cut flat on top, steep at the sides, each with a lit and a shaded face
  const far=berg(150,[[70,92,54,1.2],[215,58,40,2],[345,112,62,1],[480,50,36,1.6],[585,78,44,1.4]],'#2c5f86','#235176','#1b4365',44);
  const sea=sprite(L,48,x=>{R(x,'#0c2c4a',0,0,L,48);R(x,'#2f7a94',0,0,L,1);for(let i=0;i<120;i++){const y=2+rnd()*44|0;W3(x,rnd()<.35?'#3fae9c':'#17466a',rnd()*L,y,6+y*.4,1)}});
  const near=sprite(L,190,x=>{const B=190,b=berg(190,[[150,118,58,1.3],[430,84,48,1.8],[610,132,50,1]],'#3f86aa','#2f6d94','#23557a',20);x.drawImage(b,0,0);
    for(let i=0;i<L;i++){const q=Math.round(20+wave(i,[[4,5,1],[2,11,0]]));R(x,'#a9d3e8',i,B-q,1,q);R(x,'#eafaff',i,B-q,1,3)}
    for(const a of[270,520]){disc(x,'#cfeaf6',a,B-20,27);disc(x,'#eefbff',a-5,B-24,20);for(let j=0;j<4;j++){W3(x,'#86b9d4',a-24+j*2,B-24-j*7,48-j*4,1);for(let i=0;i<5;i++)W3(x,'#86b9d4',a-20+i*10+(j%2)*4,B-24-j*7,1,7)}W3(x,'#5b93b8',a+12,B-33,20,16);W3(x,'#ffd977',a+16,B-29,12,14);W3(x,'#fff3c0',a+18,B-27,6,10);R(x,'#98c4dc',a-32,B-18,66,18)}
    for(const[a,k]of[[355,1],[45,-1]]){const y=B-40;const P=(c,u,v,w,h)=>W3(x,c,k>0?a+u:a-u-w,y+v,w,h); // polar bears in Santa hats
      P('#e6eef5',0,4,34,15);P('#fbfdff',2,3,28,5);P('#e6eef5',2,18,8,9);P('#c2d2e0',11,18,6,8);P('#e6eef5',24,18,8,9);P('#fbfdff',28,-2,14,12);P('#dfe9f2',40,3,6,6);P(D,45,3,2,3);P(D,38,1,2,2);P('#d8232f',28,-9,12,6);P('#d8232f',25,-7,5,3);P('#fff',27,-4,14,3);P('#fff',22,-7,4,4)}});
  const drift=hills(60,14,[[6,4,2],[3,9,1]],['#eefaff','#bfe2f2','#93c4de'],0,0,'','',0);
  const ice=[['#7fd0ec','#d8f8ff','#3b8fbe'],['#93dcf0','#eaffff','#4a9fc8'],['#6bbfe4','#c4f0ff','#2f7fb2']],hold=['fish','star','cane','ball','none'];
  const block=hold.map((k,i)=>sprite(36,36,x=>{const[a,b,d]=ice[i%3];R(x,D,0,0,36,36);R(x,a,1,1,34,34);R(x,b,1,1,34,3);R(x,b,1,1,3,34);R(x,d,1,31,34,4);R(x,d,32,3,3,32);for(let j=0;j<12;j++){R(x,b,8+j,17-j,2,1);R(x,b,20+j*.8,29-j,1,1)}
    if(k=='star')STAR.forEach((r,j)=>{for(let q=0;q<9;q++)if(r[q]=='#')R(x,'#f2c94a',9+q*2,9+j*2,2,2)});if(k=='cane')for(let j=0;j<18;j++){R(x,j%6<3?'#e0444c':'#fff',19,10+j,4,1);if(j<4)R(x,j%2?'#e0444c':'#fff',11+j*2,8,2,4)}
    if(k=='ball'){disc(x,'#c0303a',18,19,8,R);R(x,'#ff8a80',13,14,4,3);R(x,'#ffe07a',16,8,5,3)}if(k=='fish'){for(let j=-5;j<=5;j++)R(x,'#f08a4a',10+Math.abs(j),18+j,14-Math.abs(j)*1.6,1);R(x,'#f08a4a',22,14,4,9);R(x,D,13,16,2,2)}}));
  const man=v=>sprite(34,46,x=>{const c=['#d4222f','#2f9e57','#8b3aa8'][v];for(const[y,r]of[[34,11],[19,8]]){disc(x,D,17,y,r+1,R);disc(x,'#f6fcff',17,y,r-1,R);for(let j=-r+3;j<r-1;j++)R(x,'#bfdcee',17+Math.round(Math.sqrt(Math.max(0,(r-1)**2-j*j)))-3,y+j,3,1)} // snowmen
    R(x,D,13,17,2,3);R(x,D,19,17,2,3);R(x,'#f08a34',17,20,7,2);R(x,c,10,24,14,4);R(x,c,20,27,4,8);R(x,D,16,32,2,2);R(x,D,16,37,2,2);R(x,D,8,10,18,4);R(x,D,11,0,12,11);R(x,'#3a3550',12,1,10,9);R(x,c,12,7,10,3)});
  const flake=[['#2f7fc4','#9fe0ff','#174a80'],['#dff6ff','#ffffff','#7fb4d4'],['#7a5fd0','#c9b6ff','#45308a'],['#1fa7a0','#9ff5e4','#0e5e66'],['#e65a8a','#ffc0d6','#8e2450']].map(([a,b,d],i)=>sprite(32,38,x=>{const s=i==1?'#3f8fc4':'#fff';R(x,D,12,0,8,8);R(x,'#dfeaf5',14,2,4,5);disc(x,D,16,21,14,R);disc(x,d,16,21,12,R);disc(x,a,15,20,11,R);
    R(x,s,15,12,2,18);for(let j=-7;j<=7;j++){R(x,s,15+j,21+Math.round(j*.55),2,1);R(x,s,15+j,21-Math.round(j*.55),2,1)}for(const u of[14,27])R(x,s,13,u,6,1);R(x,b,8,13,4,3)}));
  return{layers:[{f:.05,i:far},{f:.1,i:sea},{f:.32,i:near},{f:.55,i:drift}],blocks:block,tops:[0,1,2].map(man),balls:flake,stars:true,flake:'#fff',ground:['#a5d5ea','#f4feff','#5fa6cc'],
    wall:sprite(64,96,x=>{R(x,'#1a5a88',0,0,64,96);for(let y=0;y<96;y++)for(let i=0;i<64;i++){const u=(i+y*.67)%64,v=(i-y/1.5+128)%32,c=u<15?'#2272a4':u<17?'#5cc0e2':v<5?'#144a74':null;if(c)R(x,c,i,y,1,1)}}),
    rim:sprite(64,13,x=>{R(x,D,0,0,64,13);R(x,'#c9f3ff',0,2,64,9);R(x,'#fff',0,2,64,3);for(let i=0;i<64;i+=8){R(x,'#6cc4e6',i+2,7,5,4);R(x,'#3b8fbe',i+3,9,3,2)}}),
    post:['#c9f3ff','#5cb6dc'],vine:['#3f8fc4','#dff6ff','#fff'],names:{'the presents':'the ice blocks','the cave wall':'the ice','the garland':'the tinsel'}}}),
// Flight School: gingerbread land
school:once(()=>{
  const w1=[[12,2,0],[5,5,1]],w2=[[8,3,2],[4,7,0]],w3=[[5,4,1],[3,9,2]],top=(H,b,w,a)=>Math.round(H-b-wave(a,w));
  const far=hills(170,58,w1,['#ffd9e6','#d98fb8','#b8709f'],0,0,'','',0),x1=far.getContext('2d');for(const[a,h]of[[50,58],[78,40],[180,66],[330,48],[352,62],[455,70],[570,54],[596,38]])pine(x1,a,top(170,58,w1,a)+5,h,'#c77aa8','#b0669a',1); // sugared trees. Nothing round back here, round things are dangerous
  const mid=hills(150,32,w2,['#fff0f4','#e6acc6','#c987ab'],0,0,'','',0),x2=mid.getContext('2d');
  for(const[cx,s,c]of[[90,1.2,'#c9508a'],[250,.9,'#4f9aa8'],[400,1.3,'#8a5fc0'],[540,1,'#c9508a']]){const w=Math.round(44*s),h=Math.round(26*s),b=top(150,32,w2,cx)+5,y=b-h; // gingerbread houses
    W3(x2,'#8f5638',cx-w/2,y,w,h);W3(x2,'#a5683f',cx-w/2,y,w*.65,h);W3(x2,'#8f5638',cx+w*.2,y-h*.95,6,h*.6);W3(x2,'#fff',cx+w*.2-1,y-h*.95,8,3);const n=Math.round(h*.85);for(let j=0;j<n;j++){const k=(w/2+5)*j/n;W3(x2,j%7<2?'#fff4f6':c,cx-k,y-n+j+2,k*2+1,1)}for(let i=0;i<=w+8;i+=5)W3(x2,'#fff',cx-w/2-5+i,y+1,4,i%10?5:3);
    W3(x2,'#5e3424',cx-4,b-15*s,9,15*s);W3(x2,'#fff',cx-5,b-15*s-1,11,1);for(const d of[-1,1]){W3(x2,'#fff',cx+d*w*.32-4,y+7*s,9,9);W3(x2,'#ffd977',cx+d*w*.32-3,y+7*s+1,7,7)}}
  const near=hills(90,16,w3,['#ffffff','#f6cfdd','#dba4be'],0,0,'','',0),x3=near.getContext('2d');
  for(let i=0;i<13;i++){const a=Math.round((i+.2+rnd()*.5)*L/13),b=top(90,16,w3,a)+4,c=[['#7f9fd0','#a9c2e6'],['#b77fc4','#d4a6de'],['#7fb8b4','#a9d8d2']][i%3];if(i%4==3){for(let j=0;j<40;j++)W3(x3,j%8<4?'#d0758f':'#fff',a,b-40+j,5,1);for(let j=0;j<12;j++)W3(x3,j%6<3?'#d0758f':'#fff',a+j,b-44+(j>8?3:0),1,j>8?8:5);continue}
    const r=9+rnd()*6|0;for(let y=-r;y<=2;y++){const w=Math.round(Math.sqrt(r*r-Math.min(0,y)**2)*.95)+1;W3(x3,c[0],a-w,b+y-2,w*2+1,1);W3(x3,c[1],a-w+2,b+y-2,w*.7,1)}for(let k=0;k<6;k++)W3(x3,'#fff',a-r*.6+rnd()*r*1.2,b-3-rnd()*r*.7,1,1)}
  const gb=[0,1,2,3,4].map(i=>sprite(36,36,x=>{R(x,D,0,0,36,36);R(x,'#b5672e',1,1,34,34);R(x,'#d98d4a',1,1,34,3);R(x,'#d98d4a',1,1,3,34);R(x,'#7d4220',1,31,34,4);R(x,'#7d4220',32,3,3,32);
    for(let k=5;k<31;k+=2){const o=k%4<2?0:1;R(x,'#fff',k,5+o,2,2);R(x,'#fff',k,28+o,2,2);R(x,'#fff',5+o,k,2,2);R(x,'#fff',28+o,k,2,2)}const c=['#ff5a6e','#58d08a','#5fb8ff','#ffd34d','#ff7be0'];
    if(i%2){disc(x,D,18,18,7,R);disc(x,c[i],18,18,5,R);R(x,'#fff',14,14,3,2)}else{for(let j=0;j<11;j++){const k=j<4?j+3:10-j;R(x,'#fff',18-k,12+j,k*2+1,1)}R(x,'#b5672e',17,12,3,3);R(x,c[i],14,16,3,3);R(x,c[i],21,16,3,3)}}));
  const pop=v=>sprite(34,46,x=>{const c=['#ff4f7a','#35b8c8','#9a5fe0'][v];R(x,D,14,22,6,24);R(x,'#fff',16,22,2,24);disc(x,D,17,15,14,R);disc(x,c,17,15,12,R);for(let k=0;k<110;k++){const q=k/110*12,w=k*.17;R(x,'#fff',16+Math.cos(w)*q,14+Math.sin(w)*q,2,2)}R(x,D,9,28,16,8);R(x,'#ffd34d',10,29,5,6);R(x,'#ffd34d',19,29,5,6);R(x,'#e0a020',15,30,4,4)});
  const mint=['#e0303c','#1fa060','#2f7fd8','#e9930f','#a83fc0'].map(c=>sprite(32,38,x=>{R(x,D,12,0,8,8);R(x,'#ffe07a',14,2,4,5);disc(x,D,16,21,14,R);for(let y=-12;y<=12;y++)for(let i=-12;i<=12;i++){const r=Math.hypot(i,y);if(r<12.6)R(x,((Math.atan2(y,i)/TAU*6+r*.09+12)%1)<.5?c:'#fff',16+i,21+y,1,1)}R(x,'#fff',9,14,4,3)}));
  return{layers:[{f:.1,i:far},{f:.28,i:mid},{f:.55,i:near}],blocks:gb,tops:[0,1,2].map(pop),balls:mint,stars:true,flake:'#fff',
    ground:['#fbdce6','#fff','#e88fb0'],
    wall:sprite(64,96,x=>{R(x,'#8a4a24',0,0,64,96);for(let i=0;i<90;i++)R(x,i%3?'#9e5a2e':'#753c1c',rnd()*62|0,rnd()*94|0,2,2);for(let i=0;i<64;i++)for(const q of[24,72])R(x,'#f3dfd0',i,q+Math.round(4*Math.sin(i/64*TAU*2)),1,2);for(let k=0;k<8;k++)R(x,LIT[k%5],6+k*16%64,k<4?46:94,4,3)}),
    rim:sprite(64,13,x=>{R(x,D,0,0,64,13);R(x,'#fff',0,2,64,9);for(let i=0;i<64;i++){const q=Math.round(2.5+1.5*Math.sin(i/64*TAU*4));R(x,'#ffb3cf',i,11-q,1,q)}for(let i=0;i<8;i++)R(x,LIT[i%5],i*8+2,4+i%2*2,3,2)}),
    post:['#ff8fb4','#fff'],vine:['#e85a94','#ffc0d8','#fff'],names:{'the presents':'the gingerbread','a ball':'a peppermint','the cave wall':'the gingerbread wall','the garland':'the icing'}}})};
