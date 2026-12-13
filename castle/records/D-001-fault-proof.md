<!-- Made with the Castle Method by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
ID: D-001
Date: 2026-12-13
Decision: Prove every check in a red slice can fail, by deliberate fault injection.
Because: A sealed test protects us only if it catches the fault it names. Traceability alone is not verification.
Rejected: A mutation testing tool. It would add a dependency to a kit that promises none; targeted faults give the same proof for these checks.
Revisit if: The kit grows past what targeted faults can cover by hand.

Method: for each check, one deliberate fault is written into the code it protects, the full suite runs, and the file is restored.
Reproduce: python3 castle/records/D-001-fault-proof.py

Result: 22 of 22 faults caught, each by its own check.

| Check | Fault injected into | Caught |
|---|---|---|
| C-001 | kit/castle-check.mjs | yes |
| C-002 | kit/castle-check.mjs | yes |
| C-003 | kit/castle-check.mjs | yes |
| C-004 | kit/castle-check.mjs | yes |
| C-005 | kit/castle-check.mjs | yes |
| C-006 | kit/castle-check.mjs | yes |
| C-007 | kit/castle-check.mjs | yes |
| C-008 | kit/castle-check.mjs | yes |
| C-009 | kit/protect-paths.mjs | yes |
| C-010 | LICENSE | yes |
| C-011 | docs/method/glossary.md | yes |
| C-017 | kit/castle-check.mjs | yes |
| C-018 | kit/castle-check.mjs | yes |
| C-019 | kit/templates/record.md | yes |
| C-020 | docs/method/glossary.md | yes |
| C-021 | mcp/server.mjs | yes |
| C-022 | kit/castle-check.mjs | yes |
| C-023 | kit/castle-check.mjs | yes |
| C-024 | kit/castle-check.mjs | yes |
| C-025 | kit/castle-check.mjs | yes |
| C-026 | kit/castle-check.mjs | yes |
| C-027 | kit/castle-check.mjs | yes |

Found along the way: the C-021 test left its server running when an assertion failed, which hung the suite instead of failing it. Fixed with try and finally, approved as a test change.
