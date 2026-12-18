# Ship24 Tracking

Official [Ship24](https://www.ship24.com) plugin for Claude Code. It teaches Claude the Ship24 Tracking API and
connects it to Ship24's hosted MCP server, so it can integrate shipment tracking into your code correctly and
track parcels across 2,500+ carriers.

## What you get

| Skill | Use it when |
| --- | --- |
| `ship24-integration` | Adding Ship24 to a codebase: detect the stack, pick per-shipment or per-call, webhooks or polling, implement, verify |
| `ship24-webhooks` | Building a webhook receiver: secret check, fast `2xx`, deduplication, ordering, retries, proof of delivery |
| `ship24-webhook-test` | Exercising a receiver end to end with a local zero-dependency receiver, sample trackers and webhook replay |
| `ship24-couriers` | Courier codes, auto-detection, required fields per courier, fetching and caching the courier list |
| `ship24-tracking-statuses` | Mapping `statusMilestone`, `statusCategory` and `statusCode` to business logic; sample tracking numbers |
| `ship24-troubleshooting` | Decoding HTTP statuses, error codes, rate limits, silent webhooks and MCP connection problems |
| `ship24-node-sdk` | Using the official `ship24` npm package instead of hand-written HTTP calls |
| `ship24-track` | Looking up a parcel right now through the MCP tools, with a `curl` fallback |

The `ship24-integration-reviewer` agent audits an existing integration read-only and reports findings with
severity and `file:line`.

The `ship24-tracking` MCP server (`https://api.ship24.com/mcp`) exposes the tracking endpoints your plan
includes: tracking search, trackers, tracking results, couriers and webhook replay. Calls count against your
plan's quota exactly like direct API calls.

## Setup

1. Create an API key in the [Ship24 dashboard](https://dashboard.ship24.com/integrations/api-keys). A free plan
   is available. A dedicated key for AI tools can be revoked on its own.
2. Install the plugin from the Claude plugin directory, or from Ship24's own marketplace:

   ```text
   /plugin install ship24 --marketplace ship24/ship24-ai-plugin
   ```

3. Enter the key when Claude Code asks for it, or later in `/plugin` → **Ship24 Tracking** → **Configure
   options**. Claude Code keeps it in its credential store and sends it only to `api.ship24.com`.

Skills appear as `/ship24:ship24-track`, `/ship24:ship24-integration`, and so on; `/mcp` lists the
`ship24-tracking` server.

## Try it

- "Track SHIP24_SAMPLE_DELIVERED_000 with Ship24 and summarize the delivery timeline."
- "Add Ship24 shipment tracking with webhooks to this project."
- "Which Ship24 courier code should I use for USPS, and does it need a postcode?"
- "Audit this repository's Ship24 integration."

`SHIP24_SAMPLE_<MILESTONE>_000` tracking numbers return fixed results for each status.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Every tracking call returns `401` | The key is missing, mistyped or revoked. Set it again in `/plugin` → **Ship24 Tracking** → **Configure options**, then reconnect the server in `/mcp`. |
| `search_tracking` is missing | The key's plan has no per-call subscription. Ask for `track` instead (per-shipment plan). |
| Tools did not change after a plan upgrade | The plan is detected once per session. Reconnect the server in `/mcp`. |
| Every Ship24 tool appears twice | You also added `ship24-tracking` by hand. Remove that entry with `claude mcp remove ship24-tracking`. |

The `ship24-troubleshooting` skill covers API errors, rate limits and webhooks that don't arrive.

## Privacy, security and support

- [Privacy policy](https://www.ship24.com/privacy-policy)
- [Security policy](https://github.com/ship24/ship24-ai-plugin/blob/main/SECURITY.md)
- [Issues and support](https://github.com/ship24/ship24-ai-plugin/issues)
- [MIT license](https://github.com/ship24/ship24-ai-plugin/blob/main/LICENSE)
