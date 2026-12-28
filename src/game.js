const FW=104,FH=60,sheet=new Image();sheet.src='@@SHEET@@';
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/*ART*/
const D='#17121f',LIT=['#ff4b4b','#ffd34d','#4fe07a','#5fb8ff','#ff7be0'],GLIT=['#ffe07a','#ffffff','#ff6b6b','#7df0a0','#9ad4ff'];
const BALLS=[['#d4222f','#ff7466','#7d1230'],['#2f9e57','#7ee09a','#155236'],['#e9a91f','#ffe58a','#94590f'],['#3673d9','#8fc4ff','#1b3a86'],['#b13fc0','#f09cf5','#5e1a70']];
// ---------- pre-drawn Christmas pieces ----------
const TREES=[0,1,2].map(v=>{const[c,x]=mk(34,46);
  for(let y=0;y<34;y++){const t=y/34,s=(t*3)%1,w=Math.round(2+t*8+s*5);R(x,D,17-w-1,8+y,w*2+3,1)}
  R(x,D,13,41,9,5);R(x,'#7a4a34',15,41,5,4);
  for(let y=0;y<33;y++){const t=y/34,s=(t*3)%1,w=Math.round(2+t*8+s*5)-1;R(x,'#1f7a45',17-w,8+y,w*2+1,1);R(x,'#36a95c',17-w,8+y,Math.max(1,Math.round(w*.8)),1);R(x,'#135433',17+Math.round(w*.45),8+y,Math.round(w*.55)+1,1);
    if(s>.82)R(x,'#eaf6ff',17-w,8+y,Math.round(w*1.1),1)}
  for(let i=0;i<9;i++){const y=14+i*3,w=2+(y-8)/34*8,a=17+Math.round(Math.sin(i*2.4+v)*w);R(x,LIT[(i+v)%5],a,y,2,2)}
  R(x,D,12,3,11,7);R(x,D,15,0,5,12);R(x,'#ffd34d',13,4,9,4);R(x,'#ffd34d',16,1,3,10);R(x,'#fff6c8',16,4,2,3);return c});
const ORB=BALLS.map(([a,b,d])=>{const[c,x]=mk(32,38);R(x,D,12,0,8,8);R(x,'#ffe07a',14,2,4,5);
  for(let y=-14;y<=14;y++){const w=Math.round(Math.sqrt(203-y*y));R(x,D,16-w,21+y,w*2+1,1);if(Math.abs(y)<13){const z=Math.round(Math.sqrt(158-y*y));R(x,a,16-z,21+y,z*2+1,1);R(x,d,16+Math.round(z*(.55-y*.03)),21+y,z-Math.round(z*(.55-y*.03))+1,1);if(y>8)R(x,d,16-z,21+y,z*2,1)}}
  for(let i=-11;i<=11;i++){R(x,'#fff',16+i,20+(Math.abs(i)%4<2?0:2),1,2)}R(x,b,8,12,5,3);R(x,'#fff',9,12,3,2);R(x,b,7,15,2,3);return c});
const GIFT=[['#c9242f','#f0544a','#8a1230','#ffe07a'],['#23834b','#3fb56c','#125031','#ff6b6b'],['#2f62c4','#5d97ee','#1b3a86','#ffffff'],['#f0ead8','#ffffff','#bfb59c','#d4222f'],['#8b3aa8','#b968d6','#531c6b','#ffe07a']].map(([a,b,d,r],i)=>{const[c,x]=mk(36,36);
  R(x,D,0,0,36,36);R(x,a,1,1,34,34);R(x,b,1,1,34,3);R(x,b,1,1,3,34);R(x,d,1,31,34,4);R(x,d,32,2,3,33);
  for(let y=6;y<30;y+=8)for(let k=0;k<4;k++)R(x,i%2?b:d,6+k*8+(y%16?4:0),y,2,2);
  R(x,r,15,1,6,34);R(x,r,1,15,34,6);R(x,'#00000033',20,1,1,34);R(x,'#00000033',1,20,34,1);
  R(x,D,9,9,8,8);R(x,D,19,9,8,8);R(x,D,15,12,6,8);R(x,r,10,10,6,6);R(x,r,20,10,6,6);R(x,r,16,13,4,6);R(x,'#00000044',12,12,2,2);R(x,'#00000044',22,12,2,2);return c});
const WREATH=(()=>{const[c,x]=mk(120,120);for(let i=0;i<150;i++){const a=i*2.399,q=46+(i%5)*2.4-5,X=60+Math.cos(a)*q,Y=60+Math.sin(a)*q;R(x,D,X-5,Y-5,11,11)}
  for(let i=0;i<150;i++){const a=i*2.399,q=46+(i%5)*2.4-5,X=60+Math.cos(a)*q,Y=60+Math.sin(a)*q;R(x,['#1f7a45','#2f9e57','#135433'][i%3],X-4,Y-4,8,8);R(x,'#5cc47e',X-3,Y-4,3,2)}
  for(let i=0;i<14;i++){const a=i*TAU/14;R(x,D,57+Math.cos(a)*47,57+Math.sin(a)*47,7,7);R(x,LIT[i%5],58+Math.cos(a)*47,58+Math.sin(a)*47,5,5)}
  for(const[X,w]of[[38,20],[62,20]]){R(x,D,X,98,w,16);R(x,'#d4222f',X+2,100,w-4,12);R(x,'#ff6b5f',X+2,100,w-4,3)}R(x,D,53,98,14,16);R(x,'#8a1230',55,100,10,12);return c})();
const BELL=(()=>{const[c,x]=mk(26,28);const w=[3,5,6,7,7,8,8,9,9,10,11,12];R(x,D,10,0,6,5);R(x,'#d4222f',11,1,4,3);w.forEach((k,i)=>{R(x,D,13-k,4+i*1.5,k*2,3)});w.forEach((k,i)=>{R(x,'#f2b632',14-k,5+i*1.5,k*2-2,2);R(x,'#fff0a8',15-k,5+i*1.5,Math.max(2,k*.5),2);R(x,'#b8741c',12+k-Math.max(2,k*.4),5+i*1.5,Math.max(1,k*.4),2)});R(x,D,10,22,6,6);R(x,'#b8741c',11,22,4,4);return c})();
const BIGSTAR=(()=>{const[c,x]=mk(36,36);STAR.forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]=='#')R(x,D,i*4-1,j*4-1,6,6)});STAR.forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]=='#')R(x,j<4?'#ffe88a':'#f2b632',i*4,j*4,4,4)});R(x,'#fff',14,10,4,4);R(x,'#fff',10,14,4,4);return c})();
// candy cane column, red and white, h pixels tall
function cane(x,a,y,w,h){R(x,D,a-2,y,w+4,h);R(x,'#fff',a,y,w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i+=2)if((j+i)%14<7)R(x,i>w*.65?'#93142c':'#d8232f',a+i,y+j,2,1);R(x,'#ffffff99',a+1,y,1,h)}
// ---------- the village and forest in the distance; lights sit on a layer of their own, so the night never dims them ----------
function lit(img,f){const[c,x]=mk(L,img.height);f(x,img.getContext('2d'));return c}
const wrapDraw=(cx,w,f)=>{for(const o of[-L,0,L])if(cx+o>-w&&cx+o<L+w)f(cx+o)};
const farH=hills(130,34,[[10,3,0],[5,7,2]],['#e4eefa','#cfdff1','#bacfe8'],22,20,'#7f9cc4','#7090ba',0),nearH=hills(130,12,[[7,4,1],[3,9,0]],['#f6faff','#e2ecf8','#c9d9ec'],0,30,'#3f8394','#34727f',1);
const farGlow=lit(farH,(x,b)=>{for(const[cx,s,k]of[[70,1,0],[118,.8,1],[260,1.1,2],[420,.9,3],[470,1.1,0]]){const w=Math.round(34*s),h=Math.round(16*s),y=Math.round(130-34-wave(cx,[[10,3,0],[5,7,2]]))-h+4;
    wrapDraw(cx,60,a=>{R(b,'#6b3b34',a,y,w,h+6);R(b,'#54292a',a+w*.6,y,w*.4,h+6);for(let i=0;i<w*.6;i++)R(b,i<4?'#fff':'#dbe7f6',a-4+i*.55,y-i*.55,w+8-i*1.1,1.5);R(b,'#54292a',a+w*.7,y-h*.9,5,9);R(b,'#fff',a+w*.7-1,y-h*.9,7,2);
      for(const q of[.18,.62]){R(x,'#ffd977',a+w*q,y+4,6,6);R(x,'#fff3c0',a+w*q,y+4,3,3)}for(let i=0;i<w+6;i+=6)R(x,LIT[(i/6+k)%5],a-3+i,y+1+(i%12?1:0),2,2)})}
  const py=130-34-wave(345,[[10,3,0],[5,7,2]]);wrapDraw(345,40,a=>{cane(b,a,py-44,7,48);R(b,'#ffd34d',a-1,py-52,9,8);R(x,'#ffd34d',a+1,py-51,5,5);R(b,'#fff',a-12,py-31,31,9);R(b,'#d8232f',a-9,py-28,25,1);R(b,'#d8232f',a-9,py-25,18,1)})});
const nearGlow=lit(nearH,(x,b)=>{for(let i=0;i<11;i++){const cx=Math.round((i+.2+rnd()*.6)*L/11),h=40+rnd()*26|0,y=Math.round(130-10-wave(cx,[[7,4,1],[3,9,0]]))+3;pine(b,cx,y,h,'#56759f','#48648d',1);
    for(let k=0;k<7;k++){const t=.25+k/7*.7,a=cx+Math.sin(k*2.1+i)*t*h*.27;wrapDraw(a,9,q=>R(x,LIT[(k+i)%5],q,y-h+t*h,2,2))}wrapDraw(cx,9,q=>{R(x,'#ffe88a',q-2,y-h-3,5,2);R(x,'#ffe88a',q-1,y-h-5,3,6)})}});
