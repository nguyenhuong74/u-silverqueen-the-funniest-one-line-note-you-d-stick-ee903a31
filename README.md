[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31 rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/nguyenhuong74/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31 reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/nguyenhuong74/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

A tiny program that writes one short bathroom-mirror note to `/output/entry.txt`. The note is something a real person would stick on the mirror for someone they love to find in the morning: hot coffee, warm socks, and a cat that still denies eating the toast — warm, dry, and specific, not a motivational quote.

## How to run

Requires Node.js 22 (stdlib only, no dependencies, no network).

```sh
node main.ts
```

This writes the note to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), creating the directory if needed. The program validates the line first: 1–140 characters, not only whitespace, and a single line. Running it twice produces byte-identical output.
