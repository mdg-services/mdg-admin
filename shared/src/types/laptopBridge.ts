import { DEFAULT_OIL_COMPANY, type OilCompanyId } from './oilCompany';

/**
 * The laptop bridge (ADR 0030): a browser on a super-admin's own laptop that the
 * server drives instead of its own, through a tunnel the laptop opens to the
 * server. The server still does every read, check and write; only the browser
 * window is on the laptop, where the admin can watch it, and its traffic leaves
 * from the laptop's own internet connection.
 */

/** Where a run's browser opens. */
export const BROWSER_PLACES = ['server', 'laptop'] as const;
export type BrowserPlace = (typeof BROWSER_PLACES)[number];

/**
 * The services that sign in to a portal with a browser, and so can run on the
 * laptop. The rest (the DSR, the Load Planner, custom requests, BPCL's data)
 * never open a browser on a portal.
 */
export const LAPTOP_RUN_SERVICE_IDS: readonly string[] = [
  'credit-dod-monitoring',
  'inspection-reports',
  'iras-shift-data',
  'water-ingress-testing',
  'tt-density',
  'ro-supply-status',
  'calibration-claim',
  'darpan',
];

export function canRunOnLaptop(serviceId: string): boolean {
  return LAPTOP_RUN_SERVICE_IDS.includes(serviceId);
}

/** What the server can see of the bridge right now. Super-admins only. */
export interface LaptopBridgeStatus {
  /** The bridge answers and its browser library matches the server's. */
  up: boolean;
  /** Why it cannot be used, in plain words, when `up` is false. */
  reason: string | null;
  /** The laptop's name, as the bridge reported it. */
  laptop: string | null;
  /** When the bridge was started (ISO). */
  since: string | null;
}

/**
 * The portals Summon can sign a super-admin in to. The last three are the oil
 * companies' own: BPCL's IoT portal and BROMA/eConnect, and HPCL's Business Portal.
 */
export const SUMMON_PORTALS = [
  'sdms',
  'iras',
  'wemmis',
  'partners',
  'bpcl',
  'econnect',
  'hpcl',
] as const;
export type SummonPortal = (typeof SUMMON_PORTALS)[number];

export const SUMMON_PORTAL_LABEL: Record<SummonPortal, string> = {
  sdms: 'SDMS',
  iras: 'IRAS',
  wemmis: 'eMaaptaul',
  partners: 'IndianOil Partners',
  // The names a dealer knows them by (`PORTAL_NAMES`), the same as the login box.
  bpcl: 'BPCL portal',
  econnect: 'BROMA/eConnect',
  hpcl: 'HPCL portal',
};

/**
 * The portals a Summon button is offered for, by the outlet's oil company: an outlet's own
 * company's portals and nothing else. eMaaptaul (the calibration claim) is Indian Oil's
 * only, like SDMS and IRAS. IndianOil Partners is not here: it is opened by the tanker
 * worker (ADR 0044), not by a Summon button.
 */
export const SUMMON_PORTALS_BY_COMPANY: Readonly<Record<OilCompanyId, readonly SummonPortal[]>> = {
  iocl: ['sdms', 'iras', 'wemmis'],
  bpcl: ['bpcl', 'econnect'],
  hpcl: ['hpcl'],
};

/**
 * The Summon portals for an outlet of this company. An outlet with no company on record is
 * Indian Oil, as everywhere else (`DEFAULT_OIL_COMPANY`).
 */
export function summonPortalsFor(
  company: OilCompanyId | null | undefined,
): readonly SummonPortal[] {
  return SUMMON_PORTALS_BY_COMPANY[company ?? DEFAULT_OIL_COMPANY];
}

/**
 * What the server hands the Dealer Kavach Summon extension for one summon (ADR
 * 0030): the dealer's login for that portal (any admin may already reveal it in the
 * Password vault, under the same hourly limit and activity log), which sites to log
 * out of first, and a short-lived key for asking the server to read a picture code
 * and for saying the tab was closed.
 */
export interface SummonTicket {
  summonId: string;
  portal: SummonPortal;
  /** The outlet summoned: the extension sends a picture of its page into this dealer's chat. */
  dealerId: string;
  /** "SDMS", "IRAS", "eMaaptaul". */
  label: string;
  dealerCode: string | null;
  loginUrl: string;
  username: string;
  password: string;
  /** SDMS only: the radio on its login page. */
  dealerType?: 'retail' | 'lpg' | '1906';
  /** IRAS only: the role in its dropdown. */
  role?: string;
  /** Origins whose saved login is cleared before the new tab opens. */
  logoutOrigins: string[];
  key: string;
  /** SDMS only: how long the robot keeps off this login while the tab is open. */
  holdMinutes: number | null;
}

/** What the extension reports back to the admin page about one summon. */
export interface SummonResult {
  summonId: string;
  /**
   * `signed_in`: the portal moved past its login page. `needs_you`: the tab is open
   * with what could be filled, and the admin finishes (a picture code the robot
   * could not read, a wrong one). `failed`: nothing could be done, `message` says why.
   */
  state: 'signed_in' | 'needs_you' | 'failed';
  message: string;
}
