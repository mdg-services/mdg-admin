/**
 * WHICH LANGUAGE EACH DEALER READS, as the team's screens show it. Pure: no I/O, no clock
 * unless one is passed in, so the decisions read in one place and `readerLangs.test.ts` runs
 * them.
 *
 * Every login has a language (`User.lang`, one of the 13 codes in `@dk/shared`'s
 * `DEALER_LANGUAGES`) and a flag for whether the person picked it themselves
 * (`User.langChosenAt`). A login that never picked reads the default (Hindi) and the app asks
 * once on its next open. The team sees that difference on every chip: a language somebody
 * chose is a plain chip, a default one is dashed and says "default".
 *
 * Neither the dealers list, the dealer's page nor the inbox's conversation carries these
 * fields. Only a dealer's member list (`GET /dealers/:id/users`) and the super-admin user list
 * do, so every screen here builds its readers from one of those two (`hooks/api/useReaderLangs`).
 *
 * Three jobs live here:
 *  1. who reads what: `readerOf`, `readersOfDealer`, `chatReaders`, `ticketReaders`, `langGroups`
 *     and the words of the chip (`chipTitle`, `chipSpeech`);
 *  2. the language filter: `LANG_FILTER_OPTIONS`, `parseLangFilter`, `filterByLang`;
 *  3. what the team is told about a message they type for a reader of an optional language:
 *     `composerNote` before it goes, `sentInLines` after (and `applyTranslated`, which puts the
 *     server's `message:translated` on the cached message).
 */
import {
  DEALER_LANGS,
  DEALER_LANGUAGES,
  dealerLangOf,
  isBaseLang,
  type Conversation,
  type DealerLang,
  type Message,
  type SomeDealerWords,
  type TicketView,
  type User,
  type UserRole,
} from '@dk/shared';

// ── who reads what ──────────────────────────────────────────────────────────────

/** One person's language, as a chip needs it. */
export interface LangReader {
  userId: string;
  name: string;
  role?: UserRole;
  title?: string;
  lang: DealerLang;
  /** The person picked the language themselves (`langChosenAt` is set). False = the default they were given. */
  chosen: boolean;
}

type ReaderSource = Pick<User, 'id' | 'name' | 'lang' | 'langChosenAt'> &
  Partial<Pick<User, 'role' | 'title'>>;

/**
 * A login's language. A code this build does not know (a server newer than the page), or none at
 * all, reads the default, which is exactly what the dealer's app does with it.
 */
export function readerOf(u: ReaderSource): LangReader {
  return {
    userId: u.id,
    name: u.name,
    ...(u.role ? { role: u.role } : {}),
    ...(u.title ? { title: u.title } : {}),
    lang: dealerLangOf(u.lang),
    chosen: !!u.langChosenAt,
  };
}

/**
 * A login that reads the dealer's app: an owner or a manager, not suspended, archived or deleted.
 * A platform admin never reads it (their language is not a dealer's), so no chip is drawn for one.
 */
export function isReadingMember(
  u: Pick<User, 'role' | 'status' | 'archivedAt' | 'deletionRequestedAt' | 'personalDataWipedAt'>,
): boolean {
  return (
    u.role !== 'admin' &&
    u.status === 'ACTIVE' &&
    !u.archivedAt &&
    !u.deletionRequestedAt &&
    !u.personalDataWipedAt
  );
}

/** Every person at an outlet who reads its app, from the outlet's member list. */
export function readersOfDealer(users: readonly User[]): LangReader[] {
  return users.filter(isReadingMember).map(readerOf);
}

/**
 * The people who read ONE chat: its participants (the owner for a support chat; the manager and
 * the owners for the managers' group; every co-owner of a shared owners' chat), taken from the
 * outlet's readers. A participant the member list does not hold (suspended, removed) is left out.
 */
export function chatReaders(
  c: Pick<Conversation, 'userId' | 'participantUserIds'>,
  dealerReaders: readonly LangReader[],
): LangReader[] {
  const ids = c.participantUserIds?.length ? c.participantUserIds : [c.userId];
  return dealerReaders.filter((r) => ids.includes(r.userId));
}

/**
 * Who a ticket is about: the person who asked, else everybody at the outlet (the asker may have
 * been suspended since, and the ticket still needs a row under some language).
 */
