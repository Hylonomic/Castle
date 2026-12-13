---
order: 4
title: T Test
description: Step T of the Castle Method. Turn every check into a failing test before the code exists, then seal it.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# T: Test

**Write the proof first. Then seal it.**

> **In the castle**
>
> Before the robot builds the drawbridge, the test is ready: ten toy knights, waiting. You try it on the empty moat, and of course it fails. Good. That proves the test is real. Then you seal it in wax. The robot can never change the test to make its own work look better. If the bridge fails, the robot fixes the bridge.

> **Precisely**
>
> The Builder turns every check of the approved slice into an acceptance test in `tests/acceptance/`, each carrying its C-ID. Every test MUST fail before implementation, for the right reason. Once the Owner approves them, the tests are sealed: new test files MAY be created, existing ones MUST NOT be edited without `Approved-Test-Change: reason` from the Owner. The seal is enforced by the seal guard, the commit hook and the gate. **Exit gate:** every check has a test, every test fails correctly, and all of them are sealed.

## Why seal the tests

The most common failure of agent coding is quiet: a failing test gets weakened, a little at a time, until it passes. Sealing the oracle closes that door. The agent has to change the code, never the definition of correct.

## Red first

A test that passes before the code exists is testing nothing. Watching it fail, for the reason you expect, is how you know it will catch the real thing.

## What sealed means

| Action | Allowed |
|---|---|
| Add a new test file | Yes |
| Edit an existing sealed test | Only with `Approved-Test-Change: reason` from the Owner |
| Skip, delete or special case a test | Never |
| Hardcode an expected value in source code | Never |
