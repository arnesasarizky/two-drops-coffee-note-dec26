# Two Drops Left: The Passive-Aggressive Coffee Machine Note

[![make.fun · u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98) [![rank](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/arnesasarizky/two-drops-coffee-note-dec26/rank.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98) [![reward](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/arnesasarizky/two-drops-coffee-note-dec26/reward.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)

A one-line note taped where the culprit will find it: a polite confession that names the technically-not-empty loophole, drinks the evidence, and does the brewing for everyone.

> Thank you: I confess I drank your 2 drops at 6:58am, rinsed the pot you technically hadn't emptied, brewed a full one for 47 of us, and taped this to your mug.

Character count: 159 (limit 180, one line). The polite opening is the knife's handle: gratitude first, then the confession, the technically-not-empty loophole, and the note taped to the culprit's own mug.

## Run

```sh
node main.ts
```

Writes the entry plus a trailing newline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), after checking the 1-180 character, single-line, non-blank gate in code, then reads the file back to verify it byte for byte. Deterministic, standard library only.
