# Santa Dash, notes for Claude

- Musicians should enjoy it. Every tap lands on a beat, or on the "and" right after a tap on the beat (whole, half, quarter, paired eighth notes). No dotted gaps, no lone off-beats. Sections start on beat 1 and follow the song's four-bar phrases. `node tests/music.js` guards this.
- Every solo note must be right with the tune: a chord note, never a semitone from the tune note under it. `node tests/music.js` guards this too.
- A run with only Good or Perfect taps must never crash. After such a tap he eases back onto the ideal flight (`catchTap` in `src/engine.js`). `node tests/fair.js` guards this.
- Each level has its own carol: Jingle Bells, Deck the Halls, God Rest Ye Merry Gentlemen. Flight School uses Jingle Bells.
- Levels start with a two-bar count-in (one, two, | one, two, three, four). No beat may be lost to speaker delay, and the band is timed on the audio clock.
- In Deck the Halls and God Rest Ye the solo is a second voice in thirds and sixths above the tune (`duet` in `src/game.js`). Jingle Bells keeps its arpeggio.
- Write level charts in `tools/compose.py`, not by hand in the engine.
- Always horizontal and full screen. No upright mode.
- Santa always flies; he must never look like he is running along the ground.
- Core rule: he stays on the lines. Two lines: he moves between them. One line: gravity. No line: zigzag cave.
- It is a timing game with static levels, so players can improve their records. Never randomise a level.
- He never changes direction by himself: every cave starts with a tap in the wreath.
- Every tap has a ring, and every tap plays the solo. Do not change the harmony without being asked.
- All graphics are Christmas themed. Bright green trees are dangerous, blue ones are background.
- Keep the tutorial subtle: show, then let the player repeat.
- Records live in localStorage under `santadash2`. Changing a level makes old records meaningless: give it a new id.
- Never use em dashes or en dashes in text.
- Run `node tests/levels.js` after every chart change.
