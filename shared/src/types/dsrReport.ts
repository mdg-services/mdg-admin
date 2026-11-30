/**
 * Daily Sales Report (DSR) — the contract for the report the `dsr-report`
 * service generates from a dealer's IRAS Data Vault snapshot.
 *
 * The DSR is what a fuel dealer historically produced by hand: paste the day's
 * shift readings into a macro workbook and let it compute sales, testing, stock
 * and the stock-vs-sales variation. This service replaces that workbook. It
 * reads the curated IRAS snapshot (TOT / STK / REC) for a business date, closes
 * yesterday's sales, and renders the two-panel report the dealer receives:
 *
 *   • the STOCK VARIATION summary  (per product: variation, permissible band,
 *     the amount outside that band, and receipts/testing since last inspection)
 *   • the SALES LEDGER window       (per product: yesterday + today rows with
 *     dip, opening stock, receipt, pump meter readings, testing, sales, cum.)
 *
 * Everything downstream — the persisted ledger, the Vault UI, the Excel/HTML
 * export — speaks this shape, so a change to how the report is stored or shown
 * stays contained.
 */

/**
 * Where a day's `receipt` figure came from.
 *
 * `iras` — summed from the portal's REC (decantation) rows, the normal path.
 * `manual` — entered by an admin, which REPLACES whatever the portal reported.
 * The portal's own decantation entries are made by the dealer and are routinely
 * late, missing or wrong, so a hand-entered figure has to be able to win.
 * `inferred` — nobody reported this delivery at all; the tank dip proved it
 * happened. See `DSR_MIN_INFERRED_TANKER_L` for when the engine is allowed to
 * conclude that, and {@link DsrDayRow.unexplainedLitres} for the figure it read.
 * An inferred receipt is a debt against the portal: it is replaced by the real
 * figure the moment one arrives and the day is regenerated.
 */
export type DsrReceiptSource = 'iras' | 'manual' | 'inferred';

/**
 * One TANK's own readings at the shift instant.
 *
 * A grade can sit in several tanks — 1E's diesel is in tanks 4, 6 and 8, 5E's in
 * 2 and 5 — and the reconciliation is deliberately whole-of-grade (the nozzles
 * are not partitioned by tank, so a per-tank meter total would attribute litres
 * to whichever tank a dispensing unit was configured against rather than the one
 * they came out of).
 *
 * But whole-of-grade ARITHMETIC is not a reason to print whole-of-grade
 * READINGS, and for a long time the report did exactly that: one DIP cell under
 * a header that said `TANK -4/6/8`, holding the first tank's dip alone, with the
 * other tanks' dips nowhere on the page even though their litres were inside the
 * opening stock beside it. A dealer counting the tanks on their forecourt could
 * not find them all on their own report — 5E has four tanks and only ever saw
 * three readings.
 *
 * So each tank now states itself. `Σ (stock ?? 0)` over this array is exactly the
 * row's {@link DsrDayRow.openingStock}: this is a disclosure of what that number
 * is made of, never a second, competing figure.
 */
/**
 * Where a tank's `stock` figure on a row came from.
 *
 * `reported` — the litres were STATED: sent by the portal, or typed in by a
 * person on a hand-entered day. The ordinary case, and the only one where
 * nothing of ours is in the number — which is the distinction that matters, not
 * which of the two stated it.
 * `converted` — the litres did not arrive but the DEPTH did, so the litres were
 * read off this tank's own dip-to-litres chart. The measurement is still the
 * dealer's dipstick; only the units are ours.
 * `carried` — the portal reports this tank as OUT OF SERVICE and sends zeros for
 * it, so the last figure anybody confirmed was carried forward. Nothing was
 * measured on this day; see {@link DsrTankReading.stockConfirmedOn} for when it
 * last was.
 *
 * Absent on rows written before the fill existed. Read a missing value as
 * `reported`, which is what those rows were.
 */
export type DsrTankStockSource = 'reported' | 'converted' | 'carried';

