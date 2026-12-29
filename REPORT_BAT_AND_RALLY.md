# Report: Bat & Rally, 2026-12-29

**The game was live on 2026-12-29 at https://3fx79e945k.execute-api.eu-west-2.amazonaws.com, and each of the five criteria of `INTENT.md` was proved there.** The operator took the site down on the same day with `bin/aws-remove`. `node site/server.js` runs the game on a computer. The work took about 20 minutes from the first commit of the intent (10:31) to the last proof (10:49). Claude Code did it in one session, with no sub-agent. This was a short internal exercise.

## The request

"a website with a legally safe pong clone"

The operator answered three questions: set up AWS, go on to the last criterion, make the repository public. Claude Code wrote the criteria and the assumptions.

## What was built

| Part | What it is | Where |
|---|---|---|
| The rules | A game to 5 points against the computer, as a module with no page | `site/public/rules.js` |
| The page | The court, the score, the buttons, the keyboard, touch and the mouse | `site/public/index.html`, `game.js`, `court.js` |
| The sounds | Plain waves that the page makes, off at the start | `site/public/sound.js` |
| The legal page | The maker, the AGPL-3.0 licence and no link with another game | `site/public/about.html`, `LICENSE` |
| The accessibility statement | What the tools checked, and what no person checked | `site/public/accessibility.html` |
| The server | One Lambda function behind an HTTP API. It stores logs alone, for 14 days | `site/pages.mjs`, `infra/stacks/site.mjs` |

The kit had each part that the site needed. The part `security` was added because the repository becomes public. The example page and the example stack of the kit were removed.

## How it went live

| Pull request | What it carried |
|---|---|
| [#3](https://github.com/polycode-public/avon-proof/pull/3) | The first page, its stack and the part `security` |
| [#4](https://github.com/polycode-public/avon-proof/pull/4) | The whole game: GAME1, GAME2, LAW1 and GAME3 |
| [#5](https://github.com/polycode-public/avon-proof/pull/5) | The accessibility statement |

`bin/aws-setup` made one deploy role in AWS and one repository variable, after a yes from the operator. The operator made the repository public. `bin/github-settings apply` then turned on secret scanning, push protection and private vulnerability reporting, also after a yes.

After #5, the 12 browser tests and the 12 site tests passed on the live address, at the commit 11ef815.

## The proofs

| Criterion | Proof on the live site |
|---|---|
| C1. A whole game against the computer | The journey `play`, to the final score |
| C2. By touch on a phone | The journey `touch`, with a phone's screen and touch simulated in Chromium |
| C3. By keyboard alone | The journey `play`, which uses no mouse |
| C4. No name or material of another game | `npm run test:site` finds neither name, and only text files |
| C5. The maker, the licence and no link | The journey `about` |

The tests of the rules also play 80 whole games. A good player wins more than 80% of them, and a player who does nothing loses more than 90%.

## What the proofs do not cover

- **The law.** No lawyer looked at the game. A web search found no trade mark "Bat & Rally", and nobody searched the official registers. The operator chose to skip that search.
- **A real phone, Safari and Firefox.** Each browser test ran in Chromium.
- **Accessibility by a person.** The operator chose to skip the nine checks by hand. The statement on the site says that nobody did them.
- **A win in the browser.** The journeys end with a win of the computer. A win of the player is proved in the tests of the rules alone.

## Added without a request

A pause button, mouse control, the count of the longest rally, and the sounds.

## What went wrong

- The kit's `npx` commands ended with 1 and no message, because the tag `v9.0.0` of agentic-lib is not on GitHub. The local checkout of agentic-lib did the work.
- The first run of the checks failed, because two files were not written: git had removed their empty folders. The files were written again.
- The first touch test failed on its own fault: each touch opened a new browser session. One session now holds each finger.
- Claude Code named other projects of the AWS account in `AWS_ACCOUNT.md`, and the repository then became public. The names are out of the file. They stay in the history of git.

## Choices of the operator after the build

- The author's mail address in the commits may be public.
- The contact for accessibility was to be made up. Claude Code used the issues page of the repository, because a visitor can reach it.
- The local checkout of agentic-lib is enough, so the tag `v9.0.0` stays open.

## Cost

AWS costs nothing now, because the stack is removed. The live site was about 0.06 USD a month for 10,000 visits, by estimate. GitHub Actions costs nothing for a public repository.
