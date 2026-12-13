---
order: 10
title: Enforcement
description: The five layers that make the Castle Method hold, even when an agent forgets the rules.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Enforcement

**Asking nicely is not a security model.**

> **In the castle**
>
> Robots forget. So the castle has five protections, from softest to strongest: the rules on the wall, a wax seal on the test drawer, an alarm on your workbench, the checking machine at the gate, and the castle wall itself, which nobody passes without your key.

> **Precisely**
>
> Compliance is checked mechanically at five layers. The lower layers save time. Layer five is the real wall. Branch protection MUST require pull requests, the castle-gate check and CODEOWNERS review.

| Layer | In the castle | Mechanism | Catches | Bypassed by |
|---|---|---|---|---|
| 1 | The rules on the wall | `AGENTS.md` | Most mistakes, by guiding the agent | An agent ignoring it |
| 2 | The wax seal | `kit/protect-paths.mjs` as a pre edit hook | Agent edits to sealed files | Shell commands |
| 3 | The workbench alarm | `.githooks/commit-msg` | Untraced or unapproved commits, locally | `--no-verify` |
| 4 | The gate | CI running `kit/castle-check.mjs` | Everything, on every pull request | Nothing, with layer 5 on |
| 5 | The castle wall | Branch protection and CODEOWNERS | Merges that skip the gate or the Owner | Repository admins only |

One honest limit: an agent can type an approval line into a commit message. That's fine. Doing so is visible, and CODEOWNERS makes the Owner review it. The goal isn't an unbreakable system. It is making cheating loud.

## Layer 1: the rules on the wall

`AGENTS.md` in the project root. Most coding agents read it at the start of every session. If yours looks for a different file name, add a one line file with that name that says: *Follow AGENTS.md.*

## Layer 2: the wax seal

`kit/protect-paths.mjs` works with any agent that can run a command before it edits a file. Point the agent's pre edit hook at:

```
node kit/protect-paths.mjs
```

It reads the pending edit as JSON on standard input, finds the file path, and exits with code 2 to block an edit to a sealed file. Set `CASTLE_PROJECT_DIR` if the agent starts hooks outside the project folder.

## Layer 3: the workbench alarm

```
git config core.hooksPath .githooks
```

## Layer 4: the gate

`.github/workflows/castle.yml` runs your test command, then `node kit/castle-check.mjs`, on every pull request and again on every push to the default branch. A change that bypassed review still leaves a failed check on record.

## Layer 5: the castle wall

```
/castle/           @your-github-username
/tests/acceptance/ @your-github-username
/kit/              @your-github-username
/.github/          @your-github-username
/AGENTS.md         @your-github-username
```

Then add a ruleset on the default branch: require a pull request, require review from code owners, require the `castle-gate` status check, and block force pushes.

## Get the files

Every file lives in `kit/` in this repository. The website serves them at [castlemethod.org/kit/](https://castlemethod.org/kit/manifest.json), and the [project wizard](https://castlemethod.org/start/) generates them for you.
