---
order: 3
title: S Specify
description: Step S of the Castle Method. Cut the next thin slice and specify it exactly, before a single line of code.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# S: Specify

**Cut the next slice. Say exactly what done means.**

> **In the castle**
>
> You don't ask the robot to *build the castle.* You ask for one room: the drawbridge. And you say exactly what finished looks like. *Ten knights cross. It holds. It never falls.* One small room, clearly described. Now the robot knows precisely what to build, and when to stop.

> **Precisely**
>
> The Builder proposes the next thin vertical slice as a card in `castle/slices/S-xxx.md`: ID, title, tier, the needs it serves, and its acceptance checks in given, when, then form, each with a C-ID. Yellow slices add bad day checks. Red slices add a check for every relevant never event, plus a spec in `castle/specs/`: interfaces, states, invariants, errors, examples and rollback. A slice SHOULD stay under about 400 changed lines. The Owner reviews the checks, not the code, and sets `Status: approved`. **Exit gate:** an approved card, with every check traceable to a need.

## Thin, and vertical

One feature, top to bottom, that someone can actually use. Not all the database code, then all the screens. Small slices are reviewable. Large ones are trusted on faith. An agent can produce three thousand lines before lunch. Nobody can read them by dinner.

## The slice card

```
ID: S-001
Title: A patient books a free slot
Tier: red
Needs: N-001
Status: draft

Checks:
C-001 Given a free slot, when a patient books it, then it is theirs within one second.
C-002 Given a taken slot, when another patient tries, then they are told it is gone.
C-003 (X-001) Two bookings never share a slot, even when they arrive together.

Out of scope:
Reminders by text message.
```

## Your one job

You don't need to read the code. You read the checks. If the checks say what you mean, and the checks pass, the code does what you mean. Review ten lines of intent instead of a thousand lines of implementation.

## Failure modes, for red slices

Every red slice lists how it can fail, before anyone builds it:

| What can fail | How we detect it | What the system does |
|---|---|---|
| Two bookings arrive together | Unique constraint on slot | Second booking is refused, patient is told |
| Database is unreachable | Health check, timeout | Booking page shows a clear retry message |
| Clock skew between servers | Times stored in UTC | No effect |

Each row with a real consequence becomes a check.

## Specify what the system must not do

Agents are excellent at the happy path. Most failures live elsewhere. For yellow and red slices, at least half the checks SHOULD describe refusals, limits, invalid input, concurrency and recovery.
