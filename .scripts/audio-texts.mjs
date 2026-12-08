// Loads the classic scripts of practica/ into a vm context, as index.html orders them, and lists the
// fixed Mathematics texts the 🔊 button can read: those with no random number, so a file can be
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

// Sorted, without duplicates, as quiz.js's say() receives them once trimmed.
export function fixedTexts(context = loadPage()) {
  const texts = vm.runInContext('buildRoundMath.fixed().map(q => spoken(q).trim())', context);
  return [...new Set(texts)].sort();
}