export function ticketReaders(
  t: Pick<TicketView, 'askedBy'>,
  dealerReaders: readonly LangReader[],
): LangReader[] {
  const asker = dealerReaders.filter((r) => r.userId === t.askedBy.userId);
  return asker.length > 0 ? asker : [...dealerReaders];
}

/** The readers of one language. */
export interface LangGroup {
  lang: DealerLang;
  readers: LangReader[];
}

/** The distinct languages among some readers, in the registry's order, each with who reads it. */
export function langGroups(readers: readonly LangReader[]): LangGroup[] {
  const groups: LangGroup[] = [];
  for (const lang of DEALER_LANGS) {
    const own = readers.filter((r) => r.lang === lang);
    if (own.length > 0) groups.push({ lang, readers: own });
  }
  return groups;
}

/** The chip's own words: the language in its own script ("বাংলা"), never translated. */
export function chipText(lang: DealerLang): string {
  return DEALER_LANGUAGES[lang].name;
}

/** "chosen by the dealer" or "default, not chosen yet". */
export function chosenWords(chosen: boolean): string {
  return chosen ? 'chosen by the dealer' : 'default, not chosen yet';
}

/** True when every reader in the group picked the language. */
export function groupChosen(group: LangGroup): boolean {
  return group.readers.length > 0 && group.readers.every((r) => r.chosen);
}

/** Everybody in the group chose it, nobody did, or they differ. */
export function groupState(group: LangGroup): 'chosen' | 'default' | 'mixed' {
  const chosen = group.readers.filter((r) => r.chosen).length;
  if (chosen === 0) return 'default';
  return chosen === group.readers.length ? 'chosen' : 'mixed';
}

/**
 * The chip's tooltip: the English name and whether it was chosen. A group of readers who do not
 * agree (one chose it, one did not) says so person by person. `names` lists who is in the group,
 * for a chip that stands for people the row does not name (an outlet's row, a chat's header).
 */
export function chipTitle(group: LangGroup, opts: { names?: boolean } = {}): string {
  const english = DEALER_LANGUAGES[group.lang].english;
  const who = opts.names ? group.readers.map((r) => r.name).filter(Boolean) : [];
  const head = who.length > 0 ? `${english} (${who.join(', ')})` : english;
  const states = new Set(group.readers.map((r) => r.chosen));
  if (states.size > 1) {
    const each = group.readers.map((r) => `${r.name || 'Member'}: ${chosenWords(r.chosen)}`).join('; ');
    return `${head} · ${each}`;
  }
  return `${head} · ${chosenWords(groupChosen(group))}`;
}

/** What a screen reader says for the chip: the English name, not the script it cannot pronounce. */
export function chipSpeech(group: LangGroup, opts: { names?: boolean } = {}): string {
  return `Reads ${chipTitle(group, opts).replace(' · ', ', ')}`;
}

/**
 * The line under the user form's language box: when the person chose it, or that they have not
 * yet. `when` formats the date (the page passes its own formatter; the default is the ISO day).
 */
export function langChosenNote(
  u: Pick<User, 'langChosenAt'>,
  when: (iso: string) => string = (iso) => iso.slice(0, 10),
): string {
  return u.langChosenAt
    ? `Chosen by the dealer on ${when(u.langChosenAt)}.`
    : 'Not chosen yet: the app asks them once, the first time they open it.';
}

// ── the filter ──────────────────────────────────────────────────────────────────

/** "" is every language. */
export type LangFilter = DealerLang | '';

/** The entry for one language in the filter's list: "Hindi (हिंदी)", and just "Hinglish" or "English". */
export function langFilterLabel(lang: DealerLang): string {
  const { english, name } = DEALER_LANGUAGES[lang];
  return english === name ? english : `${english} (${name})`;
}

/** The language filter's list: All, then each of the registry's languages in its order. */
export const LANG_FILTER_OPTIONS: ReadonlyArray<{ value: LangFilter; label: string }> = [
  { value: '', label: 'All languages' },
  ...DEALER_LANGS.map((lang) => ({ value: lang as LangFilter, label: langFilterLabel(lang) })),
];

/** A `?lang=` value, or nothing when it is absent or not one of the registry's codes. */
export function parseLangFilter(raw: string | null | undefined): DealerLang | undefined {
  return raw && (DEALER_LANGS as readonly string[]).includes(raw) ? (raw as DealerLang) : undefined;
}

/**
 * What the page knows about an outlet's readers: still being read, could not be read, or here.
 * The languages come from a request of their own (the lists do not carry them), so a row can be
 * on screen before its languages are.
 */
