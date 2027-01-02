/**
 * Pure builder for the Confium workspace crate catalogue.
 *
 * scripts/gen-site-data.mjs feeds it the manifests fetched into
 * vendor/confium-workspace/ (scripts/fetch-sources.mjs) and writes
 * src/data/crates.json. scripts/check-site-data.mjs re-runs the same
 * build and fails when the committed data has drifted from the
 * workspace — the gate behind the "generated crate catalogue" promise.
 *
 * Everything here takes strings (no fs), so vitest can exercise the
 * exact same code with fixture manifests.
 */

/**
 * Ordered pillar metadata. The order here is the order rendered on
 * /ecosystem/crates/.
 */
export const PILLARS = [
  {
    id: 'engine',
    label: 'Engine & plugin platform',
    blurb:
      'The plugin loader and link-time registry, the FFI contract, the proc-macro SDK, plugin sandboxes, and the reference mock plugin.',
  },
  {
    id: 'threshold',
    label: 'Threshold cryptography',
    blurb:
      'Session primitives and the T-of-N schemes: classical ECDSA / EdDSA / RSA, post-quantum ML-DSA, ML-KEM, SLH-DSA and MAYO, threshold ECDH / ElGamal / ECIES / FHE, and hybrid KEM combiners.',
  },
  {
    id: 'crypto',
    label: 'Cryptographic foundations',
    blurb:
      'Curve arithmetic, VSS and NIZK primitives, composite signatures, attribute-based thresholds, privacy tools, and verify-only PQC candidates.',
  },
  {
    id: 'pki',
    label: 'PKI & certificates',
    blurb:
      'X.509 certificates, scoped delegation, CMS, XMLDSig, CT / OCSP / ACME integration, and the CycloneDX CBOM scanner.',
  },
  {
    id: 'transparency',
    label: 'Transparency & registry',
    blurb:
      'RFC 6962 Merkle logs, OTS anchoring, ERS archival, the transparency-log server, and the signed plugin registry.',
  },
  {
    id: 'network',
    label: 'Network & transport',
    blurb:
      'Multi-party transports (TCP, QUIC, WebSocket), the Noise_XX session transport, and the transport abstraction.',
  },
  {
    id: 'storage',
    label: 'Store & hardware',
    blurb:
      'Compartmentalized key storage — memory, filesystem, PKCS#11, TPM 2.0, cloud KMS and OpenPGP card backends.',
  },
  {
    id: 'adapters',
    label: 'PKI-replacement adapters',
    blurb:
      'Drop-in adapters that let existing consumers keep their APIs: PKCS#11 v3.0 server, OpenSSL 3.0 provider, TLS 1.3 signer and JCE provider.',
  },
  {
    id: 'services',
    label: 'Services & coordination',
    blurb:
      'The signing coordinator, signerd, the verification server, the OIDC verifier and observability.',
  },
  {
    id: 'products',
    label: 'Product facades',
    blurb:
      'Curated entry points for the deployment modes — Threshold, Keyless, Verify — plus the SIGNATIF verification framework.',
  },
  {
    id: 'surfaces',
    label: 'CLI, daemon & bindings',
    blurb:
      'The command-line tool, the JSON-RPC daemon and the Node.js and WASM bindings (Python and Go live beside the workspace).',
  },
  {
    id: 'ops',
    label: 'Deployment & operations',
    blurb:
      'Deployment manifests and actor identity, auditable ceremony transcripts, the Kubernetes operator and threshold key patterns.',
  },
  {
    id: 'quality',
    label: 'Testing, conformance & tooling',
    blurb:
      'ACVP and cross-language conformance vectors, the NIST MPTS evaluation harness, runnable examples, benchmarks, fuzz targets and cross-crate tests.',
  },
];

/**
 * Explicit crate → pillar mapping. Every workspace member listed in the
 * root Cargo.toml MUST have an entry: buildCrateCatalog throws when a
 * member is missing, so adding a crate to the workspace without
 * classifying it fails the drift gate loudly instead of silently
 * dropping it from the catalogue.
 */
