# Visit once, cut the server, open again: it must still play. Then a new version must win. Run: python3 build.py && python3 tests/offline.py (needs playwright)
import functools, http.server, pathlib, shutil, tempfile, threading
from playwright.sync_api import sync_playwright
site=pathlib.Path(__file__).parent.parent/'site';tmp=pathlib.Path(tempfile.mkdtemp());root=tmp/'santadash';shutil.copytree(site,root)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def serve(port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=str(tmp)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
s=serve();port=s.server_port;url=f'http://localhost:{port}/santadash/'
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':844,'height':390});q=c.new_page();q.add_init_script("localStorage.setItem('santadash-sync','skip')");er=[];out=[]
    q.on('pageerror',lambda e:er.append(str(e)));q.on('request',lambda r:out.append(r.url) if not r.url.startswith((url,'data:','blob:')) else None)
    q.goto(url);q.evaluate("caches.open('other-game')");q.evaluate("navigator.serviceWorker.ready");q.wait_for_function("navigator.serviceWorker.controller")
    print('chrome says not installable because:',c.new_cdp_session(q).send('Page.getInstallabilityErrors')['installabilityErrors'])
    s.shutdown();s.server_close()
    q.goto(url+'?from=home');q.click('#splash');q.wait_for_timeout(300);q.click('#lv0');q.wait_for_timeout(1500)
    print('offline:',q.inner_text('#pc'),'| font:',q.evaluate("document.fonts.check('700 17px \"Pixelify Sans\"')&&[...document.fonts].some(f=>f.status=='loaded')"),'| playing:',q.is_visible('#hud'));assert q.is_visible('#hud')
    f=root/'index.html';f.write_text(f.read_text().replace('<title>Santa Dash','<title>New Santa Dash'));w=root/'sw.js';w.write_text(w.read_text().replace("NAME='santadash-","NAME='santadash-x"))
    s=serve(port);q.goto(url);print('back online:',q.title());assert q.title().startswith('New')
    q.wait_for_timeout(1500);k=q.evaluate('caches.keys()');print('caches:',k);assert 'other-game' in k and len(k)==2
    print('requests to other sites:',out,'errors:',er);assert not out and not er
shutil.rmtree(tmp)
