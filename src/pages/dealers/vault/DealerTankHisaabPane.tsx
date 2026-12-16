import { AlertCircle, CheckCircle2, CircleHelp, DownloadCloud, Plug, Scale, TrendingDown } from 'lucide-react';
import * as React from 'react';

import { Button, Callout, Card, CardContent, ConfirmDialog, EmptyState, Skeleton, useToast } from '@/components/ui';
import { useCollectTankHisaab, useShareTankCycle, useTankHisaab } from '@/hooks/api/useTankHisaab';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ApiError } from '@/lib/api';
import { formatDateTime } from '@/lib/format';
import { StatTile, StatTileRow, StatTileSkeletons } from '@/pages/dataVault/StatTile';
import { dealerCodeLabel, type TankCycleView } from '@dk/shared';

import { CycleDrawer } from './tankHisaab/CycleDrawer';
import { differenceText, fuelName, periodText, totals } from './tankHisaab/format';
import { LowLineDialog } from './tankHisaab/LowLineDialog';
import { TankCard } from './tankHisaab/TankCard';
import { useTankHisaabRunWatcher } from './tankHisaab/useTankHisaabRunWatcher';
import type { DealerVaultPaneProps } from './types';

/**
 * Tank Hisaab (ADR 0063): each tank from one low point to the next, and whether the fuel adds up.
 *
 * It answers "was that tanker short?". A result is sent to the owners from here, one at a time, and
 * only when the figures agree with each other; anything else says what is wrong with it instead.
 */
