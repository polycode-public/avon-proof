# Intent

a website with a legally safe pong clone

## Acceptance criteria

- [x] C1. A visitor opens the address and plays a game of bat and ball against the computer, to a final score.
- [x] C2. A visitor plays the same game on a phone, by touch.
- [x] C3. A visitor plays the same game with the keyboard alone.
- [x] C4. The site does not use the name "Pong", the name "Atari", or a logo, picture, sound or code from another game.
- [x] C5. A visitor finds on the site who made it, the licence of its code, and that it has no link with the maker of another game.

## Assumptions

What /build-intent assumed. Correct a line, and type /build-intent again.

- "Legally safe" means that the name, the code, the pictures and the sounds are made for this site, and that the idea of two bats and a ball is free to use. This is not the advice of a lawyer.
- The game has a look of its own: no white blocks on a black field, no dashed centre line and no block digits, because Atari has sued over the "look and feel" of a game like it.
- The game has a name of its own: "Bat & Rally". The search of the trade mark registers for that name is a step of a person.
- One person plays against the computer. Two players, a table of high scores and play over the internet are left out.
- The site has the free address of its host. A name of your own comes later.
- The site keeps no data of a visitor: no account, no cookie, no analytics and no form.
- The maker that the site names is Polycode Limited, and the licence of the game is AGPL-3.0-only, the usual licence of Polycode.

## The result

- C1: 2026-12-29, the journey `play` passed on https://3fx79e945k.execute-api.eu-west-2.amazonaws.com/ at the commit 6abf7b6, to the final score.
- C2: 2026-12-29, the journey `touch` passed on https://3fx79e945k.execute-api.eu-west-2.amazonaws.com/ with the screen and the touch of a phone, in Chromium.
- C3: 2026-12-29, the journey `play` passed on https://3fx79e945k.execute-api.eu-west-2.amazonaws.com/, and none of its steps uses a mouse.
- C4: 2026-12-29, `npm run test:site` passed on https://3fx79e945k.execute-api.eu-west-2.amazonaws.com/. It reads each file of `site/` and each live page.
- C5: 2026-12-29, the journey `about` passed on https://3fx79e945k.execute-api.eu-west-2.amazonaws.com/about.html.
