/**
 * The Confium ecosystem inventory — repositories, published packages,
 * services and deployment modes rendered on /ecosystem/.
 *
 * Versions (engine / PyPI / RubyGems) come from src/data/versions.json,
 * which is generated from the workspace manifests by
 * scripts/gen-site-data.mjs and CI-gated by scripts/check-site-data.mjs.
 */

export interface EcosystemRepository {
  name: string;
  url: string;
  role: string;
  detail: string;
}

export const repositories: EcosystemRepository[] = [
  {
    name: 'confium',
    url: 'https://github.com/confium/confium',
    role: 'Engine workspace',
    detail:
      'The Rust workspace and the engine: the plugin loader and 8-interface FFI contract, threshold protocols, PKI, transparency, stores, adapters, services, and the Python / Node / Go / Terraform-provider sources under crates/.',
  },
  {
    name: 'confium-ts',
    url: 'https://github.com/confium/confium-ts',
    role: 'TypeScript / JavaScript bindings',
    detail:
      'Canonical source for @confium/confium-wasm: the TypeScript facade, build scripts, size budgets, conformance tests and the npm release workflow. Its wasm/ tree is overlaid onto the engine’s crates/confium-wasm at build time.',
  },
  {
    name: 'confium-ruby',
    url: 'https://github.com/confium/confium-ruby',
    role: 'Ruby gem',
    detail:
      'The confium gem — a magnus + rb-sys native extension wrapping the confium-* crates directly; precompiled for seven platforms.',
  },
  {
    name: 'confium-plugin-botan',
    url: 'https://github.com/confium/confium-plugin-botan',
    role: 'Botan provider plugin',
    detail:
      'Botan 3 provider plugin implementing all eight core FFI interfaces — hash, aead, rng, kdf, symmetric, kem, signature and keyfmt.',
  },
  {
    name: 'specs',
    url: 'https://github.com/confium/specs',
    role: 'Specifications',
    detail: 'Authoritative specifications, published on this site under /specs/.',
  },
  {
    name: 'homebrew-confium',
    url: 'https://github.com/confium/homebrew-confium',
    role: 'Homebrew tap',
    detail:
      'Formulae for the confium CLI and confium-signerd, bumped on each confium-cli release tag.',
  },
  {
    name: 'terraform-confium',
    url: 'https://github.com/confium/terraform-confium',
    role: 'Terraform modules',
    detail: 'Terraform modules for deploying Confium infrastructure on Kubernetes.',
  },
  {
    name: 'confium.github.io',
    url: 'https://github.com/confium/confium.github.io',
    role: 'This website',
    detail:
      'Source of www.confium.org — Astro + MDX; pulls specs, binding docs and the conformance corpus at build time.',
  },
];

export interface RegistryPackage {
  registry: string;
  pkg: string;
  url: string;
  install: string;
  note: string;
}

export const registryPackages: RegistryPackage[] = [
  {
    registry: 'crates.io',
    pkg: 'confium-*',
    url: 'https://crates.io/crates/confium-core',
    install: 'cargo add confium-core',
    note: 'The Rust engine workspace — published crates link to docs.rs from the crate catalogue.',
  },
  {
    registry: 'npm',
    pkg: '@confium/confium-wasm',
    url: 'https://www.npmjs.com/package/@confium/confium-wasm',
    install: 'npm install @confium/confium-wasm',
    note: 'Browser, bundler and Node.js verifier — published from confium-ts.',
  },
  {
    registry: 'npm',
    pkg: '@confium/confium-node',
    url: 'https://www.npmjs.com/package/@confium/confium-node',
    install: 'npm install @confium/confium-node',
    note: 'Server-side Node.js bindings (napi) — published from the engine repo.',
  },
  {
    registry: 'PyPI',
    pkg: 'confium',
    url: 'https://pypi.org/project/confium/',
    install: 'pip install confium',
    note: 'Python bindings — PyO3 abi3 wheels for Linux, macOS and Windows plus an sdist.',
  },
  {
    registry: 'RubyGems',
    pkg: 'confium',
    url: 'https://rubygems.org/gems/confium',
    install: 'gem install confium',
    note: 'Ruby bindings — precompiled native gems for seven platforms.',
  },
  {
    registry: 'Homebrew tap',
    pkg: 'confium · confium-signerd',
    url: 'https://github.com/confium/homebrew-confium',
    install: 'brew tap confium/confium && brew install confium',
    note: 'The CLI and the threshold signing daemon.',
  },
];

