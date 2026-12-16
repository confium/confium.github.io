---
name: Plugin registry client
description: "Client for the Confium static-site plugin catalog — publisher-signed manifests and trust roots."
install_command: "cargo add confium-registry"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-registry"
weight: 15
---

The registry client fetches and verifies plugin manifests against the
published trust roots, then installs the plugin the CLI selects. The
hosted `registry.confium.org` endpoint is **not yet deployed** — the
catalog source lives in `sites/registry/`.
