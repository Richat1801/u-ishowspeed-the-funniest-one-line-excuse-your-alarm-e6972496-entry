# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/Richat1801/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-entry/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/Richat1801/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-entry/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Entry for the [make.fun bounty](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496):
one funny line, at most 200 characters — the excuse your alarm clock gave
for not waking you, in the alarm clock's own voice.

## How it works

`main.ts` (Node 22, standard library only, no network, deterministic) holds
a bank of twelve original candidate lines and scores each against the
published judge criteria — funny on first read, sharp twist, concrete
alarm-clock detail (snooze buttons, dead batteries, 7 a.m. dread, being
thrown across the room), a specific grievance, and quotability. The winner
is written to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when
that variable is set). Same output on every run.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
