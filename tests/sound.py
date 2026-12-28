# Sound must survive what a phone does to it. Imitates an iPhone's rules in Chromium; not a replacement for a real one. Run: python3 build.py && python3 tests/sound.py
import pathlib
from playwright.sync_api import sync_playwright
U=(pathlib.Path(__file__).parent.parent/'site/index.html').as_uri()
FAKE='''const s=new EventTarget();s.type='auto';s.state='inactive';Object.defineProperty(navigator,'audioSession',{value:s});self.__all=[];self.__notes=0;
const A=AudioContext;self.AudioContext=class extends A{constructor(o){super(o);__all.push(this);this.gesture=navigator.userActivation.isActive}createOscillator(){__notes++;return super.createOscillator()}};
let h=false;Object.defineProperty(document,'hidden',{get:()=>h});self.__hide=v=>{h=v;document.dispatchEvent(new Event('visibilitychange'))}'''
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page(viewport={'width':844,'height':390});q.add_init_script("localStorage.setItem('santadash-sync','skip')");er=[];q.on('pageerror',lambda e:er.append(str(e)));q.add_init_script(FAKE);q.goto(U);q.wait_for_timeout(400)
    look=lambda:q.evaluate('({type:navigator.audioSession.type,made:__all.length,gesture:__all.every(a=>a.gesture),live:__all.filter(a=>a.state=="running").length})')
    def playing(what):
        q.click('#lv0');q.wait_for_timeout(700);n=q.evaluate('__notes');q.wait_for_timeout(900);m=q.evaluate('__notes');r=look();print(what,r,'notes',m-n);assert m>n and r['live']==1 and r['gesture'];return r
    q.click('#splash');q.wait_for_timeout(1500);n=q.evaluate('__notes');q.wait_for_timeout(1500);m=q.evaluate('__notes');print('title music notes',m-n);assert m-n>8;q.click('#snd');q.wait_for_timeout(300);n=q.evaluate('__notes');q.wait_for_timeout(800);assert q.evaluate('__notes')==n;q.click('#snd');assert playing('first play')['type']=='playback'
    q.evaluate('__hide(true)');q.wait_for_timeout(200);assert q.is_visible('#menu') and look()['live']==0
    q.evaluate('__hide(false)');playing('after switching apps')
    q.evaluate("navigator.audioSession.state='interrupted';navigator.audioSession.dispatchEvent(new Event('statechange'))");q.wait_for_timeout(200);assert q.is_visible('#menu');playing('after a call')
    q.evaluate('__all.at(-1).suspend()');q.wait_for_timeout(300);assert q.is_visible('#menu');playing('after the phone paused it')
    q.click('#quit');q.click('#syncBtn');q.wait_for_timeout(400);q.evaluate('__hide(true)');q.wait_for_timeout(300);assert q.is_visible('#menu') and q.is_hidden('#sync');q.evaluate('__hide(false)')
    q.click('#snd');assert look()['type']=='ambient';q.click('#snd');playing('after sync and music off and on');print('errors',er);assert not er
