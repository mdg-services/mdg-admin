import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api';
import { useIsSuperAdmin } from '@/hooks/useIsSuperAdmin';

/** What Khata Kavach's payments dashboard answers (relayed by the backend; see khataPayments.ts there). */
export interface KhataAttention {
  key: string;
  kind: string;
  pumpCode: string;
  pumpName: string;
  text: string;
  todo: string;
  since: number | null;
  /** Marked checked before, and still wrong. */
  again: boolean;
}
export interface KhataDocument {
  id: string;
  name: string;
  status: string;
  problem: string | null;
  uploadedAt: number | null;
  lines: number | null;
  newLines: number | null;
  periodFrom: string | null;
  periodTo: string | null;
}
export interface KhataSource {
  id: string;
  label: string;
  kind: string;
  provider: string;
  delivery: string | null;
  status: string;
  lastOkAt: number | null;
  statementUpTo: string | null;
  lateDays: number;
  lastError: string | null;
  documents: KhataDocument[];
}
export interface KhataPump {
  code: string;
  name: string;
  demo: boolean;
  outlet: string;
  enabledAt: number | null;
  phones: Array<{
    id: string;
    label: string;
    lastSeenAt: number | null;
    lastAlertAt: number | null;
    silentSince: number | null;
    permission: string | null;
    queued: number;
  }>;
  alerts: { total: number; last24h: number; unread: number };
  sources: KhataSource[];
  days: Array<{ day: string; paise: number; count: number }>;
  dk: { lastSalesDay: string | null; lastFleetAt: number | null; missingDays: string[] };
  setup: { startedAt: number | null; finishedAt: number | null; skipped: string[] } | null;
}
export interface KhataDashboard {
  asOf: number;
  summary: {
    needsAttention: number;
    phonesListening: number;
    phonesTotal: number;
    statementsWaiting: number;
    todayPaise: number;
    todayCount: number;
    waitingOnMdg: number;
  };
  attention: KhataAttention[];
  pumps: KhataPump[];
  notices: Array<{ kind: string; text: string; firstAt: number; lastAt: number; count: number }>;
}

export const khataPaymentsKey = ['khata-payments'] as const;

/**
 * Khata Kavach's payments health. Super-admin only: the query is switched off for everyone else, so a plain admin's
 * browser never asks. Read again every minute, and by the product switcher for its red dot.
 */
export function useKhataPaymentsQuery() {
  const isSuperAdmin = useIsSuperAdmin();
  return useQuery({
    queryKey: khataPaymentsKey,
    queryFn: () => api.get<KhataDashboard>('/admin/khata/payments'),
    enabled: isSuperAdmin,
    staleTime: 30_000,
    refetchInterval: 60_000,
    retry: 1,
  });
}

/** "Mark checked": hides one item for 24 hours. */
export function useMarkKhataChecked() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (key: string) => api.post<{ ok: true }>('/admin/khata/payments/check', { key }),
    onSuccess: () => qc.invalidateQueries({ queryKey: khataPaymentsKey }),
  });
}