export function DealerTankHisaabPane({ dealer }: DealerVaultPaneProps) {
  const isMd = useMediaQuery('(min-width: 768px)');
  const toast = useToast();
  const viewQ = useTankHisaab(dealer.id);
  const collect = useCollectTankHisaab(dealer.id);
  const share = useShareTankCycle(dealer.id);
  const runWatch = useTankHisaabRunWatcher(dealer.id);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [lineTank, setLineTank] = React.useState<number | null>(null);
  const [toSend, setToSend] = React.useState<TankCycleView | null>(null);

  const readNow = (): void =>
    collect.mutate(undefined, {
      onSuccess: (r) => {
        runWatch.watch(r.runId);
        toast.success('Reading IRAS. It takes a few minutes; this page refreshes when it is done.');
      },
      onError: (err) => toast.error(err instanceof ApiError ? err.message : 'Could not start the read'),
    });

  const send = (c: TankCycleView): void =>
    share.mutate(c.id, {
      onSuccess: (r) => {
        setToSend(null);
        if (r.notReached?.length) toast.info(r.notReached.join(' '));
        else toast.success(r.alreadyShared ? 'The owners already have this one.' : 'Sent to the owners.');
      },
      onError: (err) => toast.error(err instanceof ApiError ? err.message : 'Could not send it'),
    });

  if (viewQ.isLoading) {
    return (
      <div className="grid gap-3 md:gap-4">
        <StatTileSkeletons count={3} />
        <Card>
          <CardContent className="grid gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-11 w-full" />
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (viewQ.isError || !viewQ.data) {
    return (
      <EmptyState
        icon={<AlertCircle width={28} height={28} strokeWidth={1.75} />}
        title="Could not load Tank Hisaab"
        description={viewQ.error instanceof ApiError ? viewQ.error.message : 'Please try again.'}
        cta={
          <Button variant="secondary" size="sm" onClick={() => void viewQ.refetch()}>
            Retry
          </Button>
        }
      />
    );
  }

  const view = viewQ.data;
  if (!view.attached && view.tanks.length === 0) {
    return (
      <Card>
        <CardContent>
          <EmptyState
            icon={<Plug width={28} height={28} strokeWidth={1.75} />}
            title={`Tank Hisaab is not set up for ${dealerCodeLabel(dealer.code)}`}
            description="Add it from the Services tab. It then reads the past month from IRAS by itself, and the results show here."
          />
        </CardContent>
      </Card>
    );
  }

  const sum = totals(view.tanks);
  // Looked up each time, so an open result shows the new figures after a refresh.
  const open = view.tanks.flatMap((t) => t.cycles).find((c) => c.id === openId) ?? null;
  const editing = view.tanks.find((t) => t.tankNo === lineTank) ?? null;

  return (
    <div className="grid gap-3 md:gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-text">Tank Hisaab</h2>
          <p className="mt-0.5 text-sm text-text-muted">
            Outlet {dealerCodeLabel(dealer.code)} · {view.salesHeld.toLocaleString('en-IN')} sales held
            {view.salesThrough ? `, up to ${formatDateTime(view.salesThrough)}` : ''}
          </p>
        </div>
        {view.attached ? (
          <Button
            variant="secondary"
            size="sm"
            loading={collect.isPending || runWatch.busy}
            leftIcon={<DownloadCloud width={14} height={14} strokeWidth={1.75} />}
            onClick={readNow}
          >
            Read IRAS now
          </Button>
        ) : null}
      </div>

      {view.paused ? (
        <Callout>Tank Hisaab is paused for this outlet, so IRAS is not being read. Switch it on from the Services tab.</Callout>
      ) : view.attached && !view.history.done ? (
        <Callout intent="info">
          The past month is still being read
          {view.history.windowsLeft > 0 ? `: ${view.history.windowsLeft} parts left` : ''}. It carries on by itself every
          few minutes. Results can change until it is done.
        </Callout>
      ) : null}

      <StatTileRow>
        <StatTile
          label="Litres short"
          value={sum.missingL}
          tone="danger"
          icon={<TrendingDown width={16} height={16} strokeWidth={1.75} />}
          hint={sum.short > 0 ? `in ${sum.short} of ${sum.done} results` : 'Nothing short'}
        />
        <StatTile
          label="Results"
          value={sum.done}
          tone="neutral"
          icon={<CheckCircle2 width={16} height={16} strokeWidth={1.75} />}
          hint="Last 3 months"
        />
        <StatTile
          label="Needs a check"
          value={sum.check}
          tone="warning"
          icon={<CircleHelp width={16} height={16} strokeWidth={1.75} />}
          hint={sum.check > 0 ? 'Open one to see why' : 'None'}
        />
      </StatTileRow>

      {view.tanks.length === 0 ? (
        <Card>
          <CardContent>
            <EmptyState
              icon={<Scale width={28} height={28} strokeWidth={1.75} />}
              title="Nothing read yet"
              description="The tanks appear after the first read of IRAS."
            />
          </CardContent>
        </Card>
      ) : (
        view.tanks.map((t) => (
          <TankCard
            key={t.tankNo}
            tank={t}
            historyDone={view.history.done}
            isMd={isMd}
            sendingId={share.isPending ? (share.variables ?? null) : null}
            onOpen={(c) => setOpenId(c.id)}
            onShare={setToSend}
            onEditLine={() => setLineTank(t.tankNo)}
          />
        ))
      )}

      <CycleDrawer cycle={open} onClose={() => setOpenId(null)} />
      {editing && view.attached ? (
        <LowLineDialog key={editing.tankNo} dealerId={dealer.id} tank={editing} onClose={() => setLineTank(null)} />
      ) : null}
      <ConfirmDialog
        open={!!toSend}
        onCancel={() => setToSend(null)}
        title="Send this result to the owners?"
        description={
          toSend
            ? `Tank ${toSend.tankNo} (${fuelName(toSend.fuelKey)}), ${periodText(toSend)}: ${differenceText(toSend.shortL)}. It goes to every owner’s chat and not to the manager.`
            : ''
        }
        confirmLabel="Send"
        loading={share.isPending}
        onConfirm={() => {
          if (toSend) send(toSend);
        }}
      />
    </div>
  );
}