export interface DsrTankReading {
  /** IRAS tank number, e.g. 6. */
  tankNo: number;
  /**
   * This tank's product dip in cm (IRAS reports mm; divided by 10), or `null`
   * when the day's snapshot carried no stock row for this tank.
   *
   * `null` rather than `0` throughout, and not a separate "missing" flag beside
   * a zero: a tank that was not measured is not an empty tank, and a flag is
   * something a renderer can forget to read while still printing the number
   * beside it. A dip of 0 means the tank was dipped and found dry — which does
   * happen (1E's tank 4 reads 0 every day) and must not look like an outage.
   */
  dip: number | null;
  /** This tank's water dip, as IRAS reports it (not rescaled); `null` if unreported. */
  waterDip: number | null;
  /** Net product quantity in THIS tank (litres); `null` if unreported. */
  stock: number | null;
  /**
   * Where {@link stock} came from. Absent on rows written before the fill
   * existed; read a missing value as `reported`.
   */
  stockSource?: DsrTankStockSource;
  /**
   * The business date this tank's stock was last stated by the portal or by a
   * person — NOT the date it was carried onto.
   *
   * It exists because a carry is self-perpetuating. Once a carried figure is
   * written to the ledger, the next day reads it back as that day's stock, and a
   * `from` date taken off the row it was read from would say "yesterday" forever:
   * a figure nobody has confirmed since June would look one day old. Carrying the
   * ORIGINAL date instead is what lets a stale carry be seen as stale, by an
   * admin and by the checks.
   *
   * Absent on a `reported` row (the row's own date is the answer) and on every
   * row written before this field existed.
   */
  stockConfirmedOn?: string | null;
}

/** One pump nozzle's cumulative totaliser reading at the shift instant. */
export interface DsrPumpReading {
  /** IRAS nozzle number, e.g. 8. */
  nozzleNo: number;
  /**
   * Cumulative totaliser (litres) as reported by IRAS, or `null` when no
   * reading arrived for this nozzle on this day.
   *
   * `null`, not `0`: a nozzle that did not report is not a nozzle that sold
   * nothing, and reading one as the other turns an absent meter into a whole
   * day's fictitious sales.
   *
   * The ENGINE carries the same absence as `NaN`, which is what its
   * `Number.isFinite` guards are written against and what keeps `a - b`
   * arithmetic from silently coercing a missing figure to zero. `NaN` is not
   * storable in Mongo and does not survive JSON, so the stored row and the wire
   * both carry `null` (see `dsr-report/store.ts`) — which is why this is the
   * type every RENDERER sees. Guard it before printing.
   */
  reading: number | null;
}

/**
 * One product's row for one business date — the ledger unit.
 *
 * `sales` / `cumulativeSales` are `null` on the CURRENT day: a day's sales can
 * only be known once the NEXT day's opening reading arrives, so today's row is
 * "open" and gets closed on tomorrow's run. This mirrors the source workbook,
 * where the latest row shows readings but a blank sales cell.
 */
