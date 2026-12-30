// A run where every tap is Good or better must never crash. Run: node tests/fair.js
const fs=require('fs'),path=require('path');
const {LEVELS,step1,reset,GOOD,STEP,goodOf}=new Function(fs.readFileSync(path.join(__dirname,'../src/engine.js'),'utf8')+';return{LEVELS,step1,reset,GOOD,STEP,goodOf}')();
let seed=1,bad=0;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;let m=0;
for(const l of LEVELS){m=Math.floor(goodOf(l)/STEP+1e-6);const N=Math.round(l.w/l.speed/STEP),runs={early:()=>-m,late:()=>m,'early and late in turn':i=>i%2?m:-m};for(let r=0;r<300;r++)runs['random '+r]=()=>Math.round((rnd()*2-1)*m);
  for(let r=0;r<60;r++)runs['extremes '+r]=()=>rnd()<.5?-m:m;let dead=0,ex='';
  for(const k in runs){const T=new Set(l.at.map((a,i)=>a+runs[k](i)));const s=reset();for(let i=0;i<N;i++)if(step1(l,s,T.has(i))){dead++;ex=ex||k+' at beat '+(i/48).toFixed(1)+' '+s.mode;break}}
  const n=Object.keys(runs).length;console.log(l.name.padEnd(16),n-dead+' of '+n+' runs with only Good taps survive',ex&&'first crash: '+ex);if(dead)bad=1;
  // and sloppy playing must still be punished
  let ok=0;for(let r=0;r<100;r++){const T=new Set(l.at.map(a=>a+Math.round((rnd()*2-1)*24)));const s=reset();let i=0;while(i<N&&!step1(l,s,T.has(i)))i++;if(i>=N)ok++}console.log('  '+ok+' of 100 runs survive with taps up to 200 ms off')}
process.exit(bad);
