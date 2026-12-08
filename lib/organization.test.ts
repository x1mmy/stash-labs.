import assert from 'node:assert/strict';
import { test } from 'node:test';
import { organizationJsonLd } from './organization.ts';

test('organization schema has a contact point and a postal address', () => {
  const contact = organizationJsonLd.contactPoint;
  assert.equal(contact['@type'], 'ContactPoint');
  assert.equal(contact.email, 'team@stashlabs.com.au');
  assert.equal(contact.contactType, 'customer support');
  assert.equal(organizationJsonLd.address['@type'], 'PostalAddress');
  assert.equal(organizationJsonLd.address.addressCountry, 'AU');
  assert.equal(organizationJsonLd.name, 'Stash Labs');
});

test('schema says what kind of business and where', () => {
  assert.equal(organizationJsonLd['@type'], 'ProfessionalService');
  assert.match(JSON.stringify(organizationJsonLd.areaServed), /Western Sydney/);
  assert.match(JSON.stringify(organizationJsonLd.areaServed), /"Sydney"/);
  assert.ok(
    organizationJsonLd.sameAs.includes('https://www.google.com/maps?cid=8019480308503402308')
  );
  const names = organizationJsonLd.makesOffer.map((o) => o.itemOffered.name);
  for (const n of ['Business systems', 'Custom software', 'Websites', 'Hours Check', 'TimeTally'])
    assert.ok(names.includes(n), n);
});
