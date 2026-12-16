import { Pencil, Send } from 'lucide-react';

import {
  Badge,
  Button,
  Callout,
  Card,
  CardContent,
  CardHeader,
  MobileCardList,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TRow,
} from '@/components/ui';
import { formatDateTime } from '@/lib/format';
import type { TankCycleView, TankHisaabTankView } from '@dk/shared';

import { differenceText, fuelName, noResultText, periodText, shareBlock, VERDICT, wholeLitres } from './format';

export interface TankCardProps {
  tank: TankHisaabTankView;
  historyDone: boolean;
  isMd: boolean;
  /** The result being sent right now. */
  sendingId: string | null;
  onOpen: (cycle: TankCycleView) => void;
  onShare: (cycle: TankCycleView) => void;
  onEditLine: () => void;
}

/** One tank: where it stands now, its low line, and every low-to-low result, newest first. */
export function TankCard({ tank, historyDone, isMd, sendingId, onOpen, onShare, onEditLine }: TankCardProps) {
  return (
    <Card>
      <CardContent padding="none" className="md:p-4">
        <CardHeader
          align="center"
          padding="comfortable"
          action={
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Pencil width={13} height={13} strokeWidth={1.75} />}
              onClick={onEditLine}
            >
              Low line {tank.lowLineL.toLocaleString('en-IN')} L
            </Button>
          }
        >
          <p className="text-base font-semibold text-text">
            Tank {tank.tankNo} · {fuelName(tank.fuelKey)}
          </p>
          <p className="text-sm text-text-muted">
            {tank.latest
              ? `${tank.latest.litres === null ? 'Gauge gave no reading' : wholeLitres(tank.latest.litres)} at ${formatDateTime(tank.latest.at)}`
              : 'No reading yet'}
          </p>
        </CardHeader>

        {tank.suggestedLineL !== null ? (
          <div className="px-4 pb-3 pt-3 md:px-0">
            <Callout intent="info">
              This tank is usually refilled before it reaches {tank.lowLineL.toLocaleString('en-IN')} L, so most tankers
              are missed. A line of {tank.suggestedLineL.toLocaleString('en-IN')} L would catch them, with a less exact
              result.
            </Callout>
          </div>
        ) : null}

        {tank.cycles.length === 0 ? (
          <p className="px-4 pb-4 pt-3 text-sm text-text-muted md:px-0">{noResultText(tank, historyDone)}</p>
        ) : isMd ? (
          <Table>
            <THead>
              <TRow>
                <TH>Low to low</TH>
                <TH className="text-right">Came in</TH>
                <TH className="text-right">Sold</TH>
                <TH className="text-right">Should be left</TH>
                <TH className="text-right">Found</TH>
                <TH>Result</TH>
                <TH className="text-right">Dealer</TH>
              </TRow>
            </THead>
            <TBody>
              {tank.cycles.map((c) => (
                <TRow key={c.id}>
                  <TD>
                    <button type="button" className="text-left font-medium text-text underline-offset-2 hover:underline" onClick={() => onOpen(c)}>
                      {periodText(c)}
                    </button>
                  </TD>
                  <TD className="whitespace-nowrap text-right tabular-nums">{wholeLitres(c.invoicedL)}</TD>
                  <TD className="whitespace-nowrap text-right tabular-nums">{wholeLitres(c.soldL)}</TD>
                  <TD className="whitespace-nowrap text-right tabular-nums">{wholeLitres(c.expectedEndL)}</TD>
                  <TD className="whitespace-nowrap text-right tabular-nums">{wholeLitres(c.end.litres)}</TD>
                  <TD>
                    <Result c={c} />
                  </TD>
                  <TD className="text-right">
                    <ShareCell c={c} sending={sendingId === c.id} disabled={sendingId !== null} onShare={onShare} />
                  </TD>
                </TRow>
              ))}
            </TBody>
          </Table>
        ) : (
          <MobileCardList
            variant="rows"
            cards={tank.cycles.map((c) => ({
              key: c.id,
              primary: <span className="block font-medium text-text">{periodText(c)}</span>,
              secondary: <Result c={c} />,
              kv: [
                { label: 'Came in', value: wholeLitres(c.invoicedL), numeric: true },
                { label: 'Sold', value: wholeLitres(c.soldL), numeric: true },
                { label: 'Should be left', value: wholeLitres(c.expectedEndL), numeric: true },
                { label: 'Found', value: wholeLitres(c.end.litres), numeric: true },
              ],
              actionsLayout: 'wrap',
              actions: (
                <>
                  <Button variant="secondary" size="sm" onClick={() => onOpen(c)}>
                    Details
                  </Button>
                  <ShareCell c={c} sending={sendingId === c.id} disabled={sendingId !== null} onShare={onShare} />
                </>
              ),
            }))}
          />
        )}
      </CardContent>
    </Card>
  );
}

function Result({ c }: { c: TankCycleView }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <Badge intent={VERDICT[c.verdict].intent}>{VERDICT[c.verdict].label}</Badge>
      <span className="whitespace-nowrap tabular-nums text-text">{differenceText(c.shortL)}</span>
    </span>
  );
}

function ShareCell({
  c,
  sending,
  disabled,
  onShare,
}: {
  c: TankCycleView;
  sending: boolean;
  disabled: boolean;
  onShare: (c: TankCycleView) => void;
}) {
  const blocked = shareBlock(c);
  if (blocked) return <span className="text-xs text-text-muted">{blocked}</span>;
  if (c.sharedAt && !c.changedSinceShared) {
    return <span className="text-xs text-text-muted">Sent {formatDateTime(c.sharedAt)}</span>;
  }
  return (
    <Button
      variant="secondary"
      size="sm"
      loading={sending}
      disabled={disabled}
      leftIcon={<Send width={13} height={13} strokeWidth={1.75} />}
      onClick={() => onShare(c)}
    >
      {c.changedSinceShared ? 'Send corrected' : 'Send to owners'}
    </Button>
  );
}
