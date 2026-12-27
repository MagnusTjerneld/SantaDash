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
const all=read('src/game.js')+read('src/engine.js');for(const t of ["harm:'CCCCFCdGCGCCFCGC'","tone(n,at,.3,.13,'triangle');tone(n+12,at,.18,.05,'sine')","c[0]+48+c[1+(h+i)%3]","ROOT[S[(h>>3)%S.length]]"])if(!all.includes(t))fail('the band or the solo sound changed: '+t);
// every solo note against the tune note sounding under it
const g=read('src/game.js'),G=new Function(read('src/engine.js')+g.slice(g.indexOf('const PIT='),g.indexOf('function note('))+';return{LEVELS,under,chord}')(),KIND=['unison','SEMITONE','second','third','third','fourth','tritone','fifth','sixth','sixth','seventh','SEMITONE'];
for(const l of G.LEVELS){const c={};let same=0;l.press.forEach((x,i)=>{const h=Math.round(x/l.ppb*2),u=G.under(l,h),n=l.notes[i]-l.key;if(i&&l.notes[i]==l.notes[i-1])same++;
    if(!G.chord(l,h).slice(1).some(q=>(G.chord(l,h)[0]+q-n)%12==0))fail('solo note outside the chord');if(!u)return;const k=KIND[((n-u)%12+12)%12];c[k]=(c[k]||0)+1;if(k=='SEMITONE')fail(l.name+': solo clashes with the tune at bar '+((h>>3)+1))});
  console.log(l.name.padEnd(16),'solo against tune',JSON.stringify(c),'repeats',same)}
console.log(bad?'NOT OK':'all on whole, half, quarter or paired eighth notes');process.exit(bad);
