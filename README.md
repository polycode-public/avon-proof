# Bat & Rally

A website with a game of bat and ball against the computer. The first to 5 points wins. It needs no package in the browser.

| Command | What it does |
|---|---|
| `node site/server.js` | Serves the site at http://127.0.0.1:3000/ |
| `npm test` | Runs the tests of the rules, of the names and of the kit |
| `npm run test:behaviour` | Plays the game in a browser, by keyboard and by touch, and checks its accessibility |

The rules are in `site/public/rules.js`, the picture in `court.js`, the sounds in `sound.js` and the page in `game.js`. A push to `main` deploys `infra/stacks/site.mjs` to AWS.

`INTENT.md` says what the site is for. `CLAUDE.md` is for an agent that works here.

## Licence

The game is under the GNU Affero General Public License, version 3 alone (`LICENSE`). The files with the line `SPDX-License-Identifier: MIT` come from the kit of [agentic-lib](https://github.com/polycode-public/agentic-lib), and have the MIT licence.
