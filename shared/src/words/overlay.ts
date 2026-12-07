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

/**
 * A key written with `{name}` holes ("We've sent the Daily Sales Report for {date}.") also matches a
 * sentence the code built with real values ("... for 4 Dec."), so a line made of variable parts is
 * translated by one key. Compiled once per table, only for keys that have a hole.
 *
 * What a hole may be, so that a template can never swallow more than a value:
 *  - at most {@link MAX_HOLE} characters, and never across a sentence end (". ") or a new line, so a
 *    short key cannot eat a second sentence and leave half the line in English;
 *  - two holes with no fixed text between them are not a template at all (they match in a cubic
 *    number of ways), and a key with more than {@link MAX_HOLES} holes is skipped.
 * When several templates fit, the one with the MOST fixed text wins (ties: table order), so a longer,
 * more exact key always beats a shorter one that is contained in it.
 */
interface Template {
  /** The key's literal pieces between the holes, in order. */
  pieces: readonly string[];
  /** How many characters of the key are fixed text. */
  fixed: number;
  re: RegExp;
  /** Hole names, in the order of the capture groups. */
  names: readonly string[];
  /** The translation, read lazily from the table. */
  key: string;
}

const TEMPLATES = new Map<Code, readonly Template[]>();
const SEEN = new Map<Code, Map<string, string | null>>();
const SEEN_MAX = 4000;

/** A template needs this much fixed text, or it would match almost any sentence. */
const MIN_FIXED_TEXT = 12;
/** The longest value a hole takes (a name, a date, a list of fuels), in characters. */
const MAX_HOLE = 400;
const MAX_HOLES = 5;
/** A sentence longer than this is never matched against templates (a hostile or runaway string). */
const MAX_INPUT = 1500;

/** One hole: lazy, bounded, and stopped by a sentence end or a new line. */
const HOLE = `((?:(?!\\. )[^\\n]){1,${MAX_HOLE}}?)`;

function escapeRe(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function compile(table: WordsTable): readonly Template[] {
  const out: Template[] = [];
  for (const key of Object.keys(table)) {
    if (!/\{\w+\}/.test(key)) continue;
    const pieces = key.split(/\{\w+\}/);
    const names = [...key.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!);
    const fixed = pieces.join('').length;
    if (pieces.join('').trim().length < MIN_FIXED_TEXT) continue;
    if (names.length > MAX_HOLES) continue;
    // Two holes touching each other (nothing between them) cannot be told apart.
    if (pieces.slice(1, -1).some((piece) => piece === '')) continue;
    // Anchored; the fixed text after a hole ends it.
    const re = new RegExp(`^${pieces.map(escapeRe).join(HOLE)}$`);
    out.push({ pieces, fixed, re, names, key });
  }
  // Most fixed text first: the exact, longer key wins over a short one it contains. Stable for ties.
  return out.sort((x, y) => y.fixed - x.fixed);
}

/** The line written for a sentence built from a key with holes, or `undefined`. */
function overlayTemplate(lang: Code, table: WordsTable, english: string): string | undefined {
  if (english.length > MAX_INPUT) return undefined;
  let templates = TEMPLATES.get(lang);
  if (!templates) {
    templates = compile(table);
    TEMPLATES.set(lang, templates);
  }
  if (templates.length === 0) return undefined;
  let seen = SEEN.get(lang);
  if (!seen) {
    seen = new Map();
    SEEN.set(lang, seen);
  }
  const known = seen.get(english);
  if (known !== undefined) return known === null ? undefined : known;
  let found: string | undefined;
  for (const t of templates) {
    // Cheap rejections before the pattern: long enough, and the first and last fixed pieces are there.
    if (english.length < t.fixed + t.names.length) continue;
    const first = t.pieces[0]!;
    const last = t.pieces[t.pieces.length - 1]!;
    if (first && !english.startsWith(first)) continue;
    if (last && !english.endsWith(last)) continue;
    const m = t.re.exec(english);
    if (!m) continue;
    const text = table[t.key];
    if (text === undefined || text === '') continue;
    const values: Record<string, string> = {};
    t.names.forEach((name, i) => {
      if (!(name in values)) values[name] = m[i + 1]!;
    });
    let complete = true;
    const filled = text.replace(/\{(\w+)\}/g, (hole, name: string) => {
      const value = values[name];
      if (value === undefined) {
        complete = false;
        return hole;
      }
      return value;
    });
    if (!complete) continue;
    found = filled;
    break;
  }
  if (seen.size >= SEEN_MAX) seen.clear();
  seen.set(english, found ?? null);
  return found;
}

/** Install (or replace) a language's overlay table. */
export function registerWords(lang: Code, table: WordsTable): void {
  TABLES.set(lang, table);
  TEMPLATES.delete(lang);
  SEEN.delete(lang);
}

/** Drop a language's overlay table (tests). */
export function unregisterWords(lang: Code): void {
  TABLES.delete(lang);
  TEMPLATES.delete(lang);
  SEEN.delete(lang);
}

/** The text written for `lang` for this exact English text, or `undefined` when there is none. */
export function overlayWord(lang: Code, english: string | undefined): string | undefined {
  if (!english) return undefined;
  const table = TABLES.get(lang);
  if (!table) return undefined;
  // `Object.hasOwn`-style check so a key like "constructor" can never read a prototype member.
  if (!Object.prototype.hasOwnProperty.call(table, english)) return overlayTemplate(lang, table, english);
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
