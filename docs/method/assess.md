---
order: 2
title: A Assess
description: Step A of the Castle Method. Put your care where the risk is. Green, yellow or red for every part of the code.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# A: Assess

**Put your care where the risk is.**

> **In the castle**
>
> Not every room is equally dangerous. The garden can be a little messy. The kitchen needs care. The drawbridge holds people over a moat, so it gets a red sticker, and red means: check everything, twice. Now you spend your attention where it matters, and nowhere else.

> **Precisely**
>
> The Owner classifies every source area in `castle/risk.txt` as **green**, **yellow** or **red**, one line per path. Anything touching money, security, authentication, deletion, personal data, safety or external contracts MUST be red. Each slice inherits the highest tier of the code it touches. The gate fails on unclassified source paths and on invalid tiers. **Exit gate:** every source area has a tier.

## The three tiers

| Tier | In the castle | Required |
|---|---|---|
| **Green** | The garden | Acceptance checks for the happy path. Gate passes. |
| **Yellow** | The kitchen | Plus bad day checks. Second look by a fresh session. |
| **Red** | The drawbridge | Plus a written spec in `castle/specs/`, a check for every relevant never event, and the Owner's sign off. Any red code change MUST update its spec in the same change, or confirm it is unchanged. |

## The file

```
# tier    path
red       src/payments/
red       src/auth/
yellow    src/api/
green     src/ui/
```

Each changed source file needs a matching entry. A directory covers its descendants. If two entries match, the higher tier applies. Before switching an existing project to enforce mode, run in observe mode and use the reported paths to fill gaps in the risk map.

## Why it works

Uniform rigor wastes effort on the garden and starves the drawbridge. Tiers make the method light where it can be, and strict where it must be. Ten lines of text decide where every future hour of review goes.

## Red changes

When red code changes, its spec changes in the same pull request. If the behavior truly did not change, the commit says so out loud:

```
Spec-Unchanged-Confirmed: refactor only, behavior identical
```

## Risk lives in behavior, not only in folders

Folders are a practical start, not the whole truth. Risk also travels:

- **Through calls.** Green code that calls a red function, or decides who may call it, carries red risk. Tier by what the code can cause, not where it sits.
- **Through data.** Personal, financial and health data make every path that touches them at least yellow.
- **Through configuration.** Permissions, feature flags, infrastructure and secrets can be more dangerous than code. Classify those paths too.

When in doubt, tier up. A slice that touches several areas takes the highest tier among them. Review the risk map whenever the architecture changes, and at least every quarter.
