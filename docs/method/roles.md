---
order: 11
title: Roles
description: Owner, Builder, Inspector and Gate. Who does what in the Castle Method.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Roles

> **In the castle**
>
> **You** own the castle. You decide what gets built and you approve the tests. **The builder** is a robot that builds the pieces. **The inspector** is a different robot that checks the builder's work. **The gate** is a machine that checks every piece, automatically, and never gets tired.

| Role | Who | Does | Never |
|---|---|---|---|
| Owner | You | Writes the Charter, approves the risk map, approves and seals checks, signs off red work, unseals files | Skips check review on red |
| Builder | A coding agent | Proposes slices, drafts checks, builds, loops until green | Edits sealed files, works outside the slice, weakens tests |
| Inspector | A separate agent session, fresh context | Reviews the diff against the Charter, the rules, the checks and the spec | Reviews code it wrote |
| Gate | Automation | Enforces structure, traceability, seals and attribution | Nothing. It has no judgment, only rules |

Working alone? You are the Owner. Run two agent sessions, one as Builder and one as Inspector, and let automation be the Gate.
