"""Builds the game into site/index.html (one self-contained page). Run: python3 build.py"""
import base64, hashlib, pathlib, shutil
root = pathlib.Path(__file__).parent
src, site = root / "src", root / "site"
read = lambda n: (src / n).read_text(encoding="utf-8")
sheet = base64.b64encode((src / "super-santa-sheet.png").read_bytes()).decode()
game = read("game.js").replace("/*THEMES*/", read("themes.js").replace("const LOOK={", read("hall.js") + read("worlds.js") + "const LOOK={", 1)).replace("/*ART*/", read("scenery.js") + read("logo.js")).replace("@@SHEET@@", "data:image/png;base64," + sheet)
app = """<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#14224f">
<link rel="canonical" href="https://magnustjerneld.github.io/SantaDash/"><meta name="description" content="A one-button Christmas rhythm game. Stay on the lines, and every tap plays the solo.">
<meta property="og:type" content="website"><meta property="og:site_name" content="Santa Dash"><meta property="og:title" content="Santa Dash"><meta property="og:description" content="A one-button Christmas rhythm game. Stay on the lines, and every tap plays the solo."><meta property="og:url" content="https://magnustjerneld.github.io/SantaDash/">
<meta property="og:image" content="https://magnustjerneld.github.io/SantaDash/share.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Pixel art: a superhero Santa flying over a snowy village under the Santa Dash logo">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Santa Dash"><meta name="twitter:description" content="A one-button Christmas rhythm game. Stay on the lines, and every tap plays the solo."><meta name="twitter:image" content="https://magnustjerneld.github.io/SantaDash/share.png">
<script>if("serviceWorker" in navigator&&location.protocol!="file:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}))</script>
</head>"""
site.mkdir(exist_ok=True)
font = base64.b64encode((src / "pixelify-sans.woff2").read_bytes()).decode()
page = read("head.html").replace("@@FONT@@", font).replace("@@HAND@@", base64.b64encode((src / "hand.png").read_bytes()).decode()).replace("@@DIGITS@@", base64.b64encode((src / "digits.woff2").read_bytes()).decode()).replace("</head>", app, 1) + "<script>{\n" + read("engine.js") + game + "}</script></body></html>\n"
(site / "index.html").write_text(page, encoding="utf-8")
for f in (root / "static").iterdir(): shutil.copy(f, site / f.name)
version = hashlib.sha256(b"".join(f.read_bytes() for f in [site / "index.html", *sorted((root / "static").iterdir())])).hexdigest()[:12]
(site / "sw.js").write_text((site / "sw.js").read_text(encoding="utf-8").replace("@@VERSION@@", version), encoding="utf-8")
print("built", site / "index.html", len(page), "bytes")
