// The caves and the solo sound must stay as in the first version with this music (archive/ground). Run: node tests/music.js
const fs=require('fs'),path=require('path'),read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const load=f=>new Function(read(f)+';return LEVELS')();
const caves=l=>l.secs.map((q,i)=>/fly|Z/.test(q.m)?l.press.filter(x=>x>=q.x-1&&x<(l.secs[i+1]||{x:1e9}).x-1).map(x=>Math.round(x/l.ppb*2)).join(' '):null).filter(Boolean);
const old=load('archive/ground/engine_v5_ground.js'),now=load('src/engine.js');let bad=0;
for(let i=0;i<3;i++){const a=JSON.stringify(caves(old[i])),b=JSON.stringify(caves(now[i]));console.log(now[i].name,a==b?'caves match':'CAVES DIFFER\n  '+a+'\n  '+b);if(a!=b)bad=1}
const g=read('src/game.js');for(const t of ["harm:'CCCCFCDGCCCCFCGC'","tone(n,at,.3,.13,'triangle');tone(n+12,at,.18,.05,'sine')","c[0]+48+l.key+c[1+h%3]","ROOT[S[(h>>3)%S.length]]"])if(!(g+read('src/engine.js')).includes(t)){console.log('MUSIC CHANGED, missing:',t);bad=1}
process.exit(bad);