const RAW=[{f:.05,i:clouds(5,'#8fb0e0','#7a9ad0',.8),up:235},{f:.12,i:mountains()},{f:.3,i:farH,glow:farGlow},{f:.55,i:nearH,glow:nearGlow}];
const SKY={school:[['#2c2260','#4a2f7c','#74419a','#a85aa8','#c06aa4','#e293b4'],'',0,[]],first:[['#0c1a47','#14285f','#1d3a7c','#2a5297','#3f72b0','#6a9cc8'],'#1b3f86',.5,['#4fe8b0','#58c8ff']],chimney:[['#2c1022','#43192f','#43192f'],'',0,[]],aurora:[['#040a1c','#06142e','#082244','#0b345a','#104c70','#1a6c84'],'',0,['#46f0a0','#b06bff','#38e0d0']]};
const stars=Array.from({length:46},()=>({x:rnd()*L,y:rnd()*.62,b:rnd()<.16,p:rnd()*6}));
const flakes=Array.from({length:46},()=>({x:Math.random()*900,y:Math.random()*600,z:.5+Math.random()}));
/*THEMES*/
let look,W,H,S,OY,PX,sky,layers,curtain,cssK=1,lev=LEVELS[0];
function theme(){const[col,tc,ta,au]=SKY[lev.sky];look=LOOK[lev.sky]();
  layers=look.layers.map(r=>{if(look.layers!=RAW)return{...r,img:r.i};const[n,x]=mk(L,r.i.height);x.drawImage(r.i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=ta;x.fillStyle=tc;x.fillRect(0,0,L,400);x.globalCompositeOperation='source-over';x.globalAlpha=1;if(r.glow)x.drawImage(r.glow,0,0);return{...r,img:n}});
  let x;[sky,x]=mk(W,H);const bh=(OY+FIELD)*.95/(col.length-1);
  for(let y=0;y<H;y++){const q=Math.min(y/bh,col.length-1.001),i=q|0,f=q-i;R(x,col[i],0,y,W,1);if(f>.6){x.fillStyle=col[i+1];const st=f>.8?2:4;for(let a=(y%2)*(st/2);a<W;a+=st)x.fillRect(a,y,1,1)}}
  curtain=au.map(c=>{const[n,y]=mk(1,90);for(let j=0;j<90;j++){y.globalAlpha=(j<72?(j/72)**1.8*.62:.62*(90-j)/18);y.fillStyle=c;y.fillRect(0,j,1,1)}return n})}
const touch=matchMedia('(pointer:coarse)').matches;
function size(){
  // always horizontal: an upright phone gets the whole stage turned a quarter
  const turn=touch&&innerHeight>innerWidth,sw=turn?innerHeight:innerWidth,sh=turn?innerWidth:innerHeight,st=$('stage');
  st.style.width=sw+'px';st.style.height=sh+'px';st.style.transform=turn?`translateX(${innerWidth}px) rotate(90deg)`:'none';st.classList.toggle('short',sh<480);st.classList.toggle('slim',sh<480&&sw<740);
  const d=devicePixelRatio||1,w=sw*d,h=sh*d;S=Math.max(1,Math.floor(Math.min(w/440,h/346)));if(S<2&&w>=700&&h>=700)S=2;cssK=S/d;
  W=cv.width=Math.ceil(w/S);H=cv.height=Math.ceil(h/S);cv.style.width=W*S/d+'px';cv.style.height=H*S/d+'px';
  OY=Math.round(H-FIELD-Math.max(26,(H-FIELD)*.38));PX=Math.round(Math.min(W*.28,195));theme()}
// ---------- saved records (this browser only) ----------
let rec={};try{rec=JSON.parse(localStorage.getItem('santadash2'))||{}}catch{}
const get=l=>rec[l.id]??={best:0,tries:0,bells:0,timing:0};
// a level opens when the one before it is finished for real; one that was played before there were locks stays open
const open=i=>i<1||LEVELS[i].tut||get(LEVELS[i]).tries>0||get(LEVELS[i-1]).best>=100;
const save=()=>{try{localStorage.setItem('santadash2',JSON.stringify(rec))}catch{}};
// ---------- music: notes are placed from game time, so it cannot drift from the level ----------
let ac,out,noise,sound=true,next=0;
// iPhone: "playback" is what makes a game heard with the silent switch on. With the music off we step back and let other apps play.
const session=()=>{try{if(navigator.audioSession)navigator.audioSession.type=sound?'playback':'ambient'}catch{}};
// iPhone can come back from the background, a call or an alarm with sound that says it is running but is silent.
// So never wake an old one: throw it away, and the next press of a button makes a new one.
function dropAudio(){const a=ac;ac=null;zero=null;if(a){a.onstatechange=null;a.close?.().catch(()=>{})}}
function lostAudio(){if(!ac)return;dropAudio();self.__stopSync?.();if(mode!='menu')menu()}
function audio(){session();if(ac)return ac.resume().catch(()=>{});try{ac=new(self.AudioContext||webkitAudioContext)({latencyHint:'interactive'});let ran=false;ac.onstatechange=()=>{if(ac?.state=='running')ran=true;else if(ran)lostAudio()};ac.resume?.().catch(()=>{});out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch{ac=null}}
function tone(n,at,d,v,type='square',to){const o=ac.createOscillator(),a=ac.createGain(),f=440*2**((n-69)/12);o.type=type;o.frequency.setValueAtTime(f,at);if(to)o.frequency.exponentialRampToValueAtTime(to,at+d);
  a.gain.setValueAtTime(v,at);a.gain.exponentialRampToValueAtTime(.0008,at+d);o.connect(a).connect(out);o.start(at);o.stop(at+d)}
function hiss(at,d,v,f){const s=ac.createBufferSource(),a=ac.createGain(),b=ac.createBiquadFilter();s.buffer=noise;b.type='highpass';b.frequency.value=f;a.gain.setValueAtTime(v,at);a.gain.exponentialRampToValueAtTime(.0008,at+d);s.connect(b).connect(a).connect(out);s.start(at);s.stop(at+d)}
// Pitches by letter: capitals from middle C up, small a b g below them, c the high C, f F sharp. Chords: capitals major, small letters minor.
const PIT={C:72,D:74,E:76,F:77,f:78,G:79,A:81,B:83,c:84,b:71,a:69,g:67};
const ROOT={C:[36,0,4,7],F:[41,0,4,7],G:[43,0,4,7],D:[38,0,4,7],E:[40,0,4,7],a:[45,0,3,7],d:[38,0,3,7],e:[40,0,3,7]};
const song=l=>SONGS[l.song],last=l=>Math.round(l.w/l.ppb*2)-16; // the last two bars are the ending: one chord, no tune
const chord=(l,h)=>{const S=song(l).harm;if(h<16)return ROOT[song(l).intro[Math.max(0,h)>>1]];return ROOT[h>=last(l)&&!l.tut?S[0]:S[((h>>1)-8+S.length)%S.length]]};
const tune=(l,h)=>{const S=song(l).tune;if(h==14&&song(l).pickup)return PIT[song(l).pickup];return h<16||h>=last(l)&&!l.tut?0:PIT[S[(h-16)%S.length]]};
// the solo: the sparkling line over the tune, one note per tap. It walks through the chord, and gives way to the tune:
// never a semitone from it, seconds and sevenths only as a last resort, and no needless repeats
const under=(l,h)=>{for(let k=h;k>h-5&&k>=16;k--){const t=tune(l,k);if(t)return t}return 0};
function soloLine(l){if(l.song!='jingle')return duet(l);let prev=0;return l.press.map(x=>{const h=Math.round(x/l.ppb*2),c=chord(l,h),t=under(l,h),t2=tune(l,h+1);let best=null;
  for(let i=0;i<3;i++){let n=c[0]+48+c[1+(h+i)%3];const gap=q=>((n-q)%12+12)%12;let bad=i*.5+(n==prev?1.6:0);
    if(t)bad+={1:99,11:99,2:3,10:3,6:1.5}[gap(t)]||0;if(t2&&[1,11].includes(gap(t2)))bad+=4;
    if(!best||bad<best[0])best=[bad,n]}
  prev=best[1];return best[1]+l.key})}
// Where the chords change on every beat an arpeggio sounds aimless, so there Santa sings a second voice above the tune:
// thirds and sixths, moving along with it. The whole line is chosen at once (shortest path), not note by note.
const WHITE=new Set([0,2,4,5,7,9,11]);
function duet(l){const H=l.press.map(x=>Math.round(x/l.ppb*2)),T=H.map(h=>under(l,h)||72);let row=null;const back=[];
  H.forEach((h,i)=>{const c=chord(l,h),t=T[i],sev=n=>c[2]==4&&c[0]%12==2&&(n-c[0])%12==10,inC=n=>[0,c[2],c[3]].some(q=>(c[0]+q-n)%12==0)||sev(n) /* D major is always a D7 on its way to G */,next=new Map(),from=new Map(),hit=tune(l,h),strong=h%2==0;
    for(let n=t+3;n<=t+16;n++){if(n>93)break;const ok=inC(n);if(!ok&&(!WHITE.has(n%12)||inC(t)))continue; // off the chord only when the tune itself is passing through
      const g=n-t;let cost={3:0,4:0,8:.5,9:.5,5:1.6,7:2.2,12:2.4,15:1,16:1}[g];if(cost==null)continue;if(!ok)cost+=strong?3:.4;if(sev(n))cost+=.2;
      const t2=tune(l,h+1);if(t2&&[1,2,10,11].includes((n-t2+120)%12))cost+=.6; // it still rings when the tune moves on
      if(!row){next.set(n,cost);continue}
      let b=1e9,w=0;for(const[m,v]of row){const step=n-m,par=T[i]-T[i-1];let mv=Math.abs(step)*.12+Math.abs(step-par)*.1+(Math.abs(step)>7?2:0);if(!step)mv+=hit&&par==0?.2:.9;if(v+mv<b){b=v+mv;w=m}}
      next.set(n,cost+b);from.set(n,w)}
    row=next;back.push(from)});
  let n=[...row].sort((a,b)=>a[1]-b[1])[0][0];const out=[];for(let i=H.length;i--;){out[i]=n+l.key;n=back[i].get(n)}return out}
for(const l of LEVELS)l.notes=soloLine(l);
function note(i,at){const k=lev.key,c=chord(lev,i>>1),s=i&15; // i counts sixteenths, 16 to a bar
  if(i<32){ // the count-in: one, two, | one, two, three, four, with a bell on every "one"
    const b=i>>2,on=i%4==0&&(b<4?b%2==0:true),one=b%4==0;
    if(on){hiss(at,.05,one?.3:.2,3500);tone(one?96+k:84+k,at,.09,one?.22:.15,'triangle')}
    if(i%16==0){tone(50,at,.16,.55,'sine',42);tone(c[0]+k,at,1.1,.2,'sawtooth');tone(c[0]+48+k,at,.7,.12,'triangle')}
    if(i>=16&&i%4==0)tone(50,at,.13,.4,'sine',42);if(i>=28)hiss(at,.07,.1+(i-28)*.04,1800);
    const m=i%2==0&&tune(lev,i>>1);if(m)tone(m+k,at,.24,.11);return}
  if(s%4==0)tone(50,at,.13,.55,'sine',42);if(s%8==4&&i>=32)hiss(at,.12,.2,1500);if(s%2==0){hiss(at,.05,.13,8500);tone(103,at,.04,.012)}
  if(s%2==0)tone(c[0]+k+(s%4?12:0),at,.17,.2,'sawtooth');tone(c[0]+24+k+c[1+i%3]+(s%8>5?12:0),at,.08,.035);
  const m=i%2==0&&tune(lev,i>>1);if(m)tone(m+k,at,.24,.09)}
// Only a tap can play the solo. A tap a hair early waits for the beat, so it lands with the band.
let played=0;
function chime(j,early){const n=lev.notes[j],at=ac.currentTime+(early>0&&early<.05?early:0);played++;let len=.3;
  if(lev.song!='jingle'){let h=Math.round(lev.press[j]/lev.ppb*2)+1;while(h%2)h++;len=Math.max(.15,Math.min(.34,h*TB/2-s.x/lev.speed+.06-(at-ac.currentTime)))} // let go before the next chord
  const v=lev.song=='jingle'?1:1.35;tone(n,at,len,.13*v,'triangle');tone(n+12,at,len*.6,.05*v,'sine')}
// which chart tap is this one meant to be?
function nearest(){let j=-1,b=.17;lev.press.forEach((q,i)=>{const d=Math.abs(q-s.x)/lev.speed;if(marks[i]==null&&d<b){b=d;j=i}});return[j,b]}
// sounds straight from the finger, without waiting for the next frame, but only when the tap really moves him
function strum(){if(!ac||!sound)return;const B=13,i=s.x/lev.speed/STEP,go=lev.at.some((a,k)=>k>=s.np&&Math.abs(a-i)<GOOD/STEP)||s.mode=='Z'||s.mode=='S'&&s.u>=LT-B||s.mode=='V'&&(s.off<=0||s.v<0&&s.off<78||lev.rings.some((r,j)=>j>s.ring&&Math.abs(r.x-s.x)<38&&Math.abs(r.y-s.y)<46));if(!go)return;
  const[j,b]=nearest();if(j<0)return tone(60+lev.key,ac.currentTime,.07,.08,'triangle');chime(j,(lev.press[j]-s.x)/lev.speed)}
// the band plays early by the speaker's own delay, so what you hear matches what you see
let delay=0;try{delay=+localStorage.getItem('santadash-delay')||0}catch{} // seconds, set by the player under Sync
const known=()=>Math.min(.25,ac.outputLatency||ac.baseLatency||0),lag=()=>known()+delay;
// The band keeps time on the audio clock, not on screen frames: "zero" is when the song began there, nudged gently if the game drifts.
let zero=null;
function music(){if(!ac||!sound||mode!='play'||ac.state!='running')return;const d=TB/4,off=ac.currentTime-(s.x/lev.speed-pre+acc+lag());
  zero=zero==null||Math.abs(off-zero)>.06?off:zero+(off-zero)*.01;
  while(zero+next*d<ac.currentTime+.12){const at=zero+next*d;if(at>ac.currentTime-.03)note(next,Math.max(ac.currentTime,at));next++}}
const sfx=f=>{if(ac&&sound)f(ac.currentTime)};
// ---------- title music: We Wish You a Merry Christmas on an imaginary 8-bit console ----------
// six eighth notes to the bar, "-" holds, one chord per beat, same letters as the levels
const TITLE={verse:{tune:'C-CDCb a-a-a- D-DEDC b-g-g- E-EFED C-a-gg a-D-b- C---g-',harm:'CCC FFF DDD GGG EEE aaC ddG CCC'},
  chorus:{tune:'C-C-C- b---b- C-b-a- g---D- E-D-C- G-g-gg a-D-b- C---g-',harm:'CCC GGG aeD GGG CGa CCC ddG CCC'}};
const WALTZ=[['verse',0],['verse',1],['chorus',2],['verse',3]].flatMap(([k,full])=>{const T=TITLE[k].tune.split(' '),H=TITLE[k].harm.split(' ');return T.map((b,i)=>({b,h:H[i],full,i}))});
// the lead: soft square waves, a solid one in the middle and a quieter one far left and right
function lead(m,at,len,beat,F,first,q){const v=[.074,.056,.064][beat]??.05,long=len>TE*2.2,o={scoop:first?2:0,swell:long};
  pulse(m,at,Math.min(len,.05),v*.3,.25,0,{scoop:o.scoop});
const c=long?2:3; // hardly detuned: more than this and the sides cancel the middle on a phone speaker
  pulse(m,at,len,v*.86,.5,long,o);pulse(m,at,len,v*.2,.25,long,{...o,pan:-.9,cents:-c});pulse(m,at,len,v*.26,.5,long,{...o,pan:.9,cents:c});
  // answers bounce from side to side
  pulse(m,at+TE*1.5,len*.6,v*.22,.5,0,{pan:.85});pulse(m,at+TE*3,len*.5,v*.12,.5,0,{pan:-.85});
  if(q!=null)pulse(q,at,Math.max(len,TE*1.75),v*.6,.5,long,{pan:beat%2?-.5:.5,swell:long});
  // last time round, plain quarter notes kick up an octave on the "and"
  if(F==3&&len>TE*1.5&&!long)pulse(m+12,at+TE,TE*.6,v*.32,.5,0,{pan:beat==1?-.4:.4})}
let tBus=null,tNext=0,tZero=0;const TE=60/176/2; // one eighth note
// a pulse wave with a narrow or a wide duty is what makes those old chips sing
const PULSE={};function pulse(n,at,len,v,duty=.25,vib=0,{pan=0,cents=0,scoop=0,swell=0}={}){const c=ac;if(PULSE.of!=c){for(const k in PULSE)delete PULSE[k];PULSE.of=c}
  const w=PULSE[duty]??=(()=>{const N=40,r=new Float32Array(N),q=new Float32Array(N);for(let k=1;k<N;k++){r[k]=2/(k*Math.PI)*Math.sin(TAU*k*duty);q[k]=2/(k*Math.PI)*(1-Math.cos(TAU*k*duty))}return c.createPeriodicWave(r,q,{disableNormalization:true})})();
  const o=c.createOscillator(),a=c.createGain(),f=440*2**((n-69+cents/100)/12);o.setPeriodicWave(w);o.frequency.setValueAtTime(f,at);
  if(scoop)for(let k=0;k<4;k++)o.frequency.setValueAtTime(f*2**(-scoop*(1-k/3)/12),at+k*.012); // slides up into the note
 
  if(vib)for(let k=.16;k<len;k+=.03)o.frequency.setValueAtTime(f*(1+.007*Math.sin((k-.16)*TAU*6.5)),at+k); // stepped, like a sound driver would
  a.gain.setValueAtTime(v,at);a.gain.setValueAtTime(v*.72,at+Math.min(.05,len*.3));if(swell)a.gain.linearRampToValueAtTime(v*.95,at+len*.75);else a.gain.setValueAtTime(v*.55,at+len*.6);a.gain.setValueAtTime(0,at+len);o.connect(a);
  if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;a.connect(p).connect(out)}else a.connect(out);o.start(at);o.stop(at+len+.01)}
function titleStop(){if(!tBus)return;const b=tBus;tBus=null;try{const n=b.context.currentTime;b.gain.cancelScheduledValues(n);b.gain.setValueAtTime(b.gain.value,n);b.gain.linearRampToValueAtTime(0,n+.12);setTimeout(()=>b.disconnect(),250)}catch{}}
function titleMusic(){if(!ac||!sound||splash||mode!='menu'||!$('sync').hidden||ac.state!='running')return titleStop();
  if(!tBus||tBus.context!=ac){tBus=ac.createGain();tBus.gain.value=.8;tBus.connect(ac.destination);tNext=-2;tZero=ac.currentTime+.75+2*TE}
  const keep=out;out=tBus;
  while(tZero+tNext*TE<ac.currentTime+.2){const at=tZero+tNext*TE,n=tNext++;if(at<ac.currentTime)continue; // after a stall, skip what is already past
    // plays in F, and a whole step higher every second time round
    const len=WALTZ.length*6,turn=n>=0&&n%len>=len-2,key=5+(n>=0&&Math.floor((n+2)/len)%2?2:0); // the last beat already belongs to the next key
    if(n<0){if(n==-2){lead(PIT.g+key,at,TE*1.6,2,0,false,PIT.g+key-3);tone(60,at,.09,.2,'triangle',34)}else hiss(at,.04,.05,8000);continue} // the pickup
    const w=WALTZ[Math.floor(n/6)%WALTZ.length],e=n%6,c=ROOT[turn?'G':w.h[e>>1]],m=PIT[w.b[e]],F=w.full,end=w.i==7,R0=c[0]+key;
    if(m){let k=1;while(e+k<6&&w.b[e+k]=='-')k++;const d=k*TE*(k>1&&e<4?.92:.8);let q=null; // the second voice, on every beat from the very start: the nearest chord note at least a third below
      if(e%2==0){q=m-3;while(!c.slice(1).some(x=>(c[0]+x-q)%12==0))q--;q+=key}
      lead(m+key,at,d,e%2?3:e>>1,F,e==0&&w.i%2==0,q)}
    // bass: root on one, then it hops up to the fifth and the octave
    const hop=[0,-1,c[3],-1,12,F>1?c[3]:-1][e];if(hop>=0)tone(R0+hop+(R0<40?12:0),at,TE*(e?1.1:1.8),.17,'triangle');
    // chords as a fast arpeggio, two notes to every eighth
    if(F)for(let k=0;k<2;k++){const a=(e*2+k)%4,x=a==3?12:c[1+a];pulse(R0+36+x-(R0>47?12:0),at+k*TE/2,TE*.42,F==3?.02:.024,.125)}
    // drums: kick on one, snare on two and three, hats between, and a roll into the next part
    if(e==0||F==3&&e==3)tone(60,at,.1,.26,'triangle',32);
    if(F&&(e==2||e==4)){hiss(at,.09,.1,1800)}
    hiss(at,e%2?.025:.04,e%2?.03:.05,8000);
    if(end&&F&&e>2)for(let k=0;k<2;k++)hiss(at+k*TE/2,.05,.06+e*.012,2200)}
  out=keep}
// ---------- game ----------
let pre=0,mode='menu',s=reset(),px=0,py=0,hold=false,tapped=false,t=0,acc=0,wait=0,got=[],bits=[],prac=false,cp=null,shake=0,newBest=false,oldBest=0,marks=[],popT=0,tilt=0;
const pct=()=>Math.max(0,Math.min(100,Math.floor(s.x/lev.w*100)));
const timing=()=>Math.round(marks.reduce((a,b)=>a+b,0)/lev.press.length);
const spark=(x,y,n,v,cols=GLIT)=>{for(let i=0;i<n;i++)bits.push({x:x+Math.random()*16-8,y:y+Math.random()*16-8,vx:(Math.random()-.5)*v,vy:(Math.random()-.75)*v,l:.35+Math.random()*.5,c:cols[Math.random()*cols.length|0],z:Math.random()<.3?3:2})};
const pop=(m,c)=>{const e=$('pop');e.textContent=m;e.style.color=c;e.style.left=PX*cssK+'px';e.style.top=(OY+s.y-62)*cssK+'px';popT=.35};
// ---------- score: the closer to the beat the more points, and a run of Perfects multiplies them ----------
// 100 points dead on the beat, down to 10 at the edge of Good. A bell is 500.
// The streak: Perfect adds one, Good halves it, Early, Late or a missed ring starts over. Five for every step of the multiplier, up to x4,
// and never more than one full step in the bank, so a Good is always felt.
const PERFECT=.042,STREAK=5,MAXMUL=4,FULL=STREAK*MAXMUL,BELLPTS=500;let score=0,run=0,passed=0,tapAt=null,shown='';
const worth=e=>Math.max(10,Math.round(100-90*e/GOOD)),mul=()=>Math.min(MAXMUL,1+Math.floor(run/STREAK)),num=n=>n.toLocaleString('en-US');
function showScore(){const m=mul(),k=score+'|'+run;if(k==shown)return;shown=k;$('pts').textContent=num(score);const e=$('mul');if(e.textContent!='x'+m){const up=+e.textContent.slice(1)<m;e.textContent='x'+m;e.className='m'+m;if(up&&!calm)e.animate([{transform:'scale(1.9)'},{transform:'none'}],{duration:260,easing:'steps(5)'})}$('run').style.width=((run-(m-1)*STREAK)/STREAK*100)+'%'}
const highScore=()=>{const r=get(lev);if(prac||lev.tut||score<=(r.score||0))return false;r.score=score;save();return true};
// a new step on the multiplier is announced right by him: below and a little behind, so it never covers the next ring
const MULCOL=['','#fff','#9df5b8','#ffe07a','#ff9a8a'];let cheerT=0,cheered=[0,0];const cheerAt=()=>{const e=$('cheer');e.style.left=(PX+44)*cssK+'px';e.style.top=(OY+s.y+36)*cssK+'px'};
function cheer(m){if(lev.tut||cheered[0]==m&&t-cheered[1]<3)return;cheered=[m,t]; /* wobbling on the edge of a step is not news */const e=$('cheer');e.textContent='Streak x'+m+'!';e.style.color=MULCOL[m];cheerT=1.1;cheerAt();if(!calm)e.animate([{scale:.4},{scale:1.35},{scale:1}],{duration:240,easing:'steps(6)'});
  if(!calm)for(let i=0;i<24;i++){const w=i*TAU/24,v=190+m*30;bits.push({x:s.x+Math.cos(w)*30,y:s.y+Math.sin(w)*22,vx:lev.speed+Math.cos(w)*v,vy:Math.sin(w)*v,l:.55,c:i%2?MULCOL[m]:'#fff',z:3})}}
function grade(){const[j,b]=nearest();if(j<0)return;const was=mul(),at=lev.press[j]/lev.speed,err=tapAt==null?s.x/lev.speed-at:tapAt-at,e=Math.abs(err),late=err>0,good=b<GOOD,perfect=good&&e<PERFECT;offs.push(err);marks[j]=perfect?100:good?70:40;
  run=perfect?Math.min(FULL,run+1):good?run>>1:0;if(mul()>was)cheer(mul());else if(mul()<was)cheerT=Math.min(cheerT,1e-9);const p=worth(e)*mul();score+=p;const plus=lev.tut?'':' +'+p;
  perfect?pop('Perfect'+plus,'#ffe07a'):good?pop('Good'+plus,'#9df5b8'):pop((late?'Late':'Early')+plus,'#ffb3ab');if(perfect)spark(s.x,s.y,6+mul()*3,150+mul()*30)}
let waited=0,msgTimer,offs=[];const say=(m,ms)=>{clearTimeout(msgTimer);$('msg').textContent=m;if(ms)msgTimer=setTimeout(()=>{if(mode=='play')$('msg').textContent=''},ms)};
function start(fresh){if(fresh)cp=null;s=cp?{...cp.s}:reset();got=cp?[...cp.got]:lev.p.map(()=>false);marks=cp?[...cp.marks]:[];score=cp?cp.score:0;run=cp?cp.run:0;tapAt=null;$('score').hidden=!!lev.tut;showScore();
  mode='play';acc=0;tapped=false;log=[];why=null;zero=null;px=s.x;py=s.y;pre=(ac?Math.max(0,lag()):0)+(cp?.12:.3); /* a breath before the first note, so no beat is lost to speaker delay */passed=0;tilt=0;next=Math.ceil(s.x/lev.speed/(TB/4));newBest=false;const r=get(lev);oldBest=lev.tut?0:r.best;if(!prac&&!lev.tut){r.tries++;save()}
  $('mark').style.left=oldBest+'%';$('mark').hidden=!oldBest;if(lev.tut)say(lev.secs[s.sec].cap,2600);else say(cp?'':prac?'Practice':lev.name+', try '+r.tries,1500)}
const canFull=()=>document.fullscreenEnabled&&!document.fullscreenElement;
async function goFull(){if(!canFull())return;try{await document.documentElement.requestFullscreen({navigationUI:'hide'});await screen.orientation?.lock?.('landscape')}catch{}}
const fullBtn=()=>$('full').hidden=!canFull();fullBtn();document.addEventListener('fullscreenchange',()=>{fullBtn();size()});$('full').onclick=goFull;
// install as an app: browsers that can ask do so from the button; iPhone and iPad only allow it from the share menu
{const b=$('inst'),app=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone,site=!!document.querySelector('link[rel=manifest]'),ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;let ask=null;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;b.hidden=false});addEventListener('appinstalled',()=>{b.hidden=true;ask=null});if(ios&&site&&!app)b.hidden=false;
 b.onclick=async()=>{if(ask){const a=ask;ask=null;b.hidden=true;a.prompt();return}const m=document.querySelector('#menu p'),was=m.dataset.was??=m.textContent;m.textContent='In Safari: Share, then Add to Home Screen';setTimeout(()=>m.textContent=was,8000)}}
