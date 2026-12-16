import {
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  Database,
  Droplets,
  FileBarChart2,
  FileCheck2,
  Fuel,
  Gauge,
  HardHat,
  ListChecks,
  ReceiptText,
  Scale,
  ScanLine,
  ShieldAlert,
  Siren,
  Truck,
  Wrench,
} from 'lucide-react';

import { DealerCreditDodTab } from '../DealerCreditDodTab';
import { DealerDataVaultTab } from '../DealerDataVaultTab';
import { DealerDsrTab } from '../DealerDsrTab';
import { DealerLedgerWatchPane } from '../DealerLedgerWatchPane';

import { DAY_DATA_DATASET_ID, DAY_DATA_SERVICE_IDS, dayDataCopy, providerOfAttached } from './dayData';
import { DealerComplaintsPane } from './DealerComplaintsPane';
import { DealerWorkPermitsPane } from './DealerWorkPermitsPane';
import { DealerCalibrationClaimPane } from './DealerCalibrationClaimPane';
import { DealerDeclarationsPane } from './DealerDeclarationsPane';
import { DealerDuOtpAckPane } from './DealerDuOtpAckPane';
import { DealerFuelOrdersPane } from './DealerFuelOrdersPane';
import { DealerInspectionPane } from './DealerInspectionPane';
import { DealerLoadPlannerPane } from './DealerLoadPlannerPane';
import { DealerMockDrillPane } from './DealerMockDrillPane';
import { DealerPadLedgerPane } from './DealerPadLedgerPane';
import { DealerRoSupplyStatusPane } from './DealerRoSupplyStatusPane';
import { DealerTankHisaabPane } from './DealerTankHisaabPane';
import { DealerTtDensityPane } from './DealerTtDensityPane';
import { DealerWaterIngressPane } from './DealerWaterIngressPane';
import type { DealerVaultDataset } from './types';

/**
 * THE PER-DEALER DATASET REGISTRY — a dealer's Data Vault, as a sidebar.
 *
 * The mirror of the cross-dealer Vault's registry (`dataVault/datasets.ts`),
 * scoped to one dealer. It is the same extension point: a new dataset is one
 * appended descriptor, and the id union is derived from the array so the two
 * cannot drift. Order is the rail order; the first entry is what the tab opens
 * to when no `?vault=` is named.
 *
 * The day's readings (IRAS shift data, or BPCL day readings) reuse the existing
 * per-dealer tab body verbatim; PAD ledger
 * and Inspection Reports are per-dealer panes over the same admin endpoints the
 * cross-dealer Vault reads.
 */
