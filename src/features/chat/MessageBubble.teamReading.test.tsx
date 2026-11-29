import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import type { Message } from '@dk/shared';

import { DealerViewContext, type DealerViewValue } from './DealerCards';
import { MessageBubble } from './MessageBubble';

/**
 * An Odia dealer's words in the inbox thread: nobody on the team reads Odia, so the bubble shows a
 * machine's English reading first, says so, and keeps the dealer's own words one tap away.
 */

afterEach(cleanup);

const BASE: DealerViewValue = {
  lang: 'or',
  setup: undefined,
  portalLogins: undefined,
  portalLoginsFailed: false,
  mockDrill: undefined,
  declarations: undefined,
  outletDetails: undefined,
  canEdit: true,
  group: false,
  dealerIds: undefined,
};

const ODIA = 'ଟାଙ୍କ ଖାଲି ହୋଇଯାଇଛି, ଆଜି ଟ୍ୟାଙ୍କର ପଠାନ୍ତୁ।';
const ENGLISH = 'The tank has run empty, please send the tanker today.';

const dealerMessage = (extra: Partial<Message> = {}): Message =>
  ({
    id: 'm1',
    conversationId: 'c1',
    senderId: 'dealer1',
    senderRole: 'dealer-owner',
    body: ODIA,
    createdAt: '2026-11-21T10:00:00.000Z',
    attachments: [],
    ...extra,
  }) as unknown as Message;

function bubble(message: Message) {
  return render(
    <DealerViewContext.Provider value={BASE}>
      <MessageBubble message={message} currentUserId="admin1" />
    </DealerViewContext.Provider>,
  );
}

describe('a dealer’s Odia words with an English reading', () => {
  it('shows the English first, labelled as a translation from Odia', () => {
    bubble(dealerMessage({ teamReading: { en: ENGLISH, from: 'or' } }));
    expect(screen.getByText(ENGLISH)).toBeInTheDocument();
    expect(screen.queryByText(ODIA)).not.toBeInTheDocument();
    expect(screen.getByTestId('team-reading-toggle')).toHaveTextContent('Machine translation from Odia · may be wrong · See original');
  });

  it('marks the English text English so the browser does not shape it as Odia', () => {
    bubble(dealerMessage({ teamReading: { en: ENGLISH, from: 'or' } }));
    expect(screen.getByText(ENGLISH).closest('[lang]')).toHaveAttribute('lang', 'en');
  });

  it('shows the dealer’s own words, as Odia, one tap away — and goes back', () => {
    bubble(dealerMessage({ teamReading: { en: ENGLISH, from: 'or' } }));
    fireEvent.click(screen.getByTestId('team-reading-toggle'));
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByText(ENGLISH)).not.toBeInTheDocument();
    expect(screen.getByText(ODIA).closest('[lang]')).toHaveAttribute('lang', 'or');
    expect(screen.getByTestId('team-reading-toggle')).toHaveTextContent('Original (Odia) · See translation');
    fireEvent.click(screen.getByTestId('team-reading-toggle'));
    expect(screen.getByText(ENGLISH)).toBeInTheDocument();
  });

  it('is drawn as before — Odia only, no label — until the reading arrives', () => {
    bubble(dealerMessage());
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByTestId('team-reading-toggle')).not.toBeInTheDocument();
  });

  it('switches to the English when the reading arrives on the same bubble', () => {
    const { rerender } = bubble(dealerMessage());
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    rerender(
      <DealerViewContext.Provider value={BASE}>
        <MessageBubble message={dealerMessage({ teamReading: { en: ENGLISH, from: 'or' } })} currentUserId="admin1" />
      </DealerViewContext.Provider>,
    );
    expect(screen.getByText(ENGLISH)).toBeInTheDocument();
  });
});

const voiceMessage = (note: Record<string, unknown> = {}, extra: Partial<Message> = {}): Message =>
  dealerMessage({
    body: '',
    attachments: [
      {
        storageKey: 'chat/c1/files/note.webm',
        filename: 'note.webm',
        contentType: 'audio/webm',
        size: 40_000,
        kind: 'audio',
        durationMs: 8000,
        url: 'https://signed.example/note',
        transcript: ODIA,
        ...note,
      },
    ] as unknown as Message['attachments'],
    ...extra,
  });

