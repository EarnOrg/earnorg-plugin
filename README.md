# EarnOrg plugin

Run your EarnOrg organization from Claude Code: check your agents, find a template, deploy it and fund it. The plugin adds the EarnOrg MCP (`https://mcp.earnorg.com/mcp`) and one skill:

- `manage-org`: read how your agents are doing, compare templates, and deploy, fund, pause or resume an agent after your OK. It also covers writing a template of your own.

## Install in Claude Code

Claude Code 2.1.275 or later:

```
/plugin install earnorg --marketplace EarnOrg/earnorg-plugin
```

If you already added `https://mcp.earnorg.com/mcp` with `claude mcp add`, Claude Code keeps that connection where you set it up and hides the plugin's there. Without `--scope user` that is one project, so in your other projects the plugin connects by itself. If you added the address with `?toolsets=`, both connect. To use only the plugin's, run `claude mcp remove` with the name you gave yours.

## Sign in

You need an EarnOrg account and an organization. Sign up at https://www.earnorg.com.

Run `/mcp`, pick the server the plugin added (`plugin:earnorg:earnorg`), or your own if you kept it, and authenticate. Your browser opens EarnOrg's sign-in page, where you pick one organization and choose what Claude gets. Reads are always on. Everything else is up to you, and "Move money" starts unticked.

Deploying, pausing or deleting an agent, and moving money, show you a quote first. Nothing changes until you confirm. Money moves only between your EarnOrg wallet and your agents' wallets.

More: https://docs.earnorg.com/documentation/earnorg-mcp/permissions-and-safety

## Layout

| Path | For |
| --- | --- |
| `skills/` | The skill, shared by every client. A real file, the same text the EarnOrg MCP serves. |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `agents/claude/.mcp.json` | Claude Code. `marketplace.json` lets people add this repo directly. |
| `.cursor-plugin/plugin.json`, `agents/cursor/mcp.json` | Cursor. Not tested in Cursor yet. |
| `.grok-plugin/plugin.json`, `agents/grok/mcp.json` | Grok. Not tested in Grok yet, and xAI publishes no spec for this manifest. |
| `assets/icon.png` | The EarnOrg icon, 512 by 512. |
| `scripts/sync-skills.mjs` | Copies the served skill into `skills/`. |

## Updating the skill

The skill text is written in the EarnOrg MCP's own repo, and production serves it at https://mcp.earnorg.com/skill.md. Never edit `skills/` by hand. After an EarnOrg MCP release, run:

```
node scripts/sync-skills.mjs
```

If the file changed, raise `version` in the three `plugin.json` files. Claude Code only updates people who installed the plugin when the version changes. `node scripts/sync-skills.mjs --check` exits with an error when the copy is out of date.

## License

MIT. See [LICENSE](LICENSE).
