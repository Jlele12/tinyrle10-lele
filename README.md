# Tiny RLE — 190-byte Node 22 run-length encoder

Entry for make.fun's "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins" bounty.

`main.ts` reads `/input/<id>.in`, skips the count line, run-length-encodes every
line with one regular expression (`AAABBC` → `3A2B1C`, run of 10,000 → `10000Z`)
and writes `/output/<id>.out`. Standard built-ins only, no network, deterministic:
every run produces byte-identical output.

## Run it

```sh
node main.ts
```

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Jlele12/tinyrle10-lele/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Jlele12/tinyrle10-lele/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
