// Flies a perfect player through every level and measures how much room each tap has. Run: node tests/levels.js
const fs=require('fs'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../src/engine.js'),'utf8');
let bad=0;const show=console.log;console.log=(...a)=>{const t=a.join(' ');if(/DIES|dead|busy|path at|off the beat/.test(t))bad=1;show(...a)};
new Function('console','require',s+`
for(const l of LEVELS){console.log(l.name,(l.w/l.speed).toFixed(0)+'s',l.press.length+' taps','gifts',l.p.length,l.err.length?l.err.slice(0,8):'reference run OK');if(l.err.length)continue;
 const idx=l.press.map(x=>Math.round(x/l.speed/STEP));const run=(P,upto)=>{const S=new Set(P),q=reset();for(let i=0;i<upto;i++)if(step1(l,q,S.has(i)))return false;return true};
 const N=Math.round(l.w/l.speed/STEP);const w=idx.map((a,i)=>{let e=0,f=0;const t=d=>{const P=[...idx];P[i]+=d;return run(P,Math.min(N,a+150))};while(e<20&&t(-e-1))e++;while(f<20&&t(f+1))f++;return[e,f]});
 {const S=new Set(idx),q=reset();let i=0;while(i<N&&!step1(l,q,S.has(i)))i++;console.log('  full replay',i>=N?'reaches the end':'DIES at beat '+i/48)} const tot=w.map(([e,f])=>(e+f+1)/120*1000).sort((a,b)=>a-b);console.log('  timing window per tap ms: tightest',tot[0]|0,' median',tot[tot.length>>1]|0,' | tight ones:',w.map((q,i)=>[q,(idx[i]/48).toFixed(1)]).filter(q=>q[0][0]<3||q[0][1]<3).map(q=>q[1]+':-'+q[0][0]+'/+'+q[0][1]).slice(0,14).join(' '));
 // idle and mash must both fail
 const q=reset();let i=0;while(i<N&&!step1(l,q,false))i++;const r=reset();let j=0;while(j<N&&!step1(l,r,(j%30)==0))j++;console.log('  never tapping dies at',(i/N*100|0)+'%, mashing dies at',(j/N*100|0)+'%')}`)(console,require);
process.exit(bad);