// browsers only allow full screen from a touch, so the very first one anywhere asks for it
if(touch)addEventListener('pointerup',goFull,{once:true});
function play(l){splash=false;$('splash').hidden=true;if(touch)goFull();lev=l;theme();audio();$('menu').hidden=true;$('hud').hidden=false;hold=false;document.activeElement?.blur();start(true)}
function die(){if(!lev.tut&&cp&&s.x-cp.s.x<lev.speed*1.3&&++cp.f>=3)cp=cp.prev; // a checkpoint you cannot get out of steps back one
  why=WHY?explain():null;mode='dead';wait=why?4:lev.tut?.45:.6;clearTimeout(msgTimer);shake=calm?0:.25;const q=pct(),r=get(lev);if(!prac&&!lev.tut&&q>r.best){r.best=q;newBest=true;save()}
  $('msg').textContent=(why?why.text+'\n':'')+(lev.tut?'':(newBest?'New best '+q+'%':q+'%')+', '+(highScore()?'high score ':'score ')+num(score));spark(s.x,s.y,46,420,[...GLIT,'#c81e2b','#3a2c3c','#ffffff']);sfx(a=>{hiss(a,.28,.5,300);tone(52,a,.3,.3,'square',50)})}
function win(){mode='win';wait=0;clearTimeout(msgTimer);const up=LEVELS[LEVELS.indexOf(lev)+1],shut=!lev.tut&&up&&!up.tut&&!open(LEVELS.indexOf(up)),r=get(lev),n=got.filter(Boolean).length,q=timing(),nb=!prac&&q>r.timing;if(!prac||lev.tut){r.best=100;r.bells=Math.max(r.bells,n);r.timing=Math.max(r.timing,q);save()}
  $('msg').textContent=lev.tut?`Flight School passed! Timing ${q}%`:prac?'Practice complete\nScore '+num(score):`North Pole reached!\n${highScore()?'New high score':'Score'} ${num(score)}\nTiming ${q}%${nb?', new record':''}, ${n} of 3 bells`+(shut&&!prac?`\n${up.name} unlocked!`:'');sfx(a=>[72,76,79,84,88].forEach((m,i)=>tone(m+lev.key,a+i*.1,.4,.18)))}
