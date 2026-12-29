# WAVE SET: avon

## Operator assertions (verbatim)

> AWS setup: Yes, run it. How far: To the last criterion. Who sees it: Public. (the answers, 2026-12-29)

## Status

building wave 1, approved 2026-12-29

## Goal

A visitor plays a whole game on the live site, by keyboard and by touch. One push, one pull request, one deploy.

## The set

**supervisor**, from `PLAN_BAT_AND_RALLY.md`: GAME1, GAME2, LAW1, GAME3. Nothing is left out.

## Waves

### supervisor

**W1. The game**

| Lane | Tasks in order | Model | Files |
|---|---|---|---|
| game | GAME1, GAME2, GAME3 | Opus | site/, behaviour/, test/site/ |
| law | LAW1 | Opus | LICENSE, site/public/about.html, test/site/names.test.mjs, behaviour/ |

State: building, GAME1 landed 11d5f25 on claude/avon-w01

## Gates

On the set branch, side by side: `npm run test:kit`, `npm run test:site`, `npm run test:behaviour`, `bin/security-checks` and the kit's `check`.

## Push

One push of `claude/avon-set`, one pull request, `/watch`, `/auto-merge`. After the deploy, the proofs of C1 to C5 on the live address.

## After the deploy

The operator's steps: the search of the trade mark registers, the contact of the accessibility statement and the checks by hand.

## When the set branch fails

GAME1 alone is the prefix to push.
