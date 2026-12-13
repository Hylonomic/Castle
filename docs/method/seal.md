---
order: 3
title: S Seal
description: Step S of the Castle Method. Write the proof first. Then seal it, so it can never be bent to fit the code.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# S: Seal

**Write the proof first. Then seal it.**

> **In the castle**
>
> Before the robot builds the drawbridge, you write the test: *put ten knights on it. It must not break.* You read it, and you say yes. Then the test is sealed in wax. The robot can never change it to make its own work look better. If the bridge fails, the robot fixes the bridge, not the test.

> **Precisely**
>
> For each slice, the Builder drafts the slice card and the acceptance tests in `tests/acceptance/`, each carrying its C-ID. Tests MUST fail before implementation, for the right reason. The Owner reviews the checks, not the code, and approves them. Approved checks are sealed: new files MAY be created, existing ones MUST NOT be edited without `Approved-Test-Change: reason` from the Owner. Red slices also get a spec in `castle/specs/`. **Exit gate:** checks exist, fail correctly, are approved and sealed.

## Why seal the tests

The most common failure of agent coding is quiet: a failing test gets weakened, a little at a time, until it passes. Sealing the oracle closes that door. The agent must change the code, never the definition of correct.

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

You do not need to read the code. You read the checks. If the checks say what you mean, and the checks pass, the code does what you mean. That is the trade Castle offers: review ten lines of intent instead of a thousand lines of implementation.

## Specs for red

A red slice also gets `castle/specs/S-xxx-spec.md`: interfaces, states, invariants, errors, examples and rollback. It is sealed like the checks.
