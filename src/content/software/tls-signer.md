---
name: TLS 1.3 signer
description: "TLS 1.3 signature callback — ML-DSA signature schemes and ML-KEM hybrid key exchange wired to threshold signing."
install_command: "cargo add confium-tls-signer"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-tls-signer"
weight: 9
---

The TLS 1.3 signer hooks the handshake signature callback to a threshold
signing session, including post-quantum ML-DSA schemes and ML-KEM key
exchange — the draft-ietf-tls-ecdhe-mlkem hybrids (X25519MLKEM768,
SecP256r1MLKEM768, SecP384r1MLKEM1024) and the draft-ietf-tls-mlkem pure
ML-KEM named groups (MLKEM512, MLKEM768, MLKEM1024) as rustls
`SupportedKxGroup` implementations. See the [TLS adapter](/docs/adapters/tls/) and
[PKI mechanics](/docs/mechanics/pki/).
