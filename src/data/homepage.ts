/**
 * Typed homepage content — single source of truth for the homepage
 * and any component that needs homepage data.
 *
 * Components consume these models; they never hardcode content.
 */

/**
 * The three identity tones of the Confium brand. Map 1:1 to the
 * three-circle logo and the three deployment modes. Used by Card,
 * Section and Timeline to tint product-specific surfaces.
 */
export type BrandTone = 'blue' | 'teal' | 'gold';

export interface ProofPoint {
  readonly title: string;
  readonly body: string;
}

export interface Deployment {
  readonly name: string;
  readonly body: string;
}

export interface Step {
  readonly n: number;
  readonly title: string;
  readonly body: string;
  readonly tone: BrandTone;
}

export interface Sponsor {
  readonly name: string;
  readonly role: string;
  readonly href: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly wordmarkText?: string;
}

export const PROOF_POINTS: readonly ProofPoint[] = [
  {
    title: 'Post-quantum threshold suite with standard outputs',
    body: 'Threshold ML-DSA-44/65/87 (FIPS 204, including TALUS one-round online signing and dealer-less Module-LWE DKG), ML-KEM-512/768/1024 (FIPS 203, including computation-grade MPC-over-FO decapsulation with SPDZ active MACs), SLH-DSA across all twelve FIPS 205 sets (including PRAWNS/Aker Boolean-MPC PRF signing), and NIST Round 3 Threshold MAYO — every ceremony emits standard artifacts verified by unmodified verifiers.',
  },
  {
    title: 'Software upgrade, not HSM replacement',
    body: 'Migrate to post-quantum signatures without re-issuing every certificate. Combine ML-DSA or SLH-DSA with classical Ed25519/ECDSA via RFC 9980 composites, and protect peer channels with selectable CFRG hybrid KEM combiners (X-Wing, MLKEM768-P256, MLKEM1024-P384, MLKEM1024-P521) over hybrid://.',
  },
  {
    title: 'Catches silent certificate fraud',
    body: 'Every signing operation anchors into an append-only Merkle transparency log implementing RFC 6962. Split-view attacks become detectable via consistency proofs and witness gossip between coordinators. Optional OpenTimestamps anchoring in Bitcoin gives an irrefutable "what head existed at time T" record.',
  },
  {
    title: 'Standards-only — no vendor lock-in',
    body: 'PKCS#11 v3.2 (including CKM_ML_DSA, CKM_ML_KEM, CKM_SLH_DSA), OpenSSL 3.0 provider, JCE provider, CMS (RFC 5652), X.509, RFC 6962 transparency, and a Botan 3.14 provider plugin covering all eight core FFI interfaces (including RFC 8452 AES-GCM-SIV).',
  },
  {
    title: 'Open source, BSD-2-Clause',
    body: 'No per-transaction fees, no proprietary protocol, no CLA. Sponsored by the European Commission through NLnet\'s NGI Zero PET program and by Mozilla MOSS. Project decisions stay with the maintainer collective.',
  },
  {
    title: 'No unsafe code, verified against 177 NIST ACVP vectors',
    body: 'Unsafe code is forbidden or FFI-gated — #![forbid(unsafe_code)] on 65 crates, #![deny(unsafe_code)] with boundary allows on the rest. Continuous CI verifies 177 official NIST ACVP vectors across ML-DSA, ML-KEM, and all twelve FIPS 205 SLH-DSA parameter sets, plus a 24-case shared conformance corpus across Rust, Python, Ruby, Node.js, and WASM.',
  },
] as const;

export const DEPLOYMENTS: readonly Deployment[] = [
  { name: 'Calibration registries', body: 'BIPM-style metrology chains where measurements must be traceable to a sovereign reference.' },
  { name: 'Pharma regulator approvals', body: 'Multi-jurisdiction regulatory sign-off on clinical trial data and drug approvals.' },
  { name: 'Academic accreditation', body: 'Cross-institutional degree and credential verification without a single trusted authority.' },
  { name: 'Supply-chain provenance', body: 'Manufacturing step attestation anchored in a public transparency log.' },
  { name: 'Treaty organizations', body: 'Multi-state cooperative instruments requiring concurrent sovereign approval.' },
  { name: 'Certified instruments registry', body: 'A reference sovereign-PKI deployment among many others.' },
] as const;

export const STEPS: readonly Step[] = [
  { n: 1, title: 'Generate', body: 'Distributed key generation ceremony. Secret exists once, then is split.', tone: 'blue' },
  { n: 2, title: 'Distribute', body: 'Shares go to N parties. No single party holds the full key.', tone: 'teal' },
  { n: 3, title: 'Sign', body: 'T-of-N quorum co-signs without reconstructing the secret.', tone: 'blue' },
  { n: 4, title: 'Refresh', body: 'Shares re-randomize periodically. Compromise windows shrink.', tone: 'gold' },
  { n: 5, title: 'Anchor', body: 'Event lands in transparency log. Public, auditable, immutable.', tone: 'teal' },
] as const;

export const SPONSORS: readonly Sponsor[] = [
  {
    name: 'NLnet',
    role: 'Project sponsor',
    href: 'https://nlnet.nl/',
    imageSrc: '/assets/nlnet-banner.svg',
    imageAlt: 'NLnet',
  },
  {
    name: 'NGI Zero PET',
    role: 'European Commission · Next Generation Internet',
    href: 'https://www.ngi.eu/ngi-projects/ngi-zero-pet/',
    imageSrc: '/assets/ngi-zeropet-banner.svg',
    imageAlt: 'NGI Zero PET',
  },
  {
    name: 'Mozilla MOSS',
    role: 'Open Source Support',
    href: 'https://www.mozilla.org/moss/',
    wordmarkText: 'mozilla',
  },
] as const;

/**
 * Map a BrandTone to its semantic CSS color token name. Centralised
 * so consumers never branch on tone — they look up the token.
 */
export const TONE_COLOR: Readonly<Record<BrandTone, 'accent' | 'accent2' | 'gold-ink'>> = {
  blue: 'accent',
  teal: 'accent2',
  gold: 'gold-ink',
};

/**
 * Map a BrandTone to its tint CSS token (for backgrounds).
 */
export const TONE_TINT: Readonly<Record<BrandTone, 'tint-blue' | 'tint-teal' | 'tint-gold'>> = {
  blue: 'tint-blue',
  teal: 'tint-teal',
  gold: 'tint-gold',
};

/**
 * Inverted tonal order to alternate panels: blue, teal, gold, blue, ...
 */
export const TONE_CYCLE: readonly BrandTone[] = ['blue', 'teal', 'gold'];
