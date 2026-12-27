# Santa Dash, notes for Claude

- Always horizontal and full screen. No upright mode.
- Santa always flies; he must never look like he is running along the ground.
- Core rule: he stays on the lines. Two lines: he moves between them. One line: gravity. No line: zigzag cave.
- It is a timing game with static levels, so players can improve their records. Never randomise a level.
- Every tap has a ring, and every tap plays the solo. Keep the harmony and solo in `src/game.js` as they are.
- All graphics are Christmas themed. Bright green trees are dangerous, blue ones are background.
- Keep the tutorial subtle: show, then let the player repeat.
- Records live in localStorage under `santadash2`. Changing a level makes old records meaningless: give it a new id.
- Never use em dashes or en dashes in text.
- Run `node tests/levels.js` after every chart change.
