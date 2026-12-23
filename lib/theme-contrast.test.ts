// @vitest-environment node
import { readFileSync } from 'node:fs';
import { contrastRatio } from '@crsiebler/design-tokens';
import { expect, test } from 'vitest';

const css = readFileSync('app/globals.css', 'utf8');
const palettes = [
  ...css.matchAll(/[^{}]*\{([^{}]*--workspace-background:\s*#[^{}]+)\}/g),
].map(([, body]) =>
  Object.fromEntries(
    [...body.matchAll(/--workspace-([\w-]+):\s*(#[\da-f]{6});/gi)].map(
      ([, role, hex]) => [role, hex],
    ),
  ),
);

test('portfolio light, dark and system fallback colors remain readable', () => {
  expect(palettes).toHaveLength(3);
  expect(palettes[2]).toEqual(palettes[1]);
  for (const palette of palettes) {
    for (const surface of ['background', 'surface']) {
      for (const role of ['text', 'muted', 'accent']) {
        expect(
          contrastRatio(palette[role], palette[surface]),
          role + ' on ' + surface,
        ).toBeGreaterThanOrEqual(4.5);
      }
      expect(
        contrastRatio(palette.control, palette[surface]),
      ).toBeGreaterThanOrEqual(3);
    }
    for (const face of ['accent', 'hover']) {
      expect(
        contrastRatio(palette['button-text'], palette[face]),
      ).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test('only primary actions consume teal in every appearance', () => {
  for (const palette of palettes) {
    expect(contrastRatio(palette.text, palette.tint)).toBeGreaterThanOrEqual(
      4.5,
    );
    for (const role of ['text', 'muted', 'control', 'tint', 'glow']) {
      expect([palette.accent, palette.hover]).not.toContain(palette[role]);
    }
  }
  const selectors = [
    ...css.matchAll(
      /([^{}]+)\{[^{}]*var\(--workspace-(?:accent|hover)\)[^{}]*\}/g,
    ),
  ].flatMap(([, selector]) => selector.trim().split(/,\s*(?![^()]*\))/));
  expect(selectors.length).toBeGreaterThan(0);
  for (const selector of selectors) {
    expect(selector).toContain("[data-variant='primary']");
  }
});
