<!-- Made with the Castle Method. castlemethod.org -->
# S-007 proposed red specification

Apply the rule to the gate's existing staged and CI changed-file inputs. Treat repository-relative source roots and risk entries as complete paths or directory prefixes ending at a slash boundary. Accept an optional trailing slash on directory entries. For each changed source file collect all matching tiers and choose red over yellow over green. If no entry matches, report the filename and direct the Owner to castle/risk.txt. Emit the finding through the existing mode-aware error reporter.

Preserve existing red spec update and confirmation semantics. Preserve unrelated slice, seal, attribution and dependency checks. Keep the existing area inventory diagnostic as a separate advisory. Use the current Node runtime without new dependencies, network access or a repository-wide file scan.

Before enforcement on an existing project, run in observe mode against representative changes and classify uncovered source paths. Roll back by restoring the preceding approved kit revision. The red reviewer should challenge sibling coverage, prefix collisions, mode handling and order-dependent downgrades independently before accepting the suite.


The v1.3 release updates the gate, its output version, method config and risk-map labels, starter config, package metadata, MCP version, README badge and component version headers as one release slice. Existing acceptance checks that assert the current method version require explicit Owner approval when updated. Commit messages name S-007 and identify the approved test update.
