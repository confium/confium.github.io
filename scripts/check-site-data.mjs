#!/usr/bin/env node
/**
 * CI drift gate for the generated site data.
 *
 * Re-runs scripts/gen-site-data.mjs's builder against the workspace
 * manifests vendored into vendor/ and fails when src/data/crates.json
 * or src/data/versions.json no longer matches — e.g. a crate was added
 * to / removed from the workspace, a version moved, or a crate still
 * needs a pillar mapping.
 *
 * Requires: node scripts/fetch-sources.mjs workspace
 */
import { existsSync, readFileSync } from 'node:fs';

import {
  buildSiteData,
  serializeSiteData,
  vendorPresent,
  CRATES_JSON,
  VERSIONS_JSON,
} from './gen-site-data.mjs';

function main() {
  if (!vendorPresent()) {
    console.error(
      '[check-site-data] vendor workspace manifests missing — run: node scripts/fetch-sources.mjs workspace',
    );
    process.exit(2);
  }

  let { catalog, versions } = buildSiteData();
  const expected = [
    [CRATES_JSON, serializeSiteData(catalog), 'crate catalogue'],
    [VERSIONS_JSON, serializeSiteData(versions), 'versions table'],
  ];

  let failed = false;
  for (const [file, text, label] of expected) {
    if (!existsSync(file)) {
      console.error(`[check-site-data] missing ${file} (${label})`);
      failed = true;
      continue;
    }
    if (readFileSync(file, 'utf8') !== text) {
      console.error(
        `[check-site-data] ${file} is stale — the ${label} drifted from the workspace manifests.`,
      );
      failed = true;
    }
  }

  if (failed) {
    console.error('[check-site-data] run: node scripts/gen-site-data.mjs  (then commit src/data/*.json)');
    process.exit(1);
  }

  console.log(
    `[check-site-data] clean — ${catalog.crates.length} crates, engine ${catalog.workspaceVersion}, PyPI ${versions.pypi}, RubyGems ${versions.rubygems}`,
  );
}

main();
