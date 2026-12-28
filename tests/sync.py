# The sound check: opens by itself once, survives every silly thing a new player can do, and measures right. Run: python3 build.py && python3 tests/sync.py [folder for pictures]
import pathlib,sys
from playwright.sync_api import sync_playwright
U=(pathlib.Path(__file__).parent.parent/'site/index.html').as_uri();PIC=sys.argv[1] if len(sys.argv)>1 else None
AUTO='''([late,step,total])=>{let n=4,k=0;const f=()=>{const s=__sync();if(!s.on||k>=total)return;const at=s.t0+n*.6+s.known+late[k%late.length];if(s.now>=at){n+=step;k++;document.getElementById('sync').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}setTimeout(f,2)};f()}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);er=[]
    def new(w=844,h=390):
        q=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2).new_page();q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.wait_for_timeout(300);q.click('#splash');q.wait_for_timeout(200);return q
    st=lambda q:q.evaluate('__sync().stage');say=lambda q:q.inner_text('#syncT')+' / '+q.inner_text('#how')
    shot=lambda q,n:PIC and q.screenshot(path=f'{PIC}/{n}.png')
    def tap(q,late,step=1,total=99): q.wait_for_function('__sync().on');q.evaluate(AUTO,[late,step,total])
    end=lambda q:(q.wait_for_function('!__sync().on',timeout=30000),q.wait_for_timeout(1000))
    # skipped: never again, not even after a reload
    q=new();assert q.is_visible('#sync') and q.is_hidden('#menu') and q.is_hidden('#tune');print(say(q));shot(q,'intro');q.click('#syncNo');assert q.is_visible('#menu') and 'not set' in q.inner_text('#syncBtn')
    q.reload();q.wait_for_timeout(300);q.click('#splash');q.wait_for_timeout(200);assert q.is_hidden('#sync') and q.is_visible('#menu')
    # a late player, tapping outside the button; an extra tap at the end must press nothing
    q=new();q.click('#syncGo');q.wait_for_timeout(1300);shot(q,'count');q.mouse.click(420,60);q.mouse.click(420,60);print('impatient:',say(q));tap(q,[.13,.145,.14]);q.wait_for_function("document.querySelectorAll('#dots i[style*=rgb]').length==6");shot(q,'tap');q.wait_for_function('!__sync().on');q.mouse.click(*[v+20 for v in list(q.locator('#syncGo').bounding_box().values())[:2]]);assert q.is_visible('#sync');q.wait_for_timeout(1000);print('late player:',say(q),q.inner_text('#ms'));shot(q,'good')
    v=q.evaluate('__sync().delay');assert .12<v<.17;q.click('#less');assert abs(q.evaluate('__sync().delay')-v+.01)<.002;q.click('#syncGo');assert q.is_visible('#menu')
    q.reload();q.wait_for_timeout(300);q.click('#splash');q.wait_for_timeout(200);assert q.is_hidden('#sync');print('after reload:',q.inner_text('#syncBtn'));q.click('#syncBtn');shot(q,'again');q.click('#syncNo');assert q.evaluate('__sync().state')=='done'
    # only every other click still works; messy taps do not; silence is noticed; so is stopping half way
    q=new(667,331);shot(q,'small');q.click('#syncGo');tap(q,[.02],2);q.wait_for_function("__sync().stage=='tap'");q.wait_for_timeout(300);shot(q,'smalltap');assert q.evaluate("(()=>{const b=document.getElementById('sync');return b.scrollHeight-b.clientHeight})()")<=0;end(q);print('every other click:',say(q));assert st(q)=='good';shot(q,'smallgood')
    q=new();q.click('#syncGo');tap(q,[-.17,.1,.2,0]);end(q);print('messy:',say(q));assert st(q)=='bad' and q.evaluate('__sync().state')=='';shot(q,'bad');q.click('#syncGo');tap(q,[.01],1,4);end(q);print('stopped half way:',say(q));assert st(q)=='silent' and 'half way' in say(q)
    q.click('#syncGo');end(q);print('no taps at all:',say(q));assert 'No taps' in say(q);shot(q,'silent')
    q.keyboard.press('Escape');assert q.is_visible('#menu')
    # by keyboard alone
    q=b.new_page();q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.wait_for_timeout(300);q.keyboard.press('Space');q.wait_for_timeout(200);assert st(q)=='intro' and q.is_visible('#sync');q.keyboard.press('Space');q.wait_for_timeout(100);assert st(q)=='count'
    print('errors',er);assert not er
