import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import type { Dealer, User } from '@dk/shared';

/*
 * The dealer's page: its header says which language each of the outlet's people reads, one chip for each
 * distinct language (the owner and the manager may differ). It reads the outlet's member list under the
 * same key as the Members tab, so the two never disagree.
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
vi.mock('@/hooks/useMediaQuery', () => ({ useMediaQuery: () => true }));

const { DealerDetailPage } = await import('./DealerDetailPage');

const CHOSEN = '2026-11-27T10:00:00.000Z';
const dealer = {
  id: 'd1',
  code: '1E',
  status: 'ACTIVE',
  archivedAt: null,
  phone: '9876543210',
  ownerContact: { name: 'Asha', phone: '9876543210' },
  onboarding: { currentStepId: null, completedStepCount: 0, steps: [] },
  audit: [],
  createdAt: '2026-11-01T05:00:00.000Z',
  updatedAt: '2026-11-01T05:00:00.000Z',
} as unknown as Dealer;

const member = (id: string, name: string, extra: Partial<User> = {}): User =>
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

let members: User[] | Error;

function renderPage(search = '') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/dealers/d1${search}`]}>
          <Routes>
            <Route path="/dealers/:id" element={<DealerDetailPage />} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  );
}

/** The page's header (its title row), where the chips sit. */
const header = async () => (await screen.findByRole('heading', { level: 1 })).closest('div')!.parentElement!;

beforeEach(() => {
  members = [];
  apiGet.mockReset();
  apiGet.mockImplementation(async (path: string) => {
    if (path === '/dealers/d1') return dealer;
    if (path === '/dealers/d1/users') {
      if (members instanceof Error) throw members;
      return members;
    }
    // Services, setup and the tabs' own reads are not what this file is about.
    throw new Error(`not mocked: ${path}`);
  });
});
afterEach(cleanup);

describe('Dealer page header: the language of the outlet’s people', () => {
  it('shows a chip for each distinct language, naming who reads it', async () => {
    members = [
      member('u1', 'Asha', { lang: 'bn', langChosenAt: CHOSEN }),
      member('u2', 'Bilal', { role: 'dealer-staff', title: 'Manager', lang: 'ur', langChosenAt: CHOSEN }),
    ];
    renderPage();
    const head = await header();
    const bengali = await within(head).findByTestId('lang-chip-bn');
    expect(bengali).toHaveTextContent('বাংলা');
    expect(bengali.getAttribute('title')).toBe('Bengali (Asha) · chosen by the dealer');
    expect(within(head).getByTestId('lang-chip-ur').getAttribute('title')).toBe('Urdu (Bilal) · chosen by the dealer');
  });

  it('draws one chip, not two, when the owner and the manager read the same language', async () => {
    members = [
      member('u1', 'Asha', { lang: 'or', langChosenAt: CHOSEN }),
      member('u2', 'Bilal', { role: 'dealer-staff', title: 'Manager', lang: 'or', langChosenAt: CHOSEN }),
    ];
    renderPage();
    const head = await header();
    const chip = await within(head).findByTestId('lang-chip-or');
    expect(chip.getAttribute('title')).toBe('Odia (Asha, Bilal) · chosen by the dealer');
    expect(within(head).getAllByTestId(/^lang-chip-/)).toHaveLength(1);
  });

  it('shows Hindi, with “default” in words, when nobody at the outlet has chosen', async () => {
    members = [member('u1', 'Asha'), member('u2', 'Bilal', { role: 'dealer-staff', title: 'Manager' })];
    renderPage();
    const head = await header();
    const chip = await within(head).findByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi (Asha, Bilal) · default, not chosen yet');
  });

  it('says “some default” and tells person by person when one chose and one did not', async () => {
    members = [
      member('u1', 'Asha', { lang: 'hi', langChosenAt: CHOSEN }),
      member('u2', 'Bilal', { role: 'dealer-staff', title: 'Manager' }),
    ];
    renderPage();
    const head = await header();
    const chip = await within(head).findByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('some default');
    expect(chip.getAttribute('title')).toContain('Asha: chosen by the dealer; Bilal: default, not chosen yet');
  });

  it('says it could not read the language, and claims none, when the member list fails', async () => {
    members = new Error('offline');
    renderPage();
    const head = await header();
    expect(await within(head).findByText('The language could not be read')).toBeInTheDocument();
    expect(within(head).queryByTestId(/^lang-chip-/)).toBeNull();
  });

  it('shows the same languages on the Members tab, from the same read', async () => {
    members = [member('u1', 'Asha', { lang: 'bn', langChosenAt: CHOSEN })];
    renderPage('?tab=members');
    const head = await header();
    await within(head).findByTestId('lang-chip-bn');
    await waitFor(() => expect(screen.getAllByTestId('lang-chip-bn').length).toBeGreaterThan(1));
    // The header and the tab asked for the member list once between them.
    expect(apiGet.mock.calls.filter(([p]) => p === '/dealers/d1/users')).toHaveLength(1);
  });
});
