import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastProvider } from '@/components/ui/Toast';
import type { Dealer, User } from '@dk/shared';

/*
 * The Members tab shows one language chip for each person: an owner and a manager (or two owners) may
 * read different languages. A person who never chose reads Hindi by default and the chip says so in
 * words.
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

const { DealerMembersTab } = await import('./DealerMembersTab');

const CHOSEN = '2026-11-27T10:00:00.000Z';
const dealer = { id: 'd1', code: '1E', status: 'ACTIVE' } as unknown as Dealer;
const member = (id: string, name: string, extra: Partial<User> = {}): User =>
  ({
    id,
    name,
    email: `${name.toLowerCase()}@example.com`,
    phone: '9876543210',
    role: 'dealer-owner',
    title: 'Owner',
    status: 'ACTIVE',
    archivedAt: null,
    ...extra,
  }) as unknown as User;

const MEMBERS: User[] = [
  member('u1', 'Asha', { lang: 'bn', langChosenAt: CHOSEN }),
  member('u2', 'Bilal', { role: 'dealer-staff', title: 'Manager', lang: 'ur', langChosenAt: CHOSEN }),
  member('u3', 'Chandra'),
  member('u4', 'Dev', { lang: 'or', langChosenAt: CHOSEN, status: 'SUSPENDED' }),
];

function renderTab() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <MemoryRouter>
          <DealerMembersTab dealer={dealer} />
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  );
}

const rowOf = (name: string) => {
  const row = within(screen.getByRole('table'))
    .getAllByRole('row')
    .find((r) => within(r).queryByText(name));
  if (!row) throw new Error(`no row for ${name}`);
  return row;
};

beforeEach(() => {
  apiGet.mockReset();
  apiGet.mockImplementation(async (path: string) => {
    if (path === '/dealers/d1/users') return MEMBERS;
    throw new Error(`not mocked: ${path}`);
  });
});
afterEach(cleanup);

describe('Members tab: each person’s language', () => {
  it('has a Language column, and each person’s own chip in it', async () => {
    renderTab();
    const table = await screen.findByRole('table');
    expect(within(table).getByRole('columnheader', { name: 'Language' })).toBeInTheDocument();

    // The owner and the manager read different languages.
    expect(within(rowOf('Asha')).getByTestId('lang-chip-bn')).toHaveTextContent('বাংলা');
    expect(within(rowOf('Bilal')).getByTestId('lang-chip-ur')).toHaveTextContent('اردو');
    expect(within(rowOf('Asha')).getByTestId('lang-chip-bn').getAttribute('title')).toBe('Bengali · chosen by the dealer');
    expect(within(rowOf('Bilal')).getByTestId('lang-chip-ur').getAttribute('title')).toBe('Urdu · chosen by the dealer');
  });

  it('says “default” in words for a member who never chose', async () => {
    renderTab();
    await screen.findByRole('table');
    const chip = within(rowOf('Chandra')).getByTestId('lang-chip-hi');
    expect(chip).toHaveTextContent('default');
    expect(chip.getAttribute('title')).toBe('Hindi · default, not chosen yet');
    expect(chip).toHaveAttribute('data-chosen', 'default');
  });

  it('keeps a suspended member’s language on their row', async () => {
    renderTab();
    await screen.findByRole('table');
    expect(within(rowOf('Dev')).getByTestId('lang-chip-or')).toBeInTheDocument();
  });

  it('draws one chip for each person, also in the phone list', async () => {
    renderTab();
    await screen.findByRole('table');
    // The table and the phone list both draw: 4 people, 8 chips, none shared between people.
    expect(screen.getAllByTestId(/^lang-chip-/)).toHaveLength(8);
    expect(screen.getAllByTestId('lang-chip-bn')).toHaveLength(2);
    expect(screen.getAllByTestId('lang-chip-hi')).toHaveLength(2);
  });
});
