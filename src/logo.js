// ---------- the logo: candy cane letters with snow, a Santa hat, holly and a string of lights ----------
const GLYPH={S:['.#####.','##...##','##.....','.#####.','.....##','##...##','.#####.'],A:['..###..','.##.##.','##...##','##...##','#######','##...##','##...##'],N:['##...##','###..##','####.##','##.####','##..###','##...##','##...##'],
 T:['#######','#######','..###..','..###..','..###..','..###..','..###..'],D:['#####..','##..##.','##...##','##...##','##...##','##..##.','#####..'],H:['##...##','##...##','##...##','#######','##...##','##...##','##...##']};
const LOGO=(()=>{const u=6,LW=482,LH=112,X0=20,Y0=36,m=new Uint8Array(LW*LH),at=(x,y)=>x>=0&&y>=0&&x<LW&&y<LH&&m[y*LW+x];let pen=X0;const feet=[];
  [...'SANTA DASH'].forEach((ch,n)=>{if(ch==' '){pen+=20;return}const dy=[0,3,1,4,1,0,2,4,1,3][n];
    GLYPH[ch].forEach((row,j)=>{for(let i=0;i<7;i++)if(row[i]=='#')for(let b=0;b<u;b++)for(let a=0;a<u;a++)m[(Y0+dy+j*u+b)*LW+pen+i*u+a]=1});feet.push([pen,Y0+dy+7*u]);pen+=7*u+5});
  for(let k=0;k<2;k++){const cut=[];for(let y=0;y<LH;y++)for(let x=0;x<LW;x++)if(at(x,y)&&((!at(x-1,y)||!at(x+1,y))&&(!at(x,y-1)||!at(x,y+1))))cut.push(y*LW+x);cut.forEach(i=>m[i]=0)}
  const[c,x]=mk(LW,LH),grow=(r,col,dy=0)=>{x.fillStyle=col;for(let y=0;y<LH;y++)for(let a=0;a<LW;a++)if(at(a,y)&&!(at(a-1,y)&&at(a+1,y)&&at(a,y-1)&&at(a,y+1)))for(let b=-r;b<=r;b++){const w=Math.round(Math.sqrt(r*r+r-b*b));x.fillRect(a-w,y+b+dy,w*2+1,1)}};
  grow(6,'#17121f',5);grow(6,'#17121f');grow(4,'#b8741c',3);grow(4,'#ffd34d');grow(2,'#17121f');
  for(let y=0;y<LH;y++)for(let a=0;a<LW;a++)if(at(a,y)){const red=(a+y)%18<9,hi=!at(a-2,y)||!at(a,y-2),lo=!at(a+2,y)||!at(a,y+2);R(x,red?(lo?'#93142c':hi?'#ff6b5f':'#d8232f'):(lo?'#b9c8e4':'#ffffff'),a,y,1,1)}
  // snow lying on every edge that faces the sky
  for(let a=0;a<LW;a++)for(let y=1;y<LH;y++)if(at(a,y)&&!at(a,y-1)){const n=Math.sin(a*.55)+Math.sin(a*.23+y),up=Math.round(2.5+n*.8),d=Math.round(3+n*1.4+(a%11==4?4:0));
    R(x,'#17121f',a,y-up-1,1,1);R(x,'#ffffff',a,y-up,1,up+Math.max(1,d));R(x,'#bcd3f2',a,y+Math.max(1,d),1,1)}
  // Santa hat on the S
  const hx=X0-4,hy=Y0-2;const hat=(o,col)=>{for(let j=0;j<24;j++){const w=5+j*1.45,l=Math.round(hx+21-w*.42-(j<9?(9-j)*1.9:0));R(x,col,l-o,hy-26+j-o,Math.round(w)+o*2,1+o*2)}};
  hat(2,'#17121f');hat(0,'#d8232f');for(let j=3;j<24;j++)R(x,'#93142c',hx+22+j*.55,hy-26+j,3+j*.2,1);for(let j=8;j<23;j++)R(x,'#ff6b5f',hx+18-j*.4,hy-26+j,3,1);
  R(x,'#17121f',hx-2,hy-7,50,13);R(x,'#17121f',hx-4,hy-5,54,9);R(x,'#fff',hx-1,hy-5,48,9);R(x,'#fff',hx-2,hy-3,50,5);R(x,'#bcd3f2',hx,hy+2,46,2);
  for(let b=-7;b<=7;b++){const w=Math.round(Math.sqrt(56-b*b));R(x,'#17121f',hx-1-w,hy-22+b,w*2+1,1)}for(let b=-5;b<=5;b++){const w=Math.round(Math.sqrt(30-b*b));R(x,b>2?'#bcd3f2':'#fff',hx-1-w,hy-22+b,w*2+1,1)}
  // holly between the words
  const gx=feet[5][0]-13,gy=Y0+2,leaf=(s,o,col)=>{for(let i=-o;i<=20+o;i++){const h=Math.sin(Math.max(0,Math.min(1,i/20))*Math.PI)*7+(i%5==0?2:0)+o;R(x,col,gx+s*(i+3),gy-i*.45-h,1,h*2)}};
  for(const s of[-1,1]){leaf(s,2,'#17121f');leaf(s,0,'#1f7a45');for(let i=2;i<19;i++)R(x,'#5cc47e',gx+s*(i+3),gy-i*.45-1,1,2)}
  for(const[a,b]of[[-5,3],[5,3],[0,-4]]){R(x,'#17121f',gx+a-5,gy+b-4,11,9);R(x,'#17121f',gx+a-4,gy+b-5,9,11);R(x,'#d8232f',gx+a-4,gy+b-3,9,7);R(x,'#d8232f',gx+a-3,gy+b-4,7,9);R(x,'#ffb3ab',gx+a-2,gy+b-3,2,2)}
  // the wire; the bulbs are drawn live so they can blink on the beat
  const bulbs=[],x1=X0-4,x2=pen;for(let a=x1;a<=x2;a++){const q=(a-x1)/(x2-x1)*8,y=Y0+54+Math.round(Math.abs(Math.sin(q*Math.PI))*7);R(x,'#17121f',a,y-1,1,4);R(x,'#2f9e57',a,y,1,2);if((a-x1)%19==9)bulbs.push([a,y+1])}
  return{c,bulbs,w:LW,h:LH}})();
function logo(x,a,b,beat){x.drawImage(LOGO.c,a,b);LOGO.bulbs.forEach(([p,q],i)=>{const on=(i+Math.floor(beat))%2==0,c=['#ff4b4b','#ffd34d','#4fe07a','#5fb8ff','#ff7be0'][i%5];
  if(on){x.globalAlpha=.25;R(x,c,a+p-6,b+q-2,13,13);x.globalAlpha=1}R(x,'#17121f',a+p-4,b+q,9,10);R(x,on?c:'#56607f',a+p-3,b+q+1,7,8);R(x,on?'#fff':'#8791b0',a+p-2,b+q+2,2,3)})}
