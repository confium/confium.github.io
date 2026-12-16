---
name: Edge transparency log
description: "Pure-edge transparency log on Cloudflare Workers + D1 + Durable Objects — the log.confium.org design."
install_command: "npx wrangler deploy"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-log-edge"
weight: 12
---

The pure-edge implementation of the transparency log: a Worker front end,
per-region D1 SQLite, a Durable Object `GlobalMerger` that assigns global
sequence numbers and recomputes the Merkle root, and a Workers KV read
cache. The hosted `log.confium.org` endpoint is **not yet deployed**.
