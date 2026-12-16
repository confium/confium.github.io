---
name: Signing daemon
description: "Distributed threshold signing daemon (confium-signerd) — connects to a coordinator and answers signing requests."
install_command: "brew install confium/confium/confium-signerd"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-signerd"
weight: 14
---

`confium-signerd` holds a party's share and answers signing requests from
the coordinator. Install it through the Homebrew tap or build it from the
workspace (`cargo install --git https://github.com/confium/confium confium-signerd`).
See [services mechanics](/docs/mechanics/services/).
