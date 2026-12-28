// Every bell must be reachable, and worth it: one extra tap (two between the lines), all later taps on the beat, and he survives.
// Run: node tests/bells.js
const fs=require('fs'),path=require('path'),rd=f=>fs.readFileSync(path.join(__dirname,'../src/',f),'utf8');
const src=rd('engine.js'),game=rd('game.js'),grabSrc=/grab=/.test(src)?'':(game.match(/const grab=.*$/m)||[''])[0];
const {LEVELS,step1,reset,STEP,grab}=new Function(src+';'+grabSrc+';return{LEVELS,step1,reset,STEP,grab}')();
const ms=n=>Math.round(n*STEP*1000);let bad=0;
for(const l of LEVELS)l.p.forEach((q,i)=>{const at=q.x/l.speed/STEP,ok=[];
  // d: when the extra tap comes, in steps from the bell; after it, one more tap (back again) or none
  for(let d=-60;d<=20;d++){let hit=false;for(const back of[0,24,48]){const T=new Set(l.at),a=Math.round(at)+d;if(T.has(a))continue;T.add(a);if(back)T.add(a+back);
      const s=reset(),end=Math.min(Math.round(l.w/l.speed/STEP),a+8*48);let got=false,dead=false;for(let k=0;k<end;k++){if(step1(l,s,T.has(k))){dead=true;break}if(grab(q,s))got=true}if(got&&!dead)hit=true}if(hit)ok.push(d)}
  let best=0,run=0,from=0;for(let d=-60;d<=21;d++){if(ok.includes(d)){run++;if(run>best){best=run;from=d-run+1}}else run=0}
  const good=ms(best)>=120;if(!good)bad=1;console.log(l.name.padEnd(16),'bell',i+1,'beat',(at/48).toFixed(1),good?'ok, ':'TOO HARD, ','window',ms(best)+' ms',best?'from '+ms(from)+' ms to the bell':'')});
process.exit(bad);
