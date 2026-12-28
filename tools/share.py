"""Photographs the start screen for link previews: static/share.png, 1200x630. Run: python3 build.py && python3 tools/share.py && python3 build.py (needs playwright and pillow)"""
import io, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).parent.parent
with sync_playwright() as p:
    q = p.chromium.launch().new_page(viewport={"width": 668, "height": 351}); q.goto((root / "site/index.html").as_uri())
    q.add_style_tag(content="#splash{color:transparent!important;text-shadow:none!important}#splash *{visibility:hidden}"); q.wait_for_timeout(6200)
    im = Image.open(io.BytesIO(q.screenshot())).convert("RGB")
# every game pixel becomes exactly 2x2, so it stays crisp
im = im.crop((34, 2, 634, 317)).resize((1200, 630), Image.NEAREST).quantize(255, dither=Image.Dither.NONE)
im.save(root / "static/share.png", optimize=True); print("share.png", (root / "static/share.png").stat().st_size, "bytes")
