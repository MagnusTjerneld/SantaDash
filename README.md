# Santa Dash

A one-button Christmas rhythm game. A 16-bit superhero Santa, traced stitch by stitch from a knitted sock, flies through fixed levels, and **every tap plays a note of the solo**.

Play: https://magnustjerneld.github.io/SantaDash/ (on iPhone: Share, Add to Home Screen, for true full screen)

## The rule

Santa stays on the lines.

| What you see | What a tap does |
|---|---|
| Two teal lines | He moves to the other line and stays there |
| One gold line | He leaps, and gravity brings him back in exactly one beat. Tap a star in the air to leap again |
| No line (caves) | A tap in the wreath sends him off, then every tap flips between climbing and diving |

A ring closes around every tap. Timing is graded: Perfect within 42 ms, Good within 85 ms. A Good tap can never crash him; Early, Late and missed taps can.

Each level has its own look (`src/themes.js`, `src/worlds.js`, `src/hall.js`): toy workshop, castle, rooftops, snowy village, great hall, Arctic, gingerbread land.

Sync in the menu measures the delay of the speaker or headphones: after a four-click count-in, tap along, and the band moves to match.

## Install it

It is a web app that works offline after the first visit. Android, Chrome and Edge: press Install in the menu. iPhone and iPad: Share, then Add to Home Screen.

## Run it

```
python3 build.py          # writes site/index.html
node tests/levels.js      # checks that every level can be finished, and the room per tap
node tests/music.js       # checks that every tap is on a natural note value, and that band and solo are unchanged
node tests/fair.js        # checks that a run with only Good taps never crashes
python3 tests/play.py     # a bot plays the real page (needs playwright)
```

Pushing to `main` checks, builds and deploys to GitHub Pages through Actions.

## Where things are

- `src/engine.js`: rules, physics and the level charts
- `src/game.js`: music, input, drawing, records
- `src/scenery.js`: background drawing helpers
- `src/logo.js`: the candy cane logo, drawn in code
- `src/head.html`: page, menu and styles
- `art/traced.py`: Santa's stitch map, one row per knitted row. `art/shaded.py` adds the 16-bit shading and writes the sprite sheet (copy the result to `src/`)
- `archive/`: earlier versions, see below

## Writing levels

The six levels, from easy to brutal, are composed in `tools/compose.py` as bars of rhythm (`x.x.x...` is quarter, quarter, half). Run it to write the charts into the engine.

A chart has one letter per half beat at 150 BPM, so 8 letters make a bar. The legend is at the top of `src/engine.js`. A perfect player flies the chart when the page loads and the obstacles are placed around that flight, so a level is always on the beat.

## Music

- Backing, lead and solo are synthesised in the browser. All tunes are public domain carols: Jingle Bells, Deck the Halls and God Rest Ye Merry Gentlemen.
- `SONGS` in `src/engine.js` holds each carol: one letter per 1/8 for the tune, one chord per beat for the harmony.
- In Deck the Halls and God Rest Ye the solo is a duet voice: thirds and sixths above the tune, moving with it (`duet`).
- In Jingle Bells the solo walks through the chord and gives way to the tune: `soloLine` in `src/game.js` picks a chord note that is consonant with the tune note sounding under it.
- The solo only sounds when the player taps. A tap up to 50 ms early waits for the beat.

## Archive

- `hover/`: first version, hold to rise. Music on Am, F, C, G
- `ground/`: jumping along the ground. First version with the current music and solo
- `dip/`: two streams, and a single stream he dipped below
- `carols/`: levels generated from Jingle Bells, Deck the Halls and God Rest Ye Merry Gentlemen (`songs.py`). The charts work, but the harmony is plain
