"""Builds the game into site/index.html (one self-contained page). Run: python3 build.py"""
import base64, pathlib, shutil
root = pathlib.Path(__file__).parent
src, site = root / "src", root / "site"
read = lambda n: (src / n).read_text(encoding="utf-8")
sheet = base64.b64encode((src / "super-santa-sheet.png").read_bytes()).decode()
game = read("game.js").replace("/*ART*/", read("scenery.js") + read("logo.js")).replace("@@SHEET@@", "data:image/png;base64," + sheet)
app = """<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-512.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#14224f">
</head>"""
site.mkdir(exist_ok=True)
page = read("head.html").replace("</head>", app, 1) + "<script>{\n" + read("engine.js") + game + "}</script></body></html>\n"
(site / "index.html").write_text(page, encoding="utf-8")
for f in (root / "static").iterdir(): shutil.copy(f, site / f.name)
print("built", site / "index.html", len(page), "bytes")
