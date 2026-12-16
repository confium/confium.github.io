---
name: OpenSSL 3.0 provider
description: "OpenSSL 3.0 provider adapter — standard libcrypto signing calls dispatched through a Confium threshold quorum."
install_command: "cargo add confium-openssl-provider"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-openssl-provider"
weight: 7
---

The OpenSSL 3.0 provider registers Confium as a provider inside libcrypto,
so existing applications keep calling standard `EVP_*` APIs while the
signing operation is performed by a threshold quorum. Part of the
[PKI-replacement adapters](/docs/adapters/openssl/) and
[PKI mechanics](/docs/mechanics/pki/).