// ---------- splash: Santa hangs in the air until someone presses ----------
let splash=true;
// the lights under the logo blink with the title music, or at an easy pace of their own when it is off
let blink=()=>{};{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=LOGO.w;c.height=LOGO.h;let was=null;
  blink=()=>{const n=calm?0:Math.floor(tBus&&ac?(ac.currentTime-lag()-tZero)/(TE*2):t/.6);if(n==was)return;was=n;x.clearRect(0,0,c.width,c.height);logo(x,0,0,n)};blink();document.querySelector('h1').append(c)}
function enter(){if(!splash)return;splash=false;$('splash').hidden=true;audio();needSync()?openSync():$('menu').hidden=false;if(touch)goFull();sfx(a=>[77,81,84,89].forEach((m,i)=>pulse(m,a+i*.07,i<3?.065:.3,.07,.5,i>2)))}
$('splash').onclick=enter;
function menu(){mode='menu';s=reset();bits=[];hold=false;$('msg').textContent='';$('pop').textContent='';$('cheer').textContent='';cheerT=0;$('hud').hidden=true;$('menu').hidden=splash;
  $('school').classList.toggle('r',get(LEVELS[3]).best<100);
  $('cards').innerHTML=LEVELS.map((l,i)=>{if(l.tut)return'';const r=get(l);if(!open(i))return`<button disabled id="lv${i}"><b><span>${l.name}</span><span class="lock" role="img" aria-label="Locked"></span></b><em>${song(l).title}</em><i style="--p:0%"></i><small><span>Finish ${LEVELS[i-1].name} to unlock</span></small></button>`;return`<button data-i="${i}" id="lv${i}"><b><span>${l.name}</span><span>${r.best}%</span></b><em><span>${song(l).title}</span>${r.score?`<span>${num(r.score)}</span>`:''}</em><i style="--p:${r.best}%"></i><small><span>${l.tag}</span><span>${r.bells}/3 bells</span><span>${r.timing?'timing '+r.timing+'%':r.tries+' tries'}</span></small></button>`}).join('')}
