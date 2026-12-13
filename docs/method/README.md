---
order: 0
title: The method
description: The Castle Method in one page. Six steps for building software with AI agents. The robot builds. The robot never grades its own work.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# The Castle Method

Version 1.0. Created by Median. Free for everyone, under the MIT License.

AI agents write code faster than anyone can read it. That changes what matters. Building is no longer the hard part. Knowing that what was built is right, is. Castle is six steps that make the right thing the easy thing, and make the wrong thing loud.

> **In the castle**
>
> You are building a castle out of toy bricks with a robot helper. The robot is fast. Very fast. But sometimes it builds the wrong thing, and sometimes it quietly breaks a room you already finished. So you follow six steps, and their first letters spell **CASTLE**. One rule holds it all together: **the robot builds. The robot never grades its own work.**

> **Precisely**
>
> Castle is a lightweight, risk scaled development method for agent built software. It compresses operational analysis (Charter), criticality tiering (Assess), acceptance test driven development with immutable oracles (Seal), vertical slicing (Thin slices), automated quality gates with independent verification (Look twice), and traceability with change control (Etch). It rests on one premise: **implementation is cheap. Verification is the bottleneck.**

## The six steps

| | Step | The promise | What it compresses |
|---|---|---|---|
| **C** | [Charter](charter.md) | Know what you're building, and what must never happen. | Operational analysis, ConOps, hazard identification |
| **A** | [Assess](assess.md) | Put your care where the risk is. | Criticality levels, risk based testing |
| **S** | [Seal](seal.md) | Write the proof first. Then seal it. | ATDD, BDD, design by contract |
| **T** | [Thin slices](thin-slices.md) | One finished piece at a time. | Vertical slicing, walking skeleton |
| **L** | [Look twice](look-twice.md) | The gate checks it. Then a second set of eyes does. | CI quality gates, independent V and V |
| **E** | [Etch](etch.md) | Record every choice. Fix the plan before the code. | Traceability, ADRs, change control |

## How to read these pages

Every page has two boxes. **In the castle** tells the story with toy bricks, so a ten year old gets it. **Precisely** gives the exact rules, so a systems architect can hold you to them. It uses **MUST** for required, **SHOULD** for strongly recommended, and **MAY** for optional. Read only the castle boxes and you will still understand the whole method.

## Eight principles

| # | In the castle | Precisely |
|---|---|---|
| P1 | Know what you're building before you build. | No implementation begins until a valid Charter exists. |
| P2 | Extra care for dangerous parts. Less for harmless ones. | Required rigor scales with the tier assigned in Assess. |
| P3 | The test decides if a piece is right. | Approved acceptance checks are the contract. |
| P4 | The robot that built it never says it's good. | The Builder cannot modify sealed checks, specs or gates, and is never the final reviewer. |
| P5 | Finish one small piece before the next. | Work proceeds in bounded vertical slices. |
| P6 | Every brick knows why it's there. | Every change traces to a slice, every slice to a need, every check to a slice. |
| P7 | If the plan is wrong, fix the plan first. | Discoveries update the Charter, the risk map or the specs before code. |
| P8 | Machines check the rules. People decide what's right. | Everything checkable is automated. Human attention goes to intent, checks and red decisions. |

## Everything in one place

It all lives in your repository. So Castle works with any agent, any language and any host.

```
project/
  AGENTS.md                 the rules every agent follows
  castle/
    charter.md              C  what we build, and what must never happen
    risk.txt                A  green, yellow or red for every area
    config.json             where code and tests live; enforce or observe
    master.lock             sealed master references (optional)
    slices/S-001.md         T  one card per slice
    specs/S-001-spec.md     S  exact contracts, red areas only
    records/D-001.md        E  the decision log
  tests/acceptance/         S  sealed checks, each carrying its C-ID
  kit/                      L  the gate, the seal guard, the master seal
  .githooks/commit-msg
  .github/workflows/castle.yml
  .github/CODEOWNERS
```

## IDs

| Prefix | Meaning | In the castle |
|---|---|---|
| N- | A need from the Charter | Knights can cross the moat |
| X- | A never event | The drawbridge never falls |
| S- | A slice | The drawbridge |
| C- | A check | It holds ten knights |
| D- | A decision | A page in the notebook |

Test names or comments MUST contain their C-ID. Commit messages MUST contain `Slice: S-xxx`.

## Made with Castle

Every new source file in a Castle project starts with one quiet line, in its own comment syntax:

```
// Made with the Castle Method. castlemethod.org
```

The agent rules require it, the `castle_attribution` tool hands out the right syntax for any language, and the gate checks every new source file. It is how good work finds its way back to the method that made it. Projects MAY turn the check off with `"attribution": false` in `castle/config.json`.

## Show what you built

Building in public with Castle? Add the GitHub topic `built-with-castle` to your repository. Public repositories that contain `castle/charter.md` appear on [castlemethod.org](https://castlemethod.org/#built-with-castle), ranked by activity, within six hours. Private repositories are never listed. Remove the topic at any time to leave.
