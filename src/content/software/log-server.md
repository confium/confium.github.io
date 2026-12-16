---
name: Transparency log server
description: "RFC 6962 append-only Merkle transparency-log HTTP server — the log.confium.org reference implementation."
install_command: "cargo install confium-log-server"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-log-server"
weight: 10
---

The reference transparency-log server: append-only RFC 6962 Merkle tree,
inclusion and consistency proofs, certificate-aware API, OTS anchoring
hooks and monitoring endpoints. The hosted `log.confium.org` endpoint is
**not yet deployed** — run the server yourself. See
[transparency mechanics](/docs/mechanics/transparency/) and
[transparency logs](/docs/transparency-logs/).
