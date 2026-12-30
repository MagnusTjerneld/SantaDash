# A bot taps through the real page in a browser, start to North Pole. Run: python3 build.py && python3 tests/play.py (needs playwright)
import asyncio, pathlib
PAGE=(pathlib.Path(__file__).parent.parent/'site/index.html').resolve().as_uri()
from playwright.async_api import async_playwright
JS='''i=>{const l=__dbg.LEVELS[i],P=l.press.map(x=>x-l.speed*.008);let n=0;const c=document.getElementById('c');const f=()=>{const[x,m]=__dbg.x();if(m!='play'){window.__end=m+' at '+(x/l.ppb).toFixed(1)+' '+document.getElementById('msg').textContent;return}
 while(n<P.length&&x>=P[n]){n++;c.dispatchEvent(new PointerEvent('pointerdown'));dispatchEvent(new PointerEvent('pointerup'))}requestAnimationFrame(f)};requestAnimationFrame(f)}'''
async def one(b,i):
    q=await b.new_page(viewport={'width':520,'height':350});er=[];q.on('pageerror',lambda e:er.append(str(e)));await q.route('**/*googleapis*/**',lambda r:r.abort())
    await q.add_init_script("localStorage.setItem('santadash2',JSON.stringify(Object.fromEntries(['jolly-1','wences-1','housetop-1','first-3','chimney-4'].map(k=>[k,{best:100,tries:1,bells:0,timing:0}]))))");await q.goto(PAGE);await q.wait_for_timeout(400);await q.evaluate(f"document.getElementById('{'school' if i==6 else 'lv'+str(i)}').click()");await q.evaluate(JS,i)
    try: await q.wait_for_function('window.__end',timeout=140000);print(i,await q.evaluate('__end'),await q.evaluate('__dbg.played()'),er)
    except Exception as e: print(i,'timeout',await q.evaluate('__dbg.x()'),er)
    await q.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for i in range(7): await one(b,i)
asyncio.run(main())
