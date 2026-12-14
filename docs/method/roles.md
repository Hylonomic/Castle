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

## One developer

You are the Owner. Take a small status page. Write down the text it must serve, the response for a missing page and how to put the last version back. Approve those checks. Give the Builder one slice. Open a fresh session for the Inspector and give it the Charter, the checks, the diff and the actual results. If it finds a missing case, send that finding back to the Builder. Review the finished slice before you ship it.

A one-person project can still move money or delete someone's data. Give that slice the red treatment in [Assess](assess.md) and [Evidence](evidence.md).

## A team with shared interfaces

Name an Owner for each slice and an Owner for the interface the slices share. Suppose one team changes a date format and another reads it. Agree on the format and seal a check that reads an actual example. Each Builder works inside its own slice. When both changes land together on the integration branch, run the interface check again. Give the Inspector the combined revision. Record who can accept the result for release.

## A project with safety consequences

On an aerospace program, an internal meeting calendar and a change affecting flight behavior need different evidence. For the latter, link the slice to the program requirement and the hazard it addresses. Ask the program's assurance lead which verification activities, independent reviewers, records and sign-offs apply. Keep those records against the exact revision. The program's designated release authority decides whether it can ship. Castle's red tier is a signal to apply that process. See [Standards](standards.md).

## When the Builder works unattended

Give the Builder a mandate with a clear stopping point. A separate service assigns the Inspector. The Gate checks the evidence for this revision. A finding sends the slice back for another attempt. A missing required check, a broken review service or an exhausted budget stops the run.

The v1.3 runner rehearsal covered one static file. Its first review found that rollback left the route unavailable. After the rehearsal was corrected, it restored a working previous file and served the approved file again. For a different project, define its own recovery test. Keep the reviewer's credentials and release authority outside the Builder's reach. Red work still needs the Owner's sign-off.