export const CRATE_PILLAR = {
  'confium': 'products',
  'confium-attributes': 'crypto',
  'confium-api': 'engine',
  'confium-bp384': 'crypto',
  'confium-bp512': 'crypto',
  'confium-cbom': 'pki',
  'confium-ceremony': 'ops',
  'confium-cli': 'surfaces',
  'confium-composite': 'crypto',
  'confium-composite-threshold': 'crypto',
  'confium-core': 'engine',
  'confium-coordinator': 'services',
  'confium-crypto-vss': 'crypto',
  'confium-crypto-zk': 'crypto',
  'confium-daemon': 'surfaces',
  'confium-deployment': 'ops',
  'confium-hybrid-kem': 'threshold',
  'confium-hqc': 'threshold',
  'confium-jce-provider': 'adapters',
  'confium-keyless': 'products',
  'confium-log-monitor': 'transparency',
  'confium-log-server': 'transparency',
  'confium-macros': 'engine',
  'confium-mock-plugin': 'engine',
  'confium-net': 'network',
  'confium-net-noise': 'network',
  'confium-net-quic': 'network',
  'confium-net-tcp': 'network',
  'confium-net-ws': 'network',
  'confium-go-bridge': 'surfaces',
  'confium-node': 'surfaces',
  'confium-observability': 'services',
  'confium-oidc': 'services',
  'confium-openssl-provider': 'adapters',
  'confium-operator': 'ops',
  'confium-patterns': 'ops',
  'confium-pkcs11-server': 'adapters',
  'confium-pki': 'pki',
  'confium-pki-tc': 'pki',
  'confium-privacy': 'crypto',
  'confium-publish': 'transparency',
  'confium-registry': 'transparency',
  'confium-ring': 'crypto',
  'confium-sandbox-process': 'engine',
  'confium-sandbox-wasm': 'engine',
  'confium-signatif': 'products',
  'confium-signerd': 'services',
  'confium-store': 'storage',
  'confium-store-cloud': 'storage',
  'confium-store-openpgp-card': 'storage',
  'confium-store-pkcs11': 'storage',
  'confium-store-tpm': 'storage',
  'confium-tc': 'threshold',
  'confium-tc-bls': 'threshold',
  'confium-tc-cmp20': 'threshold',
  'confium-tc-core': 'threshold',
  'confium-tc-ecdh': 'threshold',
  'confium-tc-ecies-p256': 'threshold',
  'confium-tc-elgamal-p256': 'threshold',
  'confium-tc-fhe-bfv': 'threshold',
  'confium-tc-frost-ed25519': 'threshold',
  'confium-tc-frost-ed448': 'threshold',
  'confium-tc-frost-ml-dsa-65': 'threshold',
  'confium-tc-frost-ml-dsa-87': 'threshold',
  'confium-tc-frost-p256': 'threshold',
  'confium-tc-frost-secp256k1': 'threshold',
  'confium-tc-gg18': 'threshold',
  'confium-tc-hqc': 'threshold',
  'confium-tc-keys': 'threshold',
  'confium-tc-mayo': 'threshold',
  'confium-tc-ml-dsa': 'threshold',
  'confium-tc-ml-kem': 'threshold',
  'confium-tc-rsa': 'threshold',
  'confium-tc-slh-dsa': 'threshold',
  'confium-test-harness': 'quality',
  'confium-threshold': 'products',
  'confium-tls-signer': 'adapters',
  'confium-transparency': 'transparency',
  'confium-verify': 'products',
  'confium-verify-pqc': 'crypto',
  'confium-verify-server': 'services',
  'confium-wasm': 'surfaces',
  'confium-acvp': 'quality',
  'confium-benchmarks': 'quality',
  'confium-conformance': 'quality',
  'confium-examples': 'quality',
  'confium-fuzz': 'quality',
  'confium-it': 'quality',
};

/**
 * Research prototypes / verify-only candidates. Anything not listed
 * here is a shipped component. The description text is preserved
 * verbatim; this flag drives the small "Research" badge on the page.
 */
export const RESEARCH_CRATES = new Set([
  'confium-ring',
  'confium-tc-bls',
  'confium-tc-ecies-p256',
  'confium-tc-fhe-bfv',
  'confium-tc-frost-ml-dsa-65',
  'confium-tc-frost-ml-dsa-87',
  'confium-tc-hqc',
  'confium-tc-mayo',
  'confium-tc-ml-dsa',
  'confium-tc-slh-dsa',
  'confium-verify-pqc',
]);

export const CONFIIUM_REPO_URL = 'https://github.com/confium/confium';

/**
 * Minimal reader for the subset of Cargo.toml we consume: `[section]`
 * headers, `key = scalar` pairs, multi-line arrays of strings, and
 * inline `#` comments after a quoted value. Not a general TOML parser —
 * deliberately tiny and dependency-free.
 *
 * @param {string} text
 * @returns {Record<string, Record<string, unknown>>}
 */
