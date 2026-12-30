"""Composes the level charts as music and writes them into src/engine.js. Run: python3 tools/compose.py

One letter per 1/8 note, 8 per bar. The rule: a tap lands on a beat, or on the "and" right after a tap on the beat.
So everything reads as whole, half, quarter and paired eighth notes. No dotted gaps, no lone off-beats.
Two bars of intro, then every section is one four-bar phrase of the song, starting on beat 1."""
import itertools, pathlib, re
W, H, Q, A = 'x.......', 'x...x...', 'x.x.x.x.', 'x.x.x...'      # whole, halves, quarters, "jingle bells"
E, F, K, M = 'xxx.x...', 'x.xxx...', 'xxx.xxx.', 'xxxxx...'      # phrases with eighths
N, O, P = 'xxxxx.x.', 'xxxxxxx.', 'x.x.xxx.'
S1, S2, S3, S4 = 'xx..x...', 'xx..xx..', 'xx..x.x.', 'x.x.xx..'  # one line: a pair is a leap and its star
IN, IN2, IN8 = '....x...', '....x.x.', '....xxx.'                # way in after a cave: starts on beat 3
SONGS = {
 'first': [('S', A, A, Q, H), ('V', IN, H, A, H), ('T', 'easy'), ('S', IN2, A, E, A), ('V', H, S1, A, S1), ('S', A, F, A, K), ('B', 'easy'), ('V', IN, Q, S2, H), ('S', K, A, K, A)],
 # Deck the Halls: two bars of quarters, then "fa la la la la, la la la"
 'chimney': [('S', Q, Q, M, A), ('V', Q, S3, A, S1), ('T', 'mid'), ('S', IN2, Q, M, A), ('V', S2, Q, S2, H), ('S', K, Q, M, A), ('B', 'mid'), ('S', IN8, Q, M, A)],
 # God Rest Ye Merry Gentlemen: walking quarters, with runs growing out of them
 'aurora': [('S', Q, Q, Q, H), ('V', Q, S2, A, S1), ('T', 'hard'), ('S', IN2, K, Q, H), ('V', S2, S4, S2, H), ('B', 'hard'), ('V', IN2, S2, Q, S1), ('S', Q, N, K, H), ('T', 'wild'), ('S', IN8, K, N, A)]}
# The gentle levels. Keep them last: the caves are picked in order and never repeat, so anything new above would change the old levels.
SONGS.update({
 # Jolly Old Saint Nicholas: one tap to a half bar, no pairs and no stars
 'jolly': [('S', W, W, H, H), ('V', H, H, H, H), ('T', 'soft'), ('S', IN, H, A, H), ('V', H, A, H, H), ('S', H, A, H, A)],
 # Good King Wenceslas: steady quarters, two easy stars
 'wences': [('S', H, A, H, A), ('V', H, A, H, A), ('T', 'gentle'), ('S', IN, A, Q, H), ('V', S1, H, S1, H), ('S', H, Q, A, A), ('B', 'gentle'), ('S', IN, Q, A, Q)],
 # Up on the Housetop: the first eighth note pairs between the lines
 'housetop': [('S', A, H, A, H), ('V', A, S1, H, A), ('T', 'gentle'), ('S', IN2, A, E, A), ('V', H, S1, A, S1), ('S', A, E, A, H), ('B', 'gentle'), ('V', IN, A, S1, H), ('S', A, E, A, E)]})
VERSION = {'first': 3, 'chimney': 4, 'aurora': 4, 'jolly': 1, 'wences': 1, 'housetop': 1}  # raise when a level changes, so old records do not carry over
CAVE = {'soft': ([IN], [H]), 'gentle': ([IN], [H, A]), 'easy': ([IN, IN2], [H, A, Q]), 'mid': ([IN2, IN8], [Q, E, F, A, K]), 'hard': ([IN8], [K, P, N, E, Q, M]), 'wild': ([IN8], [K, N, O, P])}
used = set()
def cave(level):
    """Pick a phrase he can fly: heights stay inside the cave, bars answer each other, and no two caves are alike."""
    best = None
    first, cells = CAVE[level]
    for bars in itertools.product(first, cells, cells, cells):
        t = ''.join(bars); d, y, lo, hi, path = 1, 0, 0, 0, ''
        for c in t:
            if c == 'x': d = -d
            y += d; path += 'u' if d > 0 else 'd'; lo, hi = min(lo, y), max(hi, y)
        if lo < 0 or hi > 4 or t in used: continue
        score = 3 * (bars[1] == bars[3]) - 4 * (bars[1] == bars[2] == bars[3]) + 2 * (bars[2] != bars[1]) + (hi - lo) + (y <= 2)
        if best is None or score > best[0]: best = (score, t, path)
    used.add(best[1]); return best[2], best[1]
def build(id):
    out, bells = [], []
    for i, (m, *bars) in enumerate(SONGS[id]):
        if m in 'TB': out.append([m, list(cave(bars[0])[0])]); continue
        t = ''.join(bars); assert len(t) == 32
        c = list(t); taps = [k for k in range(32) if t[k] == 'x']
        if m == 'S':
            assert len(taps) % 2 == 0 or i == len(SONGS[id]) - 1, (id, i, len(taps))
            c = ['t' if q == 'x' else q for q in c]
            for p, q in zip(taps, taps[1:]):
                if q - p == 4: c[p + 2] = '-'
        else:
            for p in taps:
                if p % 2 and p - 1 in taps: c[p - 1], c[p] = 'r', 'o'
            for p, q in zip(taps, taps[1:] + [32]):
                if q - p == 4 and c[p] == 'x': bells.append((i, p + 2))
        out.append([m, c])
    if id in ('jolly', 'wences', 'housetop'): bells = [(i, k) for i, k in bells if not (k == 30 and SONGS[id][i + 1][0] in 'TB')]
    for j in range(3): i, k = bells[round(j * (len(bells) - 1) / 2)]; out[i][1][k] = 'g'; assert not (k == 30 and SONGS[id][i + 1][0] in 'TB'), (id, 'bell right before a cave: he would land in the wall')
    out[0][1] = list('.' * 16) + out[0][1]; out[-1][1] += list('t.......' + '.' * 8)  # intro, and a last note on the one
    return [(m, ' '.join(''.join(c)[k:k + 8] for k in range(0, len(c), 8))) for m, c in out]
if __name__ == '__main__':
    f = pathlib.Path(__file__).parent.parent / 'src/engine.js'; s = f.read_text(encoding='utf-8')
    for id in SONGS:
        chart = ',\n'.join(f" ['{m}','{c}']" for m, c in build(id))
        s, n = re.subn(r"\{id:'%s[^']*',(.*?)chart:\[\n.*?\]\]\}" % id, lambda q: "{id:'%s-%d',%schart:[\n%s]}" % (id, VERSION[id], q.group(1), chart), s, count=1, flags=re.S); assert n == 1
    f.write_text(s, encoding='utf-8'); print('charts written')
