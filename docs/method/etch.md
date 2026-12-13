---
order: 6
title: E Etch
description: Step E of the Castle Method. Record every choice. Fix the plan before the code.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# E: Etch

**Record every choice. Fix the plan before the code.**

> **In the castle**
>
> When a room is finished, you take a photo and write in your notebook: what you built, and why you chose stone instead of wood. And if you discover the drawing on the box was wrong, you fix the drawing first. Then the castle. So the drawing never lies.

> **Precisely**
>
> Every change traces from commit to slice, slice to need, need to Charter. Significant technical choices are recorded as decision records in `castle/records/D-xxx.md`. When building reveals that the Charter, the risk map or a spec is wrong, the artifact MUST be updated before the code that depends on it. Master references MAY be sealed in `castle/master.lock` with `kit/master-seal.mjs`; changes need `Approved-Master-Change: reason`. **Exit gate:** the slice is marked done, its decisions recorded, and every artifact still tells the truth.

## The decision record

```
ID: D-004
Date: 2026-03-02
Decision: Store times in UTC, display in the clinic's zone.
Because: Daylight saving broke two bookings in testing.
Rejected: Local time everywhere. Simpler, but wrong twice a year.
Revisit if: The clinic opens a second location abroad.
```

## Why the plan comes first

Agents read the plan every session. If the plan is stale, every future session builds on a lie. Keeping the Charter and specs true is what lets the next agent, or the next person, pick up the work cold.

## The trail

```
commit   "Slice: S-007"
slice    S-007   Needs: N-002   Checks: C-019, C-020
need     N-002   Staff see the day at a glance
charter  castle/charter.md
```

Every brick knows why it is there.
