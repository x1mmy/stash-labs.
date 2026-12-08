import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HOME_FAQ, faqJsonLd } from './faq.ts';

test('home FAQ answers the questions owners ask', () => {
  assert.ok(HOME_FAQ.length >= 8);
  for (const [, a] of HOME_FAQ) assert.ok(a.split(/[.?]\s/).length <= 3, a);
  assert.ok(HOME_FAQ.some(([q]) => q === 'Where do you work?'));
});

test('FAQ JSON-LD repeats the visible text word for word', () => {
  const ld = faqJsonLd(HOME_FAQ);
  assert.equal(ld['@type'], 'FAQPage');
  assert.deepEqual(
    ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
    HOME_FAQ
  );
});
