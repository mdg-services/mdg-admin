import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import { DEALER_LANGS, type DealerUserGroup, type User } from '@dk/shared';

/*
 * The all-users list shows each person's language as a chip and can be narrowed to one language. The
 * people: owners with hi (chosen), hl, en, or, bn, ur, one who never chose (Hindi by default, "default"
 * in words), and a platform admin, who reads no dealer app and gets no chip.
 */

const apiGet = vi.fn();
vi.mock('@/lib/api', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/lib/api')>();
  return {
    ...real,
    api: { get: (...args: unknown[]) => apiGet(...args), post: vi.fn(), patch: vi.fn(), put: vi.fn(), del: vi.fn() },
  };
});
vi.mock('@/hooks/useMediaQuery', () => ({ useMediaQuery: () => true }));

const { AllUsersPage } = await import('./AllUsersPage');

const CHOSEN = '2026-11-27T10:00:00.000Z';
const user = (id: string, name: string, extra: Partial<User> = {}): User =>
  ({
    id,
    name,
    email: `${name.toLowerCase()}@example.com`,
    role: 'dealer-owner',
    status: 'ACTIVE',
    archivedAt: null,
    ...extra,
  }) as unknown as User;

const GROUPS: DealerUserGroup[] = [
  {
    dealer: { id: 'd1', code: '1E', status: 'ACTIVE', archivedAt: null },
    users: [
      user('u1', 'Asha', { lang: 'hi', langChosenAt: CHOSEN }),
      user('u2', 'Bilal', { role: 'dealer-staff', lang: 'ur', langChosenAt: CHOSEN }),
      user('u3', 'Chandra'),
    ],
  },
  {
    dealer: { id: 'd2', code: '2E', status: 'ACTIVE', archivedAt: null },
    users: [
      user('u4', 'Dev', { lang: 'hl', langChosenAt: CHOSEN }),
      user('u5', 'Esha', { lang: 'en', langChosenAt: CHOSEN }),
      user('u6', 'Farid', { role: 'dealer-staff', lang: 'bn', langChosenAt: CHOSEN }),
      user('u7', 'Gita', { lang: 'or', langChosenAt: CHOSEN }),
    ],
  },
  {
    dealer: null,
    users: [user('u8', 'Hari', { role: 'admin', lang: 'bn', langChosenAt: CHOSEN })],
  },
];

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <MemoryRouter>
          <AllUsersPage />
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  );
}

/** The names the desktop tables list. */
const namesShown = () =>
  screen
    .getAllByRole('table')
    .flatMap((t) => within(t).getAllByRole('row').slice(1))
    .map((r) => within(r).getAllByRole('cell')[0]!.textContent);

async function loaded() {
  await screen.findAllByRole('table');
}

const rowOf = (name: string) => {
  const row = screen
    .getAllByRole('table')
    .flatMap((t) => within(t).getAllByRole('row'))
    .find((r) => within(r).queryByText(name));
  if (!row) throw new Error(`no row for ${name}`);
  return row;
};

