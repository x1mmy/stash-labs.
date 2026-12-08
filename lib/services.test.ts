import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SERVICES } from './services.ts';
import sitemap from '../app/sitemap.ts';
import { llmsTxt, markdownDecision } from './agent.ts';

test('each service page is search-ready', () => {
  assert.deepEqual(
    SERVICES.map((s) => s.slug),
    ['business-systems', 'custom-software', 'websites']
  );
  for (const s of SERVICES) {
    assert.ok(s.title.length <= 60 && /Western Sydney/.test(s.title), s.title);
    assert.ok(s.description.length <= 155, `${s.slug} description ${s.description.length}`);
    assert.ok(s.points.length === 3 && s.faq.length >= 3, s.slug);
    assert.doesNotMatch(JSON.stringify(s), /!|seamless|automation/i);
  }
});

test('every service is in the sitemap, served as Markdown and listed for agents', () => {
  const urls = sitemap().map((e) => e.url);
  for (const s of SERVICES) {
    assert.ok(urls.includes(`https://www.stashlabs.com.au/${s.slug}`), s.slug);
    const d = markdownDecision(`/${s.slug}`);
    assert.equal(d.kind, 'document');
    if (d.kind === 'document') {
      assert.equal(d.status, 200);
      assert.match(d.body, new RegExp(s.h1.slice(0, 20)));
    }
    assert.match(llmsTxt(), new RegExp(`/${s.slug}\\)`));
  }
});
