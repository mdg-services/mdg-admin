import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import { DEALER_LANGS, type Dealer, type User } from '@dk/shared';

/*
 * The dealers list shows the language each outlet's people read, and can be narrowed to one language.
 * Fake outlets: 1E (an owner who chose Bengali and a manager who chose Urdu), 2E (people who never
 * chose: Hindi by default), 3E (English), 4E (Odia). The list carries no language, so each outlet's
 * member list is read behind the rows; the filter lives in the address like the status filter.
 */

const apiGet = vi.fn();
vi.mock('@/lib/api', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/lib/api')>();
  return {
    ...real,
    api: { get: (...args: unknown[]) => apiGet(...args), post: vi.fn(), patch: vi.fn(), put: vi.fn(), del: vi.fn() },
  };
});
vi.mock('@/hooks/useIsSuperAdmin', () => ({ useIsSuperAdmin: () => false }));
// jsdom has no matchMedia; the page asks whether the screen is wide.
vi.mock('@/hooks/useMediaQuery', () => ({ useMediaQuery: () => true }));

const { DealersPage } = await import('./DealersPage');

const CHOSEN = '2026-11-27T10:00:00.000Z';
const dealer = (id: string, code: string): Dealer =>
  ({
    id,
    code,
    status: 'ACTIVE',
    archivedAt: null,
    phone: '9876543210',
    ownerContact: { name: `Owner ${code}`, phone: '9876543210' },
    createdAt: '2026-11-01T05:00:00.000Z',
    updatedAt: '2026-11-01T05:00:00.000Z',
  }) as unknown as Dealer;

const member = (id: string, name: string, extra: Partial<User> = {}): User =>
  ({ id, name, role: 'dealer-owner', status: 'ACTIVE', archivedAt: null, ...extra }) as unknown as User;

const DEALERS = [dealer('d1', '1E'), dealer('d2', '2E'), dealer('d3', '3E'), dealer('d4', '4E')];
/** A Kavach Shuruaat account (planning a pump): its list has its own columns. */
const PLANNERS = [{ ...dealer('p1', 'P1'), status: 'PLANNING' } as Dealer];
const MEMBERS: Record<string, User[]> = {
  d1: [
    member('u1', 'Asha', { lang: 'bn', langChosenAt: CHOSEN }),
    member('u2', 'Bilal', { role: 'dealer-staff', lang: 'ur', langChosenAt: CHOSEN }),
  ],
  d2: [member('u3', 'Chandra')],
  d3: [member('u4', 'Dev', { lang: 'en', langChosenAt: CHOSEN })],
  d4: [member('u5', 'Esha', { lang: 'or', langChosenAt: CHOSEN })],
  p1: [member('u6', 'Farid', { lang: 'te', langChosenAt: CHOSEN })],
};

/** What the address says, for the tests that check the filter is kept there. */
function Where() {
  return <output data-testid="where">{useLocation().search}</output>;
}

