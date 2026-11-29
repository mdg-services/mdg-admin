/**
 * The oil company a petrol pump sells for: Indian Oil, Bharat Petroleum (BPCL) or
 * Hindustan Petroleum (HPCL).
 *
 * Every MDG service was built on Indian Oil's two portals, SDMS and IRAS. BPCL and
 * HPCL outlets are welcome too, but for now MDG's team works their company portals
 * BY HAND: the onboarding asks a BPCL outlet for two logins (the company's dealer
 * portal, and BROMA/eConnect) and an HPCL outlet for one, names each only by the
 * company ("BPCL portal") or the name the dealer knows ("BROMA/eConnect"), never by
 * what MDG will do with it. Nothing tries those logins automatically yet.
 *
 * The company is asked as the first step of the onboarding (`setup.company`). An
 * outlet with no company on record is Indian Oil: every outlet from before this
 * step was one.
 */
import type { PortalId } from './portalLogin';

export const OIL_COMPANIES = ['iocl', 'bpcl', 'hpcl'] as const;
export type OilCompanyId = (typeof OIL_COMPANIES)[number];

/**
 * What a dealer calls each company, in both app languages. The short name is on every pump's board.
 * There is no Odia column on purpose: a company's name is a brand (the Odia house style leaves
 * "Indian Oil", "Bharat Petroleum" and "Hindustan Petroleum" in English letters), so an Odia
 * reader reads `en` — `sayIn(OIL_COMPANY_NAMES[id], lang)` already does that.
 */
export const OIL_COMPANY_NAMES: Readonly<
  Record<OilCompanyId, { hi: string; en: string; short: string }>
> = {
  iocl: { hi: 'इंडियन ऑयल', en: 'Indian Oil', short: 'IOCL' },
  bpcl: { hi: 'भारत पेट्रोलियम', en: 'Bharat Petroleum', short: 'BPCL' },
  hpcl: { hi: 'हिंदुस्तान पेट्रोलियम', en: 'Hindustan Petroleum', short: 'HPCL' },
};

/**
 * The portal logins the onboarding asks an outlet of each company for, in the
 * order the login box shows them. Indian Oil: SDMS then IRAS. BPCL: its dealer
 * portal then BROMA/eConnect. HPCL: its one dealer portal.
 */
export const COMPANY_PORTALS: Readonly<Record<OilCompanyId, readonly PortalId[]>> = {
  iocl: ['sdms', 'iras'],
  bpcl: ['bpcl', 'econnect'],
  hpcl: ['hpcl'],
};

/** The company of an outlet with nothing on record: Indian Oil. */
export const DEFAULT_OIL_COMPANY: OilCompanyId = 'iocl';
