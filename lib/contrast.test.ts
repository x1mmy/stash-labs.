import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readTokens } from './tokens.ts';

// WCAG 2.x relative luminance contrast for #rrggbb colours.
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('accent passes AA as button fill and as text, in both themes', () => {
  for (const theme of ['paper', 'ink'] as const) {
    const t = Object.fromEntries(readTokens().map((r) => [r.name, r[theme]]));
    const pairs = [
      ['accent', 'accent-ink'],
      ['accent', 'bg'],
      ['accent', 'surface'],
      ['ink-3', 'bg'],
    ];
    for (const [fg, bg] of pairs) {
      const ratio = contrast(t[fg], t[bg]);
      assert.ok(ratio >= 4.5, `${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
    }
  }
});
