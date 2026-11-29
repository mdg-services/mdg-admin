/**
 * THE TEAM'S ENGLISH READING of what a dealer typed in Odia, Bengali, Tamil or another optional
 * language. Pure, so the decisions read in one place and `lib/teamReading.test.ts` runs them.
 *
 * Nobody on the MDG team reads those languages, so the server makes a machine's English reading of a
 * dealer's words (`Message.teamReading`, with `from`: the language's code, named here from the
 * registry) and tells the open inbox with `message:teamReading`. The bubble shows it labelled
 * "Machine translation from Bengali" with the original one tap away, and the inbox list shows it in
 * place of the dealer's own line while that message is still the conversation's last. It is a reading aid: what the dealer typed is never replaced,
 * only covered until someone taps "See original".
 */
import { DEALER_LANGS, DEALER_LANGUAGES, isBaseLang, type Conversation, type DealerLang, type Message } from '@dk/shared';

/** What `message:teamReading` carries (`ServerToClientEvents` in `@dk/shared`). */
export interface TeamReadingEvent {
  conversationId: string;
  messageId: string;
  en: string;
  from: DealerLang;
  preview?: { for: string; text: string };
  /** Set when the reading is of a voice note's transcript: the note's storage key. */
  storageKey?: string;
}

/** Each dealer language's English name ("Odia", "Bengali"), from the registry. */
const LANGUAGE_NAME: Readonly<Record<DealerLang, string>> = Object.fromEntries(
  DEALER_LANGS.map((lang) => [lang, DEALER_LANGUAGES[lang].english]),
) as Record<DealerLang, string>;

/** The words of the label above a translated bubble and the tap back to the original. */
export function teamReadingLabels(from: DealerLang): { translated: string; original: string } {
  // A code this build does not know (a server newer than this page) is shown as it came.
  const name = LANGUAGE_NAME[from] ?? from;
  return {
    translated: `Machine translation from ${name} · may be wrong · See original`,
    original: `Original (${name}) · See translation`,
  };
}

/** How long a dealer's message in a language the team cannot read may go without a reading before the team is told there is none. */
export const NO_READING_AFTER_MS = 3 * 60_000;

/**
 * A LETTER of one of the optional languages' own scripts (Odia, Bengali, Telugu, Tamil, Gujarati, Urdu,
 * Kannada, Malayalam, Punjabi; not only a danda, a mark or a digit): the same test the server uses
 * to decide a reading is needed (`teamReadingPack.ts`). Devanagari is left out on purpose: it is Hindi
 * (which the team reads) as often as Marathi, and only the server knows who typed it.
 */
const OPTIONAL_LETTER =
  /(?=\p{L})[\p{Script=Oriya}\p{Script=Bengali}\p{Script=Telugu}\p{Script=Tamil}\p{Script=Gujarati}\p{Script=Arabic}\p{Script=Kannada}\p{Script=Malayalam}\p{Script=Gurmukhi}]/u;

/**
 * Is this a dealer's message in a language the team cannot read (Odia, Bengali, Tamil, Urdu...) that has
 * no English reading and, by now, will not get one? The server makes the reading once, a few seconds
 * after the message; if it failed, was refused or is switched off, nothing is stored and the bubble
 * would stay in the dealer's language for good, with nobody told. Three minutes is longer than the
 * model's own time limit, so a reading still on its way is not mislabelled.
 */
export function readingIsMissing(
  m: Pick<Message, 'id' | 'body' | 'senderRole' | 'system' | 'teamReading' | 'createdAt'>,
  now: number = Date.now(),
): boolean {
  if (m.system || m.senderRole === 'admin' || m.teamReading) return false;
  if (m.id.startsWith('tmp-')) return false;
  if (!m.body || !OPTIONAL_LETTER.test(m.body)) return false;
  const at = Date.parse(m.createdAt);
  return Number.isFinite(at) && now - at > NO_READING_AFTER_MS;
}

/**
 * A dealer's voice note that nobody ever listened to: no transcript at all, so no reading either. The AI
 * first line listens only when it answers (it stands down while a person is on the thread, in the manager
 * group, with listening switched off), so for a dealer of an optional language (Odia, Bengali, Tamil...)
 * the team has audio it cannot understand and would otherwise be shown a bare player with no hint. `lang`
 * is the thread's language as the inbox reads it.
 */
export function voiceNotHeardIsMissing(
  m: Pick<Message, 'id' | 'senderRole' | 'system' | 'attachments' | 'createdAt'>,
  lang: DealerLang,
  now: number = Date.now(),
): boolean {
  if (isBaseLang(lang) || m.system || m.senderRole === 'admin' || m.id.startsWith('tmp-')) return false;
  const at = Date.parse(m.createdAt);
  if (!Number.isFinite(at) || now - at <= NO_READING_AFTER_MS) return false;
  return m.attachments.some((a) => a.kind === 'audio' && !a.transcript?.trim());
}

/**
 * The same for a dealer's VOICE NOTE: its transcript is in such a language and, by now, no English reading is
 * coming. The transcript is written a few seconds after the note by the AI first line, so the
 * clock runs from the message and the note's reading is looked for on the note itself.
 */
export function voiceReadingIsMissing(
  m: Pick<Message, 'id' | 'senderRole' | 'system' | 'attachments' | 'createdAt'>,
  now: number = Date.now(),
): boolean {
  if (m.system || m.senderRole === 'admin' || m.id.startsWith('tmp-')) return false;
  const at = Date.parse(m.createdAt);
  if (!Number.isFinite(at) || now - at <= NO_READING_AFTER_MS) return false;
  return m.attachments.some(
    (a) => a.kind === 'audio' && !a.transcriptTeam && !!a.transcript && OPTIONAL_LETTER.test(a.transcript),
  );
}

/**
 * The thread's cached pages with the English reading put on the message the event names.
 * Idempotent: the same reading again, or a message this thread does not hold, gives back the
 * SAME array, so a repeated event re-renders nothing. Nothing is changed in place.
 */
export function applyTeamReading(pages: Message[][], ev: TeamReadingEvent): Message[][] {
  const en = ev.en.trim();
  if (!en) return pages;
  let changed = false;
  const next = pages.map((page) =>
    page.map((m) => {
      if (m.id !== ev.messageId) return m;
      // A voice note's reading goes on that note, not on the message: a message can carry a typed
      // caption AND a note, and the two are read separately.
      if (ev.storageKey) {
        let hit = false;
        const attachments = m.attachments.map((a) => {
          if (a.storageKey !== ev.storageKey || a.kind !== 'audio' || a.transcriptTeam?.en === en) return a;
          hit = true;
          return { ...a, transcriptTeam: { en, from: ev.from } };
        });
        if (!hit) return m;
        changed = true;
        return { ...m, attachments };
      }
      if (m.teamReading?.en === en) return m;
      changed = true;
      return { ...m, teamReading: { en, from: ev.from } };
    }),
  );
  return changed ? next : pages;
}

/**
 * The line the inbox list shows for a conversation: the English reading of a message in such a language
 * while it is still the last one (the reading was made from exactly the line the conversation
 * still carries), else the line as stored. `translated` tells the row to say so.
 */
export function teamPreviewOf(
  c: Pick<Conversation, 'lastMessagePreview' | 'lastMessagePreviewTeam'>,
): { text: string; translated: boolean } {
  const team = c.lastMessagePreviewTeam;
  if (team && team.text && team.for === c.lastMessagePreview) {
    return { text: team.text, translated: true };
  }
  return { text: c.lastMessagePreview ?? '', translated: false };
}
