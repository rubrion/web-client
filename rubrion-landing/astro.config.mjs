// @ts-check
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// One codebase, two sites: `SITE_LOCALE=en` builds rubrion.ai, `SITE_LOCALE=pt`
// builds rubrion.com.br (see package.json). Each output is a whole site in one
// language, with hreflang pointing at its twin on the other domain; `npm run
// build` merges both for the one Worker that serves them (worker/index.ts).
const locale = process.env.SITE_LOCALE === 'pt' ? 'pt' : 'en';

/**
 * <lastmod> per page: the last commit of the file its text lives in. Brad only
 * re-reads a page when this changes, so without it edits here never reach it.
 * @param {string} url
 */
const lastmod = (url) => {
  const path = new URL(url).pathname;
  const post = path.match(/^\/blog\/([^/]+)$/)?.[1];
  const page = `src/pages${path}.astro`;
  const files = post
    ? [`src/content/blog/${locale}/${post}.md`]
    : path.startsWith('/work')
      ? ['src/data/work.ts']
      : ['src/data/site.ts', ...(existsSync(page) ? [page] : [])];
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim() || undefined;
  } catch {
    return undefined; // no git history (an exported copy): leave it out
  }
};

// https://astro.build/config
export default defineConfig({
  site: locale === 'pt' ? 'https://rubrion.com.br' : 'https://rubrion.ai',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }) })],
  vite: {
    plugins: [tailwindcss()],
    // VITE_* are non-secret build-time vars baked into the client bundle.
    envPrefix: ['PUBLIC_', 'VITE_'],
    define: { 'import.meta.env.SITE_LOCALE': JSON.stringify(locale) },
  },
});
