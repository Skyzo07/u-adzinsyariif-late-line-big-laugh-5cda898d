[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Skyzo07/u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Skyzo07/u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)

# Late Line, Big Laugh

One short line: the funniest excuse for being late to work.

> My phone updated overnight and moved me to a different time zone.

65 characters, one line. A phone's overnight update silently shifting
the clock is a modern, straight-faced lateness story a boss might
actually hear — and the twist (waking up in a different time zone)
lands inside the line itself, with no explanation needed. It is not a
stock traffic or alarm excuse, and the wording is tight enough to get
in one read.

## How it is chosen

Eight candidates were drafted against the judge's brief, in its
criterion order: on-subject late-for-work excuse first, then a sharp
twist landing in the line, freshness, punchy wording, and a believable
straight face. The provisional pick above ranked first — ahead of the
GPS reroute ("My GPS rerouted me through three counties and a brief
existential crisis.") and the broken snooze button — and the full pool
and ranking live in `candidates.md` beside this repo. A CrowLLM
pairwise judge panel will decide the final line before submission.

## Entry

- `main.ts` — the entry program (Node 22, standard library only). It
  holds the line as a fixed string, checks it against the gate (1–140
  characters, single line, not only whitespace), and writes it — and
  nothing else — to `/output/entry.txt`. No network, no randomness,
  nothing read from outside the repository.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt   # My phone updated overnight and moved me to a different time zone.
```

Verified 3 Dec 2026: the program writes exactly `My phone updated
overnight and moved me to a different time zone.` (65 characters, one
line, no trailing newline) to `entry.txt`, passing the gate (1–140
characters, not only whitespace).
