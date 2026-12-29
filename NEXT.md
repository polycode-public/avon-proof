# NEXT: the open work

The board holds only what to do next. Completed work is in `git log`. A task gets a row here when it starts, or when it is a human step that a starting task waits on. Every other open task stays in its `PLAN_*.md`.

A row is one line of this form, with a label of capital letters and a number:

`- [ ] **WEB1. The title.** What to do, and what shows that it works. **Source**: PLAN_WEB.md WEB1. **Owner**: Claude Code. **Model**: Sonnet. **Size**: ~3 files. **Repository**: supervisor.`

**Owner** is `Operator` or `Claude Code`. **Model** is the lowest tier that fits: Fable, Opus, Sonnet, Haiku. **Repository** is a short name of `repositories.toml`. A row of a wave set also ends with **Wave set**.

The five sections say what carries a row to its end. **In flight**: a branch, a pull request or a run in motion. **Machine-only**: a session does it alone. **Machine-ask**: a session does it with a person present to sign in or say yes. **Human-driven**: a person does it. **Blocked**: it waits on something named.

## In flight

## Machine-only

## Machine-ask

## Human-driven

- [ ] **LAW2. Search the trade mark registers for the name.** Search "Bat & Rally" and "Bat and Rally" at https://www.gov.uk/search-for-trademark, and tell the session whether the name can stay. A new name is a small change. **Source**: plans/archive/PLAN_BAT_AND_RALLY.md LAW1. **Owner**: Operator. **Repository**: supervisor.
- [ ] **REPO1. Make the repository public.** At https://github.com/polycode-public/avon-proof/settings choose **Change visibility**. The scan of the whole history on 2026-12-29 found no secret. Each commit shows its author's mail address. **Source**: plans/archive/PLAN_BAT_AND_RALLY.md. **Owner**: Operator. **Repository**: supervisor.
- [ ] **ACC1. Give a contact for accessibility problems, and do the checks by hand.** The contact goes in `behaviour/accessibility/settings.js`. `node scripts/accessibility.mjs open` lists the checks. The session then puts the accessibility statement on the site. **Source**: plans/archive/PLAN_BAT_AND_RALLY.md GAME3. **Owner**: Operator. **Repository**: supervisor.

## Blocked

## Discipline

- A row leaves the board in the turn that closes it.
- A bug that is found on a row is part of that row until it is fixed.
