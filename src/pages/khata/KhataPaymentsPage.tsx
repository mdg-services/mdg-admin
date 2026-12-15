import { CheckCircle2, TriangleAlert } from 'lucide-react';

import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, EmptyState, RefreshTool, Skeleton } from '@/components/ui';
import {
  useKhataPaymentsQuery,
  useMarkKhataChecked,
  type KhataAttention,
  type KhataDocument,
  type KhataPump,
  type KhataSource,
} from '@/hooks/api/useKhataPayments';
import { istStamp } from '@/lib/intake';
import { formatPaise } from '@/lib/onboarding';
import type { Intent } from '@/lib/statusIntent';

/** "4 min ago", "3 h ago", "2 days ago". Empty for never. */
function ago(ms: number | null, now: number): string {
  if (ms === null) return 'never';
  const m = Math.max(0, Math.round((now - ms) / 60_000));
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.round(h / 24)} days ago`;
}
const stamp = (ms: number | null): string => (ms === null ? '' : istStamp(new Date(ms).toISOString()));

/** Why a statement was not counted, in words. The same codes the server writes (services/payments/dashboard.ts). */
const PROBLEM: Record<string, string> = {
  'totals-off': 'its opening, closing and transactions do not add up',
  'rows-off': 'its running balance does not follow line by line',
  'no-balance': 'no opening or closing balance was found',
  'no-lines': 'no transactions were found',
  'unknown-layout': 'its columns are not known yet',
  'no-period': 'its dates were not found',
  scan: 'it is a scanned picture',
  'no-account': 'it is not linked to a bank account',
  crash: 'the reader failed on it',
};

function docChip(d: KhataDocument): { label: string; intent: Intent } {
  switch (d.status) {
    case 'parsed':
      return { label: 'Read', intent: 'success' };
    case 'queued':
    case 'parsing':
    case 'receiving':
      return { label: 'Reading', intent: 'info' };
    case 'needs-password':
      return { label: 'Needs password', intent: 'warning' };
    case 'wrong-account':
      return { label: 'Wrong account', intent: 'warning' };
    case 'unreadable':
      return { label: 'Could not read the file', intent: 'danger' };
    case 'held':
      return { label: 'Held for a check', intent: 'warning' };
    default:
      return { label: 'Needs a look', intent: 'warning' };
  }
}

function Tile({ label, value, sub, intent }: { label: string; value: string; sub?: string; intent?: Intent }) {
  const tone = intent === 'danger' ? 'text-danger' : intent === 'success' ? 'text-success' : 'text-text';
  return (
    <Card className="p-3 md:p-4">
      <p className="text-xs text-text-subtle">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${tone}`}>{value}</p>
      {sub ? <p className="mt-0.5 text-xs text-text-subtle">{sub}</p> : null}
    </Card>
  );
}