$('cards').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)play(LEVELS[b.dataset.i])};
// ---------- sync: tap along with a steady click, and the band moves to match ----------
// It opens by itself the first time, until it is done or skipped. One thing to read and one thing to press at a time:
// intro, then a count-in, then twelve taps anywhere on the screen, then the answer.
let openSync=()=>{},needSync=()=>false;
{const C=.6,COUNT=4,TAPS=12;let t0=0,next=0,timer=0,hits=[],on=false,stage="intro",early=0,lastTap=0;const box=$('sync'),big=$('tapHere');
 let state='';try{state=localStorage.getItem('santadash-sync')||(localStorage.getItem('santadash-delay')!=null?'done':'')}catch{}
 needSync=()=>!state;
 const mark=v=>{state=v;try{localStorage.setItem('santadash-sync',v)}catch{}show()},ms=()=>(delay>0?'+':'')+Math.round(delay*1000)+' ms';
 const show=()=>{$('syncBtn').textContent='Sync: '+(state=='done'?ms():'not set');$('ms').textContent=ms()};
 const set=v=>{delay=Math.max(-.15,Math.min(.4,v));try{localStorage.setItem('santadash-delay',delay.toFixed(3))}catch{}mark('done')};
 $('dots').innerHTML='<i></i>'.repeat(TAPS);
 const icon=(id,f)=>{const c=$(id),x=c.getContext('2d');c.width=20;c.height=16;f((k,...a)=>R(x,k,...a))},K='#17121f';
 icon('ic1',r=>{r(K,1,5,5,6);r(K,5,3,2,10);r(K,7,1,2,14);r('#d8232f',2,6,4,4);r('#d8232f',6,4,2,8);for(const[a,b,h]of[[11,6,4],[14,4,8],[17,2,12]])r(K,a,b,2,h)});
 // a hand in a Santa sleeve coming in at an angle, index finger on the button. The angle, the curled fingers and the thumb are what make it
 // read as a hand: straight versions, up and down, both came out rude
 {const c=$('ic2'),x=c.getContext('2d');c.width=42;c.height=35;x.translate(0,3);const S='#ffd9b8',H='#e8ac86';
  // a rounded limb: dark outline, fill, and a shaded lower right side
  const limb=(ax,ay,bx,by,q,f,d,line=1)=>{for(let y=-3;y<32;y++)for(let i=0;i<42;i++){const u=Math.max(0,Math.min(1,((i-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2||1))),X=i-ax-u*(bx-ax),Y=y-ay-u*(by-ay),e=Math.hypot(X,Y);if(e<=q)R(x,X+Y>q*.75?d:f,i,y,1,1);else if(e<=q+line)R(x,K,i,y,1,1)}};
  R(x,K,1,27,24,5);R(x,'#dfe6f1',2,28,22,3);R(x,'#93a2bd',2,30,22,1);R(x,K,4,22,18,6);R(x,'#d8232f',5,23,16,4);R(x,'#ff6a5e',6,23,14,1);R(x,'#93142c',5,26,16,1);
  limb(33,2,35.5,2.5,4,'#d8232f','#93142c');limb(28.5,2,33.5,7.5,2,'#fff','#c3cee0');
  limb(27.5,14,24.5,17,2,S,H);limb(24.5,8.5,26.5,10.5,5,S,H);
  limb(19.5,5.5,16.8,8.6,1.7,S,H);limb(21,8.5,17.8,12,1.8,S,H);limb(23.5,11.5,13.6,21,2,S,H);limb(25,9,24,10.5,2.6,S,S,0);R(x,'#fff',12,21,2,1)}
 icon('ic3',r=>{for(let k=0;k<5;k++)r(K,2+k,7+k,3,4);for(let k=0;k<10;k++)r(K,6+k,11-k,3,4);for(let k=0;k<4;k++)r('#2f9e57',3+k,8+k,1,2);for(let k=0;k<10;k++)r('#2f9e57',7+k,11-k,1,2)});
 // what is on the panel at each stage; buttons wait a moment so that one tap too many presses nothing
 function go(st,title,text,yes,no){stage=st;box.dataset.stage=st;$('syncT').textContent=title;$('how').textContent=text;const a=$('syncGo'),b=$('syncNo');a.textContent=yes||'';a.hidden=!yes;b.textContent=no||'';b.hidden=!no;
  $('steps').hidden=st!='intro';big.hidden=$('dots').hidden=!(st=='count'||st=='tap');$('tune').hidden=!(state=='done'&&(st=='intro'||st=='good'));
  if(st=='good'||st=='bad'||st=='silent'){a.disabled=b.disabled=true;setTimeout(()=>a.disabled=b.disabled=false,900)}else a.disabled=b.disabled=false}
 const intro=()=>go('intro',state?'Sync the sound':'First, a quick sound check',state=='done'?'Do this again when you change headphones or speaker.':'Turn your sound up. Use the headphones or speaker you will play with.','Start',state=='done'?'Back':'Skip');
 const stop=()=>{on=false;clearInterval(timer)};
 const fail=(st,title,text)=>{stop();go(st,title,text,'Try again',state=='done'?'Back':'Skip')};
 const tick=()=>{if(!ac)return;while(t0+next*C<ac.currentTime+.2){const a=t0+next*C;tone(next%4?84:96,a,.07,.3,'triangle');hiss(a,.04,.25,3500);next++}
   const q=Math.floor((ac.currentTime-t0-lag())/C);
   if(stage=='count'){if(q<COUNT)big.textContent=q<0?'...':COUNT-q;else{go('tap','Now tap!','Tap every time you hear the click. Anywhere on the screen.','',state=='done'?'Back':'Skip');big.textContent='TAP';big.classList.remove('count')}}
   // no taps, or he stopped half way
   else if(stage=='tap'){const quiet=q-(hits.length?lastTap:COUNT);if(quiet>=10)hits.length?fail('silent','Keep going!','You stopped half way. Tap on every click until all twelve lights are on.'):fail('silent','No taps yet','Could you hear the click? If not: turn the volume up and check that the right headphones or speaker are connected.');else if(quiet>=3)$('how').textContent='Hear the click? Tap along with it, every time.'}};
 const run=()=>{audio();if(!ac)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{} // the click must be heard even with the music off
  clearInterval(timer);hits=[];early=next=0;t0=ac.currentTime+.9;on=true;for(const d of $('dots').children)d.style.background='';go('count','Listen...','Do not tap yet. The clicks count you in.','',state=='done'?'Back':'Skip');big.textContent='...';big.classList.add('count');timer=setInterval(tick,50)};
 const close=()=>{stop();session();box.hidden=true;$('menu').hidden=false};
 self.__stopSync=()=>{if(!box.hidden)close()};
 const hit=e=>{if(!on||!ac||ac.state!='running')return;const late=e?.timeStamp?Math.max(0,Math.min(.1,(performance.now()-e.timeStamp)/1000)):0,x=ac.currentTime-late-t0-known();
   if(x<(COUNT-.3)*C){if(++early>1)$('how').textContent='Not yet! Wait for the count to reach 1.';return} // still counting in
   if(stage=='count'){big.classList.remove('count');go('tap','Now tap!','Tap every time you hear the click. Anywhere on the screen.','',state=='done'?'Back':'Skip')}
   let d=((x%C)+C)%C;if(d>.42)d-=C;$('dots').children[hits.length].style.background=LIT[hits.length%5];hits.push(d);lastTap=Math.floor(x/C);big.textContent='TAP';if(!calm)big.animate([{translate:'0 5px'},{translate:'0 0'}],110);
   if(hits.length<TAPS)return;stop();
   // the first two are for finding the beat, and one stray tap at either end is forgiven
   const v=hits.slice(2).sort((a,b)=>a-b),m=(v[4]+v[5])/2,spread=v[8]-v[1];
   if(spread>.13)return fail('bad','Almost!','Your taps did not line up with the clicks. Tap once for each click, not in between, nice and steady.');
   set(m);const n=Math.round(Math.abs(m)*1000);go('good','All set!',(n<20?'Your sound is right on time.':m>0?`Your sound reaches you ${n} ms late. The game now makes up for it.`:`You tap ${n} ms ahead of the sound. The game now makes up for it.`)+(m>.26?' That is a lot. Normal for some Bluetooth headphones, otherwise try again.':''),"Let's go!",'Try again')};
 $('syncBtn').onclick=openSync=()=>{$('menu').hidden=true;box.hidden=false;intro()};
 const yes=()=>stage=='good'?close():run(),no=()=>{if(stage=='good')return run();if(state!='done')mark('skip');close()};
 $('syncGo').onclick=yes;$('syncNo').onclick=no;$('less').onclick=()=>set(delay-.01);$('more').onclick=()=>set(delay+.01);$('zero').onclick=()=>set(0);
 addEventListener('pointerdown',e=>{if(box.hidden||!on||e.target.closest?.('#syncNo'))return;e.preventDefault();hit(e)});
 addEventListener('keydown',e=>{if(box.hidden)return;if(e.key=='Escape')return no();if(e.key!=' '&&e.key!='Enter'||e.repeat)return;if(on){e.preventDefault();hit(e)}else if(!e.target.closest?.('#sync button')){e.preventDefault();if(!$('syncGo').disabled)yes()}});
 show();self.__sync=location.protocol=='file:'?()=>({t0,C,on,delay,stage,state,now:ac?.currentTime,known:known()}):undefined}
// after a trip to the background the old sound is gone, so any press brings the music back
document.addEventListener('click',()=>{if(!splash&&!ac)audio()});
$('quit').onclick=menu;$('school').onclick=()=>play(LEVELS[3]);
$('prac').onclick=()=>{prac=!prac;$('prac').setAttribute('aria-pressed',prac);$('prac').textContent=prac?'Practice: on':'Practice: off'};
$('snd').onclick=()=>{sound=!sound;session();$('snd').textContent='Music: '+(sound?'on':'off')};
const press=e=>{if(mode=='dead'&&why){if(wait<3.6)return start();
  // a tap that came just after the crash: say how late it was
  const n=why.notes.filter(n=>n.tag=='missed').pop();if(n){const ms=Math.round((s.x/lev.speed+4-wait-n.t)*1000);if(ms<450){n.tag='+'+ms+' ms';$('msg').textContent=$('msg').textContent.replace('You missed a circle',ms+' ms too late (limit '+Math.round(GOOD*1000)+')')}}return}if(mode=='win'){if(wait>1)menu();return}hold=true;if(mode=='play'&&!pre){strum();tapped=true;tapAt=s.x/lev.speed+acc+Math.max(0,Math.min(.05,((e?.timeStamp??p0)-p0)/1000))}} // when the finger landed, not when the next frame came round;
cv.onpointerdown=e=>{e.preventDefault();press(e)};addEventListener('pointerup',()=>hold=false);addEventListener('pointercancel',()=>hold=false);
addEventListener('contextmenu',e=>e.preventDefault());
const K=e=>[' ','ArrowUp','w','W'].includes(e.key);
addEventListener('keydown',e=>{if(splash){if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&e.key!='Tab'){e.preventDefault();enter()}return}if(e.key=='Escape'&&mode!='menu')return menu();if(mode=='menu'||!K(e))return;e.preventDefault();if(!e.repeat)press(e)});
addEventListener('keyup',e=>{if(K(e))hold=false});addEventListener('blur',()=>hold=false);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;self.__stopSync?.();dropAudio();if(mode!='menu')menu()});
try{navigator.audioSession?.addEventListener('statechange',()=>{if(navigator.audioSession.state=='interrupted')lostAudio()})}catch{}
// ---------- why did he crash? Set WHY to false to turn the explanation off ----------
const WHY=true;let log=[],why=null;
// a steady lean in one direction is the sound or the screen, not the player
const lean=()=>{const d=offs.slice(-24).sort((a,b)=>a-b);return d.length<10?0:Math.round(d[d.length>>1]*1000)};
const habit=()=>{const m=lean();return Math.abs(m)<30?'':`\nYou tap about ${Math.abs(m)} ms ${m>0?'late':'early'} in general. Try Sync in the menu`};
function explain(){const now=s.x/lev.speed,lim=Math.round(GOOD*1000),from=now-1.3,taps=log.filter(t=>t>from-.3).map(t=>({t,ref:-1})),notes=[];
  // pair every circle just passed with the nearest tap, closest pairs first
  const pairs=[];lev.press.forEach((p,j)=>{const at=p/lev.speed;if(at<from-.3||at>now+.25)return;taps.forEach(k=>{const d=k.t-at;if(Math.abs(d)<.3)pairs.push([Math.abs(d),d,j,k])})});
  pairs.sort((a,b)=>a[0]-b[0]);const done={};for(const[,d,j,k]of pairs)if(k.ref<0&&!(j in done)){k.ref=j;done[j]=d}
  lev.press.forEach((p,j)=>{const at=p/lev.speed;if(at<from||at>now+.25)return;const y=lev.pressY[j];
    if(j in done){const ms=Math.round(done[j]*1000),bad=Math.abs(done[j])>GOOD+.004;notes.push({t:at+done[j],x:p,y,bad,tag:(ms>0?'+':'')+ms+' ms',say:`${Math.abs(ms)} ms too ${ms>0?'late':'early'} (limit ${lim})`})}
    else if(at<now)notes.push({t:at,x:p,y,bad:true,tag:'missed',say:'You missed a circle'})});
  for(const k of taps)if(k.ref<0&&k.t>from)notes.push({t:k.t,x:k.t*lev.speed,y:null,bad:true,extra:true,tag:'extra tap',say:'Extra tap, no circle there'});
  const cause=notes.filter(n=>n.bad).sort((a,b)=>b.t-a.t)[0];
  return{notes,hit:s.hit,text:(cause?cause.say:'All your taps were Good. This is a bug in the game, tell Claude!')+'\nHit '+(look.names[s.hit?.what]||s.hit?.what||'something')+habit()}}
