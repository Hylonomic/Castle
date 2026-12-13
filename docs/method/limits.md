---
order: 9
title: Limits
description: "What the Castle Method does not do, where it can fail, and when not to use it. Read this before you trust it."
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Limits

**Every method has edges. These are ours.**

> **In the castle**
>
> The castle is strong, but it is not magic. If you write the wrong test, the robot builds the wrong thing perfectly. If someone with the key opens the gate, the gate is open. Knowing where the walls are thin is how you keep the castle safe.

> **Precisely**
>
> Castle reduces specific, common failure modes of agent built software: unverified claims, weakened tests, untraced changes and unreviewed risk. It does not guarantee correctness, security or compliance. The limits below are known and deliberate. Teams SHOULD read them before relying on the method.

## What Castle cannot do

| Limit | Why | What to do about it |
|---|---|---|
| **A wrong test, sealed, protects the wrong behavior.** | The method trusts approved checks. | Prove red tests catch faults. Review checks as carefully as code. Fix wrong tests in the open. |
| **Traceability is not verification.** | The gate checks that a test names its check, flags tests with no assertion, and requires recorded fault proof for red slices. It cannot judge whether an assertion is the right one. | Mutation testing, and a reviewer reading the test. |
| **Reviewers share blind spots.** | Two sessions of the same model fail in similar ways. | Diverse reviewers by tier: another model, and a human for red. |
| **Commit text is not authority.** | Anyone can type an approval line. | Branch protection and code owner review. The gate surfaces every claim. |
| **Admins can bypass review.** | Repository administrators can override rulesets. | The gate also runs on every push to the default branch, so a bypass leaves a failed check on record. Keep admin rights few. |
| **Hooks depend on the agent.** | The seal guard works only where the agent runs hooks. | The gate in CI is the real wall, on every pull request and every push. Hooks just save time. |
| **Risk by folder is approximate.** | Risk flows through calls, data and configuration. | Tier by what code can cause. Tier up when unsure. |
| **It stops at your repository.** | Builds, deploys and infrastructure live elsewhere. | Pair Castle with build provenance, signed releases and change control for infrastructure. |
| **Production is where systems really fail.** | Load, outages and people don't appear in tests. | Release evidence for red: tested rollback, monitoring, staged rollout. |

## When not to use Castle

- **Throwaway prototypes and spikes.** Explore freely, then throw the code away. Build the real thing with Castle.
- **As your only assurance for safety critical or regulated systems.** Medical, aviation, automotive, rail, nuclear and financial systems have governing standards and assessors. Castle can help you build. It cannot certify.
- **When nobody will review the checks.** The whole method rests on a human deciding what correct means. Without that, Castle is ceremony.

## What we claim

Castle makes agent built software traceable, makes cheating loud, and puts human attention where risk is highest. We don't claim it makes failure impossible. Nothing does.
