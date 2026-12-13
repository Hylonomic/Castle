---
order: 6
title: E Evidence
description: Step E of the Castle Method. Real output, an independent review and a recorded trail. Nothing is done on its own word.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# E: Evidence

**Show the proof. Get a second look. Record the trail.**

> **In the castle**
>
> The robot says *it's finished.* That's nice. Now show it. You look at the real results from the checking machine. Then a second robot, one that didn't build the room, inspects it with fresh eyes. Finally you take a photo and write in your notebook what was built, and why. Now it's done.

> **Precisely**
>
> A slice is done only on evidence. **Output:** the real, pasted results of the tests and the gate, never a summary from memory. **Review:** a reviewer that did not build the change inspects the diff against the Charter, the slice card, `AGENTS.md` and the spec, and reports blocking and non blocking items. Reviewer independence scales with the tier, and red slices also need the Owner's sign off. **Trail:** every change traces from commit to slice, slice to need, need to Charter; significant choices are recorded in `castle/records/D-xxx.md`; master references MAY be sealed in `castle/master.lock`, with changes needing `Approved-Master-Change: reason`. **Release:** red slices need production evidence too: a tested rollback, monitoring on their never events, and a staged rollout. **Exit gate:** green output, a clean review, release evidence for red, the slice marked done and its decisions recorded.

## Proof, not promises

An agent saying *all tests pass* is a claim. The pasted output is evidence. Castle only accepts evidence.

## The second look

The inspector never saw the build. It looks for what a machine cannot: tests that were special cased, answers that were hardcoded, errors that were swallowed, changes outside the slice, anything that could trigger a never event.

A second session of the same model shares the builder's blind spots. Two copies of the same mind tend to make the same mistake. So independence scales with risk:

| Tier | Second look |
|---|---|
| Green | A fresh session, with no memory of the build |
| Yellow | A different model, or a fresh session with an adversarial reviewer prompt |
| Red | A different model, and a human who reads the checks, the spec and the diff |

## Approvals are people, not text

Commit lines like `Approved-Test-Change:` are a record, not a permission. Anyone can type them, including an agent. The gate lists every one it sees, and branch protection with code owner review makes a person confirm them. If nobody with authority approved the pull request, the approval did not happen.

## Done means running, for red

Code that passes every check can still fail at 3 am under real load. A red slice is done only when:

- rollback has been tested, not just written,
- monitoring alerts on each of its never events,
- it reaches users in stages, behind a flag or a canary, with a stop button.

## The decision record

```
ID: D-004
Date: 2026-03-02
Decision: Store times in UTC, display in the clinic's zone.
Because: Daylight saving broke two bookings in testing.
Rejected: Local time everywhere. Simpler, but wrong twice a year.
Revisit if: The clinic opens a second location abroad.
```

## The trail

```
commit   "Slice: S-007"
slice    S-007   Needs: N-002   Checks: C-019, C-020
need     N-002   Staff see the day at a glance
charter  castle/charter.md
```

Every brick knows why it is there.