const REGISTRY = [
  {
    // The URL value stays what it was — every `?vault=iras-shift-data` link
    // predates BPCL outlets — but the dataset is the day's readings from
    // WHICHEVER portal this outlet has: IRAS, or BPCL's IoT portal.
    id: DAY_DATA_DATASET_ID,
    label: 'IRAS shift data',
    description: "This dealer's shift-anchored IRAS captures — latest and history.",
    Icon: Database,
    requiresAnyService: DAY_DATA_SERVICE_IDS,
    wordsFor: (attached) => {
      const { label, description } = dayDataCopy(providerOfAttached(attached));
      return { label, description };
    },
    Pane: DealerDataVaultTab,
  },
  {
    id: 'pad-ledger',
    label: 'PAD ledger',
    description: "This dealer's accumulated PAD transactions from Credit & DOD monitoring.",
    Icon: ReceiptText,
    // The PAD ledger IS the Credit & DOD scrape's output, so it lives or dies
    // with that service being attached.
    requiresService: 'credit-dod-monitoring',
    Pane: DealerPadLedgerPane,
  },
  {
    id: 'ledger-watch',
    label: 'Ledger watch',
    description:
      "Everything on this dealer's PAD ledger that is not the routine buy-and-pay pair, and every finding raised against it.",
    // Directly under the PAD ledger, because it is that ledger read a second
    // way: the same rows, with the 97% that is fuel invoices and deposits
    // subtracted out. Reading the two the other way round — findings first,
    // ledger second — means meeting a ₹9,443 charge before seeing the statement
    // it came off.
    Icon: ScanLine,
    // It rides the Credit & DOD run and reads the ledger that run maintains, so
    // it lives or dies with the same attachment the PAD ledger does.
    requiresService: 'credit-dod-monitoring',
    Pane: DealerLedgerWatchPane,
  },
  {
    id: 'credit-dod',
    label: 'Credit & DOD',
    description: "This dealer's Credit & DOD monitoring — latest report and the days-of-default position.",
    Icon: CreditCard,
    requiresService: 'credit-dod-monitoring',
    Pane: DealerCreditDodTab,
  },
  {
    id: 'dsr',
    label: 'Daily Sales Report',
    description: "This dealer's generated Daily Sales Reports — stock variation and the sales ledger.",
    Icon: FileBarChart2,
    requiresService: 'dsr-report',
    Pane: DealerDsrTab,
  },
  {
    // Right under the DSR: both answer "does the fuel add up", the DSR day by day and this one
    // from one low point of a tank to the next. Never rename the id.
    id: 'tank-hisaab',
    label: 'Tank Hisaab',
    description:
      'Was a tanker really short? Each tank from one low point to the next: what came in on invoices, what the nozzle meters gave out, and what is missing.',
    Icon: Scale,
    requiresService: 'tank-hisaab',
    Pane: DealerTankHisaabPane,
  },
  {
    id: 'inspection-reports',
    label: 'Inspection Reports',
    description: "The latest inspection reports on this dealer's outlet, and how many more the portal holds.",
    Icon: ClipboardCheck,
    requiresService: 'inspection-reports',
    Pane: DealerInspectionPane,
  },
  {
    id: 'tt-density',
    label: 'TT Density',
    description:
      "Density@15 from this dealer's tanker invoices. Each new tanker's figure goes to the dealer's chat as a card.",
    Icon: Gauge,
    requiresService: 'tt-density',
    Pane: DealerTtDensityPane,
  },
  {
    id: 'ro-supply-status',
    label: 'RO supply status',
    description:
      'Whether the portal is currently blocking supply to this outlet, and the compliance conditions behind it.',
    Icon: Truck,
    requiresService: 'ro-supply-status',
    Pane: DealerRoSupplyStatusPane,
  },
  {
    id: 'water-ingress',
    label: 'Water ingress',
    description:
      "Which two-hour observation windows this outlet recorded, day by day, and which it missed.",
    Icon: Droplets,
    requiresService: 'water-ingress-testing',
    Pane: DealerWaterIngressPane,
  },
  {
    id: 'load-planner',
    label: 'Load Planner',
    description:
      'When to order this dealer’s next tanker, which fuel goes in each chamber, and which tank it is unloaded into.',
    Icon: Fuel,
    requiresService: 'load-planner',
    Pane: DealerLoadPlannerPane,
  },
  {
    // Right under the Load Planner: the planner says when to order, this is the
    // order itself. Never rename the id — alert and chat links will carry it.
    id: 'fuel-orders',
    label: 'Fuel orders',
    description:
      'Fuel orders on IndianOil’s portal: what was ordered, from the chat or the portal, where each stands, and the tanker number the moment it is assigned.',
    Icon: ClipboardList,
    requiresService: 'fuel-indent',
    Pane: DealerFuelOrdersPane,
  },
  {
    // Next to Fuel orders: both are things the dealer asks for in the chat and MDG does on a portal.
    // Never rename the id — alert and chat links will carry it.
    id: 'complaints',
    label: 'Complaints',
    description:
      'Maintenance complaints: what the dealer raised in the chat, where each one stands on IndianOil’s four complaint systems, and what the portals hold that nobody raised here.',
    Icon: Wrench,
    requiresService: 'maintenance-complaints',
    Pane: DealerComplaintsPane,
  },
  {
    // Next to Complaints: a dealer's visiting engineer is often there for a complaint.
    // Linked from the `work_permit_attention` alert as `?tab=data-vault&vault=work-permits` — never rename the id.
    id: 'work-permits',
    label: 'Work permits',
    description:
      'Non-Critical work permits issued on IndianOil’s SDMS from the dealer’s chat: where each stands, who signs for the outlet, and the letterhead the Letter of Authorization is made on.',
    Icon: HardHat,
    requiresService: 'work-permits',
    Pane: DealerWorkPermitsPane,
  },
  {
    id: 'calibration-claim',
    label: 'Calibration claim',
    description:
      'The yearly calibration subsidy IndianOil pays per nozzle: the papers, the checks, the owner’s signed letter, and the claim as it is filed.',
    Icon: FileCheck2,
    requiresService: 'calibration-claim',
    Pane: DealerCalibrationClaimPane,
  },
  {
    // Linked from the `du_otp_ack` alert as `?tab=data-vault&vault=du-otp` — never rename the id.
    id: 'du-otp',
    label: 'DU OTP',
    description:
      'Dispenser OTP events IndianOil lists for this outlet, what has been gathered to acknowledge each one, and filing it on the portal.',
    Icon: ShieldAlert,
    requiresService: 'du-otp-acknowledgement',
    Pane: DealerDuOtpAckPane,
  },
  {
    // Linked from the `mock_drill` alert as `?tab=data-vault&vault=mock-drill` — never rename the id.
    id: 'mock-drill',
    label: 'Mock drill',
    description:
      'The emergency mock drill report for IndianOil: what the owner sent, the check before it is filed, and where it stands on the portal.',
    Icon: Siren,
    requiresService: 'mock-drill',
    Pane: DealerMockDrillPane,
  },
  {
    // Linked from the `declarations` alert as `?tab=data-vault&vault=declarations` — never rename the id.
    id: 'declarations',
    label: 'Declarations',
    description:
      'The four declarations IndianOil’s portal keeps for this outlet: safety every day, washroom with two photos, the standard form once, and Branded Fuels for an admin to fill.',
    Icon: ListChecks,
    requiresService: 'dealer-declarations',
    Pane: DealerDeclarationsPane,
  },
] as const satisfies readonly DealerVaultDataset[];

export type DealerVaultDatasetId = (typeof REGISTRY)[number]['id'];

/** Every per-dealer dataset, in rail order. */
export const DEALER_VAULT_DATASETS: readonly DealerVaultDataset[] = REGISTRY;

/** The dataset a `?vault=` names, falling back to the first one. */
export function resolveDealerVaultDataset(id: string | null): DealerVaultDataset {
  return DEALER_VAULT_DATASETS.find((d) => d.id === id) ?? REGISTRY[0];
}
