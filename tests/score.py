# Points must follow precision: the same level flown with every tap a fixed time off. Run: python3 build.py && python3 tests/score.py (needs playwright)
import pathlib
from playwright.sync_api import sync_playwright
U=(pathlib.Path(__file__).parent.parent/'site/index.html').as_uri()
# drives the real press handler with exact time stamps, on a clock of its own
JS='''([lv,off,bell])=>{const T=__dbg.try;return T(lv,off,bell)}'''
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page(viewport={'width':844,'height':390});q.add_init_script("localStorage.setItem('santadash-sync','skip')");er=[];q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.wait_for_timeout(400);q.click('#splash')
    for lv in range(6):
        r=[(ms,q.evaluate(JS,[lv,ms/1000,False])) for ms in(0,10,20,30,38,60,80)];b1=q.evaluate(JS,[lv,0,True])
        print(['Toy Workshop','Castle Gate','Rooftop Run','First Flight','Present Rush','Northern Lights'][lv],[(ms,x['score']) for ms,x in r],'| with bells',b1['score'],b1['bells'])
        v=[x['score'] for _,x in r];assert all(x['end']=='win' for _,x in r) and v==sorted(v,reverse=True) and len(set(v))==len(v);assert b1['bells']==3 and b1['end']=='win' and v[0]+1500<=b1['score']<=v[0]+6000,(b1,v[0])
        assert q.evaluate(JS,[lv,-.03,False])['score']>0
    # Perfect adds one, Good halves: nine Perfect to a Good lives between x2 and x4, half and half stays at x1
    T=lambda o:q.evaluate(JS,[4,o,False])['score']
    up,even,down=T([0]*9+[.06]),T([0,.06]),T([.06,.06,.06,0]);print('9 Perfect to 1 Good:',up,'| 1 to 1:',even,'| 1 to 3:',down);assert 25000<up<44000 and even<10000 and down<even
    q.evaluate('__dbg.menu()');q.wait_for_timeout(200);print(q.inner_text('#cards').replace('\n',' | '),er);assert not er