export interface DsrDayRow {
  /** IST calendar date this row belongs to, `YYYY-MM-DD`. */
  businessDate: string;
  /**
   * Product dip in cm (IRAS reports mm; divided by 10).
   *
   * For a grade in ONE tank this is that tank's dip. For a grade in several it
   * is the FIRST configured tank that reported — kept unchanged so no stored
   * figure moved when {@link tanks} arrived. Read {@link tanks} to show a dip
   * against a tank; this field cannot say which tank it belongs to.
   */
  dip: number;
  /** Water dip, as IRAS reports it (not rescaled). Same caveat as {@link dip}. */
  waterDip: number;
  /** Net product quantity per dip (litres) — the row's "opening stock". */
  openingStock: number;
  /**
   * Each configured tank's own dip, water dip and stock, in the config's tank
   * order — the detail behind {@link openingStock}, whose sum it is.
   *
   * Optional because rows written before per-tank readings existed do not carry
   * it. A renderer reading `undefined` must fall back to the single {@link dip}
   * column rather than printing blanks, and `backfillDsrTankReadings` fills it
   * in for any historic row whose day still has a shift snapshot.
   */
  tanks?: DsrTankReading[];
  /**
   * Litres decanted into this product's tank on this date (0 when no receipt) —
   * the EFFECTIVE figure, i.e. the manual entry when there is one.
   */
  receipt: number;
  /**
   * Where {@link receipt} came from. Absent on rows written before manual entry
   * existed; read a missing value as `iras`.
   */
  receiptSource?: DsrReceiptSource;
  /**
   * What the portal itself reported for this day, kept alongside a `manual`
   * receipt so the correction stays auditable (and so "revert to IRAS" has
   * something to revert to). `null` when the day has no snapshot to compare with.
   */
  irasReceipt?: number | null;
  /** `openingStock + receipt`. */
  totalStock: number;
  /**
   * Litres this day's tanks gained that its receipts do not account for, from
   * the two dips and the meters: `(stock tomorrow − stock today) + sold + tested
   * − receipt`. Written when the day is CLOSED, `null` while it is open.
   *
   * Ordinarily a few tens of litres — the noise of dipping a tank. A large
   * positive figure means fuel arrived that nobody recorded, and a large negative
   * one means the previous day's dip was taken before the tank settled. Kept on
   * the row because the NEXT day's run needs yesterday's figure to tell those two
   * apart before it dares book a delivery nobody reported.
   */
  unexplainedLitres?: number | null;
  /** Ordered pump readings, one per nozzle feeding this product. */
  pumps: DsrPumpReading[];
  /** Testing litres for the day (per active pump), see `DsrConfig.testingPerActivePumpLitres`. */
  testing: number;
  /** Day's sales (litres) once closed by the next day; `null` while open. */
  sales: number | null;
  /**
   * Running total of `sales` for the CALENDAR MONTH this row falls in; `null`
   * while open.
   *
   * It restarts at the 1st, which is how the dealers' own workbooks keep it and
   * what "cumulative" means to the person reading the report — this month's
   * sales so far. So it is exactly the sales column above it on the same report,
   * added up, plus {@link DsrProductConfig.monthOpening} for a month the ledger
   * only partly covers. `dsrCumulativeBefore` is the one place that decides it.
   */
  cumulativeSales: number | null;
  /** Free-text remark (kept for parity with the workbook's REMARKS column). */
  remarks?: string | null;
  /** True once `sales`/`cumulativeSales` have been computed. */
  closed: boolean;
}

/** What the variation says the dealer should do about it. */
export type DsrAdvisoryKind =
  /** Variation is inside the permissible band — nothing to do. */
  | 'WITHIN_LIMIT'
  /** Physical stock is SHORT beyond the band — top the tank up from the DU. */
  | 'LOW'
  /** Physical stock is OVER beyond the band — show testing / draw off before decant. */
  | 'HIGH';

export interface DsrAdvisory {
  kind: DsrAdvisoryKind;
  /** Hindi guidance shown to the dealer (matches the workbook copy). */
  messageHi: string;
  /** English mirror of the guidance. */
  messageEn: string;
  /** The guidance in Odia (ଓଡ଼ିଆ), for an Odia reader's card. Absent on a report made before Odia existed (read the English). */
  messageOr?: string;
}

/**
 * Per-product stock-vs-sales reconciliation, cumulative since the last physical
 * inspection. This is the top panel of the report.
 */
