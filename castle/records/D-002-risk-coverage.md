# S-007 risk coverage and verification

Use complete directory boundaries when matching a source path. The highest matching tier governs. Preserve observe mode for projects classifying an existing tree. Read Git path lists with NUL delimiters so quoting cannot change their spelling.

The approved baseline failed C-028, C-029 and C-030. C-031 and C-032 passed as compatibility checks. In isolated copies of the updated gate, the following single faults each caused the corresponding sealed test to fail with an assertion error and exit 1.

| Check | Injected fault |
|---|---|
| C-028 | Report an uncovered source file as an advisory in enforce mode. |
| C-029 | Drop the filename from the diagnostic. |
| C-030 | Match a directory by plain string prefix. |
| C-031 | Discard red entries when checking spec requirements. |
| C-032 | Report even covered source files as missing a tier. |

Final local acceptance run:
ℹ tests 32
ℹ suites 0
ℹ pass 32
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 50263.3025
