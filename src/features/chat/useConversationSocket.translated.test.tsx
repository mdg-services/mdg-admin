import { QueryClient, QueryClientProvider, type InfiniteData } from '@tanstack/react-query';
import { act, cleanup, renderHook } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Message } from '@dk/shared';

import { messagesKey } from '@/hooks/api/useMessages';

/**
 * The open chat hears `message:translated` when the server has stored the words the team typed in a
 * reader's language, and puts them on the message in its cache, so "Sent in Bengali as: ..." appears with
 * no reload. A repeat, another chat's event, or a message this chat does not hold changes nothing.
 */

type Handler = (payload: unknown) => void;
const handlers = new Map<string, Handler>();
const fakeSocket = {
  emit: vi.fn(),
  on: vi.fn((event: string, fn: Handler) => {
    handlers.set(event, fn);
  }),
  off: vi.fn((event: string) => {
    handlers.delete(event);
  }),
};
vi.mock('@/lib/socket', () => ({ getSocket: () => fakeSocket }));

const { useConversationSocket } = await import('./useConversationSocket');

const msg = (id: string): Message =>
  ({ id, conversationId: 'c1', senderRole: 'admin', body: `body ${id}`, attachments: [] }) as unknown as Message;

let client: QueryClient;
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);

const cached = () => client.getQueryData<InfiniteData<Message[]>>(messagesKey('c1'));

beforeEach(() => {
  handlers.clear();
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData<InfiniteData<Message[]>>(messagesKey('c1'), {
    pages: [[msg('m1'), msg('m2')]],
    pageParams: [undefined],
  });
});
afterEach(cleanup);

const translated = (extra: Record<string, unknown> = {}) => ({
  conversationId: 'c1',
  messageId: 'm2',
  bodyLang: 'en',
  bodyByLang: { en: 'body m2', bn: 'বডি' },
  ...extra,
});

describe('useConversationSocket: message:translated', () => {
  it('listens while the chat is open and stops when it closes', () => {
    const { unmount } = renderHook(() => useConversationSocket('c1'), { wrapper });
    expect(handlers.has('message:translated')).toBe(true);
    unmount();
    expect(handlers.has('message:translated')).toBe(false);
  });

  it('puts the stored translation on the message the event names', () => {
    renderHook(() => useConversationSocket('c1'), { wrapper });
    act(() => handlers.get('message:translated')!(translated()));
    const [m1, m2] = cached()!.pages[0]!;
    expect(m2).toMatchObject({ id: 'm2', bodyLang: 'en', bodyByLang: { en: 'body m2', bn: 'বডি' } });
    expect(m1).not.toHaveProperty('bodyByLang');
    // What the team typed is still the body.
    expect(m2!.body).toBe('body m2');
  });

  it('changes nothing for a repeat of the same event', () => {
    renderHook(() => useConversationSocket('c1'), { wrapper });
    act(() => handlers.get('message:translated')!(translated()));
    const once = cached();
    act(() => handlers.get('message:translated')!(translated()));
    expect(cached()).toBe(once);
  });

  it('ignores another chat’s event and a message this chat does not hold', () => {
    renderHook(() => useConversationSocket('c1'), { wrapper });
    const before = cached();
    act(() => handlers.get('message:translated')!(translated({ conversationId: 'c2' })));
    act(() => handlers.get('message:translated')!(translated({ messageId: 'elsewhere' })));
    expect(cached()).toBe(before);
  });
});