export interface DsrVariationSummary {
  productKey: string;
  /** Display label, e.g. `HIGH SPEED DIESEL`. */
  productLabel: string;
  /** The report's business date, `YYYY-MM-DD`. */
  currentDate: string;
  /** The dealer's shift time, `HH:mm` or `HH:mm:ss`. */
  shiftTime: string;
  /** Meter-measured sales minus dip-measured sales (litres). Negative ⇒ short. */
  variation: number;
  /** Allowed band: leakage allowance (+4% of stock when short). */
  permissibleVariation: number;
  /** How far the variation falls outside the band; 0 when within limit. */
  variationNotWithinLimit: number;
  /** Receipts since the last inspection (litres). */
  totalReceiptSinceInspection: number;
  /** Testing since the last inspection (litres). */
  totalTestSinceInspection: number;
  /** The inspection the reconciliation is measured from, `YYYY-MM-DD`. */
  sinceDate: string;
  advisory: DsrAdvisory;
  /**
   * The intermediate figures behind `variation`, surfaced for transparency and
   * audit (the Vault shows these under a "how this was computed" disclosure).
   */
  breakdown: {
    /** Σ(today meter − inspection meter) over the product's nozzles. */
    meterSalesSinceInspection: number;
    /** `meterSalesSinceInspection − totalTestSinceInspection`. */
    afterTesting: number;
    /** `inspectionOpeningStock + totalReceiptSinceInspection`. */
    totalStockSinceInspection: number;
    /** Today's net dip stock (litres). */
    actualDipStock: number;
    /** `totalStockSinceInspection − actualDipStock`. */
    dipSales: number;
    /** Leakage allowance = afterTesting × leakage% (or the two tiers' sum; see below). */
    leakage: number;
    /** Base band = actualDipStock × permissible%. */
    permissible: number;
    /**
     * Present only when the product uses {@link DsrLossTiers}: the litres the
     * first rate applied to, the threshold they were capped at, and each tier's
     * allowance (`leakage` = `leakageTier1` + `leakageTier2`). A renderer prints
     * the two rates from these instead of one blended percent.
     */
    lossTiers?: {
      firstPct: number;
      restPct: number;
      /** `annualThresholdLitres ÷ 365 × days`. */
      thresholdLitres: number;
      days: number;
      leakageTier1: number;
      leakageTier2: number;
    };
  };
}

/** One product's full section of the report: the ledger window + its variation. */
export interface DsrProductReport {
  productKey: string;
  productLabelEn: string;
  productLabelHi: string;
  /** Odia (ଓଡ଼ିଆ), from the product config's `labelOr`; absent reads the English. */
  productLabelOr?: string;
  /**
   * The label the ledger's tank column used to be headed with, e.g. `TANK -1`.
   *
   * NO LONGER AUTHORITATIVE, and kept only so a report generated before
   * {@link tankNos} existed still renders. It is free text an operator typed, and
   * at six of the eight live outlets it named the wrong tank: 15E's diesel sits
   * in tank 2 under a header reading `TANK -1`, while its petrol sits in tank 1
   * under `TANK -2`. Renderers derive the heading from {@link tankNos} — the very
   * array the stock arithmetic selects on — so the header can no longer disagree
   * with the figures beneath it.
   */
  tankLabel: string;
  /**
   * The tanks holding this product, in the config's order — the authority for
   * every tank heading on the report.
   *
   * Optional only for reports generated before it existed; new ones always carry
   * it.
   */
  tankNos?: number[];
  /**
   * Nozzles retired by this report's business date — their dispenser was taken
   * out, and they print their final reading and add nothing. Carried so anything
   * reading the report alone (the assurance review) does not mistake a frozen
   * meter it was told to freeze for a pump that stopped. Absent when none.
   */
  retiredNozzles?: number[];
  /** The ledger window shown, oldest first — typically [yesterday, today]. */
  rows: DsrDayRow[];
  /**
   * The FULL per-day ledger for this product, oldest first — the complete "DSR
   * sheet" every day since the ledger began, matching the dealer's macro
   * workbook's DSR tab. `rows` stays the compact yesterday+today window; this is
   * the whole history for the sheet view and the Excel export.
   */
  ledger?: DsrDayRow[];
  variation: DsrVariationSummary;
  /**
   * Set when this month's CUMULATIVE SALES counts only from this day
   * (`YYYY-MM-DD`): the ledger began part-way through the month and the dealer has
   * not yet given what they sold before it (`dsrMonthStartsLate`). Rows of that
   * month print their total with a visible "+ before <day>". Absent when the month
   * is whole.
   */
  cumulativeStartsOn?: string;
}

