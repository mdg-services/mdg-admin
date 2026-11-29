import { cleanup, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import type { Message } from '@dk/shared';

import { DealerViewContext, type DealerViewValue } from './DealerCards';
import { MessageBubble } from './MessageBubble';

/**
 * An MDG notice as the inbox draws it for a reader of each language: the coloured
 * strip over an announcement is the one part the server writes per reader, and the
 * words under it are shown exactly as written.
 */

afterEach(cleanup);

const BASE: DealerViewValue = {
  lang: 'hi',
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

const announcement = {
  id: 'm1',
  conversationId: 'c1',
  senderId: 'a1',
  senderRole: 'admin',
  system: true,
  body: 'Aaj se naya facility shuru hai.',
  createdAt: '2026-11-20T10:00:00.000Z',
  attachments: [],
  announcement: { title: 'Nayi suvidha', tone: 'important' },
} as unknown as Message;

function bubble(lang: DealerViewValue['lang'], message: Message = announcement) {
  return render(
    <DealerViewContext.Provider value={{ ...BASE, lang }}>
      <MessageBubble message={message} currentUserId="u1" />
    </DealerViewContext.Provider>,
  );
}

describe('Odia words in a bubble', () => {
  it('are marked Odia so the browser shapes them with room to breathe', () => {
    const { container } = bubble('or', {
      ...announcement,
      announcement: undefined,
      body: 'ଆଜିର ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ।',
    } as Message);
    const words = screen.getByText('ଆଜିର ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ।');
    expect(words.closest('[lang="or"]')).not.toBeNull();
    expect(container.querySelector('[lang="or"]')?.className).toMatch(/leading-\[1\.6\]/);
  });
});
