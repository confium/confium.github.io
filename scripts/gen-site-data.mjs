#!/usr/bin/env node
/**
 * Generate src/data/crates.json and src/data/versions.json from the
 * manifests vendored by `node scripts/fetch-sources.mjs workspace`.
 *
 * The output is committed; scripts/check-site-data.mjs re-runs this
 * build in CI and fails when the committed data drifts from the
 * workspace (a new crate, a version bump, a re-classification).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import {
  buildCrateCatalog,
  parseRootManifest,
  parsePyprojectVersion,
  parseGemVersion,
} from './lib/crate-catalog.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const WORKSPACE_DIR = join(ROOT, 'vendor', 'confium-workspace');
export const RUBY_DIR = join(ROOT, 'vendor', 'confium-ruby');
export const CRATES_JSON = join(ROOT, 'src', 'data', 'crates.json');
export const VERSIONS_JSON = join(ROOT, 'src', 'data', 'versions.json');

/**
 * Build both datasets from the vendored manifests. Throws when a
 * workspace member is missing from the pillar map.
 */
export function buildSiteData({ workspaceDir = WORKSPACE_DIR, rubyDir = RUBY_DIR } = {}) {
  const rootText = readFileSync(join(workspaceDir, 'Cargo.toml'), 'utf8');
  const { members } = parseRootManifest(rootText);
  const manifests = {};
  for (const member of members) {
    manifests[member] = readFileSync(join(workspaceDir, member, 'Cargo.toml'), 'utf8');
  }
  const catalog = buildCrateCatalog({ rootText, manifests });
  const versions = {
    engine: catalog.workspaceVersion,
    pypi: parsePyprojectVersion(
      readFileSync(join(workspaceDir, 'crates', 'confium-python', 'pyproject.toml'), 'utf8'),
    ),
    rubygems: parseGemVersion(readFileSync(join(rubyDir, 'lib', 'confium', 'version.rb'), 'utf8')),
  };
  return { catalog, versions };
}

export function serializeSiteData(data) {
  return JSON.stringify(data, null, 2) + '\n';
}

export function vendorPresent() {
  return existsSync(WORKSPACE_DIR) && existsSync(RUBY_DIR);
}

function main() {
  if (!vendorPresent()) {
    console.error(
      '[gen-site-data] vendor manifests missing — run: node scripts/fetch-sources.mjs workspace',
    );
    process.exit(2);
  }
  const { catalog, versions } = buildSiteData();
  writeFileSync(CRATES_JSON, serializeSiteData(catalog));
  writeFileSync(VERSIONS_JSON, serializeSiteData(versions));
  console.log(
    `[gen-site-data] wrote src/data/crates.json (${catalog.crates.length} crates, engine ${catalog.workspaceVersion}) and src/data/versions.json (pypi ${versions.pypi}, rubygems ${versions.rubygems})`,
  );
}

const isEntry =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isEntry) main();
