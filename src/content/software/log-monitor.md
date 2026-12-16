---
name: Log monitor
description: "Independent monitor for Confium transparency logs — detects fork attempts, bad proofs and tree-size regression."
install_command: "cargo install confium-log-monitor"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-log-monitor"
weight: 11
---

A third-party monitor that watches published tree heads and logs and
flags fork attempts (two heads at one size), invalid inclusion or
consistency proofs, and tree-size regression. See
[transparency mechanics](/docs/mechanics/transparency/).
