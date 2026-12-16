import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as React from 'react';

import { useToast } from '@/components/ui';
import { tankHisaabKeys } from '@/hooks/api/useTankHisaab';
import { api } from '@/lib/api';
import { describeRunFailure } from '@/lib/runFailure';
import type { ServiceRun } from '@dk/shared';

/** Follow a started read to its end, then refresh the pane and say what happened. */
export function useTankHisaabRunWatcher(dealerId: string) {
  const toast = useToast();
  const qc = useQueryClient();
  const [watching, setWatching] = React.useState<{ dealerId: string; runId: string } | null>(null);
  // A read started for one dealer says nothing on another dealer's page.
  const runId = watching?.dealerId === dealerId ? watching.runId : null;

  const poll = useQuery({
    queryKey: ['run', runId],
    queryFn: () => api.get<ServiceRun>(`/runs/${runId}`),
    enabled: !!runId,
    retry: 2,
    refetchInterval: (q) => (q.state.data?.status === 'SUCCESS' || q.state.data?.status === 'FAILED' ? false : 4_000),
  });

  React.useEffect(() => {
    if (!runId) return;
    const status = poll.data?.status;
    if (!poll.isError && status !== 'SUCCESS' && status !== 'FAILED') return;
    void qc.invalidateQueries({ queryKey: tankHisaabKeys.all });
    if (poll.isError) toast.info('Lost track of that read. It is probably still going; refresh in a few minutes.');
    else if (status === 'SUCCESS') toast.success('IRAS read. The figures below are up to date.');
    else {
      const copy = poll.data ? describeRunFailure(poll.data) : null;
      toast.error(copy?.known ? `${copy.title} — ${copy.hint}` : 'IRAS could not be read. See the Run history for why.');
    }
    setWatching(null);
  }, [poll.data, poll.isError, runId, qc, toast]);

  return { busy: runId !== null, watch: (id: string) => setWatching({ dealerId, runId: id }) };
}
