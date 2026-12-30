# Who may play what: only the first level to begin with, and nobody loses anything they had. Run: python3 build.py && python3 tests/unlock.py [folder for pictures]
import json,pathlib,sys
from playwright.sync_api import sync_playwright
U=(pathlib.Path(__file__).parent.parent/'site/index.html').as_uri();PIC=sys.argv[1] if len(sys.argv)>1 else None
R=lambda b,t=3,**k:dict(best=b,tries=t,bells=0,timing=0,**k)
CASES={ # name: (save before the update, which of the six are open)
 'new player':({},'100000'),
 'only flight school':({'school':R(100,0)},'100000'),
 'old player, stuck in First Flight':({'first-3':R(34,12,score=2100)},'100100'),
 'old player, finished First Flight':({'first-3':R(100,20,score=28450)},'100110'),
 'old player, all three':({'first-3':R(100),'chimney-4':R(100),'aurora-4':R(61,9,score=9000)},'100111'),
 'points in Present Rush only':({'chimney-4':R(20,1,score=900)},'100010'),
 'finished the new easy one':({'jolly-1':R(100)},'110000'),
 'finished all the gentle ones':({'jolly-1':R(100),'wences-1':R(100),'housetop-1':R(100)},'111100')}
with sync_playwright() as p:
    b=p.chromium.launch();bad=0
    for n,(sv,want) in CASES.items():
        for w,h in((844,390),(844,335),(667,375),(667,331),(1280,720)) if n in('new player','old player, all three') else ((844,390),):
            q=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2).new_page();q.on('pageerror',lambda e:print('ERROR',e));raw=json.dumps(sv)
            q.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('santadash-sync','skip');localStorage.setItem('santadash2',{json.dumps(raw)})}}");q.goto(U);q.wait_for_timeout(300);q.click('#splash');q.wait_for_timeout(400)
            got=''.join('0' if x else '1' for x in q.evaluate("[...document.querySelectorAll('#cards button')].map(b=>b.disabled)"));over=q.evaluate("(()=>{const m=document.getElementById('menu');return m.scrollHeight-m.clientHeight})()");wide=q.evaluate("[...document.querySelectorAll('#cards button *')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth).length")
            kept=q.evaluate("localStorage.getItem('santadash2')")==raw;ok=got==want and kept and over<=0 and not wide;bad|=not ok;print('ok ' if ok else 'BAD',n,got,'save untouched' if kept else 'SAVE CHANGED','too tall by %d'%over if over>0 else '','too wide: %d'%wide if wide else '')
            if PIC: q.screenshot(path=f'{PIC}/{n.replace(" ","-").replace(",","")}-{w}.png')
sys.exit(bad)