function step(){px=s.x;py=s.y;if(tapped)log.push(s.x/lev.speed);const dead=step1(lev,s,tapped);tapped=false;
  if(['switch','swoop','flip','star'].includes(s.act)){grade();spark(s.x-30,s.y,7,130)}tapAt=null;
  if(s.act=='star')spark(s.x,s.y+10,18,280);if(s.act=='portal'){spark(s.x,s.y,26,320);if(lev.tut)say(lev.secs[s.sec].cap,2600);else{pop({S:'Two lines',V:'Gravity!',Z:'Zigzag!'}[s.mode],'#ffffff');popT=.8}}
  lev.p.forEach((q,i)=>{if(!got[i]&&grab(q,s)){got[i]=true;const p=BELLPTS*mul();score+=p;if(!lev.tut){pop('Bell +'+num(p),'#ffffff');popT=.7}sfx(a=>{tone(84,a,.1,.2);tone(91,a+.07,.25,.2)});spark(q.x,q.y,18,240,['#ffe07a','#fff'])}});
  while(passed<lev.press.length&&lev.press[passed]<s.x-lev.speed*.17){if(marks[passed]==null)run=0;passed++}showScore();
  if(dead)return die();
  const safe=s.on||s.mode=='Z'||s.mode=='S'&&s.u>=LT||s.mode=='V'&&s.off<=0&&s.u>=EASE;
  if(lev.tut){let n=0;while(n<lev.cps.length&&s.x>=lev.cps[n])n++;if(n>(cp?.n||0)&&safe)cp={n,s:{...s},got:[...got],marks:[...marks],score,run}}
  else if(prac){const n=Math.floor(s.x/lev.ppb/8);if(n>(cp?.n||0)&&safe)cp={n,s:{...s},got:[...got],marks:[...marks],score,run,prev:cp,f:0}}
  if(s.x>=lev.w)win()}
const menuX=()=>Math.round(W*(W>H?.74:.5)); // where he hangs in the menu, and where his glitter comes from
function update(dt){t+=dt;if(mode=='hold')return;shake-=dt;popT-=dt;if(cheerT>0){cheerT-=dt;const e=$('cheer');if(cheerT<=0||mode!='play'&&mode!='hold')e.textContent='',cheerT=0;else cheerAt()}popT-=dt;if(popT<0&&$('pop').textContent)$('pop').textContent='';
  titleMusic();if(mode=='menu'&&!splash)blink();
  if(mode=='play'&&pre>0){if(!ac||ac.state=='running'||(waited+=dt)>1)pre=Math.max(0,pre-dt);music()}
  else if(mode=='play'){waited=0;acc+=dt;while(acc>=STEP&&mode=='play'){acc-=STEP;step()}music();
    for(let k=lev.tut?1:mul();k--;)if(Math.random()<dt*46)bits.push({x:s.x-46+Math.random()*10,y:s.y+Math.random()*22-4,vx:-30,vy:-10+Math.random()*30,l:.35+Math.random()*.45,c:GLIT[Math.random()*5|0],z:2})}
  else if(mode=='dead'){wait-=dt;if(wait<=0)start()}
  else if(mode=='win'){wait+=dt;s.x+=lev.speed*dt;s.y+=(120-s.y)*dt*2;if(Math.random()<dt*9){const q=s.x-PX+Math.random()*W;spark(q,40+Math.random()*130,24,300)}}
  else if(splash){s.x+=14*dt;if(Math.random()<dt*30)bits.push({x:s.x-PX+W/2-150+Math.random()*40,y:H*.56-OY+Math.random()*70-30,vx:-26-Math.random()*30,vy:-18+Math.random()*20,l:1+Math.random(),c:GLIT[Math.random()*5|0],z:Math.random()<.4?3:2})}
  else{s.x+=70*dt;s.y=H*.27-OY+Math.sin(t*2)*8;if(Math.random()<dt*24)bits.push({x:s.x-PX+menuX()-48+Math.random()*12,y:s.y-6+Math.random()*24,vx:-40-Math.random()*40,vy:-8+Math.random()*16,l:.7+Math.random()*.7,c:GLIT[Math.random()*5|0],z:2})}
  for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(mode=='menu'?14:300)*dt;b.l-=dt}bits=bits.filter(b=>b.l>0);
  for(const f of flakes){f.x-=(mode=='play'?90:16)*f.z*dt;f.y+=(look.dust?-7:26)*f.z*dt;if(f.y<0)f.y+=H;f.x=(f.x%W+W)%W;f.y%=H}}