export type ReadersLookup =
  | { state: 'loading' }
  | { state: 'failed' }
  | { state: 'ready'; readers: LangReader[] };

/** A row against the filter: it matches, it does not, or it cannot be told yet (loading or failed). */
export type LangVerdict = 'match' | 'no' | 'loading' | 'failed';

/** Does a lookup's readers include somebody who reads `lang`? */
export function verdictOf(
  lookup: ReadersLookup | undefined,
  lang: DealerLang,
  pick: (readers: LangReader[]) => LangReader[] = (r) => r,
): LangVerdict {
  if (!lookup || lookup.state === 'loading') return 'loading';
  if (lookup.state === 'failed') return 'failed';
  return pick(lookup.readers).some((r) => r.lang === lang) ? 'match' : 'no';
}

/** A list narrowed to one language, and how many rows could not be placed. */
export interface LangFiltered<T> {
  shown: T[];
  /** Rows whose languages are still being read: left out for now, counted so the page can say so. */
  loading: number;
  /** Rows whose languages could not be read: left out, counted so the page never hides them silently. */
  failed: number;
}

/**
 * Narrow rows to the ones that have a reader of `lang`. With no language chosen every row stays
 * and nothing is counted. A row that cannot be placed yet is NOT shown (it might not match) and is
 * counted instead, so the page can say "still checking 3" rather than look empty or wrong.
 */
export function filterByLang<T>(
  rows: readonly T[],
  lang: DealerLang | undefined,
  verdict: (row: T, lang: DealerLang) => LangVerdict,
): LangFiltered<T> {
  if (!lang) return { shown: [...rows], loading: 0, failed: 0 };
  const out: LangFiltered<T> = { shown: [], loading: 0, failed: 0 };
  for (const row of rows) {
    const v = verdict(row, lang);
    if (v === 'match') out.shown.push(row);
    else if (v === 'loading') out.loading += 1;
    else if (v === 'failed') out.failed += 1;
  }
  return out;
}

/**
 * The line under a list narrowed to a language when some rows could not be placed:
 * "Still checking 3 dealers." / "2 dealers could not be checked." Empty when all were placed.
 */
export function unplacedNote(
  counts: Pick<LangFiltered<unknown>, 'loading' | 'failed'>,
  noun: { one: string; many: string },
): string {
  const n = (count: number) => `${count} ${count === 1 ? noun.one : noun.many}`;
  const parts: string[] = [];
  if (counts.loading > 0) parts.push(`Still checking ${n(counts.loading)}.`);
  if (counts.failed > 0) {
    parts.push(`${n(counts.failed)} could not be checked, so ${counts.failed === 1 ? 'it is' : 'they are'} not listed.`);
  }
  return parts.join(' ');
}

// ── typing for a reader of an optional language ────────────────────────────────

/** The optional (not Hindi, Hinglish or English) languages among some readers, in registry order. */
export function optionalLangsOf(readers: readonly LangReader[]): DealerLang[] {
  return DEALER_LANGS.filter((lang) => !isBaseLang(lang) && readers.some((r) => r.lang === lang));
}

