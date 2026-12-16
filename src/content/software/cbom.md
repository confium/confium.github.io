---
name: CBOM scanner
description: "CycloneDX 1.6 CBOM (Cryptography Bill of Materials) scanner for Rust source trees."
install_command: "cargo add confium-cbom"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-cbom"
weight: 25
---

`confium-cbom` inventories the cryptographic algorithms a Rust source tree
uses and emits a CycloneDX 1.6 CBOM — PQC-migration algorithm inventory
step one.
