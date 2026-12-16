import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  PILLARS,
  CRATE_PILLAR,
  RESEARCH_CRATES,
  parseManifestLite,
  parseRootManifest,
  parseCrateManifest,
  buildCrateCatalog,
  parsePyprojectVersion,
  parseGemVersion,
} from './crate-catalog.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

const ROOT_TOML = `
[workspace]
resolver = "2"
members = [
    "crates/confium-core",
    "crates/confium-tc-core",
]

[workspace.package]
version = "9.9.9"
`;

const CORE_TOML = `[package]
name = "confium-core"
version.workspace = true
description = "Engine: plugin loader"
`;

const TC_CORE_TOML = `[package]
name = "confium-tc-core"
version.workspace = true
description = "Threshold sessions"
`;

const fixture = () => ({
  rootText: ROOT_TOML,
  manifests: {
    'crates/confium-core': CORE_TOML,
    'crates/confium-tc-core': TC_CORE_TOML,
  },
});

describe('parseManifestLite', () => {
  it('reads sections, strings, booleans, arrays and array-of-tables', () => {
    const doc = parseManifestLite(`
[package]
name = "confium-cli"
description = "CLI with # inside the quoted string"
publish = false

[[bin]]
name = "confium"
path = "src/main.rs"

[dependencies]
serde = { version = "1" }
keywords = ["a", "b"]
`);
    // [[bin]] is its own pseudo-section — its name never shadows package.name
    expect(doc.package.name).toBe('confium-cli');
    expect(doc.package.description).toBe('CLI with # inside the quoted string');
    expect(doc.package.publish).toBe(false);
    expect(doc['[[bin]]'].name).toBe('confium');
    expect(doc.dependencies.keywords).toEqual(['a', 'b']);
  });

  it('handles multi-line arrays', () => {
    const doc = parseManifestLite(`[workspace]\nmembers = [\n  "a",\n  "b",\n]\n`);
    expect(doc.workspace.members).toEqual(['a', 'b']);
  });
});

describe('parseRootManifest', () => {
  it('extracts the workspace version and members', () => {
    const root = parseRootManifest(ROOT_TOML);
    expect(root.version).toBe('9.9.9');
    expect(root.members).toEqual(['crates/confium-core', 'crates/confium-tc-core']);
  });

  it('throws when members are missing', () => {
    expect(() => parseRootManifest('[workspace.package]\nversion = "1.0.0"\n')).toThrow();
  });
});

describe('parseCrateManifest', () => {
  it('reads name, description and publish', () => {
    expect(parseCrateManifest(CORE_TOML)).toEqual({
      name: 'confium-core',
      description: 'Engine: plugin loader',
      published: true,
    });
    expect(parseCrateManifest('[package]\nname = "x"\npublish = false\n')).toEqual({
      name: 'x',
      description: '',
      published: false,
    });
  });
});

describe('buildCrateCatalog', () => {
  it('builds pillar-classified, docs-linked entries in pillar order', () => {
    const catalog = buildCrateCatalog(fixture());
    expect(catalog.workspaceVersion).toBe('9.9.9');
    expect(catalog.pillars).toBe(PILLARS);
    expect(catalog.crates.map((c) => c.name)).toEqual(['confium-core', 'confium-tc-core']);
    expect(catalog.crates[0]).toMatchObject({
      pillar: 'engine',
      status: 'production',
      published: true,
      docs: 'https://docs.rs/confium-core',
      source: 'https://github.com/confium/confium/tree/main/crates/confium-core',
    });
    expect(catalog.crates[1].pillar).toBe('threshold');
  });

  it('marks research crates and points unpublished docs at the source tree', () => {
    const f = fixture();
    f.manifests['crates/confium-tc-mayo'] = `[package]\nname = "confium-tc-mayo"\npublish = false\n`;
    f.rootText = ROOT_TOML.replace(
      '"crates/confium-tc-core",',
      '"crates/confium-tc-core",\n    "crates/confium-tc-mayo",',
    );
    const mayo = buildCrateCatalog(f).crates.find((c) => c.name === 'confium-tc-mayo');
    expect(mayo.status).toBe('research');
    expect(mayo.published).toBe(false);
    expect(mayo.docs).toBe('https://github.com/confium/confium/tree/main/crates/confium-tc-mayo');
  });

  it('throws when a workspace crate has no pillar mapping', () => {
    const f = fixture();
    f.manifests['crates/confium-brand-new'] = `[package]\nname = "confium-brand-new"\n`;
    f.rootText = ROOT_TOML.replace(
      '"crates/confium-tc-core",',
      '"crates/confium-tc-core",\n    "crates/confium-brand-new",',
    );
    expect(() => buildCrateCatalog(f)).toThrow(/confium-brand-new has no pillar/);
  });

  it('throws when a workspace member manifest is missing', () => {
    const f = fixture();
    delete f.manifests['crates/confium-tc-core'];
    expect(() => buildCrateCatalog(f)).toThrow(/missing manifest/);
  });
});

describe('version parsers', () => {
  it('parses pyproject version', () => {
    expect(parsePyprojectVersion('[project]\nname = "confium"\nversion = "0.10.12.0"\n')).toBe(
      '0.10.12.0',
    );
  });

  it('parses the Ruby gem version', () => {
    expect(parseGemVersion("module Confium\n  VERSION = '0.10.11.0'\nend\n")).toBe('0.10.11.0');
  });
});

describe('checked-in site data', () => {
  const catalog = JSON.parse(readFileSync(join(ROOT, 'src/data/crates.json'), 'utf8'));
  const versions = JSON.parse(readFileSync(join(ROOT, 'src/data/versions.json'), 'utf8'));

  it('has a non-empty, unique crate list using known pillars and statuses', () => {
    expect(catalog.crates.length).toBeGreaterThan(0);
    const names = catalog.crates.map((c) => c.name);
    expect(new Set(names).size).toBe(names.length);
    const pillarIds = new Set(PILLARS.map((p) => p.id));
    for (const c of catalog.crates) {
      expect(pillarIds.has(c.pillar)).toBe(true);
      expect(['production', 'research']).toContain(c.status);
      expect(c.description.length).toBeGreaterThan(0);
      expect(c.docs).toMatch(/^https:\/\//);
      expect(c.source).toMatch(/^https:\/\/github\.com\/confium\/confium/);
    }
  });

  it('maps every crate and only real crates in CRATE_PILLAR', () => {
    const names = new Set(catalog.crates.map((c) => c.name));
    expect(new Set(Object.keys(CRATE_PILLAR))).toEqual(names);
    for (const r of RESEARCH_CRATES) expect(names.has(r)).toBe(true);
  });

  it('keeps the versions table in step with the catalogue engine version', () => {
    expect(versions.engine).toBe(catalog.workspaceVersion);
    expect(versions.pypi).toMatch(/^\d+\.\d+\.\d+\.\d+$/);
    expect(versions.rubygems).toMatch(/^\d+\.\d+\.\d+\.\d+$/);
  });
});