function AttentionRow({ item, now }: { item: KhataAttention; now: number }) {
  const mark = useMarkKhataChecked();
  return (
    <li className="flex flex-col gap-2 border-t border-border px-4 py-3 first:border-t-0 md:flex-row md:items-start md:gap-4">
      <TriangleAlert width={18} height={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-warning" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-text">{item.text}</p>
        <p className="mt-0.5 text-xs text-text-subtle">
          <Badge className="mr-1.5">{item.pumpCode}</Badge>
          {item.since !== null ? `Since ${stamp(item.since)} (${ago(item.since, now)})` : 'Since just now'}
          {item.again ? (
            <Badge intent="danger" className="ml-1.5">
              Still happening
            </Badge>
          ) : null}
        </p>
        <p className="mt-1 text-sm text-text-muted">{item.todo}</p>
      </div>
      <Button size="sm" variant="secondary" loading={mark.isPending} onClick={() => mark.mutate(item.key)}>
        Mark checked
      </Button>
    </li>
  );
}

function SourceBlock({ s, now }: { s: KhataSource; now: number }) {
  const isBank = s.kind === 'bank';
  return (
    <li className="border-t border-border py-2.5 first:border-t-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-text">{s.label}</span>
        <Badge intent={s.status === 'live' ? 'success' : 'neutral'}>{s.status}</Badge>
        {isBank ? (
          <span className="text-xs text-text-subtle">
            {s.delivery === 'link' ? 'bank link' : s.delivery === 'email' ? 'by email' : 'monthly upload'}
          </span>
        ) : null}
      </div>
      {isBank ? (
        <p className="mt-0.5 text-xs text-text-subtle">
          {s.statementUpTo
            ? `Statement up to ${s.statementUpTo}${s.lateDays > 0 ? ` (${s.lateDays} day${s.lateDays === 1 ? '' : 's'} late)` : ''}`
            : 'No statement yet'}
        </p>
      ) : null}
      {s.lastError ? <p className="mt-0.5 text-xs text-danger">Connection failing: {s.lastError}</p> : null}
      {s.documents.length ? (
        <ul className="mt-1.5 space-y-1">
          {s.documents.map((d) => {
            const chip = docChip(d);
            return (
              <li key={d.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-muted">
                <Badge intent={chip.intent}>{chip.label}</Badge>
                <span className="break-all">{d.name}</span>
                <span className="text-text-subtle">
                  {stamp(d.uploadedAt)}
                  {d.status === 'parsed' && d.lines !== null ? ` · ${d.lines} lines, ${d.newLines ?? 0} new` : ''}
                  {d.periodFrom && d.periodTo ? ` · ${d.periodFrom} to ${d.periodTo}` : ''}
                  {d.problem ? ` · ${PROBLEM[d.problem] ?? d.problem}` : ''}
                </span>
              </li>
            );
          })}
        </ul>
      ) : isBank ? (
        <p className="mt-1 text-xs text-text-subtle">Nothing uploaded for this account yet.</p>
      ) : null}
      {s.lastOkAt ? <p className="mt-1 text-xs text-text-subtle">Last worked {ago(s.lastOkAt, now)}</p> : null}
    </li>
  );
}

function PumpSection({ p, now }: { p: KhataPump; now: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {p.name} <span className="ml-1 text-sm font-normal text-text-subtle">{p.code}</span>
          {p.demo ? (
            <Badge className="ml-2" intent="info">
              Demo pump
            </Badge>
          ) : null}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-text">Phones listening</h3>
          {p.phones.length ? (
            <ul className="mt-1">
              {p.phones.map((ph) => (
                <li key={ph.id} className="border-t border-border py-2 text-sm first:border-t-0">
                  <span className="font-medium text-text">{ph.label}</span>
                  <span className="ml-2 text-xs text-text-subtle">
                    last alert {ago(ph.lastAlertAt, now)}
                    {ph.silentSince ? ` · silent since ${stamp(ph.silentSince)}` : ''}
                    {ph.permission === 'off' ? ' · alert permission off' : ''}
                    {ph.queued ? ` · ${ph.queued} waiting on the phone` : ''}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-text-muted">No phone is listening.</p>
          )}
          <p className="mt-2 text-xs text-text-subtle">
            Alerts: {p.alerts.total} received, {p.alerts.last24h} in the last day,{' '}
            <span className={p.alerts.unread ? 'font-medium text-danger' : ''}>{p.alerts.unread} not read</span>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">Payments by day</h3>
          {p.days.length ? (
            <ul className="mt-1">
              {[...p.days].reverse().map((d) => (
                <li key={d.day} className="flex justify-between border-t border-border py-1.5 text-sm first:border-t-0">
                  <span className="text-text-muted">{d.day}</span>
                  <span className="text-text">
                    {formatPaise(d.paise)} <span className="text-xs text-text-subtle">· {d.count} payments</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-text-muted">No payments yet.</p>
          )}
        </div>

        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold text-text">Bank statements and payment apps</h3>
          {p.sources.length ? (
            <ul className="mt-1">
              {p.sources.map((s) => (
                <SourceBlock key={s.id} s={s} now={now} />
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-text-muted">No account or app added yet.</p>
          )}
        </div>

        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold text-text">Dealer Kavach sales</h3>
          <p className="mt-1 text-sm text-text-muted">
            Outlet {p.outlet}. Last sales day: {p.dk.lastSalesDay ?? 'none yet'}.
            {p.dk.missingDays.length ? (
              <span className="ml-1 font-medium text-danger">Sales missing for {p.dk.missingDays.join(', ')}.</span>
            ) : null}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function KhataPaymentsPage() {
  const q = useKhataPaymentsQuery();
  const d = q.data;
  const now = d?.asOf ?? Date.now();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-4 p-3 md:p-6">
      <PageHeader
        title="Payments health"
        subtitle="Khata Kavach digital payments. Problems used to come by email. They show here now."
        tools={<RefreshTool label="Refresh payments health" loading={q.isFetching} onRefresh={() => void q.refetch()} />}
      />

      {q.isLoading ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <Skeleton className="h-40" />
        </div>
      ) : q.isError || !d ? (
        <Card>
          <EmptyState
            title="Could not load Khata Kavach."
            description={(q.error as Error | null)?.message ?? 'Try again.'}
            cta={<Button onClick={() => void q.refetch()}>Try again</Button>}
          />
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Tile
              label="Needs attention"
              value={String(d.summary.needsAttention)}
              intent={d.summary.needsAttention > 0 ? 'danger' : 'success'}
            />
            <Tile
              label="Phones listening"
              value={`${d.summary.phonesListening} of ${d.summary.phonesTotal}`}
              intent={d.summary.phonesListening < d.summary.phonesTotal ? 'danger' : undefined}
            />
            <Tile label="Statements waiting" value={String(d.summary.statementsWaiting)} />
            <Tile
              label="Online payments today"
              value={formatPaise(d.summary.todayPaise)}
              sub={`${d.summary.todayCount} payments`}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Needs attention</CardTitle>
            </CardHeader>
            {d.attention.length ? (
              <ul>
                {d.attention.map((a) => (
                  <AttentionRow key={a.key} item={a} now={now} />
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={<CheckCircle2 width={28} height={28} strokeWidth={1.5} className="text-success" />}
                title="Nothing needs attention."
                description={`Khata Kavach payments are running normally. Checked ${ago(d.asOf, Date.now())}.`}
              />
            )}
          </Card>

          {[...d.pumps].sort((a, b) => Number(a.demo) - Number(b.demo)).map((p) => (
            <PumpSection key={p.code} p={p} now={now} />
          ))}

          {d.notices.length ? (
            <Card>
              <CardHeader>
                <CardTitle>Recent notices</CardTitle>
              </CardHeader>
              <CardContent>
                <ul>
                  {d.notices.map((n) => (
                    <li key={`${n.kind}-${n.firstAt}`} className="border-t border-border py-2 text-sm first:border-t-0">
                      <p className="break-words text-text">{n.text}</p>
                      <p className="text-xs text-text-subtle">
                        {n.kind} · {stamp(n.lastAt)}
                        {n.count > 1 ? ` · ${n.count} times` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ) : null}

          {d.summary.waitingOnMdg > 0 ? (
            <p className="text-xs text-text-subtle">Items waiting on MDG: {d.summary.waitingOnMdg}</p>
          ) : null}
        </>
      )}
    </div>
  );
}