export interface EcosystemService {
  name: string;
  crate: string;
  summary: string;
}

export const services: EcosystemService[] = [
  {
    name: 'Signing coordinator',
    crate: 'confium-coordinator',
    summary: 'Session orchestration, policy, rate limiting and metrics for threshold ceremonies.',
  },
  {
    name: 'Threshold signing daemon',
    crate: 'confium-signerd',
    summary: 'Connects to the coordinator and answers signing requests (Homebrew formula + container image).',
  },
  {
    name: 'Transparency log server',
    crate: 'confium-log-server',
    summary: 'RFC 6962 append-only log HTTP server — the log.confium.org reference implementation.',
  },
  {
    name: 'Edge transparency log',
    crate: 'confium-log-edge',
    summary: 'Cloudflare Workers + D1 + Durable Objects deployment of the log (pure edge, no origin).',
  },
  {
    name: 'Log monitor',
    crate: 'confium-log-monitor',
    summary: 'Independent monitor detecting fork attempts, bad proofs and tree-size regression.',
  },
  {
    name: 'Verification server',
    crate: 'confium-verify-server',
    summary: 'HTTP service verifying threshold signatures and transparency proofs.',
  },
  {
    name: 'Plugin registry',
    crate: 'confium-registry',
    summary: 'Client for the static-site plugin catalog — publisher-signed manifests and trust roots (sites/registry).',
  },
  {
    name: 'Kubernetes operator',
    crate: 'confium-operator',
    summary: 'Operator for running signing ceremonies on Kubernetes.',
  },
  {
    name: 'Terraform provider',
    crate: 'confium-terraform-provider',
    summary: 'Terraform provider for Confium resources (crates/confium-terraform-provider).',
  },
];

export interface Binding {
  language: string;
  pkg: string;
  registry: string;
  install: string;
  url: string;
  repo: string;
  repoUrl: string;
  /** Key into versions.json when the version is derived from the workspace. */
  versionKey?: 'engine' | 'pypi' | 'rubygems';
}

export const bindings: Binding[] = [
  {
    language: 'Rust',
    pkg: 'confium-* workspace crates',
    registry: 'crates.io',
    install: 'cargo add confium-core',
    url: '/ecosystem/crates/',
    repo: 'confium/confium',
    repoUrl: 'https://github.com/confium/confium',
    versionKey: 'engine',
  },
  {
    language: 'Python',
    pkg: 'confium',
    registry: 'PyPI',
    install: 'pip install confium',
    url: 'https://pypi.org/project/confium/',
    repo: 'confium/confium',
    repoUrl: 'https://github.com/confium/confium',
    versionKey: 'pypi',
  },
  {
    language: 'Ruby',
    pkg: 'confium',
    registry: 'RubyGems',
    install: 'gem install confium',
    url: 'https://rubygems.org/gems/confium',
    repo: 'confium/confium-ruby',
    repoUrl: 'https://github.com/confium/confium-ruby',
    versionKey: 'rubygems',
  },
  {
    language: 'Node.js',
    pkg: '@confium/confium-node',
    registry: 'npm',
    install: 'npm install @confium/confium-node',
    url: 'https://www.npmjs.com/package/@confium/confium-node',
    repo: 'confium/confium',
    repoUrl: 'https://github.com/confium/confium',
  },
  {
    language: 'Browser / WASM',
    pkg: '@confium/confium-wasm',
    registry: 'npm',
    install: 'npm install @confium/confium-wasm',
    url: 'https://www.npmjs.com/package/@confium/confium-wasm',
    repo: 'confium/confium-ts',
    repoUrl: 'https://github.com/confium/confium-ts',
  },
  {
    language: 'Go',
    pkg: 'github.com/confium/confium-go',
    registry: 'source',
    install: 'go get github.com/confium/confium-go',
    url: 'https://github.com/confium/confium',
    repo: 'confium/confium',
    repoUrl: 'https://github.com/confium/confium',
  },
];