/** Why a tank's stock could not be filled in, when it could not. */
export type DsrStockFillRefusal =
  /** Neither litres nor a depth arrived for this tank. */
  | 'NO_DIP'
  /** A depth arrived, but this tank has too few past readings to convert it. */
  | 'NO_CURVE'
  /** A depth arrived, but outside anything this tank has ever been seen at. */
  | 'DIP_OUTSIDE_RANGE'
  /** The tank is out of service and has never been read, so there is nothing to carry. */
  | 'OUT_OF_SERVICE_NO_HISTORY';

/**
 * What happened to one tank's stock figure on this report's own business date.
 *
 * REPORT-LEVEL, not per product, because the fill happens on the raw stock rows
 * before anything knows which product a tank belongs to. A reader that wants the
 * product looks the tank up in {@link DsrProductReport.tankNos}.
 *
 * Only tanks that were NOT simply reported appear here. An empty or absent array
 * means every tank sent its own litres and nothing was filled — which is the
 * normal day and deserves no entry.
 */
export interface DsrStockFillEntry {
  tankNo: number;
  kind: DsrTankStockSource | 'unfilled';
  /** The litres the tank ended up standing at; `null` when nothing could be filled. */
  litres: number | null;
  /** The depth the litres were read from. */
  dip?: number | null;
  /**
   * For a `converted` figure, the distance between the two chart readings it was
   * interpolated between — `0` when the depth matched a reading outright.
   *
   * The one number that says how much to trust the conversion: a depth landing
   * between two readings a few units apart is all but measured, one landing in a
   * 300-unit hole is a straight line drawn across a curve.
   */
  gap?: number | null;
  /** For a `carried` figure, the business date it was last confirmed on. */
  confirmedOn?: string | null;
  /** For a `carried` figure, how many days ago that was. */
  ageDays?: number | null;
  /** For an `unfilled` tank, why. */
  refusal?: DsrStockFillRefusal;
}

/**
 * The generated report for one dealer for one business date — the service's
 * deliverable and the shape the Vault renders and the exporters consume.
 */
export interface DsrReportDigest {
  /**
   * The dealer's code, e.g. `15E` — used in the report titles. Derived from the
   * dealer record, not configured per attachment, so it cannot drift from the
   * code the dealer is known by everywhere else.
   */
  outletCode: string;
  dealerId: string;
  /**
   * RO code as the IRAS portal reports it (numeric, e.g. `198889`) — the oil
   * company's outlet number, kept for admin troubleshooting only. It is a SAP
   * identifier and must never be rendered into anything the dealer receives.
   */
  roCode?: string | null;
  /** The report's business date, `YYYY-MM-DD`. */
  businessDate: string;
  /** The shift time the snapshot was anchored on, `HH:mm:ss`. */
  shiftTime: string;
  /** When the report was generated, ISO-8601. */
  generatedAt: string;
  products: DsrProductReport[];
  /**
   * Non-fatal data-quality notes (e.g. "no snapshot for yesterday, sales could
   * not be closed"), shown to the admin so a partial report is never mistaken
   * for a clean one.
   */
  warnings: string[];
  /**
   * Every tank whose stock figure this report did not simply take from the
   * portal — converted from a depth, carried from an earlier day, or left
   * unmeasured.
   *
   * Structured beside {@link warnings} rather than only inside them, because
   * {@link warnings} are sentences for a person and this has to be read by the
   * correctness checks and cited by the reviewer. Absent on reports generated
   * before the fill existed; an empty array means an ordinary day where every
   * tank sent its own litres.
   */
  stockFill?: DsrStockFillEntry[];
}

// ------------------------------------------------------------------ config