export function parseManifestLite(text) {
  const out = {};
  const lines = text.split(/\r?\n/);
  let section = '';
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw || raw.startsWith('#')) continue;
    const sec = raw.match(/^\[\[?([^\[\]]+)\]\]?$/);
    if (sec) {
      // [[bin]] / [[test]] array-of-tables blocks get their own pseudo
      // section so their keys never overwrite [package] fields (e.g.
      // confium-cli's [[bin]] name = "confium").
      section = raw.startsWith('[[') ? `[[${sec[1]}]]` : sec[1].trim();
      if (!out[section]) out[section] = {};
      continue;
    }
    const eq = raw.match(/^([A-Za-z0-9_.-]+)\s*=\s*(.*)$/);
    if (!eq) continue;
    const key = eq[1];
    let value = eq[2];
    if (value.startsWith('[') && !value.includes(']', 1)) {
      let buf = value;
      while (i + 1 < lines.length && !buf.includes(']', 1)) {
        i += 1;
        buf += ' ' + lines[i].trim();
      }
      value = buf;
    }
    if (!out[section]) out[section] = {};
    out[section][key] = parseValue(value);
  }
  return out;
}

function parseValue(raw) {
  const v = raw.trim();
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v.startsWith('"')) {
    // Take up to the closing quote (a trailing `# comment` is ignored).
    const m = v.match(/^"((?:[^"\\]|\\.)*)"/);
    return m ? m[1].replace(/\\"/g, '"') : v;
  }
  if (v.startsWith("'")) {
    const m = v.match(/^'([^']*)'/);
    return m ? m[1] : v;
  }
  if (v.startsWith('[')) {
    const inner = v.replace(/^\[/, '').replace(/\].*$/, '');
    const items = [];
    const re = /"((?:[^"\\]|\\.)*)"/g;
    let m;
    while ((m = re.exec(inner)) !== null) items.push(m[1]);
    return items;
  }
  return v;
}

/**
 * Extract the workspace members and workspace version from the root
 * Cargo.toml.
 */
export function parseRootManifest(text) {
  const doc = parseManifestLite(text);
  const members = doc.workspace?.members;
  if (!Array.isArray(members) || members.length === 0) {
    throw new Error('root Cargo.toml: [workspace].members not found');
  }
  const version = doc['workspace.package']?.version;
  if (typeof version !== 'string' || !version) {
    throw new Error('root Cargo.toml: [workspace.package].version not found');
  }
  return { version, members };
}

/**
 * Extract the identifying fields from one crate manifest.
 * @param {string} text
 */
export function parseCrateManifest(text) {
  const doc = parseManifestLite(text);
  const pkg = doc.package ?? {};
  const name = pkg.name;
  if (typeof name !== 'string' || !name) throw new Error('Cargo.toml: [package].name missing');
  const description = typeof pkg.description === 'string' ? pkg.description.trim() : '';
  // publish = false marks unpublished crates (workspace tooling, tests).
  const published = pkg.publish !== false;
  return { name, description, published };
}

/** The facade crate re-exports `confium-core` as `confium::engine`. */
const MODULE_NAME_OVERRIDES = { 'confium-core': 'engine' };

/**
 * Module path a workspace crate is re-exported under inside the `confium`
 * package (`confium-tc-ml-dsa` → `tc_ml_dsa`), or `null` for crates the
 * facade does not re-export (the package itself, bindings, binaries and
 * unpublished tooling).
 */
export function moduleNameFor(crateName) {
  if (!crateName.startsWith('confium-')) return null;
  return MODULE_NAME_OVERRIDES[crateName] ?? crateName.slice('confium-'.length).replace(/-/g, '_');
}

/**
 * Map every workspace crate re-exported by the `confium` facade to the
 * feature that gates it (`null` for always-on modules such as
 * `confium::engine`). Derived from the facade manifest: optional
 * dependencies are the modules, and a feature listing `dep:<crate>`
 * gates it.
 */
