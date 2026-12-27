import { describe, it, expect, beforeAll } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { validateOutput } from 'newsmlg2';

const DATED_MDX_RE = /^(\d{4}-\d{2}-\d{2}-.+)\.mdx$/;
const BLOG_DIR = 'src/content/blog';
const OUT_DIR = 'dist/news-data';

function snapshotTree(root, base = root) {
  const entries = new Map();
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const full = join(root, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of snapshotTree(full, base)) entries.set(k, v);
    } else if (entry.isFile()) {
      entries.set(relative(base, full), readFileSync(full));
    }
  }
  return entries;
}

describe('emit-newsml acceptance', () => {
  const datedSlugs = readdirSync(BLOG_DIR)
    .map((name) => name.match(DATED_MDX_RE)?.[1])
    .filter(Boolean)
    .sort();

  beforeAll(() => {
    // Run astro build + emit-newsml directly (bypassing prebuild network fetch)
    // so the test stays deterministic and offline-safe.
    execFileSync('npx', ['astro', 'build'], { stdio: 'pipe', timeout: 120_000 });
    execFileSync('node', ['scripts/emit-newsml.mjs'], { stdio: 'pipe', timeout: 30_000 });
  }, 150_000);

  it('passes newsmlg2 validateOutput with zero errors', () => {
    expect(validateOutput(OUT_DIR)).toEqual([]);
  });

  it('emits one article package and one <newsItem> per dated post', () => {
    expect(datedSlugs.length).toBeGreaterThan(0);

    const packages = readdirSync(join(OUT_DIR, 'articles'), { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
    expect(packages).toEqual(datedSlugs);

    for (const slug of datedSlugs) {
      expect(existsSync(join(OUT_DIR, 'articles', slug, 'newsml.xml'))).toBe(true);
      expect(existsSync(join(OUT_DIR, 'articles', slug, 'body.md'))).toBe(true);
    }

    const indexXml = readFileSync(join(OUT_DIR, 'newsml.xml'), 'utf8');
    const newsItems = indexXml.match(/<newsItem\b/g) ?? [];
    expect(newsItems).toHaveLength(datedSlugs.length);
  });

  it('matches every canonical URL to https://www.confium.org/blog/<date>-<slug>/ and a built dist page', () => {
    const indexXml = readFileSync(join(OUT_DIR, 'newsml.xml'), 'utf8');
    const canonicals = [...indexXml.matchAll(/<link\s+rel="irel:canonical"\s+href="([^"]+)"\s*\/>/g)].map(
      (m) => m[1],
    );
    expect(canonicals).toHaveLength(datedSlugs.length);

    const expected = new Set(datedSlugs.map((slug) => `https://www.confium.org/blog/${slug}/`));
    expect(new Set(canonicals)).toEqual(expected);

    for (const slug of datedSlugs) {
      expect(existsSync(join('dist', 'blog', slug, 'index.html'))).toBe(true);
    }
  });

  it('produces byte-identical output on re-emit', () => {
    const first = snapshotTree(OUT_DIR);
    execFileSync('node', ['scripts/emit-newsml.mjs'], { stdio: 'pipe', timeout: 30_000 });
    const second = snapshotTree(OUT_DIR);

    expect([...second.keys()].sort()).toEqual([...first.keys()].sort());
    for (const [path, bytes] of first) {
      expect(second.get(path)?.equals(bytes)).toBe(true);
    }
  });
});
