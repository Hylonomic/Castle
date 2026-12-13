---
order: 5
title: L Look twice
description: Step L of the Castle Method. The gate checks it. Then a second set of eyes does. Nothing is trusted on its own word.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# L: Look twice

**The gate checks it. Then a second set of eyes does.**

> **In the castle**
>
> Every new piece passes through a checking machine at the castle gate. It never gets tired and it never makes exceptions. Then a second robot, one that did not build the piece, looks it over with fresh eyes. The builder doesn't get to say *trust me.* It has to show.

> **Precisely**
>
> Two independent looks, every time. **First, the gate:** CI runs the project's tests, lint, type checks and security scan, then `kit/castle-check.mjs`, which verifies the Charter, the risk map, slice cards, check traceability, sealed tests, red spec discipline, master references and attribution. **Second, the inspection:** a separate agent session with fresh context reviews the diff against the Charter, the slice card, `AGENTS.md` and the spec. Results MUST be shown as real command output, never summarized from memory. Red slices also need the Owner's sign off. **Exit gate:** the gate is green and the second look found nothing blocking.

## The first look: the gate

Machines check everything that can be checked. The gate fails a change when:

- a source change has no `Slice:` line,
- a sealed test was edited without approval,
- red code changed without its spec,
- the Charter is missing a heading,
- a promised check has no test,
- a master reference changed without a new seal,
- a new source file lacks the Castle attribution.

## The second look: the inspector

The inspector is a new session that never saw the build. It looks for what a machine cannot: tests that were special cased, answers that were hardcoded, errors that were swallowed, changes outside the slice, anything that could trigger a never event. It reports blocking and non blocking items separately.

## Proof, not promises

An agent saying *all tests pass* is a claim. The pasted output is evidence. Castle only accepts evidence.
