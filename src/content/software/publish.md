---
name: Registry publish tool
description: "Author tool (confium-publish) for signing and publishing plugins to the registry."
install_command: "cargo install confium-publish"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-publish"
weight: 16
---

`confium-publish` builds a publisher-signed manifest for a plugin and
publishes it to the static-site registry (the trust-root and publisher
model is described on the [plugins page](/plugins/)).
