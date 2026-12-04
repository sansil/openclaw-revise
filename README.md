# Revise AI for OpenClaw

Revise AI proofreads and polishes writing with your own rules and shows exactly what changed.

This is a native OpenClaw plugin. It declares Revise's remote MCP server (`https://www.app.revise.net/api/mcp`, Streamable HTTP, OAuth) and ships a `revise` skill. It runs no code of its own. You sign in with your Revise account. There are no API keys to create or manage.

Product docs: [revise.net/mcp](https://www.revise.net/mcp)

## Install

```bash
openclaw plugins install @sansil/openclaw-revise
```

On OpenClaw 2026.10.4 or older, use `clawhub:@sansil/openclaw-revise`. The install works while the Gateway is running; no restart is needed.

If `plugins.allow` is set, add `revise` to that list, or run:

```bash
openclaw plugins enable revise
```

## Sign in

You need a Revise account. The free plan works.

Open the OpenClaw Control UI, go to **Settings > Plugins > Revise AI**, and under **Accounts** choose **Connect** (or **Sign in**). Sign in with your Revise account in the browser and allow access. The page then shows **Connected**.

You can also sign in from a terminal while the Gateway is running:

```bash
openclaw mcp login revise
```

Or, in a direct chat with the agent, ask it to connect Revise and follow the sign-in button.

Never paste a Revise password or an API key into chat. Revise does not use API keys for this connection.

OpenClaw registers its own OAuth client with Revise through Dynamic Client Registration (DCR) and PKCE (S256). The first sign-in page may show an unverified or self-registered client name. Allow it only when you just started the sign-in yourself from OpenClaw.

## Use it

Ask your agent something like:

- "Proofread this passage with Revise and tell me what changed."
- "List my Revise rules and apply the one for my series style to this scene."
- "Run Revise's Naturalize rule on this passage at low strength, so it still sounds like me."
- "Save this draft to Revise as 'Chapter 12' and give me the link."

Your assistant picks the right tool from what you ask. You do not need to remember the tool names:

| Tool | What it does |
| --- | --- |
| `revise_text` | Applies one of your rules to up to 20,000 characters at a time. You can choose how strongly to apply it (low, medium, or high) and set the language, or let Revise detect it. With no rule specified, it uses Proofread. |
| `list_rules` | Shows the rules in your Revise account, from built-in ones like Proofread, Grammar Check, Naturalize, and Academize to the custom rules you wrote yourself. |
| `explain_change` | Tells you why Revise changed a specific word or phrase. |
| `save_to_revise` | Saves the text as a new document in your workspace and returns a link to keep editing there. This is the only tool that writes to your account. Revising text returns suggestions and does not edit existing documents. |

Revising text through MCP uses the same word pool as the Revise web app. The free plan includes 2,000 words per month and does not require a card. Pro is $16/month, or $8/month when billed yearly ($96/year). Ultra is $32/month, or $192/year.

## If you already added the server with the CLI

`openclaw mcp set` or `openclaw mcp add` can create an `mcp.servers.revise` entry. That entry overrides this plugin's `revise` server, so keep only one. To move to the plugin:

1. Stop the Gateway first: `openclaw gateway stop`, or Ctrl+C if it runs in the foreground. `openclaw mcp unset` refuses to run while the Gateway is up.
2. `openclaw mcp unset revise`
3. Start the Gateway again, then sign in from the plugin page as above.

## Support

- Docs: [https://www.revise.net/mcp](https://www.revise.net/mcp)
- Terms: [https://www.revise.net/terms-of-service](https://www.revise.net/terms-of-service)
- Support: [contact@revise.net](mailto:contact@revise.net)

## Build and publish

This package is meant to be published from a public GitHub checkout, after the repo exists, with the ClawHub account that signs in as GitHub user `sansil`. See [PUBLISH.md](./PUBLISH.md).

```bash
npm run build
clawhub package validate .
clawhub package publish . --family code-plugin --dry-run
clawhub package publish . --family code-plugin
```
