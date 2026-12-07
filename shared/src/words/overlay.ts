/**
 * The words overlay: sentences written FOR a language, keyed by the exact English text they
 * translate (ADR 0062).
 *
 * A `DealerWords` / `SomeDealerWords` literal in code holds hi, hl, en (and, where someone wrote it,
 * more). For every other language the text lives in `shared/src/words/<code>.ts` as
 * `{ '<exact English text>': '<translation>' }`, and `sayIn` looks it up here before it falls back
 * to English. One English sentence has one translation per language, wherever it is used.
 *
 * This module is tiny and has no imports so that `dealerLanguage.ts` can read it without a cycle.
 * Who registers what: the backend registers every language at boot (`all.ts`), the dealer app
 * registers only the language the person picked (lazy chunk), the admin app registers what its
 * chat thread needs. Nothing registered = nothing overlaid = English.
 */

/** A language code as a plain string (this file must not import the registry). */
type Code = string;

/** One language's table: exact English text → text in that language. */
export type WordsTable = Readonly<Record<string, string>>;

const TABLES = new Map<Code, WordsTable>();

/** Install (or replace) a language's overlay table. */
export function registerWords(lang: Code, table: WordsTable): void {
  TABLES.set(lang, table);
}

/** Drop a language's overlay table (tests). */
export function unregisterWords(lang: Code): void {
  TABLES.delete(lang);
}

/** The text written for `lang` for this exact English text, or `undefined` when there is none. */
export function overlayWord(lang: Code, english: string | undefined): string | undefined {
  if (!english) return undefined;
  const table = TABLES.get(lang);
  if (!table) return undefined;
  // `Object.hasOwn`-style check so a key like "constructor" can never read a prototype member.
  if (!Object.prototype.hasOwnProperty.call(table, english)) return undefined;
  const text = table[english];
  return text === undefined || text === '' ? undefined : text;
}

/** The languages that have an overlay table installed right now. */
export function registeredWordLangs(): Code[] {
  return [...TABLES.keys()];
}

/** How many lines a language's overlay holds (0 when none is installed). */
export function overlaySize(lang: Code): number {
  return Object.keys(TABLES.get(lang) ?? {}).length;
}
