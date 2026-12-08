import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SITE_DESCRIPTION, SITE_TITLE } from './seo.ts';

test('home title and description fit search snippets and lead with the category', () => {
  assert.ok(SITE_TITLE.length <= 60);
  assert.ok(SITE_DESCRIPTION.length <= 155);
  assert.doesNotMatch(SITE_TITLE, /TimeTally/);
  assert.doesNotMatch(SITE_DESCRIPTION, /TimeTally/);
  assert.match(SITE_TITLE, /Western Sydney/);
});

test('description leads with business systems, not custom software or websites', () => {
  assert.match(SITE_DESCRIPTION.split('.')[0], /business systems/);
  assert.doesNotMatch(SITE_DESCRIPTION, /custom software|websites/i);
});

test('title leads with business systems and differs from the business-systems service page', () => {
  assert.match(SITE_TITLE, /^Business Systems/);
  assert.notEqual(SITE_TITLE, 'Business Systems Integration, Western Sydney | Stash Labs');
});