/** "Bengali", "Bengali and Urdu", "Bengali, Urdu and Odia". */
function namesOf(langs: readonly DealerLang[]): string {
  const names = langs.map((l) => DEALER_LANGUAGES[l].english);
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** What the team is told above the box. */
export interface ComposerNote {
  text: string;
  /** The optional languages it is about, for the chips beside it. */
  langs: DealerLang[];
}

const TRANSLATED_FOR_THEM = 'your words are translated for them (machine translation, they can see the original)';

/**
 * The note above the reply box for a chat with a reader of an optional language, or null when no
 * reader reads one (Hindi, Hinglish and English readers need no note: behaviour is as it was). A
 * chat read by one person in one optional language says "The dealer reads Bengali"; a chat with
 * several readers says which languages are in it, so the sentence never claims the whole chat
 * reads one.
 */
export function composerNote(readers: readonly LangReader[]): ComposerNote | null {
  const langs = optionalLangsOf(readers);
  if (langs.length === 0) return null;
  const everyone = readers.every((r) => r.lang === langs[0]);
  const text =
    langs.length === 1 && everyone
      ? `The dealer reads ${namesOf(langs)}: ${TRANSLATED_FOR_THEM}`
      : `This chat has readers in ${namesOf(langs)}: ${TRANSLATED_FOR_THEM}`;
  return { text, langs };
}

/**
 * How long a message from the team may go without its translation before the team is told there
 * is none. The server translates a few seconds after the message and tells the open inbox
 * (`message:translated`); when nothing arrives it was too short to translate, the model failed or
 * translation is switched off, and nothing else ever says so. Short, because a late arrival simply
 * replaces the "not translated" line.
 */
export const TRANSLATION_WAIT_MS = 45_000;

/** "Not translated" is left off messages older than this: the thread's history is not a list of notices. */
export const NOT_TRANSLATED_SHOWN_FOR_MS = 24 * 3_600_000;

/** One line under a message the team typed, for one optional language its readers read. */
export type SentInLine =
  | { kind: 'sent'; lang: DealerLang; text: string }
  | { kind: 'pending'; lang: DealerLang }
  | { kind: 'none'; lang: DealerLang };

function hasWords(by: SomeDealerWords | undefined): boolean {
  return !!by && Object.values(by).some((v) => (v ?? '').trim() !== '');
}

/**
 * What to say under a message a person at MDG typed, for each optional language among the chat's
 * readers. The message itself still shows what was typed.
 *  - the server stored the words in that language: "Sent in Bengali as: ...";
 *  - it stored a translation, but none for that language (its checks dropped it): not translated;
 *  - it stored nothing yet: translating, until the wait is over, then not translated.
 * Nothing for the machine's own messages, notices, a message not yet saved, one typed in that
 * language, or an old message that never got a translation.
 */
export function sentInLines(
  m: Pick<Message, 'id' | 'body' | 'senderRole' | 'system' | 'ai' | 'createdAt' | 'bodyByLang' | 'bodyLang'>,
  langs: readonly DealerLang[],
  now: number,
): SentInLine[] {
  if (m.system || m.ai || m.senderRole !== 'admin' || m.id.startsWith('tmp-') || !m.body?.trim()) return [];
  const age = now - Date.parse(m.createdAt);
  const stored = hasWords(m.bodyByLang);
  const lines: SentInLine[] = [];
  for (const lang of langs) {
    if (m.bodyLang === lang) continue;
    const text = (m.bodyByLang?.[lang] ?? '').trim();
    if (text) lines.push({ kind: 'sent', lang, text });
    else if (stored) lines.push({ kind: 'none', lang });
    else if (!Number.isFinite(age) || age < TRANSLATION_WAIT_MS) lines.push({ kind: 'pending', lang });
    else if (age < NOT_TRANSLATED_SHOWN_FOR_MS) lines.push({ kind: 'none', lang });
  }
  return lines;
}

/** The milliseconds until a pending line becomes "not translated", or null when none is pending. */
export function msUntilNotTranslated(
  m: Pick<Message, 'createdAt'>,
  lines: readonly SentInLine[],
  now: number,
): number | null {
  if (!lines.some((l) => l.kind === 'pending')) return null;
  const at = Date.parse(m.createdAt);
  if (!Number.isFinite(at)) return TRANSLATION_WAIT_MS;
  return Math.max(0, at + TRANSLATION_WAIT_MS - now);
}

/** What `message:translated` carries (`ServerToClientEvents` in `@dk/shared`). */
export interface TranslatedEvent {
  conversationId: string;
  messageId: string;
  bodyLang: DealerLang;
  bodyByLang: SomeDealerWords;
}

function sameWords(a: SomeDealerWords | undefined, b: SomeDealerWords): boolean {
  if (!a) return false;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if ((a as Record<string, string | undefined>)[k] !== (b as Record<string, string | undefined>)[k]) return false;
  }
  return true;
}

/**
 * The thread's cached pages with the server's translation put on the message the event names.
 * Idempotent: the same translation again, or a message this thread does not hold, gives back the
 * SAME array, so a repeated event re-renders nothing. Nothing is changed in place.
 */
export function applyTranslated(pages: Message[][], ev: TranslatedEvent): Message[][] {
  let changed = false;
  const next = pages.map((page) =>
    page.map((m) => {
      if (m.id !== ev.messageId) return m;
      if (m.bodyLang === ev.bodyLang && sameWords(m.bodyByLang, ev.bodyByLang)) return m;
      changed = true;
      return { ...m, bodyLang: ev.bodyLang, bodyByLang: ev.bodyByLang };
    }),
  );
  return changed ? next : pages;
}
