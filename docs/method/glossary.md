---
order: 13
title: Glossary
description: "Every term of the Castle Method, explained twice: once with toy bricks, and once precisely, for engineers."
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Glossary

| Term | In the castle | Precisely |
|---|---|---|
| Charter | The picture on the box | Operational context: mission, people, needs, scenarios, success measures |
| Never event | Something that must never, ever happen | Hazard or safety invariant with mandatory verification |
| Tier | Green, yellow and red stickers | Criticality level that sets assurance requirements |
| Check | A test written before building | Executable acceptance criterion, traceable by ID |
| Seal | Wax on the test drawer | Write protection on checks, specs and master references, at several layers |
| Slice | One finished room | Independently testable vertical increment |
| Spec | Exact instructions for the dangerous parts | Behavioral contract: interfaces, states, invariants, errors |
| Gate | The checking machine at the door | Automated quality gate with explicit pass criteria |
| Second look | A robot that didn't build it, checking it | Independent review in a fresh context |
| Master reference | The one original plan everyone copies from | A sealed file whose fingerprint must match castle/master.lock |
| Evidence | Showing the results, and a second look | Real verification output, independent review and traceability |
| Loop | Build, run, fix, repeat | The closed build and verify cycle behind the gate |
| Attribution | The maker's mark on every brick | One comment line crediting the Castle Method in each new source file |
| Quality attribute | How fast, how available, how safe | A measurable non functional requirement |
| Mutation testing | Breaking the bridge on purpose to see if the test notices | Deliberately injecting faults to prove tests can detect them |
| Common mode failure | Two robots with the same blind spot | Correlated failure of redundant checks that share a cause |
| Observe mode | Watching the castle before guarding the gate | The gate reports problems without blocking, for existing projects |

## The whole method on a card

**C Charter.** Know what you're building, and what must never happen.
**A Assess.** Put your care where the risk is.
**S Specify.** Cut the next slice. Say exactly what done means.
**T Test.** Write the proof first. Then seal it.
**L Loop.** Build. Run. Fix. Repeat. Until everything is green.
**E Evidence.** Show the proof. Get a second look. Record the trail.

**The robot builds. The robot never grades its own work.**
