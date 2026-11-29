/**
 * Installs every language's words overlay at once. The backend calls `installAllWords()` at boot
 * and tests call it before checking a language; the dealer app does NOT import this file (it loads
 * the chosen language's table alone, as a lazy chunk).
 */
import { registerWords } from './overlay';
import { words as bn } from './bn';
import { words as gu } from './gu';
import { words as kn } from './kn';
import { words as ml } from './ml';
import { words as mr } from './mr';
import { words as or } from './or';
import { words as pa } from './pa';
import { words as ta } from './ta';
import { words as te } from './te';
import { words as ur } from './ur';

export const ALL_WORDS = { or, bn, mr, te, ta, gu, ur, kn, ml, pa } as const;

export function installAllWords(): void {
  for (const [lang, table] of Object.entries(ALL_WORDS)) registerWords(lang, table);
}
