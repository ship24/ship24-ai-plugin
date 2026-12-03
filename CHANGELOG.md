# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.0.1]

### Changed

- Claude Code asks for the API key in plugin settings (`userConfig`).
- Codex: README adds a `codex mcp add` step so the key is sent.
- `ship24-track` skill: falls back to `search_tracking` on `tracker_not_found`.

### Added

- `.codex-mcp.json` for Codex.
- `privacyPolicyUrl`, required by the Claude plugin directory.

## [1.0.0] - 2026-09-09

### Added

- Eight skills: `ship24-integration`, `ship24-webhooks`, `ship24-couriers`, `ship24-tracking-statuses`, `ship24-troubleshooting`, `ship24-node-sdk`, `ship24-track`, `ship24-webhook-test`.
- `ship24-integration-reviewer` agent for read-only audits of existing Ship24 integrations.
- Bundled configuration for the hosted Ship24 Tracking MCP server (`https://api.ship24.com/mcp`).
- Manifests for Claude Code, Cursor, OpenAI Codex, GitHub Copilot (Agent Plugins 1.0), Gemini CLI and the Vercel `skills` CLI.
