import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api';
import type { ShareOutcome, TankHisaabView } from '@dk/shared';

export const tankHisaabKeys = {
  all: ['tankHisaab'] as const,
  view: (dealerId: string) => ['tankHisaab', dealerId] as const,
};

/** One outlet's tanks, low points and results. While the past month is being read in, it looks again every minute. */
export function useTankHisaab(dealerId: string) {
  return useQuery({
    queryKey: tankHisaabKeys.view(dealerId),
    queryFn: () => api.get<TankHisaabView>(`/tank-hisaab/dealers/${dealerId}`),
    staleTime: 30_000,
    refetchInterval: (q) => (q.state.data?.attached && !q.state.data.history.done ? 60_000 : false),
  });
}

/** Read IRAS now. Answers with a run id before the reading starts: watch the run, then refresh. */
export function useCollectTankHisaab(dealerId: string) {
  return useMutation({
    mutationFn: () => api.post<{ runId: string }>(`/tank-hisaab/dealers/${dealerId}/collect`, {}),
  });
}

export type TankHisaabShareResult = ShareOutcome & { notReached?: string[] };

/** Send one result to the outlet's owners. */
export function useShareTankCycle(dealerId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (cycleId: string) =>
      api.post<TankHisaabShareResult>(`/tank-hisaab/dealers/${dealerId}/cycles/${cycleId}/share`, {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: tankHisaabKeys.view(dealerId) }),
  });
}

/** Give one tank its own low line. The server works its results out again and answers with the new page. */
export function useSetTankLowLine(dealerId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { tankNo: number; litres: number }) =>
      api.put<TankHisaabView>(`/tank-hisaab/dealers/${dealerId}/tanks/${input.tankNo}/low-line`, {
        litres: input.litres,
      }),
    onSuccess: (view) => qc.setQueryData(tankHisaabKeys.view(dealerId), view),
  });
}
