import assert from 'node:assert/strict';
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
