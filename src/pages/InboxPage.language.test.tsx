import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import { DEALER_LANGS, type Conversation, type Message, type TicketView, type User } from '@dk/shared';

/*
 * The team's inbox, for dealers who read different languages. Fake chats:
 *   1E  an owner who chose Bengali (a support chat)
 *   2E  an owner who never chose (Hindi by default)
 *   3E  the owners' chat of two co-owners: one reads English, one Urdu
 *   4E  the managers' group: an Odia-reading manager and an English-reading owner
 * The chat list carries no language, so the outlet's member list is read for the open thread (its chips,
 * the note above the reply box, the lines under the team's messages) and, while a language filter is on,
 * for each listed outlet.
 */

const apiGet = vi.fn();
const apiPost = vi.fn();
vi.mock('@/lib/api', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/lib/api')>();
  return {
    ...real,
    api: {
      get: (...args: unknown[]) => apiGet(...args),
      post: (...args: unknown[]) => apiPost(...args),
      patch: vi.fn(),
      put: vi.fn(),
      del: vi.fn(),
    },
  };
});
// A wide screen: the list, the chat and the side panel are columns, and the first chat opens on its own.
vi.mock('@/hooks/useMediaQuery', () => ({ useMediaQuery: () => true }));
vi.mock('@/hooks/useIsSuperAdmin', () => ({ useIsSuperAdmin: () => false }));

const { InboxPage } = await import('./InboxPage');

const CHOSEN = '2026-11-27T10:00:00.000Z';
const NOW = Date.now();
const iso = (msAgo: number) => new Date(NOW - msAgo).toISOString();

const person = (id: string, name: string, extra: Partial<User> = {}): User =>
  ({
    id,
    name,
    email: `${name.toLowerCase()}@example.com`,
    role: 'dealer-owner',
    title: 'Owner',
    status: 'ACTIVE',
    archivedAt: null,
    ...extra,
  }) as unknown as User;

const MEMBERS: Record<string, User[]> = {
  d1: [person('u1', 'Asha', { lang: 'bn', langChosenAt: CHOSEN })],
  d2: [person('u3', 'Chandra')],
  d3: [
    person('o1', 'Dev', { lang: 'en', langChosenAt: CHOSEN }),
    person('o2', 'Esha', { lang: 'ur', langChosenAt: CHOSEN }),
  ],
  d4: [
    person('m1', 'Farid', { role: 'dealer-staff', title: 'Manager', lang: 'or', langChosenAt: CHOSEN }),
    person('o3', 'Gita', { lang: 'en', langChosenAt: CHOSEN }),
  ],
};

const convo = (id: string, dealerId: string, code: string, userId: string, extra: Partial<Conversation> = {}) =>
  ({
    id,
    dealerId,
    dealerCode: code,
    userId,
    memberName: MEMBERS[dealerId]![0]!.name,
    memberRole: 'dealer-owner',
    kind: 'support',
    status: 'OPEN',
    unreadByAdmin: false,
    unreadByDealer: false,
    lastMessagePreview: `Message from ${code}`,
    lastMessageAt: iso(60_000),
    createdAt: iso(3_600_000),
    updatedAt: iso(60_000),
    ...extra,
  }) as unknown as Conversation;

const CONVERSATIONS: Conversation[] = [
  convo('c1', 'd1', '1E', 'u1', { lastMessageAt: iso(60_000) }),
  convo('c2', 'd2', '2E', 'u3', { lastMessageAt: iso(120_000) }),
  convo('c3', 'd3', '3E', 'o1', { participantUserIds: ['o1', 'o2'], lastMessageAt: iso(180_000) }),
  convo('c4', 'd4', '4E', 'm1', { kind: 'manager', participantUserIds: ['m1', 'o3'], lastMessageAt: iso(240_000) }),
];