/**
 * Sales already made in one calendar month before the ledger's first day in it.
 *
 * A dealer onboarded on the 14th has thirteen days of that month's sales in
 * their own book and none in ours, so without this the month's cumulative opens
 * at zero mid-month and reads far too low for the rest of it — 5E's diesel would
 * have shown 33,784 L on the 16th against the 223,904 L their sheet shows.
 *
 * It names the month it belongs to rather than being a bare number, so it stops
 * applying by itself the moment that month ends. Nothing has to be cleared, and
 * no run on the 1st has to succeed for the next month to start from zero.
 */
export interface DsrMonthOpening {
  /**
   * The last day these litres cover, `YYYY-MM-DD` — normally the day before the
   * ledger's first row.
   *
   * A date rather than just a month, because the ledger grows backwards: the
   * service generates the day before whichever day it is asked for, so a figure
   * that only named a month would end up added on top of ledger rows for days it
   * already contains. The boundary makes the two halves meet exactly once.
   */
  through: string;
  /** Litres of this product sold from the 1st of that month up to {@link through}. */
  sales: number;
}

/**
 * A nozzle on a dispenser that has been removed from the forecourt.
 *
 * Replacing a dispenser takes its nozzles off the portal for good. Left in the
 * setup as they were, every later day waits on a reading that will never come
 * and the report stops closing; taken out of the setup, whatever they sold since
 * the inspection drops out of the variation and reads as a loss. This is the
 * third option: the nozzle stays, frozen at the figure it finished on.
 */
export interface DsrRetiredNozzle {
  /** Its final totaliser reading, in true litres (already scaled, like the inspection baselines). */
  lastReading: number;
  /** The first business date it is gone, `YYYY-MM-DD`. Days before this read the portal as usual. */
  from: string;
}

/**
 * A nozzle put on the forecourt after the setup was written — the other half of
 * a replaced dispenser.
 *
 * Dated because an addition without a date reaches back over every report ever
 * generated: each rebuilt day before the nozzle existed has no reading for it
 * and cannot close. With a date, days before it do not expect the nozzle at all,
 * and the day it arrives counts from {@link firstReading} rather than from
 * whatever the portal showed the day before — which, for a new unit, can be a
 * figure copied from another pump.
 */
export interface DsrAddedNozzle {
  /** Its reading on {@link from}, in true litres — what it is counted from. */
  firstReading: number;
  /** The first business date its readings are its own, `YYYY-MM-DD`. */
  from: string;
}