// ---------- drawing ----------
const hash=n=>((n*7919)%97+97)%97;
function draw(){g.imageSmoothingEnabled=false;const k=mode=='play'?acc/STEP:1,sx=(mode=='play'?px+(s.x-px)*k:s.x)-(mode=='play'?pre*lev.speed:0),sy=mode=='play'?py+(s.y-py)*k:s.y,cam=sx-PX,gy=OY+FIELD;
  const beat=mode=='menu'?t/.8:sx/lev.ppb,pulse=calm?.3:Math.max(0,1-(beat%1)*2.2);
  g.setTransform(1,0,0,1,0,0);g.drawImage(sky,0,0);if(shake>0)g.translate(Math.round(Math.random()*6-3),Math.round(Math.random()*6-3));
  if(look.stars)for(const q of stars){const a=Math.round(((q.x-cam*.02)%L+L)%L)-10,y=Math.round(q.y*gy);if(a>W)continue;g.fillStyle=Math.sin(t*2+q.p)>-.5?'#fff':'#8fa9dc';
    if(q.b)STAR.forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]=='#')g.fillRect(a+i,y+j,1,1)});else g.fillRect(a,y,q.p>4?2:1,q.p>4?2:1)}
  // northern lights
  const nt=calm?0:t;curtain.forEach((c,n)=>{for(let a=0;a<W;a+=3){const u=a+cam*.04+n*170,y=gy*(.2+n*.13)+Math.sin(u/70+nt*.35+n)*22+Math.sin(u/23-nt*.5)*7,h=70+Math.sin(u/31+nt*.8+n*2)*26+pulse*8;g.globalAlpha=.55+.45*Math.sin(u/47+nt*.6+n*3);if(g.globalAlpha>.05)g.drawImage(c,0,0,1,90,a,Math.round(y-h*.6),3,Math.round(h))}});g.globalAlpha=1;
  for(const l of layers){const y=l.up?gy-l.up:gy-l.img.height+(l.glow?6:0),w=l.img.width;for(let a=-Math.floor(((cam*l.f)%w+w)%w);a<W;a+=w){g.drawImage(l.img,a,y);l.fx?.(a,y,beat,pulse)}
    if(l.snow)for(const q of stars){const v=8+q.p*4,X=((q.x*1.6-cam*.05-t*v*.4)%W+W)%W,Y=((q.y*900+(calm?0:t*v))%330+330)%330;R(g,'#c4d4f0',X,gy-330+Y,q.p>4?2:1,q.p>4?2:1)}}
  if(look.floor)look.floor(gy,cam);else{const[ga,gb,gc]=look.ground;
  // snowy ground with a string of lights that blinks on the beat
  R(g,ga,-5,gy,W+10,H);R(g,D,-5,gy,W+10,2);R(g,gb,-5,gy+2,W+10,5);
  for(let q=Math.floor(cam/23);q<(cam+W)/23;q++){const h=hash(q);R(g,gc,q*23-cam,gy+20+h*Math.max(4,H-gy-24)/97,4+h%5,2);if(Math.sin(t*3+q*1.7)>.75)R(g,GLIT[h%5],q*23-cam+9,gy+18+(h*3%97)*Math.max(4,H-gy-24)/97,2,2)}}
  for(let q=Math.floor(cam/16)-1;q<(cam+W)/16+1;q++){const a=q*16-cam,d=[0,3,4,3][((q%4)+4)%4];R(g,'#1d5a3a',a,gy+8+d,16,1);const on=(q+Math.floor(beat))%2==0;R(g,D,a+5,gy+9+d,5,6);R(g,on&&pulse>.05?LIT[((q%5)+5)%5]:'#7f8db0',a+6,gy+10+d,3,4);if(on&&pulse>.4)R(g,'#fff',a+6,gy+10+d,2,2)}
  if(mode!='menu'){const vis=(x,m=60)=>x-cam>-m&&x-cam<W+m;
    // the lines he stays on: two to move between, or one with gravity
    const ease=EASE*STEP*lev.speed;
    lev.secs.forEach((q,i)=>{if(q.m=='Z')return;const end=lev.secs[i+1]?.x??lev.w+W;if(end<cam-10||q.x>cam+W)return;const two=q.m=='S',c=two?'#6ff2cf':'#ffd257',here=s.sec==i&&mode!='win';
      (two?LANE:[LINE]).forEach((ty,n)=>{const on=here&&(!two||s.lane==n);
        for(let a=Math.max(0,Math.round(q.x-cam));a<Math.min(W,end-cam);a+=4){const X=a+cam,k=(X-q.x)/ease;if(n&&k<.6)continue;const y=Math.round(OY+(n?ty:q.y+(ty-q.y)*smooth(Math.max(0,k)))+Math.sin(X/26-(calm?0:t*3))*2);
          g.globalAlpha=on?.2:.11;R(g,c,a,y-9,4,18);g.globalAlpha=on?.38:.2;R(g,c,a,y-4,4,8);g.globalAlpha=on?.95:.5;R(g,on?'#fff':c,a,y-1,4,2)}
        for(let k=Math.floor(cam/34);k<(cam+W)/34+3;k++){const X=k*34-(calm?0:t*70%34)+hash(k)%9;if(X<q.x+ease||X>end)continue;g.globalAlpha=on?.9:.45;R(g,'#fff',X-cam,OY+ty-7+hash(k*3+n)%14,7,1)}g.globalAlpha=1})});
    g.globalAlpha=1;
    // the tutorial shows the way: a faint trail, and a ring where each tap belongs
    const guided=q=>{let k=lev.secs.length;while(k--)if(q>=lev.secs[k].x)return q<lev.secs[k].guide;return false};
    if(lev.tut)for(const q of lev.path)if(vis(q.x,5)&&q.x>sx+40&&guided(q.x)){g.globalAlpha=.55;R(g,'#cfe6ff',q.x-cam,OY+q.y,2,2)}g.globalAlpha=1;
    // rings that close as the tap comes due, one for every tap in the chart
    const rings=()=>lev.press.forEach((q,i)=>{if(!vis(q,30)||q<sx-60)return;const a=Math.round(q-cam),b=OY+Math.round(lev.pressY[i]),hit=marks[i]!=null,z=hit?12+Math.max(0,sx-q)*.3:11+Math.max(0,Math.min(15,(q-sx)/11)),c=hit?'#4fe0a0':'#ffe07a';
      R(g,D,a-4,b-4,8,8);R(g,c,a-3,b-3,6,6);for(let w=0;w<16;w++){const X=a+Math.cos(w*TAU/16)*z,Y=b+Math.sin(w*TAU/16)*z;R(g,D,X-2,Y-2,5,5);R(g,c,X-1,Y-1,3,3)}});
    const r=get(lev);if(!prac&&oldBest>0&&oldBest<100&&vis(oldBest/100*lev.w)){const a=Math.round(oldBest/100*lev.w-cam);R(g,D,a,gy-30,2,30);R(g,'#ffe07a',a+2,gy-30,14,9)}
    // candy cane tunnels, with fairy lights frozen into the ice
    for(let q=Math.floor(cam/COL)-1;q<=(cam+W)/COL;q++){const c=lev.cols.get(q);if(!c)continue;const a=Math.round(q*COL-cam),u=OY+c[0],v=OY+c[1],n=lev.cols.get(q-1),m=lev.cols.get(q+1),stripe=((q%4)+4)%4<2,ga=c[2];
      if(ga){for(const[y,d]of[[u,-1],[v,1]]){if(y>=gy)continue;const y0=d<0?y-13:y;R(g,D,a,y0,COL,14);R(g,look.vine[0],a,y0+2,COL,10);R(g,look.vine[1],a+hash(q)%5,y0+3,3,6);R(g,look.vine[2],a+hash(q+3)%6,y0+4+hash(q)%5,2,2);if(q%4==0)R(g,LIT[((q/4%5)+5)%5],a+2,y0+4,4,5)}continue}
      const tx=((q%8)+8)%8*8,h=hash(q);
      if(look.wall){const w=look.wall,fill=(y0,y1)=>{for(let y=y0;y<y1;){const o=((y-OY)%96+96)%96,k=Math.min(96-o,y1-y);g.drawImage(w,tx,o,COL,k,a,y,COL,k);y+=k}};fill(-5,u);if(v<gy)fill(v,gy)}else{
      R(g,'#1d3f80',a,-5,COL,u+5);if(v<gy)R(g,'#1d3f80',a,v,COL,gy-v);
      R(g,'#2b569f',a+h%5,h*u/97,3,9);if(v<gy)R(g,'#2b569f',a+h%5,v+16+h*(gy-v-26)/97,3,Math.min(9,gy-v-16));if(h%7==0)R(g,'#8fc4ff',a+3,h*u/97+20,1,5)}
      if(q%5==0){const on=(q/5+Math.floor(beat))%2==0;const cc=on?LIT[((q/5%5)+5)%5]:'#6b7fae';R(g,cc,a+2,u-20,4,5);if(v<gy)R(g,cc,a+2,v+16,4,5)}
      if(look.rim){const m=look.rim;g.save();g.translate(a,u);g.scale(1,-1);g.drawImage(m,tx,0,COL,13,0,0,COL,13);g.restore();if(v<gy)g.drawImage(m,tx,0,COL,13,a,v,COL,13)}else{
      R(g,D,a,u-13,COL,13);R(g,stripe?'#d8232f':'#fff',a,u-11,COL,9);R(g,stripe?'#ff7a6e':'#fff',a,u-11,COL,2);R(g,stripe?'#93142c':'#c3cfe6',a,u-4,COL,2);
      if(v<gy){R(g,D,a,v,COL,13);R(g,stripe?'#d8232f':'#fff',a,v+2,COL,9);R(g,stripe?'#ff7a6e':'#fff',a,v+2,COL,2);R(g,stripe?'#93142c':'#c3cfe6',a,v+9,COL,2)}}
      if(!n||!m){const X=n?a+COL-2:a-9;for(const[y0,y1]of[[-5,u],[v,gy]]){R(g,D,X,y0,11,y1-y0);for(let y=y0;y<y1;y+=8)R(g,((y-OY)>>3)%4&2?look.post[0]:look.post[1],X+2,y,7,Math.min(8,y1-y));R(g,'#ffffff66',X+2,y0,2,y1-y0)}R(g,D,X,u-2,11,2);R(g,D,X,v,11,2)}}
    // towers of presents with a tree on top
    lev.tw.forEach((q,i)=>{if(!vis(q.x))return;const a=Math.round(q.x-cam),y=gy-q.n*U;for(let r=0;r<q.n;r++)g.drawImage(look.blocks[hash(i*5+r*3+q.n)%5],a-18+[0,2,-2,1][(r+i)%4],y+r*U);R(g,D,a-20,y-1,40,6);R(g,'#fff',a-18,y,36,4);g.drawImage(look.tops[i%3],a-17,y-40)});
    lev.o.forEach((o,i)=>{if(!vis(o.x))return;const a=Math.round(o.x-cam),b=OY+Math.round(o.y);if(o.s){const k=calm?0:Math.sin(t*2+i)*0;R(g,D,a-1,0,3,b-17);R(g,'#ffe07a',a,0,1,b-17)}g.drawImage(look.balls[i%5],a-16,b-21);if(Math.sin(t*5+i*2)>.6){R(g,'#fff',a+7,b-13,1,5);R(g,'#fff',a+5,b-11,5,1)}});
    lev.rings.forEach((q,i)=>{if(!vis(q.x))return;const a=Math.round(q.x-cam),b=OY+Math.round(q.y),z=i<=s.ring?0:3+Math.round(pulse*4);if(z)for(let j=0;j<8;j++){const w=j*TAU/8+(calm?0:t);R(g,GLIT[j%5],a+Math.cos(w)*(20+z),b+Math.sin(w)*(20+z),3,3)}g.globalAlpha=z?1:.35;g.drawImage(BIGSTAR,a-18,b-18);g.globalAlpha=1});
    rings();
    lev.p.forEach((q,i)=>{if(got[i]||!vis(q.x))return;g.drawImage(BELL,Math.round(q.x-cam)-13,OY+Math.round(q.y+Math.sin(t*4)*2)-14)});
    lev.secs.forEach((q,i)=>{const wx=q.hb*lev.ppb/2;if(i&&vis(wx,80))g.drawImage(WREATH,Math.round(wx-cam)-60,OY+Math.round(q.y)-60)});
    // the finish: the North Pole
    if(vis(lev.w+70,140)){const a=Math.round(lev.w+70-cam);cane(g,a-9,gy-190,18,190);for(let y=-20;y<=20;y++){const w=Math.round(Math.sqrt(410-y*y));R(g,D,a-w-1,gy-206+y,w*2+3,1)}for(let y=-18;y<=18;y++){const w=Math.round(Math.sqrt(340-y*y));R(g,y>8?'#b8741c':'#f2b632',a-w,gy-206+y,w*2+1,1)}R(g,'#fff6c8',a-10,gy-218,7,6);
      R(g,D,a-46,gy-140,92,34);R(g,'#fff',a-43,gy-137,86,28);R(g,'#d8232f',a-43,gy-137,86,3);R(g,'#d8232f',a-43,gy-112,86,3);g.fillStyle='#d8232f';g.font='700 13px "Pixelify Sans",monospace';g.textAlign='center';g.fillText('NORTH POLE',a,gy-118)}
    if(prac&&!lev.tut&&cp&&vis(cp.s.x)){const a=Math.round(cp.s.x-cam);R(g,D,a-1,gy-22,3,22);R(g,'#4fe0b0',a+2,gy-22,10,8)}}
  if(mode=='dead'&&why){ // freeze frame: where he was, what he hit, and how far off each tap was
    g.globalAlpha=.6;g.drawImage(sheet,0,0,FW,FH,PX-FW/2,Math.round(OY+s.y-FH/2-2),FW,FH);g.globalAlpha=1;
    const h=why.hit,on=calm||t%.4<.26;if(h&&on){const a=h.x-cam,b=OY+h.y,z=h.r;for(const[c,w]of[[D,5],['#ff3b3b',3]]){R(g,c,a-z-(w>3),b-z-(w>3),z*2+(w>3)*2,w);R(g,c,a-z-(w>3),b+z-3-(w>3),z*2+(w>3)*2,w);R(g,c,a-z-(w>3),b-z-(w>3),w,z*2+(w>3)*2);R(g,c,a+z-3-(w>3),b-z-(w>3),w,z*2+(w>3)*2)}}
    g.font='700 13px "Pixelify Sans",monospace';g.textAlign='center';for(const n of why.notes){const a=Math.round(n.x-cam),b=OY+Math.round(n.y??s.y+34),c=n.bad?'#ff6b5f':'#4fe0a0';if(a<-30)continue;
      R(g,D,a-5,b-5,10,10);R(g,c,a-3,b-3,6,6);const w=Math.ceil(g.measureText(n.tag).width)+8,yy=b+(n.extra?10:14);R(g,D,a-w/2,yy,w,17);g.fillStyle=c;g.fillText(n.tag,a,yy+13)}}
  for(const b of bits)R(g,b.c,b.x-cam,b.y+OY,b.z,b.z);
  if(splash&&mode=='menu'){const z=H>=330?3:2,f=t%4>3.86?4:(t*5|0)%4,bob=calm?0:Math.sin(t*1.3)*7,tl=calm?0:Math.sin(t*1.3+1.2)*.035,x0=Math.round(W/2-FW*z/2),y0=Math.round(H*.56-FH*z/2+bob);
    for(let i=0;i<FW;i+=4)g.drawImage(sheet,f*FW+i,0,4,FH,x0+i*z,y0+Math.round((i-FW/2)*z*tl),4*z,FH*z);
    logo(g,Math.round((W-LOGO.w)/2),Math.max(4,Math.round(H*.035)),t/.8)}
  else if(mode!='dead'){const f=t%3>2.87?4:(t*(mode=='play'?14:8)|0)%4,vy=mode=='play'?(s.y-py)/STEP:0,want=Math.max(-.46,Math.min(.46,vy/620));tilt+=(want-tilt)*.35;
    const cx=mode=='menu'?menuX():PX,y0=Math.round(OY+sy-FH/2-2+(mode=='play'&&!calm&&Math.abs(vy)<1?Math.sin(t*5)*2.5:0));
    for(let i=0;i<FW;i+=4)g.drawImage(sheet,f*FW+i,0,4,FH,Math.round(cx-FW/2+i),y0+Math.round((i-FW/2)*tilt),4,FH)} // tilt in 4 px strips keeps every pixel square
  for(const f of flakes)if(!look.dust||f.z<1)R(g,look.flake,f.x,f.y,f.z>1.15?2:1,f.z>1.15?2:1);
  g.setTransform(1,0,0,1,0,0);if(mode!='menu'){const q=pct();if($('pc').textContent!=q+'%')$('pc').textContent=q+'%';$('fill').style.width=Math.min(100,s.x/lev.w*100)+'%'}}
