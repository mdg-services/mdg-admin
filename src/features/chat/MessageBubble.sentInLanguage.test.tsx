import { act, cleanup, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { DealerLang, Message } from '@dk/shared';

import { ThreadLangsContext } from '@/features/language/SentInLanguage';
import { TRANSLATION_WAIT_MS } from '@/lib/readerLangs';

import { DealerViewContext, type DealerViewValue } from './DealerCards';
import { MessageBubble } from './MessageBubble';

/**
 * The team's own screen for words they typed to a dealer who reads an optional language: the bubble
 * keeps showing exactly what the team typed, and a line under it says what the dealer reads ("Sent in
 * Bengali as: ...") or that nothing was translated. Nothing changes for a chat whose readers all read
 * Hindi, Hinglish or English.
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

const BASE: DealerViewValue = {
  lang: 'bn',
  setup: undefined,
  portalLogins: undefined,
  portalLoginsFailed: false,
  mockDrill: undefined,
  declarations: undefined,
  outletDetails: undefined,
  videoList: undefined,
  canEdit: true,
  group: false,
  dealerIds: undefined,
};

const TYPED = 'Please send the tanker today.';
const BENGALI = 'আজ ট্যাঙ্কার পাঠান।';

const teamMessage = (extra: Partial<Message> = {}): Message =>
  ({
    id: 'm1',
    conversationId: 'c1',
    senderId: 'admin1',
    senderRole: 'admin',
    body: TYPED,
    createdAt: new Date(SENT_AT).toISOString(),
    attachments: [],
    ...extra,
  }) as unknown as Message;

function bubble(message: Message, langs: readonly DealerLang[]) {
  return render(
    <DealerViewContext.Provider value={BASE}>
      <ThreadLangsContext.Provider value={langs}>
        <MessageBubble message={message} currentUserId="admin1" />
      </ThreadLangsContext.Provider>
    </DealerViewContext.Provider>,
  );
}

describe('a message the team typed, for a reader of an optional language', () => {
  it('keeps showing what the team typed, with “Sent in Bengali as: …” under it once the server stored the translation', () => {
    bubble(teamMessage({ bodyLang: 'en', bodyByLang: { en: TYPED, bn: BENGALI } }), ['bn']);
    expect(screen.getByText(TYPED)).toBeInTheDocument();
    expect(screen.getByTestId('sent-in-bn')).toHaveTextContent(`Sent in Bengali as: ${BENGALI}`);
  });

  it('says “Translating…” first, and “Not translated: the dealer reads your words as typed” when none came', () => {
    bubble(teamMessage(), ['bn']);
    expect(screen.getByText(TYPED)).toBeInTheDocument();
    expect(screen.getByTestId('translating-bn')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(TRANSLATION_WAIT_MS + 100);
    });
    expect(screen.getByText(TYPED)).toBeInTheDocument();
    expect(screen.getByTestId('not-translated-bn')).toHaveTextContent(
      'Not translated: the dealer reads your words as typed',
    );
  });

  it('shows a line for each optional language of the chat', () => {
    bubble(teamMessage({ bodyLang: 'en', bodyByLang: { en: TYPED, bn: BENGALI } }), ['bn', 'ur']);
    expect(within(screen.getByTestId('sent-in-language')).getAllByRole('paragraph')).toHaveLength(2);
    expect(screen.getByTestId('sent-in-bn')).toBeInTheDocument();
    expect(screen.getByTestId('not-translated-ur')).toHaveTextContent('Not translated for Urdu');
  });

  it('draws no line when every reader of the chat reads Hindi, Hinglish or English', () => {
    bubble(teamMessage({ bodyLang: 'en', bodyByLang: { en: TYPED, hi: 'आज टैंकर भेजें।' } }), []);
    expect(screen.getByText(TYPED)).toBeInTheDocument();
    expect(screen.queryByTestId('sent-in-language')).toBeNull();
  });

  it('draws no line under the dealer’s own message', () => {
    bubble(teamMessage({ senderRole: 'dealer-owner', senderId: 'dealer1' }), ['bn']);
    expect(screen.getByText(TYPED)).toBeInTheDocument();
    expect(screen.queryByTestId('sent-in-language')).toBeNull();
    expect(screen.queryByTestId('translating-bn')).toBeNull();
  });

  it('draws no line under a notice', () => {
    bubble(teamMessage({ system: true }), ['bn']);
    expect(screen.queryByTestId('sent-in-language')).toBeNull();
  });
});