/** One product's layout + policy within a dealer's DSR config. */
export interface DsrProductConfig {
  /** Stable key, e.g. `HSD`, `MS`. */
  key: string;
  labelEn: string;
  labelHi: string;
  /**
   * Odia (ଓଡ଼ିଆ). Optional: configs stored before Odia existed have none, and a
   * brand grade has no Odia form. Absent reads the English label.
   */
  labelOr?: string;
  tankLabel: string;
  /** IRAS product code(s) this product maps to, e.g. `["HS"]`. */
  prodCodes: string[];
  /** Tank number(s) holding this product (for dip / stock / receipts). */
  tankNos: number[];
  /** Nozzles feeding this product, in the order the report columns show them. */
  nozzleNos: number[];
  /**
   * Per-nozzle multiplier applied to the portal's totaliser reading, keyed by
   * nozzle number. Absent or 1 for almost every pump.
   *
   * Not a unit conversion anyone chose — some dispensing units report their
   * totaliser in a different decimal scale from the rest of the forecourt, and
   * the portal passes that through. 14E's nozzles 6 and 9 read ten times their
   * true litres, and the dealer's own macro carries a hand-added `/10` on those
   * two columns alone (`DATA!M39`, `DATA!M40`, under a header they labelled
   * "Formula Adjust"). Uncorrected, one such nozzle turned a 2,500 L day into a
   * 21,500 L one.
   *
   * Applied to the reading, so everything downstream — the printed meter, the
   * day's sales, and the since-inspection meter total — is in litres. Inspection
   * baselines are therefore stored in LITRES too, already scaled.
   */
  meterScale?: Record<string, number>;
  /**
   * Nozzles whose dispenser has been taken out, keyed by nozzle number — see
   * {@link DsrRetiredNozzle}. Each stays in {@link nozzleNos} and reads its
   * final reading from the day it was gone, so what it sold since the last
   * inspection stays in the variation and it adds no sales after.
   */
  retiredNozzles?: Record<string, DsrRetiredNozzle>;
  /**
   * Nozzles added to the forecourt since the setup was written, keyed by nozzle
   * number — see {@link DsrAddedNozzle}. Each is in {@link nozzleNos}, but only
   * counts from its `from` day, starting at its first reading of its own.
   */
  addedNozzles?: Record<string, DsrAddedNozzle>;
  /** Evaporation/leakage allowance as a percent of throughput, e.g. 0.25. */
  leakagePct: number;
  /**
   * The MDG 2024 §5.1.11 two-tier loss allowance — see {@link DsrLossTiers}.
   * Absent = the flat {@link leakagePct} on every litre, which is what every
   * Indian Oil outlet's book does and must keep doing: switching it on moves
   * their variation sheet. Set for BPCL outlets, whose own page applies the tiers.
   */
  lossTiers?: DsrLossTiers;
  /** Permissible band as a percent of current stock, e.g. 4. */
  permissiblePct: number;
  /**
   * This month's sales already made before the ledger begins — see
   * {@link DsrMonthOpening}. Absent once the ledger covers whole months, which
   * is every month after the dealer's first.
   */
  monthOpening?: DsrMonthOpening;
  /** Baselines fixed at the last physical inspection. */
  inspection: {
    /** Product stock at inspection (litres). */
    openingStock: number;
    /** Nozzle totaliser readings at inspection, keyed by nozzle number. */
    meterByNozzle: Record<string, number>;
    /** Cumulative receipts from inspection up to {@link seedThrough} (litres). */
    seedReceipts: number;
    /** Cumulative testing from inspection up to {@link seedThrough} (litres). */
    seedTesting: number;
    /**
     * The last day the two seed figures above cover, `YYYY-MM-DD` — normally the
     * day before the ledger's first row. The ledger's own receipts and testing
     * are counted from the day AFTER it.
     *
     * Stated rather than inferred from where the ledger happens to begin,
     * because the ledger moves: the service generates the day before whichever
     * day it is asked for, so a regeneration can extend it backwards into the
     * period the seeds already cover. Absent on configurations written before
     * this existed, where the totals are floored at the inspection date as they
     * always were.
     */
    seedThrough?: string;
  };
}

/**
 * Which figure a tanker delivery contributes to the stock reconciliation.
 *
 * The portal reports both: `NET_QTY_DECANTED`, the litres the tank actually
 * gained measured from the dip before and after decanting, and
 * `INVOICE_QUANTITY`, the litres the tanker was billed at. They differ by a
 * percent or two in either direction — 5E was invoiced 9,000 L for a delivery
 * that dipped in at 8,695.61, and 14E received 87.89 L MORE than it was billed
 * for.
 *
 * `DECANTED` is the default and the more defensible basis: the stock this is
 * reconciled against is itself dip-measured, so measuring the receipts the same
 * way keeps the comparison internally consistent and leaves a short delivery
 * visible as a short delivery rather than folded into the variation.
 *
 * `INVOICE` exists because every dealer's own hand-kept book uses the invoiced
 * figure, and a dealer who cannot reconcile our report against their book will
 * not trust either. It is a per-dealer choice, not a global one.
 */
export type DsrReceiptBasis = 'DECANTED' | 'INVOICE';

