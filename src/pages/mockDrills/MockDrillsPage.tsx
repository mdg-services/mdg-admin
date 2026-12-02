import { CheckCircle2, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, DataList, EmptyState, RefreshTool } from '@/components/ui';
import { useMockDrillWaiting, type MockDrillWaitingItem } from '@/hooks/api/useMockDrill';

/** "3h ago", "2d ago": how long the report has been waiting. */
function waitingFor(since: string, now = Date.now()): string {
  const mins = Math.max(0, Math.round((now - new Date(since).getTime()) / 60_000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

const paneHref = (dealerId: string) => `/dealers/${dealerId}?tab=data-vault&vault=mock-drill`;

/**
 * Every outlet whose Mock Drill report needs a person (ADR 0034): above all an owner's
 * photos waiting for an approval, then a report IndianOil refused or that did not get filed.
 * It reads the same rule as the `mock_drill` alert, so this list, the sidebar count and the
 * phone push always agree. Each row opens that outlet's Mock drill pane, where the report is
 * approved, fixed or sent back.
 */
export function MockDrillsPage() {
  const q = useMockDrillWaiting();
  const items = q.data?.items ?? [];
  const failed = q.isError && !q.data;

  return (
    <div>
      <PageHeader
        title="Mock drills"
        subtitle="Reports that need you. An owner's photos come first: open the outlet to approve them, fix what is wrong, or send them back."
        tools={
          <RefreshTool
            label="Refresh the mock drills"
            loading={q.isRefetching}
            onRefresh={() => void q.refetch()}
          />
        }
      />

      <DataList<MockDrillWaitingItem>
        rows={items}
        rowKey={(i) => i.dealerId}
        loading={q.isPending}
        cardVariant="rows"
        empty={
          failed ? (
            <EmptyState
              icon={<TriangleAlert width={24} height={24} strokeWidth={1.75} />}
              title="Could not load the mock drills"
              description="This does not mean none are waiting. Check the connection and try again."
              cta={
                <Button size="sm" variant="secondary" onClick={() => void q.refetch()}>
                  Try again
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={<CheckCircle2 width={24} height={24} strokeWidth={1.75} />}
              title="Nothing waiting"
              description="When an owner sends the photos of a drill, it shows up here, in the sidebar and as an alert on your phone."
            />
          )
        }
        minWidth="40rem"
        columns={[
          {
            id: 'report',
            header: 'Report',
            mobile: 'primary',
            cell: (i) => (
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <span className="font-medium text-text">
                    {i.dealerCode ?? 'Outlet'}
                    {i.dealerName ? ` · ${i.dealerName}` : ''}
                  </span>
                  <Badge intent={i.needsApproval ? 'warning' : 'danger'}>{i.subject}</Badge>
                </div>
                {i.scenario ? (
                  <p className="mt-0.5 text-sm text-text-muted">{i.scenario}</p>
                ) : null}
                <p className="mt-0.5 text-xs text-text-subtle">{i.body}</p>
                <p className="mt-0.5 text-xs text-text-subtle md:hidden">{waitingFor(i.since)}</p>
              </div>
            ),
          },
          {
            id: 'since',
            header: 'Waiting',
            mobile: 'hidden',
            width: '8rem',
            cell: (i) => <Badge intent="neutral">{waitingFor(i.since)}</Badge>,
          },
        ]}
        rowActions={(i) => (
          <Link to={paneHref(i.dealerId)} className="hidden md:block">
            <Button size="sm" variant="primary">
              {i.needsApproval ? 'Check photos' : 'Open'}
            </Button>
          </Link>
        )}
        cardActions={(i) => (
          <Link to={paneHref(i.dealerId)}>
            <Button size="sm" variant="primary">
              {i.needsApproval ? 'Check photos' : 'Open'}
            </Button>
          </Link>
        )}
      />
    </div>
  );
}
