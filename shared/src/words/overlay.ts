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
 * What a hole may be:
 *  - FREE: any text, with spaces, ". " and new lines inside (a name with initials, a list of bullet
 *    lines, a portal's own sentence), from 1 to {@link MAX_HOLE} characters;
 *  - except ONE case. A key that ends "... {hole}." (the hole followed by nothing but the final
 *    sentence terminator) is a one-sentence key: its hole may not hold ". " or a new line, so it can
 *    never swallow a second sentence and leave a half-translated line. A key that ends in a hole, or in
 *    longer fixed text, is not restricted;
 *  - holes that touch ("{a}{b}", the translation prints them back to back) are ONE hole: the whole
 *    value goes to the first name and '' to the rest. That is only done when the translation prints
 *    them touching and in the same order; otherwise the key is skipped.
 * When several templates fit, the one with the MOST fixed text wins (ties: table order), so a longer,
 * more exact key always beats a shorter one contained in it. The work per sentence is bounded
 * ({@link BUDGET} steps per template, {@link MAX_INPUT} characters in), so a hostile line is quick.
 */
interface Template {
  /** The key's fixed texts around the holes: pieces[0], hole 1, pieces[1], hole 2 ... pieces[n]. */
  pieces: readonly string[];
  /** The names in each hole, in order (more than one name: touching holes). */
  groups: readonly (readonly string[])[];
  /** How many characters of the key are fixed text. */
  fixed: number;
  /** The last hole is followed by nothing but a sentence terminator: it may not hold ". " or a newline. */
  restrictedLast: boolean;
  /** The translation, read lazily from the table. */
  key: string;
}

const TEMPLATES = new Map<Code, readonly Template[]>();
const SEEN = new Map<Code, Map<string, string | null>>();
const SEEN_MAX = 4000;

/** A template needs this much fixed text, or it would match almost any sentence. */
const MIN_FIXED_TEXT = 12;
/** The longest value a hole takes, in characters (a name, a date, a list, a portal message). */
const MAX_HOLE = 1000;
const MAX_HOLES = 5;
/** A sentence longer than this is never matched against templates (a hostile or runaway string). */
const MAX_INPUT = 1500;
/** Work allowed per template per sentence (positions tried). */
const BUDGET = 4000;
const TERMINATORS = '.!?।۔';

function compile(table: WordsTable): readonly Template[] {
  const out: Template[] = [];
  for (const key of Object.keys(table)) {
    if (!/\{\w+\}/.test(key)) continue;
    const parts = key.split(/\{(\w+)\}/); // even: fixed text, odd: a hole's name
    const pieces: string[] = [parts[0]!];
    const groups: string[][] = [];
    for (let i = 1; i < parts.length; i += 2) {
      const name = parts[i]!;
      const after = parts[i + 1] ?? '';
      if (groups.length > 0 && pieces[pieces.length - 1] === '') {
        groups[groups.length - 1]!.push(name); // touching the hole before it: the same hole
        pieces[pieces.length - 1] = after;
      } else {
        groups.push([name]);
        pieces.push(after);
      }
    }
    const fixed = pieces.join('').length;
    if (pieces.join('').trim().length < MIN_FIXED_TEXT) continue;
    if (groups.length > MAX_HOLES) continue;
    const text = table[key];
    if (text === undefined || text === '') continue;
    // Touching holes need the translation to print them touching, in the same order.
    if (groups.some((g) => g.length > 1 && !text.includes(g.map((n) => `{${n}}`).join('')))) continue;
    const last = pieces[pieces.length - 1]!;
    out.push({ pieces, groups, fixed, restrictedLast: last.length === 1 && TERMINATORS.includes(last), key });
  }
  // Most fixed text first: the exact, longer key wins over a short one it contains. Stable for ties.
  return out.sort((x, y) => y.fixed - x.fixed);
}

/** The values of the holes if `english` is this template filled in, else null. Bounded work. */
function matchTemplate(t: Template, english: string): string[] | null {
  const n = t.groups.length;
  const first = t.pieces[0]!;
  const last = t.pieces[n]!;
  if (english.length < t.fixed + n) return null;
  if (!english.startsWith(first) || !english.endsWith(last)) return null;
  const end = english.length - last.length; // where the last hole must stop
  const values: string[] = [];
  let steps = 0;
  const okLast = (hole: string) =>
    !(t.restrictedLast && (hole.includes('\n') || hole.includes('. ')));
  const place = (i: number, from: number): boolean => {
    if (i === n - 1) {
      const hole = english.slice(from, end);
      if (hole.length < 1 || hole.length > MAX_HOLE || !okLast(hole)) return false;
      values[i] = hole;
      return true;
    }
    const piece = t.pieces[i + 1]!;
    let at = english.indexOf(piece, from + 1);
    while (at !== -1 && at - from <= MAX_HOLE && at + piece.length <= end) {
      if (++steps > BUDGET) return false;
      values[i] = english.slice(from, at);
      if (place(i + 1, at + piece.length)) return true;
      at = english.indexOf(piece, at + 1);
    }
    return false;
  };
  return place(0, first.length) ? values : null;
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
    const held = matchTemplate(t, english);
    if (!held) continue;
    const text = table[t.key]!;
    const values: Record<string, string> = {};
    t.groups.forEach((names, i) => {
      names.forEach((name, j) => {
        if (!(name in values)) values[name] = j === 0 ? held[i]! : '';
      });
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
