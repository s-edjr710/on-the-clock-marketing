/**
 * Tests for the vendor-name guard (slice 5.52, decision 5.7-ar).
 * Run with: npm test   (Node's built-in test runner; no extra packages)
 *
 * 1. The real site passes today.
 * 2. The guard actually catches the names (planted in a throwaway folder),
 *    so a broken guard can't silently pass forever.
 * 3. It ignores what visitors never see (code comments, dev-only files).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findVendorNames } from '../scripts/check-vendor-names.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Build a throwaway repo from { 'relative/path': 'content' }. */
function fakeRepo(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'otc-vendor-'));
  for (const [rel, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), content);
  }
  return dir;
}

test('the real marketing site names neither vendor anywhere visitors can see', () => {
  assert.deepEqual(findVendorNames(ROOT), []);
});

test('catches page text, metadata, alt text and any letter case', () => {
  const dir = fakeRepo({
    'src/app/page.tsx': 'export default () => <h1>Commentary by Claude</h1>;',
    'src/app/layout.tsx': 'export const metadata = { title: "OTC x ANTHROPIC" };',
    'src/components/Hero.tsx': '<img alt="claude mascot" src="/x.png" />',
  });
  const files = findVendorNames(dir).map((h) => h.file).sort();
  assert.deepEqual(files, ['src/app/layout.tsx', 'src/app/page.tsx', 'src/components/Hero.tsx']);
});

test('catches served public files and file names', () => {
  const dir = fakeRepo({
    'public/badge.svg': '<svg><text>Powered by Anthropic</text></svg>',
    'public/claude-logo.png': 'binary',
  });
  const hits = findVendorNames(dir);
  assert.equal(hits.length, 2);
  assert.ok(hits.some((h) => h.file === 'public/badge.svg' && h.line === 1));
  assert.ok(hits.some((h) => h.file === 'public/claude-logo.png' && h.line === 0));
});

test('ignores code comments and dev-only files; keeps URLs intact', () => {
  const dir = fakeRepo({
    'src/app/page.tsx': [
      '// written with Claude',
      '/* Anthropic',
      '   notes */',
      'export default () => <div>{/* claude */}<a href="https://example.com">Draft</a></div>;',
    ].join('\n'),
    'CLAUDE.md': 'Anthropic',
    'README.md': 'Claude',
    'docs/notes.md': 'Claude',
  });
  assert.deepEqual(findVendorNames(dir), []);
});

test('reports the right line number after a block comment', () => {
  const dir = fakeRepo({
    'src/app/page.tsx': '/* one\n two */\nconst a = 1;\nconst b = "Claude";',
  });
  assert.deepEqual(findVendorNames(dir).map((h) => h.line), [4]);
});
