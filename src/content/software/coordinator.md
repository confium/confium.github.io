---
name: Signing coordinator
description: "Distributed threshold signing coordinator — session orchestration, policy, rate limiting and metrics."
install_command: "cargo add confium-coordinator"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-coordinator"
weight: 13
---

The coordinator drives signing ceremonies: it tracks sessions and rounds,
enforces policy and rate limits, and exposes metrics. It pairs with
[confium-signerd](/software/signerd/) and the Noise_XX session transport.
See [services mechanics](/docs/mechanics/services/).
