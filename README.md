# The One-Liner Room: Funniest Programmer Joke

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/alvian24kei/programmer-joke/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/alvian24kei/programmer-joke/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

A make.fun bounty entry: the funniest programmer joke, told in one line.

## The joke

> The ticket said 'quick fix' and three days later I'm rewriting the service in a language I don't know.

Every programmer has lived this one: a ticket labelled "quick fix" that
escalates into a full rewrite — in a language the poor dev doesn't even
know. The laugh lands entirely in the last few words, and every word
before them earns its place.

## How the program works

`main.ts` (TypeScript, Node.js only, no dependencies, no network):

1. Holds the joke as a constant.
2. Checks it against the gate: one line of 1–140 characters, not only
   whitespace, no newline characters.
3. Creates `/output` if it is missing and writes the joke to
   `/output/entry.txt`, then reads it back to confirm it matches.

Run it with `node main.ts` (or compile first with `tsc` if you prefer).

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
