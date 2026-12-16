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
