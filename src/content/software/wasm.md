---
name: WASM
description: Multi-variant browser, bundler, and Node.js verifier (@confium/confium-wasm). Tree-shakable subpath exports for PQC ML-DSA, ECDSA, composite signatures, transparency proofs, SIGNATIF, attributes, X.509, and CMS.
install_command: "npm install @confium/confium-wasm"
weight: 3
---

`@confium/confium-wasm` ships a multi-variant (`web`, `bundler`, and
`node`) WebAssembly verifier optimized with `wasm-opt -O3` and wrapped
in an ergonomic TypeScript facade with conditional subpath exports
(`./pqc`, `./transparency`, `./signatif`, `./composite`, `./pki`).

Every release is audited against the 24-case shared conformance corpus
(`CMP20-ECDSA-P256/384/521` and `ML-DSA-44/65/87`) and eight per-subsystem
gzip size budgets in CI, and runs live inside the browser
[Confium Playground](/playground/). It is verifier-only by design —
threshold signing and DKG stay on servers.
