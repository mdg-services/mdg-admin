/**
 * Tank Hisaab: how much fuel really went through a tank between two of its low points, and so
 * whether the tanker in between was short. Design: `docs/ADR/0063-tank-hisaab.md`.
 */

export const TANK_HISAAB_SERVICE_ID = 'tank-hisaab';

/** A tank at or under this many litres is at its low point, unless the outlet set another line. */
export const TANK_LOW_LINE_DEFAULT_L = 3000;
export const TANK_LOW_LINE_MIN_L = 500;
export const TANK_LOW_LINE_MAX_L = 20_000;

/**
 * - `ok`: what is missing is within the normal loss.
 * - `short`: more is missing than evaporation and handling explain.
 * - `over`: there is more in the tank than there should be.
 * - `check`: the figures do not add up well enough to tell anyone; a person looks first.
 */
export const TANK_CYCLE_VERDICTS = ['ok', 'short', 'over', 'check'] as const;
export type TankCycleVerdict = (typeof TANK_CYCLE_VERDICTS)[number];

/** Why a result needs a person. */
export const TANK_CYCLE_REASONS = [
  /** The gauge rose as if filled, and IRAS lists no receipt. */
  'filling_not_listed',
  /** A receipt with no invoice litres entered. */
  'invoice_missing',
  /** A nozzle's meter went backwards or jumped: it was changed or reset. */
  'meter_changed',
  /** Nothing was sold from the tank, yet it went from low to low. */
  'no_sales',
  /** The difference is too large to be a loss: a nozzle not reporting, or tanks joined by a pipe. */
  'implausible',
  /** Another tank holds the same fuel, and what is missing here may be in it. */
  'other_tank',
] as const;
export type TankCycleReason = (typeof TANK_CYCLE_REASONS)[number];

/** One low point, as the admin page and the dealer's report print it. */
export interface TankLowPointView {
  /** ISO instant of the gauge's reading. */
  at: string;
  litres: number;
  dipMm: number | null;
}

export interface TankDecantView {
  startAt: string;
  endAt: string;
  invoiceNo: string | null;
  truckNo: string | null;
  invoiceL: number | null;
  /** What the gauge saw arrive while decanting, with what was sold meanwhile added back. */
  gaugeL: number | null;
}

export interface TankNozzleView {
  nozzleNo: number;
  meterStart: number;
  meterEnd: number;
  meterL: number;
  testL: number;
  sales: number;
  /** Moved on the meter with no sale in IRAS. */
  unlistedL: number;
  /** Moved in hours whose sales IRAS no longer lists; known from the meter. */
  unseenL: number;
}

export interface TankCycleView {
  id: string;
  tankNo: number;
  fuelKey: string;
  prodCode: string;
  start: TankLowPointView;
  end: TankLowPointView;
  /** False while the tank has not been filled since: a lower reading may still move the end. */
  settled: boolean;
  decants: TankDecantView[];
  nozzles: TankNozzleView[];
  invoicedL: number;
  meterL: number;
  testL: number;
  testEstimatedL: number;
  soldL: number;
  expectedEndL: number;
  shortL: number;
  allowedL: number;
  gaugeShortL: number | null;
  unlistedL: number;
  unseenL: number;
  verdict: TankCycleVerdict;
  reasons: TankCycleReason[];
  /** When the dealer was sent it; null when not sent. */
  sharedAt: string | null;
  /** The figures changed after it was sent. */
  changedSinceShared: boolean;
}

/** One tank on the admin page. */
export interface TankHisaabTankView {
  tankNo: number;
  fuelKey: string;
  prodCode: string;
  lowLineL: number;
  /** The newest gauge reading held. */
  latest: { at: string; litres: number | null } | null;
  /** How low it went before each of its recent fillings. */
  bottoms: number[];
  /** Set when the tank is refilled before it reaches its line: a line that would catch it. */
  suggestedLineL: number | null;
  cycles: TankCycleView[];
}

export interface TankHisaabView {
  dealerId: string;
  attached: boolean;
  paused: boolean;
  /** The past month being read in. */
  history: { since: string | null; windowsLeft: number; done: boolean };
  /** Sales are complete up to here. */
  salesThrough: string | null;
  salesHeld: number;
  lastRunAt: string | null;
  tanks: TankHisaabTankView[];
}
