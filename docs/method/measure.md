---
order: 7
title: Measure
description: "How to know the Castle Method is working in your project: six numbers, where they come from, and what to change when they move."
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Measure

**A method you can't measure is a belief. Measure it.**

> **In the castle**
>
> Every week you count a few things. How many bad bricks did the gate stop? How many times did the robot try to touch a sealed test? Did anything break after the room was finished? If the numbers get worse, you change how you build, not just what you build.

> **Precisely**
>
> Teams using Castle SHOULD track the six measures below, per tier, and review them at a fixed cadence. Most come straight from the gate output, the repository history and your incident log. The goal is not a score. It is evidence about where the method is working and where your tiers, checks or reviews need to change.

## Six numbers

| Measure | What it tells you | Where it comes from |
|---|---|---|
| **Escaped defects, per tier** | Failures found after merge. The one that matters most. | Incidents and bug reports, linked to the slice that caused them |
| **Gate stops** | How often the gate caught something a person would have missed | Gate failures in CI |
| **Seal attempts** | How often an agent tried to edit sealed files | Seal guard blocks and gate errors |
| **Second look findings** | How often review found a blocking problem the gate didn't | Review reports |
| **Fault proof rate** | The share of red checks proven to catch a deliberate fault | Mutation testing output, slice evidence |
| **Change failure rate** | The share of releases that need a fix, rollback or hotfix | Deploy history. One of the DORA delivery metrics |

## Reading them

- **Escaped defects in green areas?** Something is mis-tiered. Tier it up.
- **Many seal attempts?** Your agent rules or prompts are unclear, or the tests are genuinely wrong. Read the attempts.
- **Second look finds what the gate doesn't, often?** Turn the pattern into an automated check.
- **Zero findings for weeks?** Either the work is excellent, or the review stopped looking. Spot check it.
- **Change failure rate rising with speed?** Slices are getting too big. Make them thinner.

## Keep it honest

Count what happened, not what was intended. Publish the numbers to the team, including the bad weeks. A method earns trust the same way code does: with evidence.