/** Open tickets: 3E has two, from its two co-owners, who read different languages. */
const ticket = (id: string, number: number, dealerCode: string, dealerId: string, conversationId: string, askedBy: string, summary: string) =>
  ({
    id,
    number,
    dealerId,
    dealerCode,
    conversationId,
    conversationKind: 'support',
    state: 'OPEN',
    trigger: 'handoff',
    topic: 'other',
    urgent: false,
    summary,
    question: summary,
    inboundMessageId: `in-${id}`,
    askedBy: { userId: askedBy, name: 'Asker' },
    followUps: [],
    raisedAt: iso(20 * 60_000),
    updatedAt: iso(20 * 60_000),
  }) as unknown as TicketView;
const TICKETS: TicketView[] = [
  ticket('k1', 11, '1E', 'd1', 'c1', 'u1', 'Tanker did not arrive at 1E'),
  ticket('k2', 12, '2E', 'd2', 'c2', 'u3', 'Invoice question at 2E'),
  ticket('k3', 13, '3E', 'd3', 'c3', 'o2', 'Nozzle problem at 3E'),
  ticket('k4', 14, '3E', 'd3', 'c3', 'o1', 'Credit note at 3E'),
];

const BENGALI = 'আজ ট্যাঙ্কার পাঠান।';
const teamMessage = (id: string, conversationId: string, extra: Partial<Message> = {}): Message =>
  ({
    id,
    conversationId,
    senderId: 'admin1',
    senderRole: 'admin',
    body: 'Please send the tanker today.',
    createdAt: iso(30_000),
    attachments: [],
    ...extra,
  }) as unknown as Message;

let messages: Record<string, Message[]>;
let members: (dealerId: string) => Promise<User[]> | User[];

