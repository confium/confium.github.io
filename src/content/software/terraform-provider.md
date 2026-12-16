---
name: Terraform provider
description: "Terraform provider for Confium resources on Kubernetes (provider source confium/confium)."
install_command: "terraform init  # required_providers { confium = { source = \"confium/confium\" } }"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-terraform-provider"
weight: 18
---

The Terraform provider manages Confium infrastructure resources such as a
`confium_signerd` deployment. See
[deployment](/docs/deployment/) and the
[terraform-confium](https://github.com/confium/terraform-confium) modules.
