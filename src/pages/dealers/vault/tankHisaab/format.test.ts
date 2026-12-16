import { describe, expect, it } from 'vitest';

import { TANK_CYCLE_REASONS, TANK_CYCLE_VERDICTS, type TankCycleView, type TankHisaabTankView } from '@dk/shared';

import { differenceText, noResultText, reasonText, shareBlock, totals, VERDICT, wholeLitres } from './format';

const tank = (over: Partial<TankHisaabTankView> = {}): TankHisaabTankView => ({
  tankNo: 2,
  fuelKey: 'HSD',
  prodCode: 'HS',
  lowLineL: 3000,
  latest: null,
  bottoms: [],
  suggestedLineL: null,
  cycles: [],
  ...over,
});
const cycle = (over: Partial<TankCycleView>): TankCycleView => ({ verdict: 'ok', settled: true, shortL: 0, ...over }) as TankCycleView;

describe('Tank Hisaab words', () => {
  it('has a word for every verdict and every reason', () => {
    for (const v of TANK_CYCLE_VERDICTS) expect(VERDICT[v].label).toBeTruthy();
    for (const r of TANK_CYCLE_REASONS) expect(reasonText(r)).toMatch(/\.$/);
  });

  it('says which way a difference goes', () => {
    expect(differenceText(1204.4)).toBe('1,204 L short');
    expect(differenceText(-64)).toBe('64 L extra');
    expect(differenceText(0.3)).toBe('0 L');
    expect(wholeLitres(1666.03)).toBe('1,666 L');
  });

  it('offers Share only for a result that is final and agrees with itself', () => {
    expect(shareBlock(cycle({ verdict: 'check' }))).not.toBeNull();
    expect(shareBlock(cycle({ settled: false }))).not.toBeNull();
    expect(shareBlock(cycle({ verdict: 'short' }))).toBeNull();
  });

  it('counts only results that can be trusted', () => {
    const cycles = [cycle({ verdict: 'short', shortL: 210 }), cycle({ verdict: 'check', shortL: 2500 }), cycle({ verdict: 'ok', shortL: 20 })];
    expect(totals([tank({ cycles })])).toEqual({ done: 2, short: 1, check: 1, missingL: 210 });
  });

  it('says why a tank has no result', () => {
    expect(noResultText(tank(), false)).toContain('still being read');
    expect(noResultText(tank({ bottoms: [9000, 10_000] }), true)).toContain('never went down to its low line of 3,000 L');
    expect(noResultText(tank({ bottoms: [900] }), true)).toContain('two low points');
  });
});
