import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import type * as ApiModule from '@/lib/api';
import type { Message } from '@dk/shared';

const postMock = vi.fn();
vi.mock('@/lib/api', async (importOriginal) => {
  const real = await importOriginal<typeof ApiModule>();
  return { ...real, api: { ...real.api, post: (...args: unknown[]) => postMock(...args) } };
});

const { AskAiToAnswerDialog } = await import('./AskAiToAnswerDialog');
const { MessageActionsMenu } = await import('./MessageActionsMenu');

/**
 * "Ask AI to answer…": a team member has the AI answer one dealer message now, with an
 * optional instruction only the team sees.
 */

beforeEach(() => {
  postMock.mockReset();
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: true,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  }));
});

afterEach(cleanup);

const DEALER_MSG = {
  id: 'm1',
  conversationId: 'c1',
  senderId: 'u1',
  senderRole: 'dealer-owner',
  body: 'UPS kaam nahi kar raha',
  attachments: [],
  readBy: [],
  createdAt: new Date().toISOString(),
} as unknown as Message;

function wrap(node: React.ReactNode) {
  return render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}>
      <ToastProvider>{node}</ToastProvider>
    </QueryClientProvider>,
  );
}

describe('the message menu', () => {
  const base = {
    anchor: { x: 10, y: 10 },
    currentUserId: 'admin-1',
    onReply: () => {},
    onToggleReaction: () => {},
    onOpenInfo: () => {},
    onClose: () => {},
  };

  it('offers "Ask AI to answer…" on a dealer message', () => {
    const onAskAi = vi.fn();
    wrap(<MessageActionsMenu {...base} message={DEALER_MSG} onAskAi={onAskAi} />);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ask AI to answer…' }));
    expect(onAskAi).toHaveBeenCalledWith(DEALER_MSG);
  });

  it('never on a message from MDG', () => {
    const mine = { ...DEALER_MSG, senderRole: 'admin' } as Message;
    wrap(<MessageActionsMenu {...base} message={mine} onAskAi={vi.fn()} />);
    expect(screen.queryByRole('menuitem', { name: 'Ask AI to answer…' })).toBeNull();
  });
});

describe('the Ask AI dialog', () => {
  it('sends the instruction, trimmed, and closes when the AI replied', async () => {
    postMock.mockResolvedValue({ turnId: 't1', outcome: 'ANSWERED', outboundMessageId: 'm2' });
    const onClose = vi.fn();
    wrap(<AskAiToAnswerDialog message={DEALER_MSG} onClose={onClose} />);

    expect(screen.getByText('UPS kaam nahi kar raha')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Instruction for the AI/), {
      target: { value: '  File a complaint: UPS down since morning ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Ask AI' }));

    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(postMock).toHaveBeenCalledWith('/conversations/c1/messages/m1/ai-answer', {
      instruction: 'File a complaint: UPS down since morning',
    });
    expect(await screen.findByText('AI replied in the chat')).toBeInTheDocument();
  });

  it('sends no instruction when the box is empty', async () => {
    postMock.mockResolvedValue({ turnId: 't1', outcome: 'ANSWERED' });
    wrap(<AskAiToAnswerDialog message={DEALER_MSG} onClose={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ask AI' }));
    await waitFor(() => expect(postMock).toHaveBeenCalledWith('/conversations/c1/messages/m1/ai-answer', {}));
  });

  it('stays open and says why when the AI posted nothing', async () => {
    postMock.mockResolvedValue({ turnId: 't1', outcome: 'SUPPRESSED', reason: 'budget' });
    const onClose = vi.fn();
    wrap(<AskAiToAnswerDialog message={DEALER_MSG} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ask AI' }));
    expect(await screen.findByText("AI did not reply: the AI's budget for today is used up")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });
});
