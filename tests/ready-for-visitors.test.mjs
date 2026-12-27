/**
 * Visitors never see unfinished parts of the site (26 Dec 2026).
 * Run with: npm test   (Node's built-in test runner; no extra packages)
 *
 * 1. No "placeholder" boxes: the live site showed 12 of them.
 * 2. Nothing links to checkout while it is in test mode. DELETE this second
 *    test in slice C.7, when the Buy buttons come back.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');

/** Every page and component, without its code comments. */
const pages = fs
  .readdirSync(SRC, { recursive: true })
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => ({ file, code: fs.readFileSync(path.join(SRC, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '') }));
const filesWith = (pattern) => pages.filter((p) => pattern.test(p.code)).map((p) => p.file);

test('the scan finds the pages', () => assert.ok(pages.length >= 10));

test('no placeholder boxes', () => assert.deepEqual(filesWith(/placeholder/i), []));

test('no Buy button or checkout link before sales open', () =>
  assert.deepEqual(filesWith(/\/purchase|Buy 20\d\d/), []));
