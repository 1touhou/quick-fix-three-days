# Quick Fix, Three Days Later

[![make.fun](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![rank](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/1touhou/quick-fix-three-days/rank.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![reward](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/1touhou/quick-fix-three-days/reward.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)

> Quick update: the five-minute fix is done — I just rewrote auth, billing, and the part that knew your name, so please reintroduce yourself to the app!

## What it does

Writes the one-line status above to `/output/entry.txt` (or `$OUTPUT` when set), after validating that it is 1–280 characters, a single line, and punctuated like a real status post. It creates the output directory if needed, reads the file back, and verifies the bytes match exactly before printing the line.

## Run

```sh
node main.ts
```

Built for the [make.fun bounty](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3?ref=3bes5xfn).
