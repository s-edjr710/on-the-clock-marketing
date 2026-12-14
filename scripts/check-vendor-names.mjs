#!/usr/bin/env node
/**
 * Vendor-name guard for draftontheclock.com (slice 5.52, decision 5.7-ar).
 *
 * RULE (Sylvin, 12 Dec 2026): nothing a visitor can see says "Claude" or
 * "Anthropic", in any letter case. When something needs naming as the one
 * doing the work, it is "On The Clock" or "OTC".
 *
 * WHAT IS CHECKED (everything that can reach a visitor):
 *   - src/**   every .ts/.tsx/.js/.jsx/.mjs/.css/.json/.md/.mdx file:
 *              page text, headings, buttons, metadata (page titles, meta and
 *              social-share tags), alt text, robots.txt and sitemap sources.
 *              Code comments are stripped first: they never ship as text.
 *   - public/** every text file (.svg, .txt, .xml, .json, .webmanifest, .html)
 *              in full, comments included, because these are served as-is.
 *   - the NAME of every file under src/ and public/, since a file name can
 *              show up in a URL or an image address.
 *
 * WHAT IS NOT CHECKED (never served): README.md, AGENTS.md, CLAUDE.md, docs/,
 * scripts/, tests/, .github/, config files, node_modules, the lockfile.
 *
 * HOW IT RUNS:
 *   - "prebuild" in package.json, so every Vercel build (previews AND
 *     production) stops before deploying a page that breaks the rule.
 *   - the "vendor-names" GitHub workflow, so a pull request shows a red X.
 *
 * No dependencies: plain Node, so it needs no install step and runs on any
 * Node version Vercel or GitHub provides (18+).
 *
 * If this fails: reword the visible text to "On The Clock" or "OTC".
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Any case, no word boundaries: "claudeAI" or "ANTHROPIC's" are caught too. */
export const BANNED = /claude|anthropic/i;

/** Source extensions under src/ (comments stripped before checking). */
const SRC_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.json', '.md', '.mdx']);

/** Text files under public/ (checked in full; served byte-for-byte). */
const PUBLIC_TEXT_EXT = new Set(['.svg', '.txt', '.xml', '.json', '.webmanifest', '.html']);

/** Recursively list files under dir; returns [] if dir does not exist. */
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

/**
 * Remove block comments, JSX comments and line comments.
 * Rough but enough for this check (same approach as the app's guard test).
 * Block comments are replaced with the same number of newlines so the
 * line numbers in the report still point at the right line.
 * A "//" right after ":" or a quote is kept (URLs like https://...).
 */
export function stripComments(src) {
  const keepLines = (m) => m.replace(/[^\n]/g, '');
  return src
    .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, keepLines)
    .replace(/\/\*[\s\S]*?\*\//g, keepLines)
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
}

/**
 * Scan a repo root. Returns a list of { file, line, text } hits
 * (line 0 = the file name itself). Empty list = rule holds.
 */
export function findVendorNames(root) {
  const hits = [];
  const rel = (f) => path.relative(root, f).split(path.sep).join('/');

  const check = (file, content) => {
    content.split('\n').forEach((text, i) => {
      if (BANNED.test(text)) hits.push({ file: rel(file), line: i + 1, text: text.trim() });
    });
  };

  for (const file of walk(path.join(root, 'src'))) {
    if (BANNED.test(path.basename(file))) hits.push({ file: rel(file), line: 0, text: '(file name)' });
    if (!SRC_EXT.has(path.extname(file))) continue;
    check(file, stripComments(fs.readFileSync(file, 'utf8')));
  }

  for (const file of walk(path.join(root, 'public'))) {
    if (BANNED.test(path.basename(file))) hits.push({ file: rel(file), line: 0, text: '(file name)' });
    if (!PUBLIC_TEXT_EXT.has(path.extname(file).toLowerCase())) continue;
    check(file, fs.readFileSync(file, 'utf8'));
  }

  return hits;
}

/* Command-line use: node scripts/check-vendor-names.mjs [repo root] */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
  const hits = findVendorNames(root);
  if (hits.length === 0) {
    console.log('vendor-name guard (5.52): OK, no visitor-facing "Claude"/"Anthropic".');
  } else {
    console.error('vendor-name guard (5.52) FAILED: visitors must never see "Claude" or "Anthropic".');
    console.error('Reword these to "On The Clock" or "OTC" (decision 5.7-ar):');
    for (const h of hits) console.error(`  ${h.file}${h.line ? `:${h.line}` : ''}  ${h.text.slice(0, 160)}`);
    process.exit(1);
  }
}
