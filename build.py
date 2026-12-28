"""Builds the game into site/index.html (one self-contained page). Run: python3 build.py"""
import base64, hashlib, pathlib, shutil
root = pathlib.Path(__file__).parent
src, site = root / "src", root / "site"
read = lambda n: (src / n).read_text(encoding="utf-8")
sheet = base64.b64encode((src / "super-santa-sheet.png").read_bytes()).decode()
game = read("game.js").replace("/*THEMES*/", read("themes.js").replace("const LOOK={", read("hall.js") + "const LOOK={", 1)).replace("/*ART*/", read("scenery.js") + read("logo.js")).replace("@@SHEET@@", "data:image/png;base64," + sheet)
app = """<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#14224f">
<script>if("serviceWorker" in navigator&&location.protocol!="file:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}))</script>
</head>"""
site.mkdir(exist_ok=True)
font = base64.b64encode((src / "pixelify-sans.woff2").read_bytes()).decode()
page = read("head.html").replace("@@FONT@@", font).replace("@@DIGITS@@", base64.b64encode((src / "digits.woff2").read_bytes()).decode()).replace("</head>", app, 1) + "<script>{\n" + read("engine.js") + game + "}</script></body></html>\n"
(site / "index.html").write_text(page, encoding="utf-8")
for f in (root / "static").iterdir(): shutil.copy(f, site / f.name)
version = hashlib.sha256(b"".join(f.read_bytes() for f in [site / "index.html", *sorted((root / "static").iterdir())])).hexdigest()[:12]
(site / "sw.js").write_text((site / "sw.js").read_text(encoding="utf-8").replace("@@VERSION@@", version), encoding="utf-8")
print("built", site / "index.html", len(page), "bytes")
