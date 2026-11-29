import { act, cleanup, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { DealerLang, Message } from '@dk/shared';

import { TRANSLATION_WAIT_MS, composerNote, type LangReader } from '@/lib/readerLangs';

import { ComposerLangNote, SentInLanguage, ThreadLangsContext } from './SentInLanguage';

/*
 * What the team is told about words they type for a reader of an optional language, before sending
 * (the note above the box) and after (the line under the message).
 */

const SENT_AT = Date.parse('2026-11-27T10:00:00.000Z');

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(SENT_AT + 2_000);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const reader = (id: string, lang: DealerLang, chosen = true): LangReader => ({
  userId: id,
  name: `Person ${id}`,
  lang,
  chosen,
});

const teamMessage = (extra: Partial<Message> = {}): Message =>
  ({
    id: 'm1',
    conversationId: 'c1',
    senderId: 'admin1',
    senderRole: 'admin',
    body: 'Please send the tanker today.',
    createdAt: new Date(SENT_AT).toISOString(),
    attachments: [],
    ...extra,
  }) as unknown as Message;

function line(message: Message, langs: readonly DealerLang[]) {
  return render(
    <ThreadLangsContext.Provider value={langs}>
      <SentInLanguage message={message} />
    </ThreadLangsContext.Provider>,
  );
}

describe('ComposerLangNote', () => {
  it('says the dealer reads the language and that the words are machine-translated, with the language chip', () => {
    const readers = [reader('a', 'bn')];
    render(<ComposerLangNote note={composerNote(readers)!} readers={readers} />);
    const note = screen.getByTestId('composer-lang-note');
    expect(note).toHaveTextContent(
      'The dealer reads Bengali: your words are translated for them (machine translation, they can see the original)',
    );
    expect(within(note).getByTestId('lang-chip-bn')).toHaveTextContent('বাংলা');
  });

  it('shows a chip for each optional language of a chat with readers in several, and none for Hindi or English', () => {
    const readers = [reader('a', 'bn'), reader('b', 'ur', false), reader('c', 'hi'), reader('d', 'en')];
    render(<ComposerLangNote note={composerNote(readers)!} readers={readers} />);
    const note = screen.getByTestId('composer-lang-note');
    expect(note).toHaveTextContent('This chat has readers in Bengali and Urdu:');
    expect(within(note).getAllByTestId(/^lang-chip-/).map((c) => c.getAttribute('data-testid'))).toEqual([
      'lang-chip-bn',
      'lang-chip-ur',
    ]);
  });
});

describe('SentInLanguage', () => {
  it('shows “Sent in Bengali as: …” in the reader’s script when the server stored the translation', () => {
    line(
      teamMessage({ bodyLang: 'en', bodyByLang: { en: 'Please send the tanker today.', bn: 'আজ ট্যাঙ্কার পাঠান।' } }),
      ['bn'],
    );
    const sent = screen.getByTestId('sent-in-bn');
    expect(sent).toHaveTextContent('Sent in Bengali as: আজ ট্যাঙ্কার পাঠান।');
    const words = within(sent).getByText('আজ ট্যাঙ্কার পাঠান।');
    expect(words).toHaveAttribute('lang', 'bn');
    expect(words).toHaveAttribute('dir', 'ltr');
  });

  it('marks Urdu words right to left', () => {
    line(teamMessage({ bodyLang: 'en', bodyByLang: { en: 'x', ur: 'آج ٹینکر بھیجیں۔' } }), ['ur']);
    const words = within(screen.getByTestId('sent-in-ur')).getByText('آج ٹینکر بھیجیں۔');
    expect(words).toHaveAttribute('lang', 'ur');
    expect(words).toHaveAttribute('dir', 'rtl');
  });

  it('says “Translating…” right after sending, then “Not translated” on its own when the wait is over', () => {
    line(teamMessage(), ['bn']);
    expect(screen.getByTestId('translating-bn')).toHaveTextContent('Translating for Bengali…');
    expect(screen.queryByTestId('not-translated-bn')).toBeNull();

    act(() => {
      vi.advanceTimersByTime(TRANSLATION_WAIT_MS + 100);
    });
    expect(screen.queryByTestId('translating-bn')).toBeNull();
    expect(screen.getByTestId('not-translated-bn')).toHaveTextContent(
      'Not translated: the dealer reads your words as typed',
    );
  });

  it('turns “Translating…” into the translation when it arrives in time (the message is updated)', () => {
    const { rerender } = line(teamMessage(), ['bn']);
    expect(screen.getByTestId('translating-bn')).toBeInTheDocument();
    rerender(
      <ThreadLangsContext.Provider value={['bn']}>
        <SentInLanguage
          message={teamMessage({ bodyLang: 'en', bodyByLang: { en: 'Please send the tanker today.', bn: 'আজ ট্যাঙ্কার পাঠান।' } })}
        />
      </ThreadLangsContext.Provider>,
    );
    expect(screen.queryByTestId('translating-bn')).toBeNull();
    expect(screen.getByTestId('sent-in-bn')).toHaveTextContent('আজ ট্যাঙ্কার পাঠান।');
  });

  it('says “Not translated” at once when the server stored other languages but dropped this one', () => {
    line(teamMessage({ bodyLang: 'en', bodyByLang: { en: 'x', hi: 'आज टैंकर भेजें।' } }), ['bn']);
    expect(screen.getByTestId('not-translated-bn')).toHaveTextContent('Not translated');
    expect(screen.queryByTestId('translating-bn')).toBeNull();
  });

  it('names the language on each line when the chat has readers of several', () => {
    line(teamMessage(), ['bn', 'ur']);
    expect(screen.getByTestId('translating-bn')).toHaveTextContent('Translating for Bengali…');
    expect(screen.getByTestId('translating-ur')).toHaveTextContent('Translating for Urdu…');
    act(() => {
      vi.advanceTimersByTime(TRANSLATION_WAIT_MS + 100);
    });
    expect(screen.getByTestId('not-translated-bn')).toHaveTextContent(
      'Not translated for Bengali: the dealer reads your words as typed',
    );
    expect(screen.getByTestId('not-translated-ur')).toHaveTextContent(
      'Not translated for Urdu: the dealer reads your words as typed',
    );
  });

  it('shows the language that was translated and says the other one was not, when the server dropped one', () => {
    line(teamMessage({ bodyLang: 'en', bodyByLang: { en: 'x', bn: 'বাংলা লেখা' } }), ['bn', 'ur']);
    expect(screen.getByTestId('sent-in-bn')).toHaveTextContent('Sent in Bengali as: বাংলা লেখা');
    expect(screen.getByTestId('not-translated-ur')).toHaveTextContent(
      'Not translated for Urdu: the dealer reads your words as typed',
    );
    expect(screen.queryByTestId('translating-ur')).toBeNull();
  });

  it('draws nothing when every reader of the chat reads Hindi, Hinglish or English (no languages in the thread)', () => {
    const { container } = line(teamMessage(), []);
    expect(container).toBeEmptyDOMElement();
  });

  it('draws nothing under a dealer’s message, an AI message or a notice', () => {
    for (const extra of [
      { senderRole: 'dealer-owner' },
      { ai: true },
      { system: true },
    ] as Partial<Message>[]) {
      const { container } = line(teamMessage(extra), ['bn']);
      expect(container).toBeEmptyDOMElement();
      cleanup();
    }
  });

  it('draws nothing for words the team typed in that very language', () => {
    const { container } = line(teamMessage({ bodyLang: 'bn', bodyByLang: { bn: 'আজ ট্যাঙ্কার পাঠান।' } }), ['bn']);
    expect(container).toBeEmptyDOMElement();
  });
});
