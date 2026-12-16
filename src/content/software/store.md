---
name: Key store
description: "Compartmentalized key and secret persistence — memory, filesystem, PKCS#11, TPM 2.0, cloud KMS and OpenPGP card backends."
install_command: "cargo add confium-store"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-store"
weight: 22
---

`confium-store` separates public metadata from private secret material and
dispatches to a backend: memory, filesystem, PKCS#11 v3.0, TPM 2.0, cloud
KMS (AWS/GCP/Azure) or an OpenPGP card (YubiKey, Nitrokey). See
[engine mechanics](/docs/mechanics/engine/).
