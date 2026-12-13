<!-- Made with the Castle Method by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Charter: The Castle Method

## Mission
Give anyone building with AI agents a method and a toolkit that turn fast agent output into software that provably matches their intent.

## People
Developers and vibe coders who build with agents want speed without surprises. Architects want traceability and rigor that scales with risk. Median, the creator, wants the method to stay correctly credited and trustworthy.

## Needs
N-001: A gate that fails untraced, untested or unapproved changes.
N-002: A seal guard that stops agents from editing sealed checks and master references.
N-003: Documentation that explains the method to a ten year old and an architect alike.
N-004: Templates that give any project every file the method needs.
N-005: A path for existing projects to adopt the method without a rewrite.
N-006: An MCP server that coaches agents through the method.
N-007: Every project built with the method credits it in its source, automatically.

## Scenarios
Good day: a developer runs the wizard, commits the files, and their agent builds slice by slice behind a green gate.
Bad day: an agent tries to weaken a test; the seal guard blocks it and the gate would fail it.
Disaster day: someone tampers with the gate, the license or the notice; the seal and CODEOWNERS stop the change from merging.

## Success measures
All acceptance checks pass on every change. A new project goes from templates to first green slice in under an hour.

## Never events
X-001: The gate never passes a source change that names no slice.
X-002: The gate never passes an edit to a sealed acceptance test without owner approval.
X-003: A sealed master reference never changes without the owner resealing it.
X-004: The credit to Median and the copyright notice of Median E. Al Rawashdah never disappear from the kit or the docs.

## Constraints
Public repository on GitHub, MIT License. No network access in the kit. No project data stored anywhere but the project itself. No dependence on any specific agent product.

## Out of scope
The website at castlemethod.org, which is maintained separately and consumes this repository.

## Quality attributes
The gate finishes in under 5 seconds on a repository of 10,000 files.
The kit and the MCP server have zero runtime dependencies.
Every gate message says why it fired.

## Assumptions
Projects use git and a CI system that can run Node.js 22 or newer.
The owner reviews acceptance checks; the method is not a substitute for that review.
