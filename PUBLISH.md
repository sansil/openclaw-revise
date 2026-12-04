# Publish to ClawHub (do this after the public repo exists)

Nothing in this folder has been published. Do not create the GitHub repo, push, log in to ClawHub, or run a real `clawhub package publish` until Santiago confirms.

## Suggested GitHub repo

- Account: `sansil`
- Repo name: `openclaw-revise` (public)
- Intended URL: https://github.com/sansil/openclaw-revise
- ClawHub package name: `@sansil/openclaw-revise`
- Plugin runtime id: `revise`
- Display name: Revise AI

The package scope `@sansil` must match the ClawHub publish owner. Sign in to ClawHub with the GitHub user `sansil`. A package named `@revise/...` would be rejected unless there is a ClawHub owner called `revise`.

Copy the contents of this directory to the repo root (not as a subfolder), then commit. `package.json` already points `repository` at that URL. After the first commit exists, publish from that checkout so ClawHub can attach source and commit metadata.

## ClawHub login

Install the CLI (npm package `clawhub`, current docs also show `npm i -g clawhub`):

```bash
npm i -g clawhub
clawhub --help
clawhub login
clawhub whoami
```

`clawhub login` uses a device-code flow. It prints a one-time code and a verification URL. It does not open a browser or start a local callback server. Open the URL on this or another device, sign in with GitHub (`sansil`) if needed, type the code, and choose Authorize. Codes expire after 15 minutes.

Headless alternative: create a token in ClawHub Settings → API tokens, then `clawhub login --token clh_...`.

Tokens are stored in `$XDG_CONFIG_HOME/clawhub/config.json` or `~/.config/clawhub/config.json`.

There is also a web UI: sign in at [clawhub.ai](https://clawhub.ai) with GitHub, then use **Publish Plugin**. Choose the folder that contains `openclaw.plugin.json` and `package.json`, or upload a `.tgz` from `npm pack`. Pick the owner that matches the `@sansil` package scope.

## Validate and publish

From the plugin root, after `git` history exists on GitHub:

From a git checkout of `sansil/openclaw-revise`, the CLI can detect source metadata itself. From this folder (or any non-git copy), pass them explicitly:

```bash
npm run build
clawhub package validate .
clawhub package publish . --family code-plugin --dry-run \
  --source-repo sansil/openclaw-revise \
  --source-commit <full-commit-sha>
clawhub package publish . --family code-plugin \
  --source-repo sansil/openclaw-revise \
  --source-commit <full-commit-sha>
```

`--source-repo` and `--source-commit` are required for code plugins when the CLI cannot detect them from a GitHub-backed checkout. Use the real commit SHA after the repo exists. A local dry-run of this package (ClawHub CLI v0.27.0, no login) resolved name `@sansil/openclaw-revise`, display name `Revise AI`, family `code-plugin`, version `1.0.0`, 7 files, 11216 bytes.

Or pack first and upload the exact tarball:

```bash
npm pack
clawhub package publish ./sansil-openclaw-revise-1.0.0.tgz --family code-plugin --dry-run
clawhub package publish ./sansil-openclaw-revise-1.0.0.tgz --family code-plugin --wait
```

New releases stay hidden from search, install, and download until ClawHub's automated security checks finish. If validation fails, nothing is published.

Users then install with:

```bash
openclaw plugins install @sansil/openclaw-revise
```

On OpenClaw 2026.10.4 or older: `openclaw plugins install clawhub:@sansil/openclaw-revise`.

## What not to do

- Do not use `clawhub-admin managed-mcp`. That path is for OpenClaw organization administrators publishing official company MCP wrappers.
- Do not invent a Client ID Metadata Document URL. This plugin uses MCP OAuth with Dynamic Client Registration, which OpenClaw does by default when `oauth.clientMetadataUrl` is omitted.
- Do not pay for listing, and do not publish under a scope you do not own.
