import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { organizationJsonLd } from './organization.ts';
import { HOME_FAQ } from './faq.ts';
import { SERVICES } from './services.ts';

// AI assistants read page text, not JSON-LD. Every fact the homepage schema
// states must also be visible on the homepage.
const homeSource = readFileSync(new URL('../components/landing/Home.tsx', import.meta.url), 'utf8');
const visible = [
  ...HOME_FAQ.flat(),
  // The Who list renders each service's description (Home.tsx maps SERVICES).
  ...(homeSource.includes('{s.description}') ? SERVICES.map((s) => s.description) : []),
];
const onHomepage = (text: string) => visible.includes(text) || homeSource.includes(text);

test('every schema description is also visible homepage text', () => {
  assert.ok(onHomepage(organizationJsonLd.description), 'organization description');
  for (const offer of organizationJsonLd.makesOffer) {
    assert.ok(onHomepage(offer.itemOffered.description), offer.itemOffered.name);
  }
});
