---
order: 1
title: C Charter
description: Step C of the Castle Method. Know what you're building, and what must never happen.
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# C: Charter

**Know what you're building, and what must never happen.**

> **In the castle**
>
> Before a single brick, you draw the picture on the box. Who lives in this castle? What do they need? What does a good day look like, and a bad one, and a disaster? And one more list, the most important one: the things that must never happen. *The drawbridge never falls.* Now the robot knows what it is building, and what it must protect.

> **Precisely**
>
> The Owner writes `castle/charter.md`, a compressed operational analysis. It MUST contain the headings **Mission**, **People**, **Needs**, **Scenarios**, **Success measures** and **Never events**. Needs carry N-IDs and never events carry X-IDs. No implementation MAY begin until the Charter is complete. The gate fails while any required heading is missing. **Exit gate:** a complete Charter, saved by the Owner.

## Why it comes first

An agent will build whatever you describe, beautifully, including the wrong thing. Ten minutes of clear intent saves days of confident, polished mistakes. The Charter is the one page every later step traces back to.

## What a great Charter looks like

```
## Mission
Let a small clinic book appointments without phone calls.

## People
Patients, front desk staff, one doctor.

## Needs
N-001 A patient books a free slot in under a minute.
N-002 Staff see the day at a glance.

## Scenarios
Good day: twenty bookings, no conflicts.
Bad day: the doctor cancels an afternoon; every patient is told.
Disaster day: the server is down at 8 am.

## Success measures
Phone calls for booking fall by half in a month.

## Never events
X-001 Two patients are never booked into the same slot.
X-002 A patient never sees another patient's details.
```

## Write it in ten minutes

Ask your agent to interview you, one question at a time. Use the prompt in [Standard prompts](prompts.md). The agent drafts. **You** save the file, because the agent is never allowed to edit it.

## Never events are the point

Everything else can be negotiated. Never events cannot. Each one becomes a check, sealed before any code exists, in every slice that touches it.
