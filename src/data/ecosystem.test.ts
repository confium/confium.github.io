import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  repositories,
  registryPackages,
  services,
  bindings,
  deploymentModes,
} from './ecosystem';
import catalog from './crates.json';

const crateNames = new Set(catalog.crates.map((c) => c.name));
// Non-workspace crates that live in `crates/` but outside the Cargo workspace.
const EXTRA_CRATES = new Set(['confium-log-edge', 'confium-terraform-provider', 'confium-python', 'confium-go']);

const root = fileURLToPath(new URL('../..', import.meta.url));

describe('catalog package model', () => {
  it('exposes confium as the single package with module paths', () => {
    expect(catalog.package.name).toBe('confium');
    expect(catalog.package.version).toBe(catalog.workspaceVersion);
    expect(catalog.package.install).toBe('cargo add confium');
    expect(catalog.package.modules).toBeGreaterThan(50);
    expect(catalog.package.modules).toBe(catalog.crates.filter((c) => c.module !== null).length);
  });

  it('gives every re-exported crate a unique confium::<module> path', () => {
    const modules = catalog.crates.filter((c) => c.module !== null).map((c) => c.module);
    expect(new Set(modules).size).toBe(modules.length);
    const byName = new Map(catalog.crates.map((c) => [c.name, c]));
    expect(byName.get('confium-core')?.module).toBe('engine');
    expect(byName.get('confium-tc-ml-dsa')?.module).toBe('tc_ml_dsa');
    expect(byName.get('confium-tc-ml-dsa')?.feature).toBe('research');
    // Bindings and binaries are user-facing packages, not modules.
    expect(byName.get('confium-wasm')?.module).toBeNull();
    expect(byName.get('confium-cli')?.module).toBeNull();
  });
});

describe('ecosystem data', () => {
  it('lists https repositories with a role and detail', () => {
    expect(repositories.length).toBeGreaterThanOrEqual(8);
    for (const r of repositories) {
      expect(r.url).toMatch(/^https:\/\/github\.com\/confium\//);
      expect(r.role.length).toBeGreaterThan(0);
      expect(r.detail.length).toBeGreaterThan(0);
    }
  });

  it('lists registry packages with install commands and URLs', () => {
    expect(registryPackages.length).toBeGreaterThan(0);
    for (const p of registryPackages) {
      expect(p.url).toMatch(/^https:\/\//);
      expect(p.install.length).toBeGreaterThan(0);
    }
  });

  it('references real crates from every service', () => {
    for (const s of services) {
      expect(crateNames.has(s.crate) || EXTRA_CRATES.has(s.crate), `${s.crate} not a known crate`).toBe(true);
    }
  });

  it('references real crates from every deployment mode', () => {
    for (const m of deploymentModes) {
      expect(m.crates.length).toBeGreaterThan(0);
      for (const c of m.crates) {
        expect(crateNames.has(c) || EXTRA_CRATES.has(c), `mode ${m.number}: ${c} not a known crate`).toBe(true);
      }
    }
  });

  it('links every deployment mode to existing mechanics docs', () => {
    for (const m of deploymentModes) {
      for (const d of m.docs) {
        if (!d.href.startsWith('/docs/mechanics/')) continue;
        const slug = d.href.replace('/docs/mechanics/', '').replace(/\/$/, '');
        expect(
          existsSync(join(root, 'src/content/docs/mechanics', `${slug}.mdx`)),
          `${d.href} has no mechanics doc`,
        ).toBe(true);
      }
    }
  });

  it('maps every binding to an install command and repository', () => {
    for (const b of bindings) {
      expect(b.install.length).toBeGreaterThan(0);
      expect(b.repoUrl).toMatch(/^https:\/\/github\.com\/confium\//);
    }
  });
});
