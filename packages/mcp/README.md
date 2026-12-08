# @jk-board/mcp

An [MCP](https://modelcontextprotocol.io) server that gives AI assistants accurate knowledge of [jk-board](https://jk-board.unoforge.com): every component, block and theme, their documentation with the examples as code, their source, and the exact install command.

The data is bundled: the server works offline and matches the jk-board version it ships with.

## Setup

```bash
claude mcp add jk-board -- npx -y @jk-board/mcp
```

Other clients (Cursor, VS Code, Codex, Gemini CLI): see [Working with AI](https://jk-board.unoforge.com/docs/ai).

## Tools

| Tool | Returns |
| --- | --- |
| `search` | Components, blocks, themes and docs pages matching a keyword. |
| `list_components` | Every component, optionally one documentation group. |
| `list_blocks` | Every block, optionally one category. |
| `list_themes` | The color themes and the `base` item. |
| `get_component` | Documentation with examples as code, install command, dependencies. |
| `get_source` | The exact files the shadcn CLI installs. |
| `get_docs` | A documentation page as Markdown. |

## Build

```bash
bun run --cwd free/apps/preview registry:build   # the registry the data comes from
bun run --cwd free/packages/mcp build            # dist/data.json + dist/index.js
```
