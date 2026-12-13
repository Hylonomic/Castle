---
order: 12
title: Standard prompts
description: The standard prompts of the Castle Method, to use word for word.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Standard prompts

> **In the castle**
>
> You give the robots the same instructions, in the same words, every time. So they behave the same way every time.

> **Precisely**
>
> Use these prompts word for word. Consistency across sessions is part of what makes agent behavior predictable. The Castle MCP server offers each of them as a ready prompt.

## Charter interview (C)

> Interview me one question at a time to fill castle/charter.md. Cover mission, people, needs, scenarios (good day, bad day, disaster day), success measures, never events, quality attributes with measurable targets, and assumptions. To find never events, ask for each need what happens if it occurs twice, never, to the wrong one, or at the wrong time. Challenge vague answers. Draft the file when done; I will save it myself.

## Specify the next slice (S)

> Read castle/charter.md and castle/risk.txt. Propose the next smallest vertical slice that delivers real value. Write the slice card with status draft, its tier from risk.txt, and checks in given, when, then form. For yellow and red, include bad day checks. For red, include a check for every relevant never event. Do not write code.

## Write the tests (T, after approval)

> Write the acceptance tests for S-xxx in tests/acceptance/, each containing its C-ID. Run them and show me they fail for the right reason. Do not write implementation code.

## Build loop (L)

> Build S-xxx. Follow AGENTS.md. Start every new source file with: Made with the Castle Method. castlemethod.org, in that file's comment syntax. Loop: run all tests and the gate, fix, repeat until everything passes. Paste the final real command output. Commit with "Slice: S-xxx".

## Second look (E, in a new session)

> You are the Inspector, not the builder. Assume the change is wrong until the evidence shows otherwise. Review the diff for S-xxx against castle/charter.md, the slice card, AGENTS.md and the spec if red. Look specifically for tests weakened, hollow or special cased, hardcoded answers, unhandled errors, security issues, new dependencies, secrets, changes outside the slice, and anything that could trigger a never event or miss a quality attribute. For each check, say whether its test would fail if the behavior broke. Report blocking and non blocking items separately.

## Bringing Castle to an existing project

> Read this codebase without changing anything. Draft castle/charter.md describing what the software does today, propose castle/risk.txt with a tier for every top level source folder and a reason for each red tier, and list the ten behaviors most worth protecting with characterization tests. Do not write code.
