<!-- Castle Method by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
# Castle MCP server

Your agent asks *what's my next step?* This server answers, exactly.

A local Model Context Protocol server that coaches any MCP client through the Castle Method. It runs on your machine, inside your project, with zero dependencies. It reads your charter, risk map, slices and tests. It never writes files and never touches the network.

## Add it

Any client that takes a JSON MCP configuration:

```json
{
  "mcpServers": {
    "castle": {
      "command": "npx",
      "args": ["-y", "github:Hylonomic/Castle"]
    }
  }
}
```

Clients with a command line usually take the same command: `npx -y github:Hylonomic/Castle`.

If your client starts servers outside your project folder, add
`"env": { "CASTLE_PROJECT_DIR": "/path/to/your/project" }`.

## Tools

| Tool | What it does |
|---|---|
| `castle_next_step` | Names the next step for this project, and the exact action |
| `castle_status` | Charter, risk map, slices, and which checks have tests |
| `castle_run_gate` | Runs the gate and returns its full output |
| `castle_get_step` | The documentation of any step: C, A, S, T, L or E |
| `castle_get_template` | Any template from the kit |
| `castle_validate_slice` | Checks a slice card before the owner approves it |
| `castle_attribution` | The credit line for a new file, in that file's comment syntax |

Resources: every method page as `castle://method/<page>`, and every template as `castle://templates/<file>`. Prompts: the six standard prompts, from the charter interview to the second look.

Start any session with: *Use the castle tools. What is my next step?*