function renderPage(search = '') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/dealers${search}`]}>
          <DealersPage />
          <Where />
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  );
}

/** The desktop table's row for an outlet (the phone cards draw the same chips below). */
function rowOf(code: string): HTMLElement {
  const table = screen.getByRole('table');
  const row = within(table)
    .getAllByRole('row')
    .find((r) => within(r).queryAllByText(code, { exact: false }).length > 0);
  if (!row) throw new Error(`no row for ${code}`);
  return row;
}
/** The list has drawn its rows (the desktop table; the phone cards below repeat each code). */
async function tableReady() {
  const table = await screen.findByRole('table');
  await within(table).findAllByRole('row');
  await waitFor(() => expect(within(table).getAllByRole('row').length).toBeGreaterThan(1));
}
const codesShown = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((r) => /\d+E/.exec(r.textContent ?? '')?.[0]);

let membersFor: (id: string) => Promise<User[]> | User[];

beforeEach(() => {
  membersFor = (id) => MEMBERS[id] ?? [];
  apiGet.mockReset();
  apiGet.mockImplementation(async (path: string, params?: { status?: string }) => {
    if (path === '/dealers') {
      const items = params?.status === 'PLANNING' ? PLANNERS : DEALERS;
      return { items, total: items.length, page: 1, pageSize: 20 };
    }
    if (path === '/dealers/service-summary') return { items: [] };
    const m = /^\/dealers\/([^/]+)\/users$/.exec(path);
    if (m) return membersFor(m[1]!);
    // The onboarding board, held messages and the rest are not what this file is about.
    throw new Error(`not mocked: ${path}`);
  });
  try {
    window.localStorage.clear();
  } catch {
    /* no storage */
  }
});
afterEach(cleanup);

describe('Dealers list: each outlet’s language', () => {
  it('has a Language column, and shows a chip for each language an outlet’s people read', async () => {
    renderPage();
    await tableReady();
    const table = screen.getByRole('table');
    expect(within(table).getByRole('columnheader', { name: 'Language' })).toBeInTheDocument();

    await waitFor(() => expect(within(rowOf('1E')).getByTestId('lang-chip-bn')).toBeInTheDocument());
    const first = rowOf('1E');
    // An owner and a manager may differ: two chips, each naming who reads it.
    expect(within(first).getByTestId('lang-chip-bn').getAttribute('title')).toBe('Bengali (Asha) · chosen by the dealer');
    expect(within(first).getByTestId('lang-chip-ur').getAttribute('title')).toBe('Urdu (Bilal) · chosen by the dealer');
    expect(within(rowOf('3E')).getByTestId('lang-chip-en')).toBeInTheDocument();
    expect(within(rowOf('4E')).getByTestId('lang-chip-or')).toHaveTextContent('ଓଡ଼ିଆ');
  });

  it('shows Hindi, with “default” in words, for an outlet whose people never chose', async () => {
    renderPage();
    const chip = await waitFor(() => within(rowOf('2E')).getByTestId('lang-chip-hi'));
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi (Chandra) · default, not chosen yet');
  });

  it('reads each outlet’s members once, and says so quietly while they are on their way', async () => {
    let release!: (u: User[]) => void;
    membersFor = (id) => (id === 'd2' ? new Promise<User[]>((r) => (release = r)) : (MEMBERS[id] ?? []));
    renderPage();
    await tableReady();
    // Still reading: no chip claimed for it.
    expect(within(rowOf('2E')).queryByTestId(/^lang-chip-/)).toBeNull();
    expect(within(rowOf('2E')).getByText('Reading the language')).toBeInTheDocument();
    release(MEMBERS.d2!);
    await waitFor(() => expect(within(rowOf('2E')).getByTestId('lang-chip-hi')).toBeInTheDocument());
    const memberReads = apiGet.mock.calls.filter(([p]) => /\/users$/.test(p as string));
    expect(memberReads.map(([p]) => p).sort()).toEqual([
      '/dealers/d1/users',
      '/dealers/d2/users',
      '/dealers/d3/users',
      '/dealers/d4/users',
    ]);
  });

  it('says it could not read the language for an outlet whose member list fails, and still lists the outlet', async () => {
    membersFor = (id) => {
      if (id === 'd3') throw new Error('offline');
      return MEMBERS[id] ?? [];
    };
    renderPage();
    await waitFor(() => expect(within(rowOf('3E')).getByText('The language could not be read')).toBeInTheDocument());
    expect(codesShown()).toEqual(['1E', '2E', '3E', '4E']);
  });
});

describe('Dealers list: Kavach Shuruaat accounts', () => {
  it('has a Language column for people planning a pump, with their chip, and the filter works there too', async () => {
    renderPage('?status=PLANNING');
    const table = await screen.findByRole('table');
    expect(within(table).getByRole('columnheader', { name: 'Language' })).toBeInTheDocument();
    await waitFor(() => expect(within(rowOf('P1')).getByTestId('lang-chip-te')).toHaveTextContent('తెలుగు'));
    fireEvent.change(screen.getByRole('combobox', { name: 'Which language the dealers read' }), {
      target: { value: 'bn' },
    });
    expect(await screen.findByText('No dealer reads Bengali (বাংলা)')).toBeInTheDocument();
  });
});

describe('Dealers list: the language filter', () => {
  const filter = () => screen.getByRole('combobox', { name: 'Which language the dealers read' });

  it('lists All languages, then each of the 13, and starts on All with every outlet shown', async () => {
    renderPage();
    await tableReady();
    const options = within(filter()).getAllByRole('option');
    expect(options.map((o) => o.getAttribute('value'))).toEqual(['', ...DEALER_LANGS]);
    expect((filter() as HTMLSelectElement).value).toBe('');
    expect(codesShown()).toEqual(['1E', '2E', '3E', '4E']);
  });

  it('narrows the list to the outlets with a reader of the language, and keeps it in the address', async () => {
    renderPage();
    await tableReady();
    await waitFor(() => expect(within(rowOf('4E')).getByTestId('lang-chip-or')).toBeInTheDocument());

    fireEvent.change(filter(), { target: { value: 'ur' } });
    await waitFor(() => expect(codesShown()).toEqual(['1E']));
    expect(screen.getByTestId('where')).toHaveTextContent('?lang=ur');
    expect(screen.getByText(/Showing 1 that read Urdu \(اردو\), of 4 loaded so far \(4 dealers in all\)/)).toBeInTheDocument();
  });

  it('keeps the other filters in the address when the language changes, and drops only itself for All', async () => {
    renderPage('?status=ACTIVE&q=');
    await tableReady();
    fireEvent.change(filter(), { target: { value: 'or' } });
    await waitFor(() => expect(screen.getByTestId('where').textContent).toContain('lang=or'));
    expect(screen.getByTestId('where').textContent).toContain('status=ACTIVE');
    await waitFor(() => expect(codesShown()).toEqual(['4E']));

    fireEvent.change(filter(), { target: { value: '' } });
    await waitFor(() => expect(screen.getByTestId('where').textContent).not.toContain('lang='));
    expect(screen.getByTestId('where').textContent).toContain('status=ACTIVE');
    await waitFor(() => expect(codesShown()).toEqual(['1E', '2E', '3E', '4E']));
  });

  it('opens already narrowed when the address has a language (Back, a shared link)', async () => {
    renderPage('?lang=bn');
    await waitFor(() => expect(codesShown()).toEqual(['1E']));
    expect((filter() as HTMLSelectElement).value).toBe('bn');
  });

  it('matches Hindi by default too: an outlet that never chose reads Hindi', async () => {
    renderPage('?lang=hi');
    await waitFor(() => expect(codesShown()).toEqual(['2E']));
  });

  it('ignores a language the registry does not have', async () => {
    renderPage('?lang=xx');
    await tableReady();
    expect((filter() as HTMLSelectElement).value).toBe('');
    expect(codesShown()).toEqual(['1E', '2E', '3E', '4E']);
  });

  it('says plainly that nobody reads a language, once every outlet has been read', async () => {
    renderPage('?lang=ta');
    expect(await screen.findByText('No dealer reads Tamil (தமிழ்)')).toBeInTheDocument();
    expect(screen.queryByRole('table')).toBeNull();
  });

  it('does not leave out an outlet it has not read yet without saying so', async () => {
    let release!: (u: User[]) => void;
    membersFor = (id) => (id === 'd2' ? new Promise<User[]>((r) => (release = r)) : (MEMBERS[id] ?? []));
    renderPage('?lang=hi');
    await screen.findByText(/Still checking 1 dealer\./);
    expect(codesShown()).toEqual([]);
    release(MEMBERS.d2!);
    await waitFor(() => expect(codesShown()).toEqual(['2E']));
    expect(screen.queryByText(/Still checking/)).toBeNull();
  });

  it('says how many outlets could not be checked, instead of silently dropping them', async () => {
    membersFor = (id) => {
      if (id === 'd3') throw new Error('offline');
      return MEMBERS[id] ?? [];
    };
    renderPage('?lang=bn');
    await waitFor(() => expect(codesShown()).toEqual(['1E']));
    expect(await screen.findByText(/1 dealer could not be checked, so it is not listed\./)).toBeInTheDocument();
  });

  it('is operated from the keyboard', async () => {
    const user = userEvent.setup();
    renderPage();
    await tableReady();
    filter().focus();
    expect(filter()).toHaveFocus();
    await user.selectOptions(filter(), 'en');
    await waitFor(() => expect(codesShown()).toEqual(['3E']));
  });
});
