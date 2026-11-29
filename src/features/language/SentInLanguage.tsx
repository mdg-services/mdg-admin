import * as React from 'react';

import {
  langGroups,
  msUntilNotTranslated,
  sentInLines,
  type ComposerNote,
  type LangReader,
} from '@/lib/readerLangs';
import { DEALER_LANGUAGES, type DealerLang, type Message } from '@dk/shared';

import { LangChip } from './LangChip';

/*
 * What the team is told about words they type for a reader of an optional language (Bengali,
 * Urdu, Odia and the rest). The dealer's app shows the words in their own language, translated by
 * a machine; the team's screen keeps showing exactly what was typed.
 *
 *  - BEFORE sending: a note above the box, with the language chip (`ComposerLangNote`).
 *  - AFTER sending: a line under the message (`SentInLanguage`): what the server stored for that
 *    language ("Sent in Bengali as: ..."), "Translating..." for a few seconds, or "Not translated"
 *    when the server stored nothing (the words were too short, a check dropped the translation, or
 *    translation is switched off).
 */

/**
 * The optional languages the open chat's readers read, provided by the inbox page around the
 * thread. Empty (the default) means every reader reads Hindi, Hinglish or English, and a bubble
 * draws no line: behaviour is exactly what it was.
 */
export const ThreadLangsContext = React.createContext<readonly DealerLang[]>([]);

/** The note above the reply box, with a chip for each optional language the chat is read in. */
export function ComposerLangNote({
  note,
  readers,
}: {
  note: ComposerNote;
  readers: readonly LangReader[];
}) {
  const groups = langGroups(readers).filter((g) => note.langs.includes(g.lang));
  return (
    <div
      data-testid="composer-lang-note"
      className="flex items-start gap-2 rounded-md bg-surface-2 px-2.5 py-1.5 text-xs text-text-muted"
    >
      <span className="flex shrink-0 flex-wrap items-center gap-1">
        {groups.map((g) => (
          <LangChip key={g.lang} group={g} names spell={false} />
        ))}
      </span>
      <span className="min-w-0 flex-1 pt-0.5">{note.text}</span>
    </div>
  );
}

/**
 * The line(s) under a message a person at MDG typed. Draws nothing for any other message, so it
 * can sit under every bubble. A "Translating..." line turns itself into "Not translated" when
 * the wait is over, with no help from the page.
 */
export function SentInLanguage({ message }: { message: Message }) {
  const langs = React.useContext(ThreadLangsContext);
  const [now, setNow] = React.useState(() => Date.now());
  const lines = langs.length > 0 ? sentInLines(message, langs, now) : [];
  const wait = msUntilNotTranslated(message, lines, now);
  React.useEffect(() => {
    if (wait === null) return;
    // A little past the deadline, so the clock the line reads has certainly crossed it.
    const t = window.setTimeout(() => setNow(Date.now()), wait + 50);
    return () => window.clearTimeout(t);
  }, [wait]);

  if (lines.length === 0) return null;
  const several = langs.length > 1;
  return (
    <div data-testid="sent-in-language" className="grid gap-0.5 pb-1 pl-[6px] pr-[76px] text-[11px] leading-snug text-text-muted">
      {lines.map((line) => {
        const info = DEALER_LANGUAGES[line.lang];
        if (line.kind === 'sent') {
          return (
            <p key={line.lang} data-testid={`sent-in-${line.lang}`}>
              <span className="font-medium">Sent in {info.english} as:</span>{' '}
              <span lang={info.htmlLang} dir={info.dir} className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                {line.text}
              </span>
            </p>
          );
        }
        if (line.kind === 'pending') {
          return (
            <p key={line.lang} data-testid={`translating-${line.lang}`}>
              Translating for {info.english}…
            </p>
          );
        }
        return (
          <p key={line.lang} data-testid={`not-translated-${line.lang}`}>
            Not translated{several ? ` for ${info.english}` : ''}: the dealer reads your words as typed
          </p>
        );
      })}
    </div>
  );
}
