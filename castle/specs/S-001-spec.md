<!-- Made with the Castle Method by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Spec for S-001 (red tier): the gate and the seal guard

Interfaces: kit/castle-check.mjs reads castle/ files, git diff and commit messages; exits 0 to pass and 1 to fail.
kit/protect-paths.mjs reads one pending edit as JSON on standard input; exits 0 to allow and 2 to block.
States: enforce mode bounces on any error; observe mode reports errors as warnings and exits 0.
Invariants: every message states why it fired; every run prints the attribution; no network access.
Errors: unreadable config, missing files and git failures are reported as errors with an explanation.
Examples table: see tests/acceptance/gate.test.mjs, checks C-001 to C-009.
Rollback: revert the kit change; the previous kit version is restored with the repository history.
