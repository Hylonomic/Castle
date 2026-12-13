---
order: 4
title: T Thin slices
description: Step T of the Castle Method. One finished piece at a time, small enough to review and real enough to use.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# T: Thin slices

**One finished piece at a time.**

> **In the castle**
>
> You don't build every wall halfway. You build one room, completely: walls, door, roof, lights. Then you play in it. Then the next room. If something goes wrong, it went wrong in one small room, and you know exactly where.

> **Precisely**
>
> Work proceeds in vertical slices: thin, end to end increments that deliver observable value and are independently testable. The Builder works on exactly one approved slice at a time. A slice SHOULD stay under about 400 changed lines. Larger work MUST be split. Every commit MUST carry `Slice: S-xxx`. The Builder loops until every check and gate passes. **Exit gate:** all checks pass, the gate is green.

## Why thin

Small changes are reviewable. Large ones are trusted on faith. An agent can produce three thousand lines before lunch. Nobody can read them by dinner. Slices keep every change inside what a human can actually verify.

## The rhythm

1. Pick the next approved slice.
2. Build until every check passes.
3. Run the gate. Paste the real output.
4. Get the second look.
5. Commit with `Slice: S-xxx`. Mark it done.
6. Next.

## Vertical, not horizontal

Not "all the database code", then "all the screens". One feature, top to bottom, that someone can use. The first slice is often a walking skeleton: the thinnest possible path through the whole system, proving every layer connects.