beforeAll(() => {
  // jsdom has no matchMedia; the dialog asks whether it is on a phone.
  window.matchMedia =
    window.matchMedia ??
    ((query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
});

beforeEach(() => {
  apiGet.mockReset();
  apiGet.mockImplementation(async (path: string) => {
    if (path === '/super-admin/users') return GROUPS;
    throw new Error(`not mocked: ${path}`);
  });
});
afterEach(cleanup);

describe('All users: each person’s language', () => {
  it('has a Language column with a chip for each person, in their own script', async () => {
    renderPage();
    await loaded();
    // One table for each of the three groups (two outlets and the platform admins).
    expect(screen.getAllByRole('columnheader', { name: 'Language' })).toHaveLength(3);
    expect(within(rowOf('Asha')).getByTestId('lang-chip-hi')).toHaveTextContent('हिंदी');
    expect(within(rowOf('Bilal')).getByTestId('lang-chip-ur')).toHaveTextContent('اردو');
    expect(within(rowOf('Dev')).getByTestId('lang-chip-hl')).toHaveTextContent('Hinglish');
    expect(within(rowOf('Esha')).getByTestId('lang-chip-en')).toHaveTextContent('English');
    expect(within(rowOf('Farid')).getByTestId('lang-chip-bn')).toHaveTextContent('বাংলা');
    expect(within(rowOf('Gita')).getByTestId('lang-chip-or')).toHaveTextContent('ଓଡ଼ିଆ');
  });

  it('says “chosen by the dealer” for a chosen language, in the tooltip', async () => {
    renderPage();
    await loaded();
    const chip = within(rowOf('Farid')).getByTestId('lang-chip-bn');
    expect(chip.getAttribute('title')).toBe('Bengali · chosen by the dealer');
    expect(chip).toHaveAttribute('data-chosen', 'chosen');
  });

  it('shows Hindi with “default” in words, and “default, not chosen yet” in the tooltip, for a person who never chose', async () => {
    renderPage();
    await loaded();
    const chip = within(rowOf('Chandra')).getByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi · default, not chosen yet');
    expect(chip).toHaveAttribute('data-chosen', 'default');
    // The same Hindi, chosen, has no "default" beside it.
    expect(within(within(rowOf('Asha')).getByTestId('lang-chip-hi')).queryByText('· default')).toBeNull();
  });

  it('draws no chip for a platform admin, who reads no dealer app, and says why to a screen reader', async () => {
    renderPage();
    await loaded();
    const admin = rowOf('Hari');
    expect(within(admin).queryByTestId(/^lang-chip-/)).toBeNull();
    expect(within(admin).getByText('Platform admins do not read the dealer app')).toBeInTheDocument();
  });
});

describe('All users: the language filter', () => {
  const filter = () => screen.getByRole('combobox', { name: 'Show users who read' });

  it('lists All languages, then each of the 13, and starts on All with everyone shown', async () => {
    renderPage();
    await loaded();
    expect(within(filter()).getAllByRole('option').map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    expect(namesShown()).toEqual(['Asha', 'Bilal', 'Chandra', 'Dev', 'Esha', 'Farid', 'Gita', 'Hari']);
  });

  it('narrows to the people who read one language, and drops a dealer left with nobody', async () => {
    renderPage();
    await loaded();
    fireEvent.change(filter(), { target: { value: 'bn' } });
    // The platform admin has `bn` on the record but reads no dealer app, so is not in it.
    expect(namesShown()).toEqual(['Farid']);
    expect(screen.queryByText('1E')).toBeNull();
    expect(screen.getByText('2E')).toBeInTheDocument();
  });

  it('counts a person who never chose among the readers of Hindi', async () => {
    renderPage();
    await loaded();
    fireEvent.change(filter(), { target: { value: 'hi' } });
    expect(namesShown()).toEqual(['Asha', 'Chandra']);
  });

  it('works with the search: both must match', async () => {
    renderPage();
    await loaded();
    fireEvent.change(filter(), { target: { value: 'ur' } });
    expect(namesShown()).toEqual(['Bilal']);
    fireEvent.change(screen.getByPlaceholderText('Search by name, email, dealer, or code'), {
      target: { value: 'asha' },
    });
    expect(screen.getByText('No matching users')).toBeInTheDocument();
    expect(screen.getByText(/Nobody here reads Urdu \(اردو\) with that search\./)).toBeInTheDocument();
  });

  it('says plainly that nobody reads a language, and All languages brings everyone back', async () => {
    renderPage();
    await loaded();
    fireEvent.change(filter(), { target: { value: 'ta' } });
    expect(screen.getByText('No matching users')).toBeInTheDocument();
    expect(screen.getByText(/Nobody here reads Tamil \(தமிழ்\)\. Choose All languages to see everyone\./)).toBeInTheDocument();
    fireEvent.change(filter(), { target: { value: '' } });
    expect(namesShown()).toHaveLength(8);
  });

  it('is operated from the keyboard', async () => {
    const userEv = userEvent.setup();
    renderPage();
    await loaded();
    filter().focus();
    expect(filter()).toHaveFocus();
    await userEv.selectOptions(filter(), 'or');
    expect(namesShown()).toEqual(['Gita']);
  });
});

describe('All users: the language box on the user form', () => {
  const open = async (name: string) => {
    fireEvent.click(within(rowOf(name)).getByRole('button', { name: /Manage/ }));
    return screen.findByLabelText('Language (app, messages, cards, AI)');
  };

  it('lists “Not chosen” and all 13 languages, each with its own name', async () => {
    renderPage();
    await loaded();
    const box = (await open('Asha')) as HTMLSelectElement;
    const options = within(box).getAllByRole('option');
    expect(options.map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    expect(options.find((o) => o.getAttribute('value') === 'bn')).toHaveTextContent('Bengali (বাংলা)');
    expect(options.find((o) => o.getAttribute('value') === 'ur')).toHaveTextContent('Urdu (اردو)');
    expect(options.find((o) => o.getAttribute('value') === 'or')).toHaveTextContent('Odia (ଓଡ଼ିଆ)');
  });

  it('says when the person chose their language', async () => {
    renderPage();
    await loaded();
    const box = await open('Farid');
    expect((box as HTMLSelectElement).value).toBe('bn');
    expect(screen.getByText(/^Chosen by the dealer on /)).toBeInTheDocument();
    expect(box).toHaveAttribute('aria-describedby', 'manage-lang-note');
  });

  it('says that a person who never chose has not yet, and that the app asks them once', async () => {
    renderPage();
    await loaded();
    const box = await open('Chandra');
    expect((box as HTMLSelectElement).value).toBe('');
    expect(screen.getByText(/^Not chosen yet: the app asks them once/)).toBeInTheDocument();
  });

  it('gives a platform admin no “chosen” line, since they read no dealer app', async () => {
    renderPage();
    await loaded();
    const box = await open('Hari');
    expect(box).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByText(/^Chosen by the dealer on /)).toBeNull();
    expect(screen.queryByText(/^Not chosen yet/)).toBeNull();
  });
});
