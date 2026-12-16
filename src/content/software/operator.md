---
name: Kubernetes operator
description: "Kubernetes operator for Confium threshold signing ceremonies."
install_command: "cargo install confium-operator"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-operator"
weight: 17
---

The operator reconciles Confium signing ceremony resources in Kubernetes —
pairing with the coordinator/signerd services and the Terraform modules.
See [deployment](/docs/deployment/).
