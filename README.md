<!-- The Castle Method by Median. castlemethod.org. Copyright (c) 2026 Median E. Al Rawashdah. MIT License. -->
<p align="center">
  <a href="https://castlemethod.org"><img src="assets/castle.svg" width="112" height="112" alt="Castle Method"></a>
</p>

<h1 align="center">The Castle Method</h1>

<p align="center">
  <strong>Build with AI agents. Ship what you meant.</strong><br>
  Six steps. One rule. The robot builds. The robot never grades its own work.
</p>

<p align="center">
  <a href="https://castlemethod.org"><img alt="Website" src="https://img.shields.io/badge/castlemethod.org-f5b942?style=for-the-badge&labelColor=0b0b0d"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-f5f5f7?style=for-the-badge&labelColor=0b0b0d"></a>
  <a href="https://github.com/Hylonomic/Castle/releases/tag/v1.3.0"><img alt="Castle v1.3" src="https://img.shields.io/badge/Castle-v1.3-f5b942?style=for-the-badge&labelColor=0b0b0d"></a>
  <a href="mcp/README.md"><img alt="MCP server" src="https://img.shields.io/badge/MCP-ready-8ab4ff?style=for-the-badge&labelColor=0b0b0d"></a>
</p>

<br>

AI agents write code faster than anyone can read it. So building is no longer the hard part. Knowing it's right is. I'm Median, and I created Castle to make the right thing the easy thing, and the wrong thing impossible to miss. It works with any agent, any language and any host. Everything lives in your repository.

## Six steps. Six letters.

| | | |
|:-:|---|---|
| **C** | **[Charter](docs/method/charter.md)** | Know what you're building, and what must never happen. |
| **A** | **[Assess](docs/method/assess.md)** | Put your care where the risk is. |
| **S** | **[Specify](docs/method/specify.md)** | Cut the next slice. Say exactly what done means. |
| **T** | **[Test](docs/method/test.md)** | Write the proof first. Then seal it. |
| **L** | **[Loop](docs/method/loop.md)** | Build. Run. Fix. Repeat. Until everything is green. |
| **E** | **[Evidence](docs/method/evidence.md)** | Show the proof. Get a second look. Record the trail. |

Every page explains each step twice: once with toy bricks, simple enough for a ten year old, and once precisely, strict enough for a systems architect. Start with **[the method in one page](docs/method/README.md)**.

## What you get

- **The gate.** `kit/castle-check.mjs` fails any change that skips the method: untraced code, weakened tests, red code without its spec, a broken seal.
- **The seal guard.** `kit/protect-paths.mjs` stops an agent from editing sealed checks, specs and rules, before the edit happens.
- **Observe mode.** Bring Castle to an existing project without blocking anyone on day one.
- **An MCP server.** Your agent asks *what's my next step?* and gets an exact answer. Zero dependencies. Runs locally.
- **The maker's mark.** Every new source file carries one quiet line: `Made with the Castle Method. castlemethod.org`.

## Start

**New project.** Answer a few questions at [castlemethod.org/start](https://castlemethod.org/start/). You get every file, ready to commit.

**Existing project.** Start in observe mode: [castlemethod.org/adopt](https://castlemethod.org/adopt/).

**From your agent.** Add the MCP server to any client that supports MCP:

```json
{
  "mcpServers": {
    "castle": { "command": "npx", "args": ["-y", "github:Hylonomic/Castle"] }
  }
}
```

Then ask: *Use the castle tools. What is my next step?*

## Inside

```
docs/method/   the method, step by step
kit/           the gate, the seal guard, the master seal, and every template
mcp/           the Castle MCP server
castle/        this repository's own charter, risk map, slices and seals
tests/         the acceptance checks that prove the kit works
```

```
npm test                    # prove the kit works
node kit/castle-check.mjs   # run the gate on this repository
```

## Built with Castle

Add the topic `built-with-castle` to your public repository. It appears on [castlemethod.org](https://castlemethod.org/#built-with-castle), ranked by activity.

## License

MIT. Free to use, change and share. Keep the copyright notice, and credit the method as *The Castle Method by Median (castlemethod.org)*. See [NOTICE](NOTICE.md).

<br>

<p align="center">
  Made by Median &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/median">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/Medianitto">GitHub</a> &nbsp;·&nbsp;
  <a href="https://x.com/merdianitto">X</a>
</p>

<p align="center"><sub>Copyright © 2026 Median E. Al Rawashdah. Sponsored by <a href="https://hylonomic.com">Hylonomic</a>.</sub></p>
