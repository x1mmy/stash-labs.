import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SERVICES } from './services.ts';
import sitemap from '../app/sitemap.ts';
import { llmsTxt, markdownDecision } from './agent.ts';

test('each service page is search-ready', () => {
  assert.deepEqual(
    SERVICES.map((s) => s.slug),
    ['business-systems', 'custom-software', 'websites', 'business-automation']
  );
  for (const s of SERVICES) {
    assert.ok(s.title.length <= 60 && /Western Sydney/.test(s.title), s.title);
    assert.ok(s.description.length <= 155, `${s.slug} description ${s.description.length}`);
    assert.ok(s.points.length === 3 && s.faq.length >= 3, s.slug);
    assert.doesNotMatch(JSON.stringify(s), /!|seamless/i);
    // "Automation" is a search word for its own page only.
    if (s.slug !== 'business-automation') assert.doesNotMatch(JSON.stringify(s), /automation/i);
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

test('service pages keep the site share card and get their own X title', async () => {
  const { serviceMetadata } = await import('./services.ts');
  for (const s of SERVICES) {
    const m = serviceMetadata(s.slug);
    const og = m.openGraph as Record<string, unknown>;
    assert.equal(og.siteName, 'Stash Labs');
    assert.equal(og.locale, 'en_AU');
    assert.equal(og.type, 'website');
    assert.equal((og.images as { url: string }[])[0].url, '/opengraph-image');
    const tw = m.twitter as Record<string, unknown>;
    assert.equal(tw.card, 'summary_large_image');
    assert.equal(tw.title, s.title);
    assert.equal(tw.description, s.description);
    assert.equal((tw.images as string[])[0], '/twitter-image');
  }
});
