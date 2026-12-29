# PLAN: Bat & Rally

## Operator assertions (verbatim)

> a website with a legally safe pong clone (INTENT.md, 2026-12-29)

> AWS setup: Yes, run it. How far: To the last criterion. Who sees it: Public. (the answers, 2026-12-29)

## Assumptions

> What /build-intent assumed. Correct a line, and type /build-intent again.

> "Legally safe" means that the name, the code, the pictures and the sounds are made for this site, and that the idea of two bats and a ball is free to use. This is not the advice of a lawyer.

> The game has a look of its own: no white blocks on a black field, no dashed centre line and no block digits, because Atari has sued over the "look and feel" of a game like it.

> The game has a name of its own: "Bat & Rally". The search of the trade mark registers for that name is a step of a person.

> One person plays against the computer. Two players, a table of high scores and play over the internet are left out.

> The site has the free address of its host. A name of your own comes later.

> The site keeps no data of a visitor: no account, no cookie, no analytics and no form.

> The maker that the site names is Polycode Limited, and the licence of the game is AGPL-3.0-only, the usual licence of Polycode.

## Status

Done 2026-12-29. The one set was `avon`. The parts are those of the first kit, and `security`, because the repository becomes public.

## The criteria

| Criterion | Its words | Proof | Checked by |
|---|---|---|---|
| C1 | A visitor opens the address and plays a game of bat and ball against the computer, to a final score. | `bin/in supervisor env BASE_URL=<address> npm run test:behaviour -- play` | a test |
| C2 | A visitor plays the same game on a phone, by touch. | `bin/in supervisor env BASE_URL=<address> npm run test:behaviour -- touch` | a test |
| C3 | A visitor plays the same game with the keyboard alone. | `bin/in supervisor env BASE_URL=<address> npm run test:behaviour -- play`, whose steps use the keyboard alone | a test |
| C4 | The site does not use the name "Pong", the name "Atari", or a logo, picture, sound or code from another game. | `bin/in supervisor env BASE_URL=<address> npm run test:site`, which reads each file and each live page | a test |
| C5 | A visitor finds on the site who made it, the licence of its code, and that it has no link with the maker of another game. | `bin/in supervisor env BASE_URL=<address> npm run test:behaviour -- about` | a test |

## Tasks

- [x] **GAME1. A whole game on the live page.** The rules are a module with no page, `site/public/rules.js`, and its tests play whole games. The page draws the court, takes the keyboard, moves the bat of the computer, counts to 5 and shows the final score. `check` in `repositories.toml` also runs the tests of the site. **Serves**: C1, C3. **Proof**: the journey `play` passes on the live address. **Owner**: Claude Code. **Model**: Opus. **Size**: ~8 files. **Repository**: supervisor.
- [x] **GAME2. The game by touch.** A finger on the court moves the bat, and the page does not scroll under it. **Serves**: C2. **Proof**: the journey `touch` passes on the live address with a phone's screen. **Follows**: GAME1. **Owner**: Claude Code. **Model**: Opus. **Size**: ~4 files. **Repository**: supervisor.
- [x] **LAW1. The names, the licence and the maker.** A page `about.html` names the maker, the licence and that there is no link with another game. `LICENSE` has the text of the AGPL. A test refuses the two names, a file that is not text and an address of another site. **Serves**: C4, C5. **Proof**: `npm run test:site` and the journey `about` pass on the live address. **Owner**: Claude Code. **Model**: Opus. **Size**: ~6 files. **Repository**: supervisor.
- [x] **GAME3. The look and the sound.** The court has its own colours and shapes, for light and dark. The sounds come from code, start off, and have a button. The accessibility statement waits for the contact of ACC1. **Serves**: C1, C4. **Proof**: the accessibility checks pass, and the screenshots of the journey `play` show the look. **Follows**: GAME2, LAW1. **Owner**: Claude Code. **Model**: Opus. **Size**: ~6 files. **Repository**: supervisor.
