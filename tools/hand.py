"""Snaps the big drawing of the hand on the button to real pixels: src/hand.png. Run: python3 tools/hand.py drawing.png"""
import sys, pathlib, numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float)
bg = np.median(np.concatenate([a[:9].reshape(-1, 3), a[-9:].reshape(-1, 3)]), 0)
ink = np.abs(a - np.array([20, 16, 24])).sum(2) < 90; ys, xs = np.where(ink)
x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; a = a[y0:y1, x0:x1]; H, W = a.shape[:2]
# the pitch whose cells are the most even inside
def cut(n, L): return np.linspace(0, L, n + 1).round().astype(int)
def noise(n, m):
    X, Y = cut(n, W), cut(m, H); return np.mean([a[Y[j]:Y[j+1], X[i]:X[i+1]].std((0, 1)).sum() for j in range(m) for i in range(n)])
best = min(((noise(n, round(n * H / W)) * n ** .5, n) for n in range(44, 66)))[1]; n, m = best, round(best * H / W)
PAL = {c: tuple(int(c[k:k+2], 16) for k in (0, 2, 4)) for c in "17121f d8232f 93142c ff6a5e ffffff dfe6f1 93a2bd ffd9b8 e8ac86 b9694c".split()}
names = list(PAL); P = np.array(list(PAL.values()), float); X, Y = cut(n, W), cut(m, H); out = np.zeros((m, n, 4), np.uint8)
for j in range(m):
    for i in range(n):
        q = a[Y[j]:Y[j+1], X[i]:X[i+1]].reshape(-1, 3); near = np.abs(q[:, None] - P[None]).sum(2).argmin(1); k = np.bincount(near, minlength=len(P)).argmax()
        out[j, i] = (*PAL[names[k]], 255)
        if np.abs(np.median(q, 0) - bg).sum() < 30: out[j, i, 3] = 1
# strays: no red on skin, and square corners on the button
for j in range(m):
    for i in range(n):
        c = tuple(out[j, i, :3])
        if 16 < j < 39 and i < 44 and c in (PAL["d8232f"], PAL["93142c"], PAL["ff6a5e"]): out[j, i, :3] = PAL["b9694c"] if c == PAL["93142c"] else PAL["e8ac86"]
if (n, m) == (63, 54): out[40, 7, :3] = out[40, 28, :3] = PAL["d8232f"]
# clear only what is joined to the outside, white inside the outline stays
seen = set(); todo = [(j, i) for j in range(m) for i in (0, n-1)] + [(j, i) for i in range(n) for j in (0, m-1)]
while todo:
    j, i = todo.pop()
    if not (0 <= j < m and 0 <= i < n) or (j, i) in seen or tuple(out[j, i, :3]) == PAL["17121f"]: continue
    seen.add((j, i)); out[j, i] = 0; todo += [(j+1, i), (j-1, i), (j, i+1), (j, i-1)]
out[..., 3] = np.where(out[..., 3] > 0, 255, 0)
p = pathlib.Path(__file__).parent.parent / "src/hand.png"; Image.fromarray(out).save(p, optimize=True); print(n, m, p.stat().st_size, "bytes")
