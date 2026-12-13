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
> The Builder turns every check of the approved slice into an acceptance test in `tests/acceptance/`, each carrying its C-ID. Every test MUST fail before implementation, for the right reason. Once the Owner approves them, the tests are sealed: new test files MAY be created, existing ones MUST NOT be edited without `Approved-Test-Change: reason` from the Owner. The seal is enforced by the seal guard, the commit hook and the gate. Yellow slices SHOULD, and red slices MUST, show that their tests catch real faults, using mutation testing or deliberate fault injection. The gate fails a red slice marked done without a `Fault proof:` line, and warns on any acceptance test that names a check but contains no assertion. **Exit gate:** every check has a test, every test fails correctly, red tests are proven to catch faults, and all of them are sealed.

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

## Prove the test can catch a fault

A sealed test protects you only if it is a good test. A test with the right check ID and a weak assertion passes the gate and catches nothing. Traceability is not verification.

So prove it. **Mutation testing** makes small deliberate bugs in the code, one at a time, and confirms that a test fails for each. Tools exist for most languages: Stryker for JavaScript, TypeScript and .NET, PIT for Java, mutmut for Python, cargo-mutants for Rust. Where a tool is impractical, break the code by hand for each red check, watch the test fail, and record it in the slice's evidence.

| Tier | Fault proof |
|---|---|
| Green | Not required |
| Yellow | SHOULD run mutation testing on changed code |
| Red | MUST show every check catches at least one deliberate fault, recorded in a `Fault proof:` line |

## When a sealed test is wrong

Tests are written by people and agents, so sometimes the test is the bug. That is not a reason to unseal quietly. It is a reason to change the plan in the open:

1. The Builder stops and explains why the test is wrong, with evidence.
2. The Owner agrees or disagrees. The agent never decides.
3. The change goes in its own commit, with `Approved-Test-Change: reason`.
4. A code owner approves the pull request. The commit line alone is not authority, and the gate says so.

Strengthening a test is always welcome. Weakening one is an Owner decision, every time.
