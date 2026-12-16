---
name: Verification server
description: "HTTP service for verifying threshold signatures and transparency proofs."
install_command: "cargo install confium-verify-server"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-verify-server"
weight: 19
---

A small HTTP service around the `confium-verify` facade: verify threshold
signatures and transparency proofs over HTTP. See
[verification mechanics](/docs/mechanics/verification/).
