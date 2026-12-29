# What this repository has

`agentic-lib index` writes this file from the first comment of each program and workflow, and from the `description` of each skill and agent. Do not change it by hand. Run the command again after you add or change one.

## Skills

- `/accessibility`: Build a page that people with disabilities can use, read an accessibility finding, list the checks that only a person can do, and write the accessibility statement, to WCAG 2.2 AA as GOV.UK asks. (part accessibility)
- `/auto-merge-dry-run`: Everything /auto-merge reports, with nothing it changes — the same catalogue, tables and verdicts, and no merge, commit, push or file write. (kit)
- `/auto-merge`: Catalogue worktrees, branches, uncommitted work, PRs and review threads; render the state; merge every PR that is ready; then hand over to /watch. (kit)
- `/aws-account`: Set up the AWS account that this repository deploys to, new or existing (the sign-in, a budget alarm, the GitHub OIDC provider, the CDK bootstrap, the roles and the repository variable), and take this repository out of it again. (part aws)
- `/aws-stack`: Add a CDK stack to this repository, deploy it from main, prove that what is live answers, read why a deploy failed, and remove one stack. (part aws)
- `/behaviour-tests`: Write, run and read the tests that follow a person through the pages in a browser, on this machine, against a live address and in CI. (part behaviour)
- `/board`: Render the open-work board from NEXT.md, the plans, the alarm issues, what is live and a branch audit of every repository. (kit)
- `/build-intent`: Turn INTENT.md into a factory made for it and then into the thing itself. (kit)
- `/capabilities`: Find what the repositories already have before you build anything new. (kit)
- `/clean`: Find what the repositories of repositories.toml have left behind (merged branches, their worktrees, logs, test artefacts, build output) and what needs attention (inbox messages, board items, issues, failing workflows, pull requests, securi… (kit)
- `/code-security-review`: Review the whole code of one repository of repositories.toml for security faults by the OWASP Top 10 and by what the product does, and write the findings to a folder that git ignores. (part security)
- `/compact-ready`: Save the session's live work into commits and the handover file, then answer yes or not yet for /compact, /clear and a restart. (kit)
- `/cool-down`: A mode that slows new work and settles what is in flight, with the notes that /wake reads to resume. (kit)
- `/do-next`: Work NEXT.md top to bottom as waves of concurrent worktree sub-agents, one branch and one pull request for each repository, then hand over to /watch. (kit)
- `/github-settings`: Compare the settings of a GitHub repository with .github/github-settings.jsonc and write the difference. (part github-settings)
- `/handover`: Take over the handover file at session start, after a /clear and after a compaction - check each item against evidence, do its first actions and delete what was taken over. (kit)
- `/iterate`: Run the delivery cycle unattended until the board has no machine-only row that can start, from board to wave, watch, merge and board again. (kit)
- `/key-rotation`: Replace one secret of secrets.toml with the person present - its steps one at a time, the proof that the new one works, the removal of the old one, and the new date. (part secrets)
- `/plain-prose`: Holds the writing rules of this repository, and of each one that it supervises, for plain, human prose and the LLM-voice tells to cut. (kit)
- `/plan-review-loop`: Make a multi-task plan correct before anyone builds it — one zero-context Opus review of PLAN_<NAME>_vN.md, then delta rounds that check the last round's changes and the tasks after them, until a round changes no task's scope, order or dep… (kit)
- `/refine`: Check every open row of NEXT.md before a wave (references, brief, model, shared facts, human steps, dependencies), write it back and render /board. (kit)
- `/runbook`: Keep the operator's runbook, the one list of the operator's outstanding steps, and give the steps of one task on request. (kit)
- `/secret-scan`: Look for secrets in the history, the branches and the files of this repository with gitleaks, judge each finding, and do the work in the right order when one is true. (part secrets)
- `/security-alerts`: Count the open GitHub security alerts (Dependabot, code scanning, secret scanning) of the repositories of repositories.toml and check the local secret-scan hooks. (part security)
- `/security-checks`: Run the security checks of this repository, read their findings, correct them or allow one with a reason. (part security-checks)
- `/security-overview`: Build one ranked security report across the repositories of repositories.toml from the GitHub alerts, a local secret scan, the state that clean gathers and a security review of open branches, then propose a task for each finding. (part security)
- `/session-report`: Write the session's report in private/sessions/ from the measures, git and the transcripts - what landed, what worked, what was lost and ranked improvements. (kit)
- `/tech-debt-audit`: Audit the technical debt of the repositories of repositories.toml with six published methods (Fowler quadrant, SQALE cost, Tornhill hotspots, ISO/IEC 25010, DORA, supply-chain debt) and write one ranked report with a trend and proposed TD… (kit)
- `/tool-versions`: Check the tools that this repository, and each one that it supervises, calls (Node.js, npm, gh, git, jq, age, AWS CLI, cdk, Java, uv, gitleaks, Playwright) against their newest releases, and install the upgrades that the operator approves. (kit)
- `/unblock`: Test every blocked, machine-ask and human-driven row of NEXT.md, correct stale ones, ask the operator the open decisions and print the commands that move a row. (kit)
- `/wake`: Come out of cool-down and resume normal work. Invoke only when the operator lifts cool-down in their own words, such as "wake", "carry on" or "resume". (kit)
- `/watch`: Arm a background Monitor over the GitHub CI of each repository that has work in CI (main and every open PR's head branch), then fix what goes red until the whole scope is green. (kit)
- `/wave-set`: Define a wave set, the largest set of board rows that one pull request for each repository can carry, built in waves of worktree lanes before one push. (kit)

## Workflows

- `.github/workflows/behaviour.yml`: Behaviour tests in a browser. On a pull request they test the local server. (part behaviour)
- `.github/workflows/check.yml`: The checks of each push. The file is yours: the kit laid it once. (kit)
- `.github/workflows/cloud-credentials.yml`: Gives one Claude Code cloud worker one-hour, read-only AWS credentials that only it can read. (part aws)
- `.github/workflows/codeql.yml`: CodeQL reads the code for faults that lead from an input to a risk. (part security-checks)
- `.github/workflows/deploy.yml`: Deploys each stack of infra/stacks/ from main, then asks each one whether it answers. (part aws)
- `.github/workflows/keepalive.yml`: GitHub turns the schedules of a public repository off after 60 days with no activity, and sends no message. (part github-settings)
- `.github/workflows/secret-scan.yml`: Refuses a pull request that has a secret in one of its commits, also when a later commit removes it, or that uses a secret with no table in secrets.toml. (part secrets)
- `.github/workflows/secrets-register.yml`: Opens one issue for each secret of secrets.toml that is due, and closes it when the register has the new date. (part secrets)
- `.github/workflows/security-checks.yml`: Runs bin/security-checks on each pull request: the workflows, the security rules of ESLint, npm audit, the licences and the personal data that the pull request adds. (part security-checks)

## Hooks

- `.claude/hooks/board-questions.mjs`: Stop hook. A /board reply may ask the operator only about a task under Machine-ask, Human-driven or Blocked in NEXT.md. (kit)
- `.claude/hooks/compact-ready-at-limit.mjs`: Stop hook. When the context reaches the limit, it continues the turn once, so that the session runs /compact-ready and the handover file is fresh before the automatic compaction. (kit)
- `.claude/hooks/guard-push.mjs`: PreToolUse hook for Bash. It reads each git command of the line and the repository that it acts on, from `git -C <folder>`, from a `cd` before it, or from the folder of the call. (kit)
- `.claude/hooks/session-start.mjs`: SessionStart hook. In a repository whose INTENT.md nobody wrote yet, or whose intent is written and not planned, it tells the session to offer /build-intent. (kit)
- `.githooks/pre-commit`: refuse a commit whose staged changes hold a secret. (kit)
- `.githooks/pre-push`: refuse a push whose new commits hold a secret, then run the `check` of [supervisor] in repositories.toml, and refuse the push when it fails. (kit)
- `.githooks/secret-scan.sh`: refuse a commit or a push that carries a secret. (kit)

## Programs

- `.claude/skills/compact-ready/gather.sh`: Prints the live work of every repository of repositories.toml, this one included: uncommitted files, commits not on origin, worktrees, open pull requests, workflow runs that have not ended, and the state of the handover file, which is in g… (kit)
- `.claude/skills/tool-versions/tool-versions.py`: Compare the tools that these repositories call with their newest releases. (kit)
- `bin/aws-prove`: Asks each live stack of infra/stacks/ whether it answers, by the function `prove` of its file. (part aws)
- `bin/aws-remove`: Takes this repository out of its AWS account: its repository variables, its stacks with their data, and its two roles. (part aws)
- `bin/aws-setup`: Lets the deploy workflow of this repository deploy to its AWS account. (part aws)
- `bin/board`: Shows the state file and the measures as a page: what waits for the operator, the wave sets, the workers, the measures and the documents. (kit)
- `bin/cdk`: The CDK command line with the profile of repositories.toml, for a look from this machine. (part aws)
- `bin/github-settings`: Compares the settings of a repository on GitHub with .github/github-settings.jsonc, and writes the difference. (part github-settings)
- `bin/in`: Runs one command in the folder of a repository, by its name in repositories.toml. (kit)
- `bin/intent`: Reads INTENT.md against the plans: which criteria have a task, a proof and a result, and what comes next. (kit)
- `bin/measure`: Writes what a machine can measure of the factory: one row a day and one row for each wave set. (kit)
- `bin/paths`: Puts the folder of its repository in front of each path of a tracking document that came from there. (kit)
- `bin/secrets`: Reads secrets.toml, the register of the secrets: what is wrong in it, what is due, and one issue for each that is due. (part secrets)
- `bin/security-checks`: Runs the security checks of this repository and prints one line for each, and the places of each finding. (part security-checks)
- `bin/state`: Reads git, GitHub, the cloud workers, what each site serves and the board files once, into one state file. (kit)
- `bin/watch-ci`: Poll GitHub Actions for main plus every open PR's head branch. (kit)
- `bin/worktree-add`: Makes a worktree of a repository of repositories.toml, on the new branch claude/<name>, and links the checkout's node_modules when it has one. (kit)
- `ccode`: update Claude Code, then start it here with every repository of repositories.toml added. (kit)
- `infra/bin/app.mjs`: The CDK app that cdk.json names. To add a stack, add a file to infra/stacks/. (part aws)
- `infra/bin/names.mjs`: Prints the facts of the stacks for a shell script or a workflow, one value a line, in the order of the arguments: node infra/bin/names.mjs project repository account region profile session (part aws)
- `scripts/accessibility.mjs`: The accessibility checks that a person must do, and the statement. (part accessibility)
- `scripts/behaviour-shard.mjs`: Splits the behaviour test files into parts of about equal time, by the times in behaviour/times.json. (part behaviour)

## npm scripts

- `npm run test`: `node --test "test/kit/*.test.mjs" ".claude/hooks/*.test.mjs" "test/site/*.test.mjs"`
- `npm run test:kit`: `node --test "test/kit/*.test.mjs" ".claude/hooks/*.test.mjs"`
- `npm run test:site`: `node --test "test/site/*.test.mjs"`
- `npm run test:behaviour`: `npx playwright test --config playwright.config.js`
