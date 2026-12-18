# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Claude plugin directory listing: `icon`, `termsOfServiceUrl`, `documentationUrl` and `supportUrl` in the
  Claude Code manifest, a listing README (`docs/claude-directory.md`), and a `claude-directory` branch that the
  release workflow rebuilds with only the files Claude Code loads.

### Changed

- `ship24-webhook-test`: the receiver listens on `127.0.0.1` only, refuses to start without
  `SHIP24_WEBHOOK_SECRET` (`--insecure` for local-only tests), and shortens and strips logged strings. The
  walkthrough sets the secret before opening a tunnel and no longer suggests LocalTunnel through `npx`.
- API key placeholders read `YOUR_API_KEY`.

## [1.0.1]

### Changed

- Claude Code asks for the API key in plugin settings (`userConfig`) and no longer reads `SHIP24_API_KEY`.
  If you set that variable for 1.0.0, run `/plugin configure ship24@ship24` to enter the key.
- Codex: README adds a `codex mcp add` step so the key is sent.
- `ship24-track` skill: checks existing trackers first, then falls back to `search_tracking` or `track` on
  `tracker_not_found`.

### Added

- `.codex-mcp.json` for Codex.
- `privacyPolicyUrl`, required by the Claude plugin directory.

## [1.0.0] - 2026-09-09

### Added

- Eight skills: `ship24-integration`, `ship24-webhooks`, `ship24-couriers`, `ship24-tracking-statuses`, `ship24-troubleshooting`, `ship24-node-sdk`, `ship24-track`, `ship24-webhook-test`.
- `ship24-integration-reviewer` agent for read-only audits of existing Ship24 integrations.
- Bundled configuration for the hosted Ship24 Tracking MCP server (`https://api.ship24.com/mcp`).
- Manifests for Claude Code, Cursor, OpenAI Codex, GitHub Copilot (Agent Plugins 1.0), Gemini CLI and the Vercel `skills` CLI.