describe('a dealer’s Odia voice note with an English reading', () => {
  it('shows the English under the player, labelled, with the words as heard one tap away', () => {
    bubble(voiceMessage({ transcriptTeam: { en: ENGLISH, from: 'or' } }));
    expect(screen.getByText(ENGLISH)).toBeInTheDocument();
    expect(screen.queryByText(ODIA)).not.toBeInTheDocument();
    expect(screen.getByText(ENGLISH).closest('[lang]')).toHaveAttribute('lang', 'en');
    expect(screen.getByTestId('voice-reading-toggle')).toHaveTextContent('Machine translation from Odia · may be wrong · See original');
    fireEvent.click(screen.getByTestId('voice-reading-toggle'));
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByText(ENGLISH)).not.toBeInTheDocument();
    expect(screen.getByTestId('voice-reading-toggle')).toHaveTextContent('Original (Odia) · See translation');
  });

  it('is drawn as before — the heard words, no label — until the reading arrives', () => {
    bubble(voiceMessage());
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByTestId('voice-reading-toggle')).not.toBeInTheDocument();
  });

  it('shows no toggle when the note has no transcript at all', () => {
    bubble(voiceMessage({ transcript: undefined, transcriptTeam: { en: ENGLISH, from: 'or' } }));
    expect(screen.queryByTestId('voice-reading-toggle')).not.toBeInTheDocument();
    expect(screen.queryByText(ENGLISH)).not.toBeInTheDocument();
  });

  it('shows the Odia as heard with Odia letter spacing and an Odia language tag', () => {
    bubble(voiceMessage({ transcriptTeam: { en: ENGLISH, from: 'or' } }));
    fireEvent.click(screen.getByTestId('voice-reading-toggle'));
    const shown = screen.getByText(ODIA).closest('[lang]')!;
    expect(shown).toHaveAttribute('lang', 'or');
    expect(shown.className).toContain('leading-[1.6]');
  });

  it('says which part has no reading, in words for that part', () => {
    // The note's words are Odia and no reading came.
    bubble(voiceMessage({}, { createdAt: '2026-11-21T09:00:00.000Z' }));
    expect(screen.getByTestId('team-reading-missing')).toHaveTextContent('No English reading available for this voice note');
    cleanup();
    // The typed caption is Odia and no reading came: that is what is named, not the note.
    bubble(voiceMessage({ transcript: undefined }, { body: ODIA, createdAt: '2026-11-21T09:00:00.000Z' }));
    expect(screen.getByTestId('team-reading-missing')).toHaveTextContent('No English reading available for this message');
    cleanup();
    // A note nobody listened to, in an Odia thread (these tests draw the thread as Odia).
    bubble(voiceMessage({ transcript: undefined }, { createdAt: '2026-11-21T09:00:00.000Z' }));
    expect(screen.getByTestId('team-reading-missing')).toHaveTextContent('Voice note not transcribed, so there is no English reading');
  });

  it('says there is no English reading when the words are Odia, none came, and it is old', () => {
    bubble(voiceMessage({}, { createdAt: '2026-11-21T09:00:00.000Z' }));
    expect(screen.getByTestId('team-reading-missing')).toBeInTheDocument();
    cleanup();
    bubble(voiceMessage({}, { createdAt: new Date().toISOString() }));
    expect(screen.queryByTestId('team-reading-missing')).not.toBeInTheDocument();
    cleanup();
    bubble(voiceMessage({ transcriptTeam: { en: ENGLISH, from: 'or' } }, { createdAt: '2026-11-21T09:00:00.000Z' }));
    expect(screen.queryByTestId('team-reading-missing')).not.toBeInTheDocument();
  });
});

describe('an Odia message that got no reading', () => {
  const longAgo = '2026-11-21T09:00:00.000Z';

  it('says so once it is old enough that none is coming, so nobody waits for it', () => {
    bubble(dealerMessage({ createdAt: longAgo }));
    expect(screen.getByTestId('team-reading-missing')).toHaveTextContent('No English reading available for this message');
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByTestId('team-reading-toggle')).not.toBeInTheDocument();
  });

  it('says nothing when the message is fresh, has a reading, or is not Odia', () => {
    bubble(dealerMessage({ createdAt: new Date().toISOString() }));
    expect(screen.queryByTestId('team-reading-missing')).not.toBeInTheDocument();
    cleanup();
    bubble(dealerMessage({ createdAt: longAgo, teamReading: { en: ENGLISH, from: 'or' } }));
    expect(screen.queryByTestId('team-reading-missing')).not.toBeInTheDocument();
    cleanup();
    bubble(dealerMessage({ createdAt: longAgo, body: 'Send the tanker today' }));
    expect(screen.queryByTestId('team-reading-missing')).not.toBeInTheDocument();
  });
});

describe('what is never read for the team', () => {
  it('MDG’s own words are shown exactly as written, even if a reading were somehow present', () => {
    bubble(
      dealerMessage({
        senderRole: 'admin',
        senderId: 'admin2',
        body: 'Your report is ready.',
        teamReading: { en: 'something else', from: 'or' },
      }),
    );
    expect(screen.getByText('Your report is ready.')).toBeInTheDocument();
    expect(screen.queryByText('something else')).not.toBeInTheDocument();
    expect(screen.queryByTestId('team-reading-toggle')).not.toBeInTheDocument();
  });
});