size();addEventListener('resize',size);menu();
// the great hall takes a moment to paint, so do it while the menu is up
(self.requestIdleCallback||(f=>setTimeout(f,900)))(()=>LOOK.chimney(),{timeout:4000});
let p0=0;function loop(n){update(Math.min((n-p0)/1000||0,.05));p0=n;draw();requestAnimationFrame(loop)}
sheet.decode().then(()=>requestAnimationFrame(loop));
if(location.protocol=='file:')self.__dbg={LEVELS,menu,play:i=>play(LEVELS[i]),try:(i,off,bells,stay)=>{ // the whole level at once, every tap "off" seconds from the beat, for tests/score.py
    play(LEVELS[i]);const T=new Map(lev.press.map((x,k)=>{const a=x/lev.speed+(off.length?off[k%off.length]:off);return[Math.round(a/STEP),a]}));if(bells)lev.p.forEach(q=>{const a=(q.x-lev.ppb/2)/lev.speed;T.set(Math.round(a/STEP),a)});
    let n=0;while(mode=='play'){if(T.has(n)){tapped=true;tapAt=T.get(n)}n++;step()}const r={score,end:mode,bells:got.filter(Boolean).length};if(!stay)menu();return r},x:()=>[s.x,mode,s.act],played:()=>[played,lev.press.length,ac?.state],frame:(i,b)=>{ // fly the reference run to beat b and freeze there
  play(LEVELS[i]);const P=new Set(lev.press.map(x=>Math.round(x/lev.speed/STEP)));let n=0;while(s.x<b*lev.ppb&&mode=='play'){tapped=P.has(n++);step()}for(let j=0;j<8;j++)tilt=tilt;const m=mode;if(m=='play'){acc=0;mode='hold'}$('msg').textContent='';return m+' '+timing()}};