export interface DeploymentMode {
  number: 1 | 2 | 3 | 4;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  crates: string[];
  docs: { label: string; href: string }[];
}

export const deploymentModes: DeploymentMode[] = [
  {
    number: 1,
    slug: 'peer-to-peer',
    name: 'Peer-to-peer threshold cryptography',
    tagline: 'Nodes run a threshold protocol directly — no PKI required.',
    summary:
      'Parties connect over a transport (TCP, QUIC, WebSocket or Noise_XX), run the rounds of a threshold scheme, and produce one standard signature or decryption share. No certificate authority, no HSM: the key never exists at any single node.',
    crates: [
      'confium-tc-core',
      'confium-tc',
      'confium-tc-cmp20',
      'confium-tc-gg18',
      'confium-tc-frost-p256',
      'confium-tc-frost-secp256k1',
      'confium-tc-frost-ed25519',
      'confium-tc-ml-dsa',
      'confium-tc-ml-kem',
      'confium-threshold',
      'confium-coordinator',
      'confium-signerd',
      'confium-net-tcp',
      'confium-net-quic',
    ],
    docs: [
      { label: 'Threshold product', href: '/threshold/' },
      { label: 'Threshold signing mechanics', href: '/docs/mechanics/threshold-signing/' },
      { label: 'Mode 1 specification', href: '/specs/10-mode1-peer-tc/' },
    ],
  },
  {
    number: 2,
    slug: 'pki-replacement',
    name: 'Threshold PKI replacement',
    tagline: 'Drop-in adapters so existing PKI consumers keep working unchanged.',
    summary:
      'A PKCS#11 v3.0 server, an OpenSSL 3.0 provider, a TLS 1.3 signature callback and a JCE provider dispatch standard crypto APIs into Confium threshold sessions. Existing applications connect exactly as they would to an HSM.',
    crates: [
      'confium-pkcs11-server',
      'confium-openssl-provider',
      'confium-tls-signer',
      'confium-jce-provider',
      'confium-pki',
      'confium-store-pkcs11',
    ],
    docs: [
      { label: 'PKI product', href: '/pki/' },
      { label: 'Adapters', href: '/docs/adapters/' },
      { label: 'PKI mechanics', href: '/docs/mechanics/pki/' },
      { label: 'Mode 2 specification', href: '/specs/11-mode2-pki-replacement/' },
    ],
  },
  {
    number: 3,
    slug: 'sovereign-pki',
    name: 'Threshold certificate PKI',
    tagline: 'Custom certificate formats, delegation and quorum workflows.',
    summary:
      'Confium’s own certificate and delegation model: threshold-issued X.509 certificates, attribute-based quorum selection, composite signatures for PQC migration, transparency-log anchoring and the SIGNATIF verification pipeline.',
    crates: [
      'confium-pki',
      'confium-pki-tc',
      'confium-composite',
      'confium-composite-threshold',
      'confium-attributes',
      'confium-signatif',
      'confium-transparency',
      'confium-ceremony',
    ],
    docs: [
      { label: 'PKI product', href: '/pki/' },
      { label: 'Verification mechanics', href: '/docs/mechanics/verification/' },
      { label: 'Transparency mechanics', href: '/docs/mechanics/transparency/' },
      { label: 'Mode 3 specification', href: '/specs/12-mode3-certificate-pki/' },
    ],
  },
  {
    number: 4,
    slug: 'keyless',
    name: 'Keyless threshold signing',
    tagline: 'OIDC-based keyless threshold signing for CI and artifact pipelines.',
    summary:
      'An OIDC token binds an identity to a short-lived, ephemeral threshold certificate — no long-lived key to store. The certificate and signature anchor into the transparency log.',
    crates: ['confium-keyless', 'confium-oidc', 'confium-pki', 'confium-transparency'],
    docs: [
      { label: 'Keyless product', href: '/keyless/' },
      { label: 'Keyless mechanics', href: '/docs/mechanics/keyless/' },
    ],
  },
];
