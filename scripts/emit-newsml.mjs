// Emits the spoke repository via the newsmlg2 library API.
// Blog posts are MDX (.mdx), which newsmlg2's loadMarkdownPosts does not read;
// materialize dated .md copies into a temporary directory first, preserving
// YAML frontmatter and stripping any site-only ESM imports / JSX components
// outside fenced code blocks.
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse as yamlParse } from 'yaml';
import { marked } from 'marked';
import { emitNewsml, loadMarkdownPosts, validateOutput } from 'newsmlg2';

const DATED_MDX_RE = /^(\d{4}-\d{2}-\d{2}-.+)\.mdx$/;
const DATED_PASSTHROUGH_RE = /^\d{4}-\d{2}-\d{2}-.+\.(md|adoc)$/;

function stripMdxToMarkdown(source, filename) {
  const fmMatch = source.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  const frontmatter = fmMatch ? fmMatch[0] : '';
  const body = fmMatch ? source.slice(frontmatter.length) : source;

  const lines = body.split(/\r?\n/);
  const out = [];
  let fence = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) {
        fence = marker;
      } else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
      out.push(line);
      continue;
    }

    if (fence) {
      out.push(line);
      continue;
    }

    if (/^\s*import\s+/.test(line)) {
      // Skip single-line or multi-line ESM import statements outside code fences.
      while (
        i + 1 < lines.length &&
        !/from\s+['"][^'"]+['"]\s*;?\s*$/.test(lines[i]) &&
        !/^\s*import\s+['"][^'"]+['"]\s*;?\s*$/.test(lines[i])
      ) {
        i++;
      }
      continue;
    }

    if (/^\s*export\s+/.test(line)) {
      throw new Error(
        `${filename}:${i + 1}: cannot safely strip MDX containing ESM export: ${line.trim()}`,
      );
    }

    // Strip self-closing JSX components (e.g. <BlogByline />).
    const stripped = line.replace(/<[A-Z][A-Za-z0-9.]*(?:\s+[^>]*)?\s*\/>/g, '');

    if (/<[A-Z][A-Za-z0-9.]*[\s>]/.test(stripped)) {
      throw new Error(
        `${filename}:${i + 1}: cannot safely strip non-self-closing JSX component: ${line.trim()}`,
      );
    }

    // Strip inline code spans before checking for JSX expressions like {expr}.
    const withoutInlineCode = stripped.replace(/`[^`]*`/g, '');
    if (/\{[^}]+\}/.test(withoutInlineCode)) {
      throw new Error(
        `${filename}:${i + 1}: cannot safely strip MDX containing JSX expression: ${line.trim()}`,
      );
    }

    out.push(stripped);
  }

  return frontmatter + out.join('\n');
}

const cfg = yamlParse(readFileSync('spoke.yaml', 'utf8'));
const stagedDir = mkdtempSync(join(tmpdir(), 'confium-newsml-'));

try {
  mkdirSync(stagedDir, { recursive: true });
  for (const name of readdirSync(cfg.contentDir)) {
    const srcPath = join(cfg.contentDir, name);
    const mdxMatch = name.match(DATED_MDX_RE);
    if (mdxMatch) {
      const md = stripMdxToMarkdown(readFileSync(srcPath, 'utf8'), name);
      writeFileSync(join(stagedDir, `${mdxMatch[1]}.md`), md, 'utf8');
    } else if (DATED_PASSTHROUGH_RE.test(name)) {
      copyFileSync(srcPath, join(stagedDir, name));
    }
  }

  // The canonical must be the page's final URL. Astro builds directory pages
  // (`/blog/<date>-<slug>/`), and newsmlg2's derived canonical has no trailing
  // slash, so the host 301s it — set it explicitly.
  const base = cfg.base.replace(/\/$/, '');
  const postsPath = cfg.postsPath ?? 'blog';
  const posts = loadMarkdownPosts({ contentDir: stagedDir }).map((post) => ({
    ...post,
    canonical: `${base}/${postsPath}/${post.date}-${post.slug}/`,
  }));

  const n = emitNewsml({
    spoke: { id: cfg.id, name: cfg.name, base: cfg.base, guidPrefix: cfg.guidPrefix, postsPath },
    posts,
    outDir: cfg.outDir,
    renderBody: (md) => marked.parse(md, { async: false }),
  });

  const errors = validateOutput(cfg.outDir, { guidPrefix: cfg.guidPrefix });
  if (errors.length) {
    for (const e of errors) console.error(`newsml: ${e}`);
    process.exit(1);
  }
  console.log(`newsml: ${n} item(s) -> ${cfg.outDir}`);
} finally {
  rmSync(stagedDir, { recursive: true, force: true });
}
