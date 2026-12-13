---
order: 5
title: L Loop
description: Step L of the Castle Method. Build inside the slice, run everything, fix, repeat, until every check and the gate pass.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# L: Loop

**Build. Run. Fix. Repeat. Until everything is green.**

> **In the castle**
>
> Now the robot builds the drawbridge. It sends the knights across. A plank cracks. It fixes the plank. Sends them again. Again. It keeps going, inside that one room only, until every knight crosses and the checking machine at the gate says yes. Then, and only then, the room is finished.

> **Precisely**
>
> The Builder implements the approved slice and loops: run the full test suite, lint, type checks, security scan and `node kit/castle-check.mjs`, fix, repeat, until everything passes. Work MUST stay inside the slice. Every commit MUST carry `Slice: S-xxx`. Every new source file MUST start with the Castle attribution line. If the loop reveals that the Charter, the risk map or a spec is wrong, the Builder MUST stop and propose the change; plans change before code does. **Exit gate:** every check passes and the gate is green.

## The gate

The gate fails a change when:

- a source change has no `Slice:` line,
- a sealed test was edited without approval,
- red code changed without its spec,
- the Charter is missing a heading,
- a promised check has no test,
- a master reference changed without a new seal,
- a new source file lacks the Castle attribution.

## Fast loops, small slices

Agents are at their best in a tight loop with a clear target. The checks are the target. The gate is the referee. The slice is the boundary. Inside those three, the agent can go as fast as it likes.

## When the plan is wrong

Building teaches you things. When it does, fix the plan first: update the Charter, the risk map or the spec, then the code. The next session reads the plan, so the plan must never lie.
