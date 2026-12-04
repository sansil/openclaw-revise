---
name: revise
description: Use Revise AI to proofread or polish writing with the user's own rules, explain a specific change, or save a draft as a new Revise document. Use when the user asks to proofread, polish, apply a Revise rule, list their writing rules, or keep editing in Revise.
---

# Use Revise AI

Revise AI applies the user's saved writing rules and shows exactly what changed. Its tools come from the `revise` MCP server. If those tools are missing or fail with an authorization error, ask the user to sign in once: OpenClaw Settings > Plugins > Revise AI > Accounts > Connect (or run `openclaw mcp login revise` while the Gateway is running). Never ask for passwords or API keys in chat. There are no API keys for this connection.

Product docs: https://www.revise.net/mcp

## Pick the right tool

- **`revise_text`:** Applies one of the user's rules to up to 20,000 characters at a time. Optional strength is low, medium, or high. The language can be set, or Revise can detect it. With no rule specified, it uses Proofread. Built-in rules include Proofread, Grammar Check, Naturalize, and Academize; the user may also have custom rules. Prefer this when the user wants a proofread, a polish, or a named rule applied.
- **`list_rules`:** Lists the rules in the user's Revise account, including built-in and custom rules. Use this when the user asks what rules they have, or before choosing a custom or series-style rule.
- **`explain_change`:** Explains why Revise changed a specific word or phrase. Use this when the user asks why a correction was made.
- **`save_to_revise`:** Saves the text as a new document in the user's Revise workspace and returns a link to keep editing there. This is the only tool that writes to the user's account. Revising text returns suggestions and does not edit existing documents. Only use this when the user asks to save or continue in Revise.

## Working with the user

- Paste or include the passage they want revised. Mention Revise when you call these tools so the work goes through their rules, not a generic rewrite.
- Report what changed. Do not replace their text silently and do not claim the result is undetectable or guaranteed to pass any detector.
- Do not invent usage statistics. Word use through MCP comes out of the same monthly word pool as the Revise web app (free plan: 2,000 words per month, no card required).
- If they want to keep working on a longer draft, offer to save it with `save_to_revise` and give them the link.
