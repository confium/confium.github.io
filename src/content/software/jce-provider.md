---
name: JCE provider
description: "Java Cryptography Extension provider for Confium threshold signing."
install_command: "cargo add confium-jce-provider"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-jce-provider"
weight: 8
---

The JCE provider exposes Confium threshold signing to Java applications
through the standard `java.security.Provider` surface — see
[JCE adapter](/docs/adapters/jce/) and [PKI mechanics](/docs/mechanics/pki/).
