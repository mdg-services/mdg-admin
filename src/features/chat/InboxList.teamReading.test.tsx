import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import type { Conversation } from '@dk/shared';

import { ConversationRow } from './InboxList';

/**
 * The inbox list line for an Odia dealer's last message: the English reading while that message is
 * still the last one, with a VISIBLE "Translated:" cue (a phone has no hover), else the line as stored.
 */

afterEach(cleanup);

const ODIA = 'ଟାଙ୍କ ଖାଲି ହୋଇଯାଇଛି, ଆଜି ଟ୍ୟାଙ୍କର ପଠାନ୍ତୁ।';
const ENGLISH = 'The tank has run empty, please send the tanker today.';

const convo = (extra: Partial<Conversation> = {}): Conversation =>
  ({
    id: 'c1',
    dealerId: 'd1',
    dealerCode: '3E',
    userId: 'u1',
    memberName: 'Owner',
    memberRole: 'dealer-owner',
    kind: 'support',
    status: 'OPEN',
    lastMessageAt: '2026-11-21T10:00:00.000Z',
    lastMessagePreview: ODIA,
    unreadByAdmin: false,
    unreadByDealer: false,
    createdAt: '2026-11-21T09:00:00.000Z',
    updatedAt: '2026-11-21T10:00:00.000Z',
    ...extra,
  }) as unknown as Conversation;

function row(c: Conversation) {
  return render(<ConversationRow conversation={c} selected={false} now={Date.parse('2026-11-21T10:05:00.000Z')} onOpen={() => undefined} />);
}

describe('the inbox list line for an Odia dealer’s message', () => {
  it('shows the English reading with a visible “Translated:” cue, and not the Odia', () => {
    row(convo({ lastMessagePreviewTeam: { for: ODIA, text: ENGLISH } }));
    expect(screen.getByText('Translated:')).toBeVisible();
    expect(screen.getByText(ENGLISH, { exact: false })).toBeInTheDocument();
    expect(screen.queryByText(ODIA)).not.toBeInTheDocument();
  });

  it('never names Odia for a reading of another language: the line carries no language, so its tooltip names none', () => {
    const BENGALI = 'ট্যাঙ্ক খালি, আজ ট্যাঙ্কার পাঠান।';
    row(convo({ lastMessagePreview: BENGALI, lastMessagePreviewTeam: { for: BENGALI, text: ENGLISH } }));
    expect(screen.getByText('Translated:')).toBeVisible();
    const line = screen.getByText(ENGLISH, { exact: false });
    expect(line.getAttribute('title')).toBe('Machine translation into English');
    expect(document.body.innerHTML).not.toMatch(/Odia/);
  });

  it('shows the line as stored, with no cue, once a newer message has replaced it', () => {
    row(convo({ lastMessagePreview: 'Thank you', lastMessagePreviewTeam: { for: ODIA, text: ENGLISH } }));
    expect(screen.getByText('Thank you')).toBeInTheDocument();
    expect(screen.queryByText('Translated:')).not.toBeInTheDocument();
    expect(screen.queryByText(ENGLISH, { exact: false })).not.toBeInTheDocument();
  });

  it('shows the Odia line as stored, with no cue, when there is no reading yet', () => {
    row(convo());
    expect(screen.getByText(ODIA)).toBeInTheDocument();
    expect(screen.queryByText('Translated:')).not.toBeInTheDocument();
  });
});
