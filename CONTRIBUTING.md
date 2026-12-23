# Contributing

Open an issue for a bug or an idea. Pull requests go to `develop`; `main` is what people install.

## What is where

| Path | For |
| --- | --- |
| `skills/` | The skill, shared by every client |
| `.claude-plugin/plugin.json`, `agents/claude/.mcp.json` | Claude Code |
| `.claude-plugin/marketplace.json` | Lets people install from this repo |
| `.cursor-plugin/plugin.json`, `agents/cursor/mcp.json` | Cursor |
| `.grok-plugin/plugin.json`, `agents/grok/mcp.json` | Grok |
| `assets/icon.png` | The EarnOrg icon, 512 by 512 |
| `scripts/` | Maintainer checks. The plugin never runs them. |

`agents/` holds one MCP file per client, the layout [Supabase's plugin](https://github.com/supabase-community/supabase-plugin) uses. It has no Claude subagents.

## Skill text

Don't edit `skills/` by hand. The text is written in the EarnOrg MCP's own repo, which is private, and production serves it at https://mcp.earnorg.com/skill.md. If the skill is wrong, open an issue. After an EarnOrg MCP release, maintainers run:

```
node scripts/sync-skills.mjs
```

Add `--check` to compare without writing.

## Check a change

```
node scripts/check.mjs
node scripts/sync-skills.mjs --check
claude plugin validate . --strict --profile directory
claude --plugin-dir .
```

The first command checks that the manifests, the MCP files and the changelog agree. The third runs Claude Code's validator and its plugin directory checks (Claude Code 2.1.305 or later). The last starts Claude Code with your copy loaded.

## Release

1. Raise `version` in the three `plugin.json` files and add the entry to `CHANGELOG.md`. Claude Code updates people only when the version changes.
2. Run the checks above and merge to `develop`, then to `main`.
3. Create the GitHub Release `vX.Y.Z` on the merge commit.
4. Install from GitHub in a clean Claude Code config and check that the skill loads and `/mcp` offers the sign-in.

The plugin's name is permanent: people install it as `earnorg@earnorg`, and a rename breaks their copy.
