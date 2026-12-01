import { AlertCircle, Table2 } from 'lucide-react';
import * as React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

import { PageHeader } from '@/components/layout/PageHeader';
import {
  Callout,
  Card,
  CardContent,
  DateRangeFilter,
  DownloadButton,
  EmptyState,
  Skeleton,
  WideReportViewer,
  dateRangeDays,
  isValidDateRange,
  type DateRangeValue,
} from '@/components/ui';
import { useDsrDayBook } from '@/hooks/api/useDsr';
import { ApiError } from '@/lib/api';
import { formatYmd, isYmd } from '@/lib/format';
import { dealerCodeLabel } from '@dk/shared';

/** The server refuses a longer span; stopping it here gives a sentence instead of a 400. */
const MAX_DAYS = 366;

/** The thirty days ending today, as a custom window — the range a day book is usually wanted for. */
function lastThirtyDays(): DateRangeValue {
  const to = new Date();
  const from = new Date(to);
  from.setDate(from.getDate() - 29);
  const ymd = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { preset: 'custom', from: ymd(from), to: ymd(to) };
}

/**
 * Every day between two dates for one outlet, as one table to read and one Excel
 * file to keep.
 *
 * The daily report shows the last week of the sheet. This is for the other
 * request: an outlet's manager who has to fill the paper register from a given
 * day (15E, from 5 November) and needs the whole stretch at once. The rows are
 * the ledger's own, the same ones every daily report is built from, so nothing
 * on this page can disagree with a report.
 *
 * The window lives in the URL, so a stretch someone is working from is a link
 * they can send.
 */
export function DsrDayBookView() {
  const { dealerId } = useParams<{ dealerId: string }>();
  const [search, setSearch] = useSearchParams();

  const [range, setRange] = React.useState<DateRangeValue>(() => {
    const from = search.get('from');
    const to = search.get('to');
    if (isYmd(from) && isYmd(to) && from <= to) return { preset: 'custom', from, to };
    return lastThirtyDays();
  });

  React.useEffect(() => {
    const next = new URLSearchParams(search);
    next.set('from', range.from);
    next.set('to', range.to);
    setSearch(next, { replace: true });
    // `search`/`setSearch` stay out of the deps: they change on the very write above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range.from, range.to]);

  const valid = isValidDateRange(range);
  const tooLong = valid && dateRangeDays(range.from, range.to) > MAX_DAYS;
  const q = useDsrDayBook(dealerId, range.from, range.to, valid && !tooLong);
  const data = q.data;
  const outletCode = data?.outletCode ?? null;
  const title = `Day book · ${dealerCodeLabel(outletCode)}`;

  const notFound = q.error instanceof ApiError && q.error.status === 404;

  return (
    <div>
      <PageHeader
        title={title}
        subtitle="Every day between two dates, one table per grade. The same rows every daily report is built from."
        breadcrumbs={[
          { label: 'Daily Sales Report', to: '/dsr' },
          ...(dealerId
            ? [{ label: outletCode ?? 'Dealer', to: `/dsr/dealers/${dealerId}` }]
            : []),
          { label: 'Day book' },
        ]}
        actions={
          data ? (
            <DownloadButton
              url={data.xlsxUrl}
              filename={data.xlsxFilename}
              kind="file"
              variant="secondary"
              label="Download Excel"
            />
          ) : undefined
        }
      />

      <div className="space-y-3 md:space-y-4">
        <DateRangeFilter
          value={range}
          onChange={setRange}
          label="Period"
          mobilePresets="menu"
          mobileCustomInSheet
        />

        {tooLong ? (
          <Callout intent="warning">
            That is more than {MAX_DAYS} days. Pick a shorter period.
          </Callout>
        ) : null}

        {q.isLoading ? (
          <Skeleton className="h-[60vh] w-full" />
        ) : notFound ? (
          <EmptyState
            icon={<Table2 width={28} height={28} strokeWidth={1.75} />}
            title="No days in this period"
            description="This outlet has nothing recorded between these dates. Pick a period that includes days with a report."
          />
        ) : q.isError || !data ? (
          valid && !tooLong ? (
            <EmptyState
              icon={<AlertCircle width={28} height={28} strokeWidth={1.75} />}
              title="Could not load the day book"
              description={q.error instanceof ApiError ? q.error.message : 'Please try again.'}
            />
          ) : null
        ) : (
          <>
            <Card>
              <CardContent className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
                <span className="text-text">
                  {formatYmd(data.firstDay, { weekday: true })} to{' '}
                  {formatYmd(data.lastDay, { weekday: true })}
                </span>
                {data.products.map((p) => (
                  <span key={p.productKey} className="text-text-subtle">
                    {p.productLabelEn}: {p.days} {p.days === 1 ? 'day' : 'days'}
                  </span>
                ))}
              </CardContent>
            </Card>

            {data.firstDay && data.firstDay > data.from ? (
              <Callout intent="info">
                The first day on record is {formatYmd(data.firstDay)}, so nothing is shown for{' '}
                {formatYmd(data.from)} to the day before it.
              </Callout>
            ) : null}

            <Card className="overflow-hidden">
              <WideReportViewer
                kind="html"
                src={data.htmlUrl}
                title={`Day book — ${data.from} to ${data.to}`}
                desktopHeightClass="h-[72vh] min-h-[520px]"
                preview={
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-text">
                      Open the day book full screen
                    </span>
                    <span className="mt-0.5 block text-xs text-text-subtle">
                      {dateRangeDays(data.from, data.to)} days, one table per grade.
                    </span>
                  </span>
                }
                actions={
                  <DownloadButton
                    url={data.xlsxUrl}
                    filename={data.xlsxFilename}
                    kind="file"
                    variant="secondary"
                    label="Download Excel"
                  />
                }
              />
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
