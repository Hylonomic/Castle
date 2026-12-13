---
order: 8
title: Standards
description: "How the Castle Method relates to established engineering practice and standards, what it borrows, and what it does not replace."
---
<!-- Castle Method documentation by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Standards

**Nothing in Castle is new on its own. What's new is the order, and who it protects you from.**

> **In the castle**
>
> People have been building safe bridges, planes and power stations for a long time. Castle borrows their best ideas and makes them small enough for one person with a robot helper. It doesn't replace the rule books for planes and power stations. It helps you follow good habits every day.

> **Precisely**
>
> Castle is a lightweight development method. It is **not** a standard, a certification, or evidence of compliance with any regulation. The mapping below shows where Castle's practices come from and where they align with established frameworks, so teams can explain it in those terms. Regulated and safety critical work MUST still follow its governing standard and its assessors.

## What Castle borrows

| Castle | Established practice | Where it comes from |
|---|---|---|
| **Charter** | Concept of operations, stakeholder needs, hazard identification | Systems engineering; ISO/IEC/IEEE 29148 (requirements engineering) |
| **Quality attributes** | Measurable non functional requirements | ISO/IEC 25010 product quality model |
| **Never events, failure modes** | Hazard and failure analysis | FMEA; STPA |
| **Assess** | Risk based assurance levels | Similar in spirit to IEC 61508 SIL, ISO 26262 ASIL and DO-178C DAL, far lighter, never equivalent |
| **Specify** | Vertical slices, executable acceptance criteria | Agile slicing; behavior driven development; design by contract |
| **Test** | Test first, acceptance tests as the oracle | ATDD; TDD; mutation testing for test adequacy |
| **Loop** | Continuous integration with quality gates | CI practice |
| **Evidence** | Independent verification and validation, traceability, decision records | IEEE 1012 (V and V); architecture decision records |
| **Measure** | Delivery and stability metrics | DORA metrics |

## Secure development

Castle supports, but does not cover, the four practice groups of the NIST Secure Software Development Framework (SP 800-218):

| SSDF group | How Castle helps | What you still need |
|---|---|---|
| Prepare the Organization (PO) | Roles, written rules, risk tiers | Security training, policy, toolchain hardening |
| Protect the Software (PS) | Sealed files, code owners, branch protection | Signed commits, build provenance, release integrity (for example SLSA) |
| Produce Well-Secured Software (PW) | Specified checks, sealed tests, gate, independent review, dependency approval | Threat modeling, static analysis, dependency and secret scanning |
| Respond to Vulnerabilities (RV) | Decision records, slices for fixes | Vulnerability intake, disclosure, patch process |

## In one sentence

Castle is how you build well every day. Your industry's standard is how you prove it to someone else. Use both.
