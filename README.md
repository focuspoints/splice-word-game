# splice-word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/focuspoints/splice-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/focuspoints/splice-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## SPLICE: the overlapping word chain

A short browser word game. Build one long chain of words where **every word must start with the end of the word before**, then watch the whole chain fuse into a single ribbon word: `STAGE` + `AGENT` + `GENTLE` + `LEMON` → `STAGENTLEMON`.

Every word is drawn as one strip of perforated tape. Shared letters are coloured by how many letters overlap and taped to their copy on the row below, so a big overlap shows as a solid welded block between two words.

## The twist

You don't just chain words, you overlap them. The more letters a new word shares with the end of the last one, the more it scores:

| Letters shared | Example            | Multiplier | Fuse bonus |
|----------------|--------------------|-----------:|-----------:|
| 1              | ACTO**R** → **R**OCKET | ×1 | none |
| 2              | STA**RE** → **RE**ACT  | ×2 | +2 s |
| 3              | RE**ACT** → **ACT**OR  | ×3 | +4 s |
| 4 or more      | S**TABLE** → **TABLE**T | ×5 | +6 s |

Points for a word = its letters × the multiplier.

## Rules

1. A round opens with one word. A 90-second fuse starts burning.
2. Type a word that begins with the last letters of the chain's newest word. The game finds the longest overlap for you, and as you type it lines your letters up under the shared ones and shows the multiplier you're heading for.
3. Words need 3+ letters, can't repeat, can't hide entirely inside the previous word, and must be in the bundled 1,969-word SPLICE list (`game/src/words.js`).
4. Share the end, not the whole word: each word keeps at least one letter of its own, so `BAKE` → `BAKER` is refused as a stretch, not a splice.
5. A refused word stays on screen in red with the reason; the next letter you type starts a fresh word.
6. Overlaps of 2+ letters add time to the fuse. When it burns out, the round ends and you see your score, biggest overlap, best word and the whole fused chain.
7. Stuck? A hint shows how a good next word starts and costs 5 seconds. At a true dead end, the hint cuts the chain and you carry on from a fresh word.

## Controls

- **A–Z**: type
- **Enter**: splice the word (also starts a round)
- **Backspace**: delete a letter
- **?** or **Tab**: hint (−5 s)
- **Esc**: end the round
- **Mouse**: click the on-screen keyboard, Splice, Hint and End keys, and the menu buttons
- **H** on the end screen: back to how to play

## Run it

```
node serve.ts
```

Then open http://localhost:8080. No install, no build step, no network: everything (including the Rubik font, under the SIL Open Font License) is a file under `game/`.

Screenshot scenes are real game screens staged with scripted keystrokes: `?shot=start`, `?shot=play`, `?shot=miss`, `?shot=end` (see `shots.json`). With `node serve.ts` running, `node capture-shots.ts` regenerates `screenshots/` in headless Chrome.

To hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` and writes `dossier.json`.

## Files

- `game/index.html`, `game/style.css`: the three screens and their look
- `game/src/words.js`: the word list and opening words
- `game/src/rules.js`: overlap, scoring and word checks (pure functions)
- `game/src/dictionary.js`: word lookup and finding possible next words
- `game/src/round.js`: one round's state and actions
- `game/src/tiles.js`: letter strips, the overlap staircase with its welds, the fused ribbon and the spliced logo
- `game/src/ui.js`: draws the how-to-play, round and end screens
- `game/src/input.js`: keyboard and on-screen keyboard
- `game/src/shots.js`: screenshot scenes
- `game/src/main.js`: boot and screen flow

MIT licensed.

<sub>Entered on [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
