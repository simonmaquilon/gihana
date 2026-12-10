// Loads the classic scripts of practica/ into a vm context, as index.html orders them, and lists the
// fixed Mathematics and Science texts the 🔊 button can read: those with no random number, so a file can be
// pregenerated for each. The texts come from the page's own data and builders; none is copied here.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const PAGE_DIR = fileURLToPath(new URL('../practica/', import.meta.url));

// Scripts of index.html, minus the ones that render the first screen or hold the generated index.
export function loadPage() {
  const html = readFileSync(join(PAGE_DIR, 'index.html'), 'utf8');
  const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
    .filter(f => f !== 'home.js' && f !== 'audio-index.js');
  const context = vm.createContext({ document: { getElementById: () => null } });
  for (const f of files) vm.runInContext(readFileSync(join(PAGE_DIR, f), 'utf8'), context, { filename: f });
  return context;
}

// One entry per subject: the folder of its files under practica/ and the round builder that lists its texts.
export const SUBJECT_AUDIO = [
  { dir: 'audio/math', builder: 'buildRoundMath' },
  { dir: 'audio/science', builder: 'buildRoundScience' },
];

// Sorted, without duplicates, as quiz.js's say() receives them once trimmed.
export function fixedTexts(builder, context = loadPage()) {
  const texts = vm.runInContext(`${builder}.fixed().map(q => spoken(q).trim())`, context);
  return [...new Set(texts)].sort();
}

// The texts of every subject as { text, dir }, subject after subject; a text already listed keeps its first folder.
export function audioEntries(context = loadPage()) {
  const seen = new Set();
  return SUBJECT_AUDIO.flatMap(({ dir, builder }) =>
    fixedTexts(builder, context).filter(text => !seen.has(text) && seen.add(text)).map(text => ({ text, dir })));
}
