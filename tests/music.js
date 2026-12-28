// Is it playable as music? Run: node tests/music.js
const fs=require('fs'),path=require('path'),read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const LEVELS=new Function(read('src/engine.js')+';return LEVELS')();let bad=0;const fail=m=>{bad=1;console.log('  WRONG:',m)};
const NAME={1:'1/8',2:'1/4',4:'1/2',8:'1/1'};
for(const l of LEVELS){const raw=l.press.map(x=>x/l.ppb*2),h=raw.map(Math.round),on=new Set(h),count={};console.log(l.name);
  raw.forEach((x,i)=>{if(Math.abs(x-h[i])>1e-6)fail('tap off the 1/8 grid at '+x)});
  h.forEach((k,i)=>{const at=`bar ${(k>>3)+1} beat ${(k%8)/2+1}`;if(k%2&&!on.has(k-1))fail('lone off-beat, '+at);
    // the note lasts until the next tap, or is followed by a rest up to the next beat
    if(i+1<h.length){const g=h[i+1]-k,v=k%2?1:[8,4,2,1].find(v=>v<=g&&k%v==0)||1;count[NAME[v]]=(count[NAME[v]]||0)+1}});
  l.secs.forEach(q=>{const k=q.hb;if(k%8)fail('section starts inside bar '+((k>>3)+1));if(!l.tut&&k&&(k-16)%32)fail('section off the four-bar phrase at bar '+((k>>3)+1))});
  console.log('  taps',h.length,JSON.stringify(count))}
// every solo note against the tune note sounding under it
const g=read('src/game.js'),G=new Function(read('src/engine.js')+g.slice(g.indexOf('const PIT='),g.indexOf('function note('))+';return{LEVELS,under,chord}')(),KIND=['unison','SEMITONE','second','third','third','fourth','tritone','fifth','sixth','sixth','seventh','SEMITONE'];
for(const l of G.LEVELS){const c={};let same=0;l.press.forEach((x,i)=>{const h=Math.round(x/l.ppb*2),u=G.under(l,h),n=l.notes[i]-l.key;if(i&&l.notes[i]==l.notes[i-1])same++;
    const inC=m=>{const c=G.chord(l,h);return c.slice(1).some(q=>(c[0]+q-m)%12==0)||c[2]==4&&c[0]%12==2&&(m-c[0])%12==10};if(!inC(n)&&(!u||inC(u)))fail('solo note outside the chord at bar '+((h>>3)+1));if(!u)return;const k=KIND[((n-u)%12+12)%12];c[k]=(c[k]||0)+1;if(k=='SEMITONE')fail(l.name+': solo clashes with the tune at bar '+((h>>3)+1))});
  console.log(l.name.padEnd(16),'solo against tune',JSON.stringify(c),'repeats',same)}
// the title waltz: every bar has six eighths and three chords, and the tune sits in its chord on every first beat
{const g=require('fs').readFileSync(__dirname+'/../src/game.js','utf8'),{TITLE,PIT,ROOT}=new Function(g.slice(g.indexOf('const PIT='),g.indexOf('const song='))+g.slice(g.indexOf('const TITLE='),g.indexOf('const WALTZ='))+';return{TITLE,PIT,ROOT}')();let bad=0;
 for(const k in TITLE){const T=TITLE[k].tune.split(' '),H=TITLE[k].harm.split(' ');if(T.length!=8||H.length!=8)bad++;T.forEach((b,i)=>{if(b.length!=6||H[i].length!=3)bad++;for(const e of[0,2,4]){const m=PIT[b[e]];if(!m)continue;const c=ROOT[H[i][e>>1]];if(!c.slice(1).some(x=>(c[0]+x-m)%12==0)){console.log('title',k,'bar',i+1,'beat',e/2+1,b[e],'over',H[i][e>>1]);if(!e)bad++}}})}
 console.log(bad?'TITLE WRONG':'title waltz fits its chords');if(bad)process.exit(1)}
console.log(bad?'NOT OK':'all on whole, half, quarter or paired eighth notes');process.exit(bad);

