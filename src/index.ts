import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

// Revise AI ships no runtime code of its own: the manifest declares the remote
// MCP server, and OpenClaw signs the user in from this plugin's page in Settings.
export default definePluginEntry({
  id: "revise",
  name: "Revise AI",
  description: "Proofread and polish writing with the user's Revise AI rules.",
  register() {},
});
