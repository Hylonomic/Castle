# Changelog

## Castle 1.3 (in development)

- The gate reports the exact changed source path that has no risk tier. Enforce mode blocks the change. Observe mode reports it. If classifications overlap, the highest tier applies.
- Roles now walks through a solo slice, an interface shared by two teams, and the decisions that stay with a safety-critical program.
- The unattended runner rehearsal demonstrated review, correction and recovery for a static artifact. Other targets need their own qualification evidence and release authority.

## Castle 1.2 (2026-12-13)
Fewer false alarms. More real proof.

- A version bump in package.json, composer.json or their lockfiles no longer needs dependency
  approval. Adding, removing or changing a package still does.
- A red slice marked done must carry a `Fault proof:` line showing its tests catch real faults.
- The gate warns on any acceptance test that names a check but contains no assertion.
- The gate now runs on every push to the default branch too, so a change that bypassed review
  leaves a failed check on record.
- This repository's own red slices are proven: 22 of 22 deliberate faults caught
  (castle/records/D-001-fault-proof.md).

## Castle 1.1 (2026-12-13)
Built to withstand scrutiny.

- The gate now rejects dependency changes without `Approved-Dependency:`, because packages are
  code nobody on the team has read.
- The gate lists every approval claimed in commit text as a warning, because commit text is a
  record, not authority. A code owner must confirm it.
- The Charter gains two recommended sections, Quality attributes and Assumptions. The gate warns
  while they are missing.
- Charter: four questions for finding never events. Assess: risk beyond folders. Specify: failure
  modes for red slices. Test: proof that tests catch faults, and an open process for fixing a
  wrong sealed test. Loop: dependency and secret rules. Evidence: reviewer independence scaled
  by tier, and release evidence for red.
- New pages: Measure, Standards and Limits.

## Castle 1.0 (2026-12-13)
Castle is the first release of the method under its new name, by Median. Six steps, one rule:
the robot builds, and the robot never grades its own work.

- Six steps, one for each letter: Charter, Assess, Specify, Test, Loop, Evidence.
- New home: https://castlemethod.org
- The maker's mark. Every new source file in a Castle project starts with
  `Made with the Castle Method. castlemethod.org`. The gate checks it, and the MCP tool
  `castle_attribution` returns the right comment syntax for any language.
- Works with any agent. No file or setting is tied to a specific agent product.
- Local MCP server: `npx -y github:Hylonomic/Castle`.
- Showcase topic: `built-with-castle`.
- Copyright (c) 2026 Median E. Al Rawashdah. MIT License.
