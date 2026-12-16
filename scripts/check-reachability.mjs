#!/usr/bin/env node
/**
 * Orphan-page gate: every built HTML page must be reachable by internal
 * links from the home page, except 404.html and the redirect stubs
 * generated from astro.config's `redirects` map (pages whose body is
 * just a <meta http-equiv="refresh">).
 *
 * Usage: node scripts/check-reachability.mjs [dist]
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const REDIRECT_RE = /<meta[^>]+http-equiv=["']refresh["']/i;
const ALLOWED = new Set(['404.html']);

function walkHtml(root) {
  const out = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const full = join(root, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/**
 * @param {string} distDir
 * @returns {string[]} orphan page paths relative to distDir
 */
export function findOrphans(distDir) {
  const pages = new Set(walkHtml(distDir).map((p) => relative(distDir, p)));
  const resolve = (href) => {
    if (!href || href.startsWith('#')) return null;
    if (/^(https?:|mailto:|tel:|\/\/)/.test(href)) return null;
    const path = href.split('#')[0].split('?')[0];
    if (!path.startsWith('/')) return null;
    const base = path.replace(/^\//, '');
    for (const cand of [base, `${base}index.html`, `${base.replace(/\/$/, '')}/index.html`]) {
      if (pages.has(cand)) return cand;
    }
    return null;
  };

  const seen = new Set();
  const queue = ['index.html'];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur || seen.has(cur)) continue;
    seen.add(cur);
    const html = readFileSync(join(distDir, cur), 'utf8');
    for (const m of html.matchAll(/href="([^"]+)"/g)) {
      const target = resolve(m[1]);
      if (target && !seen.has(target)) queue.push(target);
    }
  }

  const orphans = [];
  for (const page of [...pages].sort()) {
    if (seen.has(page) || ALLOWED.has(page)) continue;
    if (REDIRECT_RE.test(readFileSync(join(distDir, page), 'utf8'))) continue;
    orphans.push(page);
  }
  return orphans;
}

const isEntry = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isEntry) {
  const distDir = process.argv[2] ?? 'dist';
  if (!existsSync(distDir)) {
    console.error(`[check-reachability] ${distDir} does not exist`);
    process.exit(2);
  }
  const orphans = findOrphans(distDir);
  if (orphans.length) {
    console.error(`[check-reachability] ${orphans.length} orphan page(s) not reachable from /:`);
    for (const o of orphans) console.error(`  ${o}`);
    process.exit(1);
  }
  console.log(`[check-reachability] clean: every page reachable from / (${distDir})`);
}
