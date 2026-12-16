import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import robots from '../app/robots.ts';
import sitemap from '../app/sitemap.ts';

test('robots keeps admin and api out, points at the sitemap, and names the AI search crawlers', () => {
  const r = robots();
  const rules = [r.rules].flat();
  for (const rule of rules) assert.deepEqual([rule.disallow].flat(), ['/admin', '/api/']);
  const agents = rules.flatMap((x) => [x.userAgent].flat());
  for (const bot of ['*', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    assert.ok(agents.includes(bot), bot);
  }
  assert.equal(r.sitemap, 'https://www.stashlabs.com.au/sitemap.xml');
});

test('sitemap dates say when content changed, not when the site was built', async () => {
  const first = sitemap().map((e) => new Date(e.lastModified!).getTime());
  await new Promise((r) => setTimeout(r, 5));
  assert.deepEqual(sitemap().map((e) => new Date(e.lastModified!).getTime()), first);
});

test('every public page is in the sitemap, or marked noindex on purpose', () => {
  const urls = new Set(sitemap().map((e) => e.url.replace('https://www.stashlabs.com.au', '') || '/'));
  const pages = (readdirSync('app', { recursive: true }) as string[]).filter((f) => f.endsWith('page.tsx'));
  for (const file of pages) {
    const route = '/' + file.replace(/\/?page\.tsx$/, '');
    if (route.startsWith('/admin') || route.includes('[')) continue; // dynamic routes are listed from their data
    const path = route === '/' ? '/' : route;
    const noindex = /index:\s*false/.test(readFileSync(join('app', file), 'utf8'));
    assert.ok(urls.has(path) !== noindex, `${path}: ${noindex ? 'noindex but in the sitemap' : 'missing from the sitemap'}`);
  }
});
