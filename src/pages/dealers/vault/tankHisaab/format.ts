/** The plain words the Tank Hisaab pane uses for what the server carries. Pure. */
import { formatDateTime, formatLitres } from '@/lib/format';
import type { Intent } from '@/lib/statusIntent';
import type { TankCycleReason, TankCycleVerdict, TankCycleView, TankHisaabTankView } from '@dk/shared';

const FUEL: Record<string, string> = {
  HSD: 'Diesel',
  MS: 'Petrol',
  XP: 'XtraPremium petrol',
  XG: 'XtraGreen diesel',
};

export function fuelName(key: string): string {
  return FUEL[key] ?? (key || 'Unknown fuel');
}

export const VERDICT: Record<TankCycleVerdict, { label: string; intent: Intent }> = {
  ok: { label: 'Adds up', intent: 'success' },
  short: { label: 'Short', intent: 'danger' },
  over: { label: 'Extra fuel', intent: 'warning' },
  check: { label: 'Needs a check', intent: 'neutral' },
};

const REASON: Record<TankCycleReason, string> = {
  filling_not_listed:
    'The gauge rose as if the tank was filled, but IRAS has no receipt for it. Ask the dealer whether a tanker came.',
  invoice_missing:
    'A receipt has no invoice litres in IRAS. Once the dealer enters the invoice there, within a week of the tanker, this works itself out on the next read.',
  meter_changed: 'A nozzle’s meter went backwards or jumped. It was changed or reset, so its sale cannot be counted.',
  no_sales: 'No sale was listed from this tank, though its level came down. Its nozzles may not be reporting.',
  implausible:
    'The difference is too big to be a loss. Usually a nozzle is not reporting, or this tank is joined by a pipe to another one.',
  other_tank:
    'Another tank here has the same fuel. The fuel may have gone into that one: a pipe joins them, or a chamber was unloaded there. Compare the two tanks for these days.',
};

export function reasonText(r: TankCycleReason): string {
  return REASON[r];
}

/** "210 L short", "64 L extra", "0 L". */
export function differenceText(shortL: number): string {
  const n = Math.round(shortL);
  if (n === 0) return '0 L';
  return `${Math.abs(n).toLocaleString('en-IN')} L ${n > 0 ? 'short' : 'extra'}`;
}

export function periodText(c: Pick<TankCycleView, 'start' | 'end'>): string {
  return `${formatDateTime(c.start.at)} to ${formatDateTime(c.end.at)}`;
}

/** Why Share is not offered; null when it is. The server refuses the same cases in its own words. */
export function shareBlock(c: Pick<TankCycleView, 'verdict' | 'settled'>): string | null {
  if (c.verdict === 'check') return 'Needs a check first';
  if (!c.settled) return 'After the next tanker';
  return null;
}

/** Why a tank shows no result yet, in one sentence. */
export function noResultText(t: TankHisaabTankView, historyDone: boolean): string {
  if (!historyDone) return 'The past month is still being read. Results appear as it comes in.';
  if (t.bottoms.length > 0 && t.bottoms.every((b) => b > t.lowLineL)) {
    return `This tank was filled ${t.bottoms.length} time${t.bottoms.length === 1 ? '' : 's'} and never went down to its low line of ${t.lowLineL.toLocaleString('en-IN')} L.`;
  }
  return 'A result needs two low points with a tanker between them. This tank does not have that yet.';
}

/** The totals on the tiles, over the results that can be trusted. */
export function totals(tanks: readonly TankHisaabTankView[]): { done: number; short: number; check: number; missingL: number } {
  const all = tanks.flatMap((t) => t.cycles);
  const short = all.filter((c) => c.verdict === 'short');
  return {
    done: all.filter((c) => c.verdict !== 'check').length,
    short: short.length,
    check: all.filter((c) => c.verdict === 'check').length,
    missingL: Math.round(short.reduce((t, c) => t + c.shortL, 0)),
  };
}

/** Whole litres: a gauge and a set of meters are not good to a decimal. */
export function wholeLitres(litres: number | null, opts?: { sign?: boolean }): string {
  return formatLitres(litres === null ? null : Math.round(litres), opts);
}
