import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import type { KhataDashboard } from '@/hooks/api/useKhataPayments';

const NOW = Date.parse('2026-12-16T04:00:00Z');
const data: KhataDashboard = {
  asOf: NOW,
  summary: { needsAttention: 1, phonesListening: 1, phonesTotal: 1, statementsWaiting: 2, todayPaise: 3_853_000, todayCount: 45, waitingOnMdg: 1 },
  attention: [
    {
      key: 'doc:1', kind: 'statement-problem', pumpCode: 'KDD52G', pumpName: 'Veer shaheed Om fuel center',
      text: 'Veer shaheed Om fuel center: the bank statement "DetailedStatement.pdf" could not be read.',
      todo: 'Look at the file.', since: NOW - 3_600_000, again: true,
    },
  ],
  pumps: [
    {
      code: 'KDD52G', name: 'Veer shaheed Om fuel center', demo: false, outlet: '1E', enabledAt: NOW - 86_400_000,
      phones: [{ id: 'p1', label: 'Pump SM-T385', lastSeenAt: NOW, lastAlertAt: NOW - 240_000, silentSince: null, permission: 'on', queued: 0 }],
      alerts: { total: 165, last24h: 40, unread: 0 },
      sources: [
        {
          id: 's1', label: 'ICICI ••0132', kind: 'bank', provider: 'bank-qr', delivery: 'upload', status: 'live', lastOkAt: null,
          statementUpTo: null, lateDays: 0, lastError: null,
          documents: [
            { id: 'd1', name: 'DetailedStatement.pdf', status: 'needs-review', problem: 'totals-off', uploadedAt: NOW - 3_600_000, lines: 1728, newLines: 0, periodFrom: '2025-12-15', periodTo: '2026-12-15' },
          ],
        },
      ],
      days: [{ day: '2026-12-15', paise: 3_853_000, count: 45 }],
      dk: { lastSalesDay: '2026-12-15', lastFleetAt: null, missingDays: [] },
      setup: null,
    },
  ],
  notices: [],
};

vi.mock('@/hooks/useMediaQuery', () => ({ useMediaQuery: () => true }));
vi.mock('@/hooks/api/useKhataPayments', () => ({
  useKhataPaymentsQuery: () => ({ data, isLoading: false, isError: false, isFetching: false, refetch: vi.fn(), error: null }),
  useMarkKhataChecked: () => ({ mutate: vi.fn(), isPending: false }),
}));

import { KhataPaymentsPage } from './KhataPaymentsPage';

describe('Payments health page', () => {
  it('shows what needs attention in plain words, the pump and its statements', () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <KhataPaymentsPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(screen.getByText('Payments health')).toBeTruthy();
    expect(screen.getByText(/could not be read\./)).toBeTruthy();
    expect(screen.getByText('Still happening')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Mark checked' })).toBeTruthy();
    expect(screen.getAllByText(/₹38,530/).length).toBeGreaterThan(0);
    expect(screen.getByText('Needs a look')).toBeTruthy();
    expect(screen.getByText(/do not add up/)).toBeTruthy();
  });
});
