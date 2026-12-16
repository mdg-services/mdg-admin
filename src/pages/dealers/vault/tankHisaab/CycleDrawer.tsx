import { Callout, Drawer, KeyValueList, Table, TBody, TD, TH, THead, TRow } from '@/components/ui';
import { formatDateTime } from '@/lib/format';
import type { TankCycleView } from '@dk/shared';

import { differenceText, fuelName, periodText, reasonText, VERDICT, wholeLitres } from './format';

/** One result in full: the sum line by line, the tankers, and every nozzle's meter. */
export function CycleDrawer({ cycle: c, onClose }: { cycle: TankCycleView | null; onClose: () => void }) {
  return (
    <Drawer
      open={!!c}
      onClose={onClose}
      width="lg"
      title={c ? `Tank ${c.tankNo} · ${fuelName(c.fuelKey)}` : ''}
      description={c ? `${periodText(c)} · ${VERDICT[c.verdict].label}` : undefined}
    >
      {c ? <CycleBody c={c} /> : null}
    </Drawer>
  );
}

function CycleBody({ c }: { c: TankCycleView }) {
  return (
    <div className="grid gap-5">
      {c.reasons.map((r) => (
        <Callout key={r}>{reasonText(r)}</Callout>
      ))}
      {c.changedSinceShared ? (
        <Callout intent="info">
          The figures changed after this was sent, because late rows reached IRAS. Share it again to send the corrected
          report.
        </Callout>
      ) : null}

      <section className="grid gap-2">
        <h3 className="text-sm font-semibold text-text">How it adds up</h3>
        <KeyValueList
          items={[
            { key: 'start', label: `In the tank, ${formatDateTime(c.start.at)}`, value: wholeLitres(c.start.litres), numeric: true },
            { key: 'in', label: 'Came in, by the invoices', value: wholeLitres(c.invoicedL, { sign: true }), numeric: true },
            { key: 'sold', label: 'Sold, by the nozzle meters', value: wholeLitres(-c.soldL), numeric: true },
            { key: 'expected', label: 'Should be left', value: wholeLitres(c.expectedEndL), numeric: true },
            { key: 'end', label: `Found, ${formatDateTime(c.end.at)}`, value: wholeLitres(c.end.litres), numeric: true },
            { key: 'diff', label: 'Difference', value: <strong>{differenceText(c.shortL)}</strong>, numeric: true },
            { key: 'allowed', label: 'Normal loss on this much sale', value: `up to ${wholeLitres(c.allowedL)}`, numeric: true },
          ]}
        />
        <p className="text-xs text-text-muted">
          Pump tests of {wholeLitres(c.testL)} went back into the tank, so they are not counted as sold.
          {c.testEstimatedL > 0 ? ` ${wholeLitres(c.testEstimatedL)} of that is this tank’s usual daily test, for days IRAS no longer lists.` : ''}
        </p>
      </section>

      <section className="grid gap-2">
        <h3 className="text-sm font-semibold text-text">Tankers in between</h3>
        {c.decants.length === 0 ? (
          <p className="text-sm text-text-muted">IRAS lists no receipt in this time.</p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <THead>
                <TRow>
                  <TH>Unloaded</TH>
                  <TH>Tanker</TH>
                  <TH className="text-right">Invoice</TH>
                  <TH className="text-right">By the gauge</TH>
                </TRow>
              </THead>
              <TBody>
                {c.decants.map((d) => (
                  <TRow key={d.startAt}>
                    <TD className="whitespace-nowrap">{formatDateTime(d.startAt)}</TD>
                    <TD>
                      {d.truckNo ?? '-'}
                      {d.invoiceNo ? <span className="block text-xs text-text-muted">{d.invoiceNo}</span> : null}
                    </TD>
                    <TD className="text-right tabular-nums">{d.invoiceL === null ? 'Not entered' : wholeLitres(d.invoiceL)}</TD>
                    <TD className="text-right tabular-nums">{wholeLitres(d.gaugeL)}</TD>
                  </TRow>
                ))}
              </TBody>
            </Table>
          </div>
        )}
        {c.gaugeShortL !== null ? (
          <p className="text-xs text-text-muted">
            At unloading the gauge made it {differenceText(c.gaugeShortL)}. A full tank’s gauge is the less exact of the
            two; the difference above is the one to go by.
          </p>
        ) : null}
      </section>

      <section className="grid gap-2">
        <h3 className="text-sm font-semibold text-text">Nozzles</h3>
        <div className="overflow-x-auto">
          <Table>
            <THead>
              <TRow>
                <TH>Nozzle</TH>
                <TH className="text-right">Meter at start</TH>
                <TH className="text-right">Meter at end</TH>
                <TH className="text-right">Moved</TH>
                <TH className="text-right">Tests</TH>
                <TH className="text-right">Sales listed</TH>
              </TRow>
            </THead>
            <TBody>
              {c.nozzles.map((n) => (
                <TRow key={n.nozzleNo}>
                  <TD>{n.nozzleNo}</TD>
                  <TD className="text-right tabular-nums">{n.meterStart.toLocaleString('en-IN')}</TD>
                  <TD className="text-right tabular-nums">{n.meterEnd.toLocaleString('en-IN')}</TD>
                  <TD className="text-right tabular-nums">{wholeLitres(n.meterL)}</TD>
                  <TD className="text-right tabular-nums">{wholeLitres(n.testL)}</TD>
                  <TD className="text-right tabular-nums">{n.sales.toLocaleString('en-IN')}</TD>
                </TRow>
              ))}
            </TBody>
          </Table>
        </div>
        {c.unseenL > 0 ? (
          <p className="text-xs text-text-muted">
            {wholeLitres(c.unseenL)} was sold in daytime hours older than 8 days. IRAS no longer lists those sales one by
            one, so they are counted from the meters.
          </p>
        ) : null}
        {c.unlistedL > 0 ? (
          <p className="text-xs text-text-muted">
            The meters moved {wholeLitres(c.unlistedL)} with no sale in IRAS. Those litres are counted as sold.
          </p>
        ) : null}
      </section>
    </div>
  );
}