function renderPage(search = '?lens=chats') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/inbox${search}`]}>
          <InboxPage />
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  );
}

const filter = () => screen.getByRole('combobox', { name: 'Show chats of dealers who read' });
const chips = () => screen.queryAllByTestId(/^lang-chip-/).map((c) => c.getAttribute('data-testid'));

/** Opens a chat by its outlet code and waits for its thread to be drawn. */
async function openChat(code: string) {
  const row = await screen.findByRole('button', { name: new RegExp(`\\b${code}\\b`) });
  fireEvent.click(row);
}

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ??
    ((query: string) =>
      ({
        matches: true,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
  // jsdom has neither observer; the page watches its width and the end of its lists.
  class NoObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  // Set on the window itself: the config un-stubs globals after each test.
  (window as unknown as Record<string, unknown>).ResizeObserver = NoObserver;
  (window as unknown as Record<string, unknown>).IntersectionObserver = NoObserver;
  Element.prototype.scrollIntoView = Element.prototype.scrollIntoView ?? (() => {});
  Element.prototype.scrollTo = Element.prototype.scrollTo ?? (() => {});
});

beforeEach(() => {
  messages = {
    c1: [teamMessage('t1', 'c1')],
    c2: [teamMessage('t2', 'c2')],
    c3: [teamMessage('t3', 'c3')],
    c4: [teamMessage('t4', 'c4')],
  };
  members = (id) => MEMBERS[id] ?? [];
  apiGet.mockReset();
  apiPost.mockReset();
  apiGet.mockImplementation(async (path: string) => {
    if (path === '/conversations') return CONVERSATIONS;
    if (path === '/tickets') return { items: TICKETS, nextBefore: null };
    let m = /^\/conversations\/([^/]+)\/messages$/.exec(path);
    if (m) return messages[m[1]!] ?? [];
    m = /^\/conversations\/([^/]+)$/.exec(path);
    if (m) return CONVERSATIONS.find((c) => c.id === m![1]);
    m = /^\/dealers\/([^/]+)\/users$/.exec(path);
    if (m) return members(m[1]!);
    // Tickets, counts, the helper, the AI log and the details panel are not what this file is about.
    throw new Error(`not mocked: ${path}`);
  });
  try {
    window.localStorage.clear();
  } catch {
    /* no storage */
  }
});
afterEach(cleanup);

describe('Inbox thread header: who reads this chat', () => {
  it('shows a chip for the language of the dealer in a support chat, naming who reads it', async () => {
    renderPage();
    await openChat('1E');
    const chip = await screen.findByTestId('lang-chip-bn');
    expect(chip).toHaveTextContent('বাংলা');
    expect(chip.getAttribute('title')).toBe('Bengali (Asha) · chosen by the dealer');
    expect(chips()).toEqual(['lang-chip-bn']);
  });

  it('shows Hindi, with “default” in words, for a dealer who never chose', async () => {
    renderPage();
    await openChat('2E');
    const chip = await screen.findByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi (Chandra) · default, not chosen yet');
  });

  it('shows each distinct language of the owners’ chat, one chip for each reader’s language', async () => {
    renderPage();
    await openChat('3E');
    await waitFor(() => expect(chips()).toEqual(['lang-chip-en', 'lang-chip-ur']));
    expect(screen.getByTestId('lang-chip-en').getAttribute('title')).toBe('English (Dev) · chosen by the dealer');
    expect(screen.getByTestId('lang-chip-ur').getAttribute('title')).toBe('Urdu (Esha) · chosen by the dealer');
  });

  it('shows each language of the managers’ group', async () => {
    renderPage();
    await openChat('4E');
    await waitFor(() => expect(chips()).toEqual(['lang-chip-en', 'lang-chip-or']));
  });

  it('says it could not read the language, and claims none, when the member list fails', async () => {
    members = (id) => {
      if (id === 'd1') throw new Error('offline');
      return MEMBERS[id] ?? [];
    };
    renderPage();
    await openChat('1E');
    expect(await screen.findByText('The language could not be read')).toBeInTheDocument();
    expect(chips()).toEqual([]);
  });
});

describe('Inbox reply box: writing to a dealer who reads an optional language', () => {
  const box = () => screen.getByRole('textbox', { name: /^Message/ });

  it('says the dealer reads Bengali and the words are machine-translated, with the chip, once words are typed', async () => {
    renderPage();
    await openChat('1E');
    await screen.findByTestId('lang-chip-bn');
    expect(screen.queryByTestId('composer-lang-note')).toBeNull();
    fireEvent.change(box(), { target: { value: 'Please send the tanker today.' } });
    const note = await screen.findByTestId('composer-lang-note');
    expect(note).toHaveTextContent(
      'The dealer reads Bengali: your words are translated for them (machine translation, they can see the original)',
    );
    expect(within(note).getByTestId('lang-chip-bn')).toBeInTheDocument();
  });

  it('names the languages for a chat with readers in several', async () => {
    renderPage();
    await openChat('3E');
    await waitFor(() => expect(chips()).toEqual(['lang-chip-en', 'lang-chip-ur']));
    fireEvent.change(box(), { target: { value: 'Hello' } });
    expect(await screen.findByTestId('composer-lang-note')).toHaveTextContent(
      'This chat has readers in Urdu: your words are translated for them',
    );
  });

  it('says nothing for a dealer who reads Hindi', async () => {
    renderPage();
    await openChat('2E');
    await screen.findByTestId('lang-chip-hi');
    fireEvent.change(box(), { target: { value: 'Hello' } });
    expect(screen.queryByTestId('composer-lang-note')).toBeNull();
  });

  it('sends the words exactly as typed, through the ordinary send', async () => {
    apiPost.mockResolvedValue(teamMessage('new1', 'c1', { body: 'Please send the tanker today.' }));
    renderPage();
    await openChat('1E');
    await screen.findByTestId('lang-chip-bn');
    fireEvent.change(box(), { target: { value: 'Please send the tanker today.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(apiPost).toHaveBeenCalled());
    const [path, body] = apiPost.mock.calls[0]!;
    expect(path).toBe('/conversations/c1/messages');
    expect(body).toMatchObject({ body: 'Please send the tanker today.' });
    // Nothing about languages is sent: the server translates after posting.
    expect(JSON.stringify(body)).not.toMatch(/bodyByLang|bodyLang|translat/i);
  });
});

describe('Inbox messages the team typed, for a reader of an optional language', () => {
  it('shows what the team typed, with “Sent in Bengali as: …” under it when the server stored it', async () => {
    messages.c1 = [teamMessage('t1', 'c1', { bodyLang: 'en', bodyByLang: { en: 'Please send the tanker today.', bn: BENGALI } })];
    renderPage();
    await openChat('1E');
    expect(await screen.findByTestId('sent-in-bn')).toHaveTextContent(`Sent in Bengali as: ${BENGALI}`);
    expect(screen.getByText('Please send the tanker today.')).toBeInTheDocument();
  });

  it('says “Translating…” right after sending', async () => {
    renderPage();
    await openChat('1E');
    expect(await screen.findByTestId('translating-bn')).toHaveTextContent('Translating for Bengali…');
  });

  it('says “Not translated: the dealer reads your words as typed” when the server sent none after the wait', async () => {
    messages.c1 = [teamMessage('t1', 'c1', { createdAt: iso(5 * 60_000) })];
    renderPage();
    await openChat('1E');
    expect(await screen.findByTestId('not-translated-bn')).toHaveTextContent(
      'Not translated: the dealer reads your words as typed',
    );
  });

  it('draws no line in a chat whose readers all read Hindi', async () => {
    renderPage();
    await openChat('2E');
    await screen.findByTestId('lang-chip-hi');
    expect(screen.getByText('Please send the tanker today.')).toBeInTheDocument();
    expect(screen.queryByTestId('sent-in-language')).toBeNull();
  });
});

describe('Inbox Tickets tab: the language filter', () => {
  const ticketFilter = () => screen.getByRole('combobox', { name: 'Show tickets of dealers who read' });
  const ticketText = (text: RegExp) => screen.queryByText(text);

  it('is on the Tickets tab too, with every ticket shown until a language is chosen', async () => {
    renderPage('');
    await screen.findByText(/Tanker did not arrive at 1E/);
    expect(within(ticketFilter()).getAllByRole('option').map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    for (const text of [/Tanker did not/, /Invoice question/, /Nozzle problem/, /Credit note/]) {
      expect(ticketText(text)).toBeInTheDocument();
    }
  });

  it('narrows to the tickets of people who read the language: the one who ASKED, not the whole outlet', async () => {
    renderPage('');
    await screen.findByText(/Tanker did not arrive at 1E/);
    fireEvent.change(ticketFilter(), { target: { value: 'ur' } });
    await waitFor(() => expect(ticketText(/Tanker did not/)).toBeNull());
    // 3E's Urdu co-owner asked this one; the English co-owner asked the other, at the same outlet.
    expect(ticketText(/Nozzle problem/)).toBeInTheDocument();
    expect(ticketText(/Credit note/)).toBeNull();
    expect(ticketText(/Invoice question/)).toBeNull();
  });

  it('counts a dealer who never chose among the readers of Hindi', async () => {
    renderPage('');
    await screen.findByText(/Tanker did not arrive at 1E/);
    fireEvent.change(ticketFilter(), { target: { value: 'hi' } });
    await waitFor(() => expect(ticketText(/Tanker did not/)).toBeNull());
    expect(ticketText(/Invoice question/)).toBeInTheDocument();
  });

  it('says plainly that no ticket has a reader in a language', async () => {
    renderPage('');
    await screen.findByText(/Tanker did not arrive at 1E/);
    fireEvent.change(ticketFilter(), { target: { value: 'ta' } });
    expect(await screen.findByText(/No ticket has a reader in Tamil \(தமிழ்\)\./)).toBeInTheDocument();
  });

  it('keeps the language when the team moves to All chats', async () => {
    renderPage('');
    await screen.findByText(/Tanker did not arrive at 1E/);
    fireEvent.change(ticketFilter(), { target: { value: 'bn' } });
    fireEvent.click(screen.getByRole('button', { name: /^All chats/ }));
    await screen.findByRole('button', { name: /\b1E\b/ });
    expect((filter() as HTMLSelectElement).value).toBe('bn');
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b2E\b/ })).toBeNull());
  });
});

describe('Inbox list: the language filter', () => {
  it('lists All languages, then each of the 13, starting on All with every chat shown', async () => {
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    expect(within(filter()).getAllByRole('option').map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    expect((filter() as HTMLSelectElement).value).toBe('');
    for (const code of ['1E', '2E', '3E', '4E']) {
      expect(screen.getByRole('button', { name: new RegExp(`\\b${code}\\b`) })).toBeInTheDocument();
    }
  });

  it('narrows the list to the chats that have a reader of the language, and reads only the listed outlets', async () => {
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'ur' } });
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b1E\b/ })).toBeNull());
    expect(screen.getByRole('button', { name: /\b3E\b/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /\b2E\b/ })).toBeNull();
    expect(screen.queryByRole('button', { name: /\b4E\b/ })).toBeNull();
  });

  it('matches by the readers of THAT chat: a manager’s group counts its manager and the owners it names', async () => {
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'or' } });
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b1E\b/ })).toBeNull());
    expect(screen.getByRole('button', { name: /\b4E\b/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /\b3E\b/ })).toBeNull();
  });

  it('counts a dealer who never chose among the readers of Hindi', async () => {
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'hi' } });
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b1E\b/ })).toBeNull());
    expect(screen.getByRole('button', { name: /\b2E\b/ })).toBeInTheDocument();
  });

  it('says plainly that no chat has a reader in a language, and All languages brings the list back', async () => {
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'ta' } });
    expect(await screen.findByText(/No chat has a reader in Tamil \(தமிழ்\)\./)).toBeInTheDocument();
    fireEvent.change(filter(), { target: { value: '' } });
    expect(await screen.findByRole('button', { name: /\b1E\b/ })).toBeInTheDocument();
  });

  it('says how many outlets it is still checking, beside the chats it has already placed', async () => {
    let release!: (u: User[]) => void;
    members = (id) => (id === 'd2' ? new Promise<User[]>((r) => (release = r)) : (MEMBERS[id] ?? []));
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'en' } });
    // 3E and 4E have an English reader; 2E has not been read yet, so it is left out and counted.
    expect(await screen.findByText(/Still checking 1 outlet\./)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /\b3E\b/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /\b4E\b/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /\b2E\b/ })).toBeNull();
    release(MEMBERS.d2!);
    await waitFor(() => expect(screen.queryByText(/Still checking/)).toBeNull());
    expect(screen.queryByRole('button', { name: /\b2E\b/ })).toBeNull();
  });

  it('does not say “no chat” while it is still reading the outlets that could match', async () => {
    let release!: (u: User[]) => void;
    members = (id) => (id === 'd2' ? new Promise<User[]>((r) => (release = r)) : (MEMBERS[id] ?? []));
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    fireEvent.change(filter(), { target: { value: 'hi' } });
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b1E\b/ })).toBeNull());
    expect(screen.queryByText(/No chat has a reader/)).toBeNull();
    release(MEMBERS.d2!);
    expect(await screen.findByRole('button', { name: /\b2E\b/ })).toBeInTheDocument();
  });

  it('is operated from the keyboard', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByRole('button', { name: /\b1E\b/ });
    filter().focus();
    expect(filter()).toHaveFocus();
    await user.selectOptions(filter(), 'bn');
    await waitFor(() => expect(screen.queryByRole('button', { name: /\b2E\b/ })).toBeNull());
    expect(screen.getByRole('button', { name: /\b1E\b/ })).toBeInTheDocument();
  });
});
