import assert from 'node:assert/strict';
import { test } from 'node:test';
import { annualAdminCost } from './costCalc.ts';

test('matches the worked example', () => {
  assert.deepEqual(annualAdminCost(6, 38, 48), { dollars: 10944, hours: 288 });
});

test('bad week input never yields NaN or negatives', () => {
  for (const w of [NaN, 0, -3, 99]) {
    const r = annualAdminCost(6, 38, w);
    assert.ok(Number.isFinite(r.dollars) && r.dollars >= 0, String(w));
  }
  assert.equal(annualAdminCost(6, 38, NaN).dollars, 0);
  assert.equal(annualAdminCost(6, 38, 99).hours, 6 * 52);
});
