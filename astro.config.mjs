import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// v0.10 range release notes were folded into the 2026-12-28 digest
// (src/content/blog/2026-12-28-confium-v0-10-digest.mdx). Their URLs
// redirect to the matching per-version anchor in the digest; the
// sitemap must not list the retired URLs.
const FOLDED_V0_10_POSTS = [
  '2026-12-13-post-quantum-threshold-suite',
  '2026-12-13-dealer-free-active-security',
  '2026-12-16-ecosystem-pypi-brainpool-rfc9980',
  '2026-12-19-threshold-bls-and-pure-mlkem-tls',
  '2026-12-24-v0-10-21-hardware-ct-verification',
];

// Confium public website.
//
// Mirrors the sister RNP site architecture (rnpgp.org):
// Astro 7 + Vue 3 + Tailwind 4 (Vite plugin) + Pagefind search.
//
// Content format: MDX (.mdx). The MDX integration's vite-plugin-mdx
// filters by `id: /\.mdx$/` so non-MDX files (rss.xml.ts, etc.) are
// not touched.
export default defineConfig({
  site: 'https://www.confium.org',
  trailingSlash: 'always',
  // Deployment-mode pages were superseded by the six product
  // minisites; old URLs keep working.
  redirects: {
    '/docs/three-modes': '/docs/architecture/',
    '/docs/four-modes': '/docs/architecture/',
    '/docs/mode1-peer-tc': '/threshold/',
    '/docs/mode2-pki-drop-in': '/pki/',
    '/docs/mode3-sovereign-pki': '/pki/',
    '/docs/mode4-keyless-threshold': '/keyless/',
    '/docs/mode-4-keyless-threshold': '/keyless/',
    // Upstream docs still carry the pre-minisite /crates/ URL shape.
    '/crates/transparency': '/software/rust/docs/crates/transparency/',
    // Upstream crates index links to https://www.confium.org/confium/ (RustDoc).
    '/confium': '/software/rust/',
    // Folded v0.10 range release notes: redirect to the per-version
    // anchor in the digest (anchor ids live on the per-version list).
    '/blog/2026-12-13-post-quantum-threshold-suite':
      '/blog/2026-12-28-confium-v0-10-digest/#v0-10-8',
    '/blog/2026-12-13-dealer-free-active-security':
      '/blog/2026-12-28-confium-v0-10-digest/#v0-10-10',
    '/blog/2026-12-16-ecosystem-pypi-brainpool-rfc9980':
      '/blog/2026-12-28-confium-v0-10-digest/#v0-10-11',
    '/blog/2026-12-19-threshold-bls-and-pure-mlkem-tls':
      '/blog/2026-12-28-confium-v0-10-digest/#v0-10-14',
    '/blog/2026-12-24-v0-10-21-hardware-ct-verification':
      '/blog/2026-12-28-confium-v0-10-digest/#v0-10-14',
    // The 2026-12-19 assurance post was retitled and its URL changed;
    // the old URL redirects to the current page.
    '/blog/2026-12-19-sota-2027-hardening':
      '/blog/2026-12-19-confium-assurance-gates-and-2027-programme/',
  },
  compressHTML: true,
  integrations: [
    vue(),
    sitemap({
      filter: (page) =>
        !FOLDED_V0_10_POSTS.some((slug) => page.includes(`/blog/${slug}/`)),
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': new URL('./src', import.meta.url).pathname,
        '@components': new URL('./src/components', import.meta.url).pathname,
        '@layouts': new URL('./src/layouts', import.meta.url).pathname,
        '@lib': new URL('./src/lib', import.meta.url).pathname,
        '@data': new URL('./src/data', import.meta.url).pathname,
      },
    },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