export function parseFacadeModules(facadeText) {
  const doc = parseManifestLite(facadeText);
  const deps = doc.dependencies ?? {};
  const featureOf = new Map();
  for (const [feature, list] of Object.entries(doc.features ?? {})) {
    if (feature === 'default' || feature === 'full') continue;
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (typeof item === 'string' && item.startsWith('dep:')) {
        if (!featureOf.has(item.slice(4))) featureOf.set(item.slice(4), feature);
      }
    }
  }
  const modules = new Map();
  for (const [dep, spec] of Object.entries(deps)) {
    // A dependency can be renamed (`confium_core = { package = "confium-core" }`):
    // resolve the real crate name from the inline-table `package` key.
    const pkgMatch =
      typeof spec === 'string' ? spec.match(/package\s*=\s*"([^"]+)"/) : null;
    const crate = pkgMatch ? pkgMatch[1] : dep;
    const module = moduleNameFor(crate);
    if (module === null) continue;
    modules.set(crate, {
      module,
      feature: featureOf.get(crate) ?? featureOf.get(dep) ?? null,
    });
  }
  return modules;
}

/**
 * Build the catalogue from the raw manifests.
 *
 * @param {{ rootText: string, manifests: Record<string, string> }} input
 *   `manifests` maps a crate directory path (e.g. "crates/confium-core")
 *   to its Cargo.toml text.
 * @returns {{
 *   workspaceVersion: string,
 *   package: { name: string, version: string, install: string, description: string, modules: number },
 *   pillars: typeof PILLARS,
 *   crates: Array<{
 *     name: string,
 *     description: string,
 *     pillar: string,
 *     status: 'production' | 'research',
 *     published: boolean,
 *     module: string | null,
 *     feature: string | null,
 *     docs: string,
 *     source: string,
 *   }>,
 * }}
 */
export function buildCrateCatalog({ rootText, manifests }) {
  const { version, members } = parseRootManifest(rootText);
  const pillarIds = new Set(PILLARS.map((p) => p.id));
  const facade = manifests['crates/confium'];
  const modules =
    typeof facade === 'string' ? parseFacadeModules(facade) : new Map();
  const crates = [];
  const seen = new Set();

  for (const member of members) {
    const text = manifests[member];
    if (typeof text !== 'string') {
      throw new Error(`missing manifest for workspace member ${member}`);
    }
    const { name, description, published } = parseCrateManifest(text);
    if (seen.has(name)) throw new Error(`duplicate crate name ${name}`);
    seen.add(name);

    const pillar = CRATE_PILLAR[name];
    if (!pillar) {
      throw new Error(
        `crate ${name} has no pillar — add it to CRATE_PILLAR in scripts/lib/crate-catalog.mjs`,
      );
    }
    if (!pillarIds.has(pillar)) throw new Error(`crate ${name}: unknown pillar ${pillar}`);

    // The member path is crates/<dir>; the source link follows it.
    const dir = member.replace(/^crates\//, '');
    const reexport = modules.get(name);
    crates.push({
      name,
      description,
      pillar,
      status: RESEARCH_CRATES.has(name) ? 'research' : 'production',
      published,
      // The `confium` module path this crate is re-exported under (null for
      // the package itself, bindings, binaries and unpublished tooling), plus
      // the feature that gates it (null for always-on modules).
      module: reexport ? reexport.module : null,
      feature: reexport ? reexport.feature : null,
      // docs.rs hosts published crates; unpublished ones link to the source tree.
      docs: published
        ? `https://docs.rs/${name}`
        : `${CONFIIUM_REPO_URL}/tree/main/crates/${dir}`,
      source: `${CONFIIUM_REPO_URL}/tree/main/crates/${dir}`,
    });
  }

  // Deterministic order: pillar order, then crate name.
  const pillarIndex = new Map(PILLARS.map((p, i) => [p.id, i]));
  crates.sort(
    (a, b) => pillarIndex.get(a.pillar) - pillarIndex.get(b.pillar) || a.name.localeCompare(b.name),
  );

  const pkg = {
    name: 'confium',
    version,
    install: 'cargo add confium',
    description:
      'The single user-facing Rust package: every other published workspace crate is re-exported as one of its modules.',
    modules: crates.filter((c) => c.module !== null).length,
  };

  return { workspaceVersion: version, package: pkg, pillars: PILLARS, crates };
}

/**
 * Parse the Python binding version from crates/confium-python/pyproject.toml.
 * @param {string} text
 */
export function parsePyprojectVersion(text) {
  const m = text.match(/^version\s*=\s*"([^"]+)"/m);
  if (!m) throw new Error('pyproject.toml: [project].version not found');
  return m[1];
}

/**
 * Parse the Ruby gem version from lib/confium/version.rb.
 * @param {string} text
 */
export function parseGemVersion(text) {
  const m = text.match(/VERSION\s*=\s*['"]([^'"]+)['"]/);
  if (!m) throw new Error('version.rb: VERSION literal not found');
  return m[1];
}
