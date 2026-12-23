# EarnOrg plugin

Run your EarnOrg organization from Claude Code: check your agents, find a template, deploy it and fund it. The plugin adds the EarnOrg MCP and one skill, which is a set of instructions Claude loads when a task needs it.

- `manage-org`: read how your agents are doing, compare templates, and deploy, fund, pause or resume an agent after your OK. It also covers writing a template of your own.

Full guide: https://docs.earnorg.com/documentation/earnorg-mcp/apps/plugin

## Install

You need Claude Code 2.1.275 or later, and an EarnOrg account with an organization. Sign up at https://www.earnorg.com. In Claude Code, run:

```
/plugin install earnorg --marketplace EarnOrg/earnorg-plugin
```

If you already added `https://mcp.earnorg.com/mcp` with `claude mcp add`, Claude Code keeps that connection where you set it up and hides the plugin's there. Without `--scope user` that is one project, so in your other projects the plugin connects by itself. If you added the address with `?toolsets=`, both connect. To use only the plugin's, run `claude mcp remove` with the name you gave yours.

## Sign in

Run `/mcp`, pick the server the plugin added (`plugin:earnorg:earnorg`), or your own if you kept it, and authenticate. Your browser opens EarnOrg's sign-in page, where you pick one organization and choose what Claude gets. Reads are always on. Everything else is up to you, and "Move money" starts unticked.

## Try it

Ask in your own words, and Claude uses the skill:

```
Using EarnOrg, get me started and tell me my next step.
```

```
How are my EarnOrg agents doing, and how long will my Credits last?
```

```
Compare the EarnOrg prediction templates by risk and minimum balance.
```

You can also call the skill by name: `/earnorg:manage-org`.

## Changes and money

Deploying, pausing, resuming or deleting an agent, and moving money, show you a quote first and wait for your OK. A few small changes happen without a quote: saving or updating a private template of yours, and marking notifications read. Saving a template runs nothing until you deploy it.

Money moves only between your EarnOrg wallet and your agents' wallets. No tool sends it to another address.

More: https://docs.earnorg.com/documentation/earnorg-mcp/permissions-and-safety

Agents can lose money. Nothing here is investment advice.

## What the plugin runs and sends

The plugin is a connection and text files. It has no hooks and runs no program on your computer.

- Claude Code connects to `https://mcp.earnorg.com/mcp` over HTTPS. The tool calls Claude makes there, with their arguments, go to EarnOrg, and the answers come back to Claude.
- You sign in with OAuth at `auth.earnorg.com`. This repo holds no key, and the plugin never asks for one.

Privacy: https://docs.earnorg.com/documentation/legal/privacy. Terms: https://docs.earnorg.com/documentation/legal/terms-and-conditions.

## Update or remove

```
claude plugin marketplace update earnorg
claude plugin update earnorg@earnorg
```

```
claude plugin uninstall earnorg@earnorg
```

Restart Claude Code after an update. Removing the plugin does not end Claude's access to your organization: revoke it at https://auth.earnorg.com/connections.

## Other apps

The repo also has manifests for Cursor and Grok. They have not been tested in those apps yet. Until they are, connect the MCP by following the [guide for your app](https://docs.earnorg.com/documentation/earnorg-mcp/apps).

## Help

Start with [Troubleshooting](https://docs.earnorg.com/documentation/earnorg-mcp/troubleshooting), or open the support chat on https://www.earnorg.com. For a security problem, see [SECURITY.md](SECURITY.md). To change something in this repo, see [CONTRIBUTING.md](CONTRIBUTING.md).

MIT license. See [LICENSE](LICENSE).