/**
 * The loss allowance in two tiers, as MDG 2024 §5.1.11 words it: MS 0.75% on
 * the quantity sold up to an annual average of 600 KL and 0.60% beyond; HSD
 * 0.25% and 0.20%.
 *
 * The annual threshold is spread per day (600,000 ÷ 365 = 1,643.84 L) and
 * multiplied by the days the variation covers — the days since the inspection,
 * `daysBetweenIsoDays(sinceDate, businessDate)`, at least 1 — because our
 * variation is measured from the inspection, not over one day. On a one-day
 * span this is exactly what BPCL's own Sales page prints: 7,000 L of diesel in a
 * day → 1,643.84 × 0.25% + 5,356.16 × 0.20% = 4.11 + 10.71.
 *
 * The base is the same litres the flat rule uses (meter sales after testing).
 * BPCL's page uses meter sales BEFORE testing; on a day with 2 L of testing the
 * two differ by about 0.01 L.
 */
export interface DsrLossTiers {
  /** Percent on the litres up to the threshold, e.g. 0.25 (HSD) or 0.75 (MS). */
  firstPct: number;
  /** Percent on the litres beyond it, e.g. 0.20 (HSD) or 0.60 (MS). */
  restPct: number;
  /** The yearly threshold in litres; MDG's 600 KL. */
  annualThresholdLitres: number;
}

/** The MDG 2024 tiers per fuel family, and the threshold, for a set-up to copy. */
export const DSR_MDG_LOSS_TIERS = {
  DIESEL: { firstPct: 0.25, restPct: 0.2, annualThresholdLitres: 600_000 },
  PETROL: { firstPct: 0.75, restPct: 0.6, annualThresholdLitres: 600_000 },
} as const satisfies Record<string, DsrLossTiers>;

/**
 * Where a day's testing litres come from.
 *
 * `RULE` (the default, and every Indian Oil outlet): a fixed litres per pump
 * that moved, as the dealer's own book charges it.
 *
 * `SNAPSHOT`: the litres the portal recorded for the day
 * (`IrasDataSnapshot.recordedTesting`, testing plus 2T oil, summed over the
 * product's `prodCodes`). Only BPCL's IoT portal records them. A day whose
 * snapshot has no figure for the product falls back to the rule, and says so.
 */
export type DsrTestingSource = 'RULE' | 'SNAPSHOT';

/** Per-dealer DSR configuration (stored on the DealerService `config`). */
export interface DsrConfig {
  /** Which delivery figure feeds the reconciliation; see {@link DsrReceiptBasis}. */
  receiptBasis?: DsrReceiptBasis;
  /** Where testing litres come from; see {@link DsrTestingSource}. Absent = `RULE`. */
  testingSource?: DsrTestingSource;
  /** Last physical inspection date the variation is measured from, `YYYY-MM-DD`. */
  sinceDate: string;
  /** Litres of testing recorded per pump that moved during the day. */
  testingPerActivePumpLitres: number;
  /** Minimum daily throughput (litres) for a pump to count as active. */
  testingMinDeltaLitres: number;
  products: DsrProductConfig[];
}

// ------------------------------------------------------------ staleness

/**
 * Why a generated report no longer matches its inputs.
 *
 * Set when a collected IRAS figure for `businessDate` is corrected by hand: that
 * day's own report is wrong, and so is EVERY later one, because the stock-vs-sales
 * variation accumulates receipts and testing since the last inspection.
 *
 * WHAT is wrong depends on which figure moved, and both cases are real now that
 * every collected field is correctable — the note that used to live here (only a
 * receipt could change, so only the variation panel could be wrong) stopped being
 * true when meter readings became editable:
 *
 *   • a receipt or a tank dip moves the stock and the variation;
 *   • a METER READING also moves sales and the running cumulative, because a
 *     day's sales are the difference between its reading and the next day's.
 *
 * A regeneration of a corrected meter day therefore has to rebuild the ledger
 * rows around it, not just recompute the variation.
 */
export interface DsrReportStale {
  /** When the report was marked stale, ISO-8601. */
  at: string;
  /** One sentence for the banner. */
  reason: string;
  /** The business date whose receipt changed — where a regeneration must start. */
  businessDate: string;
  /** The product whose receipt changed, when it was a single one. */
  productKey?: string | null;
  /** Admin id that made the change. */
  by?: string | null;
}
