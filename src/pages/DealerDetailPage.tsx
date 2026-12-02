import {
  AlertCircle,
  Archive,
  ClipboardList,
  FileClock,
  History,
  KeyRound,
  ListTodo,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import * as React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

import { PageHeader } from '@/components/layout/PageHeader';
import {
  Badge,
  Card,
  CardContent,
  EmptyState,
  HowThisWorks,
  Menu,
  MenuItem,
  MenuSeparator,
  Skeleton,
  StatusChip,
  Tabs,
} from '@/components/ui';
import { DealerReaderChips } from '@/features/language/DealerReaderChips';
import { DealerSetupChip } from '@/features/onboarding/DealerSetupChip';
import { PlannerBadge } from '@/features/planner/PlannerBadge';
import { YourVideosAdminCard } from '@/features/yourVideos/YourVideosAdminCard';
import { useDealerQuery } from '@/hooks/api/useDealers';
import { useDealerServicesQuery } from '@/hooks/api/useDealerServices';
import { useOutletSetupQuery } from '@/hooks/api/useOnboarding';
import { useIsSuperAdmin } from '@/hooks/useIsSuperAdmin';
import { isPlannerStatus } from '@/lib/planner';
import { retryImport } from '@/lib/retryImport';
import { dealerCodeLabel, type Dealer, type OutletSetupAdmin } from '@dk/shared';

import {
  DealerArchiveDialogs,
  type DealerArchiveAction,
} from './dealers/DealerDangerZone';
import { SummonMenu } from './dealers/SummonMenu';

/**
 * Every tab body is loaded on demand, and only the one on screen.
 *
 * Thirteen static imports meant opening ANY dealer downloaded all thirteen
 * surfaces — the JSON-schema config form stack behind Services included, which
 * is ~300 kB raw / 84 kB brotli of ajv, lodash and @rjsf on its own. Only one
 * body ever renders (see `activeDef.body` below), so the other twelve were
 * bytes nobody asked for, paid for over a mid-range phone's connection.
 *
 * Named exports, hence the `.then` unwrap: `React.lazy` wants a module whose
 * `default` is the component.
 *
 * The `lazy()` calls MUST stay at module scope. Creating one inside the render
 * would hand React a brand-new component type on every render, which remounts
 * the tab — losing its scroll position, its form state and its in-flight
 * queries — instead of re-rendering it.
 */
const CustomRequestTab = React.lazy(
  retryImport(() =>
    import('./dealers/CustomRequestTab').then((m) => ({
      default: m.CustomRequestTab,
    })),
  ),
);
const DealerDocumentsTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerDocumentsTab').then((m) => ({
      default: m.DealerDocumentsTab,
    })),
  ),
);
const DealerInfoTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerInfoTab').then((m) => ({ default: m.DealerInfoTab })),
  ),
);
const DealerKavachTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerKavachTab').then((m) => ({
      default: m.DealerKavachTab,
    })),
  ),
);
const DealerMembersTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerMembersTab').then((m) => ({
      default: m.DealerMembersTab,
    })),
  ),
);
const DealerPasswordVaultTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerPasswordVaultTab').then((m) => ({
      default: m.DealerPasswordVaultTab,
    })),
  ),
);
const DealerServicesTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerServicesTab').then((m) => ({
      default: m.DealerServicesTab,
    })),
  ),
);
const ServicePackagePanel = React.lazy(
  retryImport(() =>
    import('./dealers/ServicePackagePanel').then((m) => ({
      default: m.ServicePackagePanel,
    })),
  ),
);
const DealerStaffTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerStaffTab').then((m) => ({
      default: m.DealerStaffTab,
    })),
  ),
);
const DealerWorkListTab = React.lazy(
  retryImport(() =>
    import('./dealers/DealerWorkListTab').then((m) => ({
      default: m.DealerWorkListTab,
    })),
  ),
);
const RunsListInline = React.lazy(
  retryImport(() =>
    import('./dealers/RunsListInline').then((m) => ({
      default: m.RunsListInline,
    })),
  ),
);
const ServicesProvidedTab = React.lazy(
  retryImport(() =>
    import('./dealers/ServicesProvidedTab').then((m) => ({
      default: m.ServicesProvidedTab,
    })),
  ),
);
const PlannerTab = React.lazy(
  retryImport(() =>
    import('./dealers/PlannerTab').then((m) => ({
      default: m.PlannerTab,
    })),
  ),
);
const DealerVaultView = React.lazy(
  retryImport(() =>
    import('./dealers/vault/DealerVaultView').then((m) => ({
      default: m.DealerVaultView,
    })),
  ),
);

/** Where an entry ends up once every rule below has been applied. */
type TabPlacement = 'strip' | 'menu' | 'hidden';

/** What a tab body can ask the page to do. */
interface TabContext {
  /** Switch to another tab, as if its entry had been clicked. */
  goToTab: (id: string) => void;
  /** The outlet's onboarding v2 setup; `null` for one from before it. */
  setup: OutletSetupAdmin | null;
  /** The setup was read and there is none: an outlet from before onboarding v2 (not one still loading). */
  noSetup: boolean;
}

interface TabDef {
  id: string;
  label: string;
  /** Home for this entry when nothing demotes it. */
  placement: Exclude<TabPlacement, 'hidden'>;
  /** Internal/engineer surface — hidden from plain admins. */
  superAdminOnly?: boolean;
  /** Service plugin that must be attached before this surface earns a tab. */
  requiresService?: string;
  /** Leading glyph, used when the entry renders in the overflow menu. */
  icon?: React.ReactNode;
  body: (dealer: Dealer, ctx: TabContext) => React.ReactNode;
}

const ICON = { width: 15, height: 15, strokeWidth: 1.75 } as const;

/** Referenced from the Info tab's pointer as well as from the entry itself. */
const PASSWORDS_TAB_ID = 'passwords';

/** The fallback surface: always available, and where an archived dealer lands. */
const INFO_TAB: TabDef = {
  id: 'info',
  label: 'Info',
  placement: 'strip',
  body: (dealer, ctx) => (
    <DealerInfoTab
      dealer={dealer}
      setup={ctx.setup}
      noSetup={ctx.noSetup}
      onOpenPasswordVault={() => ctx.goToTab(PASSWORDS_TAB_ID)}
      onOpenTab={ctx.goToTab}
    />
  ),
};

/**
 * A New Pump Guide account's own page (ADR 0058 §9): the person planning a pump,
 * their plan, their chat and the switch to Dealer Kavach. It stands in for Info.
 */
const PLANNER_TAB: TabDef = {
  id: 'planner',
  label: 'Kavach Shuruaat',
  placement: 'strip',
  body: (dealer) => <PlannerTab dealer={dealer} />,
};

/**
 * What a planner's page offers: their own tab, and Team, because "I cannot sign
 * in" is a call a planner makes too. Everything else on this page is about a
 * running outlet (services, Kavach, warriors, reports, papers, portal logins,
 * runs, setup) and would only draw empty or failing panels for a person who has
 * no pump yet.
 */
const PLANNER_TAB_IDS: ReadonlySet<string> = new Set([PLANNER_TAB.id, 'members']);

/**
 * Every dealer surface, and where it belongs.
 *
 * Thirteen tabs was more strip than a phone can show and more choices than the
 * job needs, so the split is by "is this what I opened the dealer to do?":
 *
 * - strip — the daily work: how far onboarding has got, the record itself, the
 *   services it runs, Kavach (its switch, its checks and its own list), its
 *   warriors, its team of app logins, and the Data Vault.
 * - menu — the occasional and the administrative: the configuration list
 *   (which paid works its warriors may claim), the Password vault, the services-provided ledger, the run history,
 *   the engineer-only custom requests, and delete/restore. None of it is needed
 *   to answer "how is this dealer doing today?".
 *
 * The warriors' work list sits in the menu because it is set during setup and
 * revisited rarely, while Team was promoted out of it because adding or
 * resetting a member is ordinary support work that used to take two clicks to
 * find.
 *
 * Demotion is the tool of choice here. `superAdminOnly` is the only thing that
 * takes an entry away from a role, and it is set on internal surfaces only —
 * everything else an admin could reach before this split they can still reach.
 *
 * `requiresService` gates an entry on a service plugin actually being attached:
 * a tab for a service the dealer has not bought is pure noise. No entry uses it
 * today — Credit & DOD and the Daily Sales Report moved into the Data Vault
 * rail, where `vault/datasets.ts` does the same gating per dataset — but the
 * three-way handling in `placementOf` is what makes it safe, so it stays. Note
 * what it means: `hidden` is "not offered", never "unreachable" — a `?tab=`
 * deep link still renders the body, which guards itself.
 */
const TABS: TabDef[] = [
  INFO_TAB,
  PLANNER_TAB,
  {
    id: 'services',
    label: 'Services',
    placement: 'strip',
    // The standard package first: on a new outlet it is the one button that sets
    // the whole list below up.
    body: (dealer) => (
      <div className="flex flex-col gap-4">
        <ServicePackagePanel dealer={dealer} />
        <DealerServicesTab dealer={dealer} />
        <YourVideosAdminCard dealerId={dealer.id} archived={!!dealer.archivedAt} />
      </div>
    ),
  },
  {
    id: 'kavach',
    label: 'Kavach',
    placement: 'strip',
    body: (dealer) => <DealerKavachTab dealer={dealer} />,
  },
  {
    id: 'staff',
    label: 'Warriors & points',
    placement: 'strip',
    body: (dealer) => <DealerStaffTab dealer={dealer} />,
  },
  {
    // The dealer's app logins — who can sign in, and adding a manager for them.
    // Next to Warriors & points because both answer "who works here", and on
    // the strip because adding and resetting a member is routine support work.
    id: 'members',
    label: 'Team',
    placement: 'strip',
    body: (dealer) => <DealerMembersTab dealer={dealer} />,
  },
  {
    // Which paid works this dealer's warriors may claim, and for how many
    // points. Configuration: set during
    // setup, reviewed occasionally, not part of the daily read.
    id: 'work-list',
    label: 'Work list',
    placement: 'menu',
    icon: <ListTodo {...ICON} />,
    body: (dealer) => <DealerWorkListTab dealer={dealer} />,
  },
  {
    id: 'data-vault',
    label: 'Data Vault',
    placement: 'strip',
    // A sidebar of datasets scoped to this dealer — the per-dealer mirror of the
    // cross-dealer Vault. Credit & DOD and the Daily Sales Report live INSIDE this
    // rail now (as gated datasets) rather than as their own tabs, alongside IRAS
    // shift data, the PAD ledger and Inspection Reports.
    body: (dealer) => <DealerVaultView dealer={dealer} />,
  },
  {
    // Every paper MDG holds for this outlet, and when each one runs out — plus
    // the verb this surface exists for: filing a paper somebody handed over at a
    // visit.
    //
    // IN THE STRIP, and it was in the menu for exactly one release. The argument
    // for the menu was that a licence is renewed once a year rather than read
    // every morning, so it is occasional work. That reasoning was wrong about
    // WHO reads it: the point of this surface is to notice a certificate running
    // out BEFORE it does, and a surface you have to remember to go looking for is
    // one nobody looks at until somebody is already chasing a lapsed paper.
    //
    // It is the eighth strip entry, which the registry header warns about — but
    // the strip scrolls (see the fade in `trailing`), so the cost is a swipe on a
    // phone rather than a hidden surface. Thirteen is still too many; eight is
    // not.
    //
    // Deliberately NOT `superAdminOnly`: the routes behind it are
    // `requireRole('admin')`, and this is exactly the work an account manager
    // does. And deliberately NOT `requiresService`: papers span services — a
    // Fire NOC belongs to no plugin at all.
    id: 'documents',
    label: 'Documents',
    placement: 'strip',
    icon: <FileClock {...ICON} />,
    body: (dealer) => <DealerDocumentsTab dealer={dealer} />,
  },
  {
    id: PASSWORDS_TAB_ID,
    label: 'Password vault',
    placement: 'menu',
    // Deliberately NOT superAdminOnly. Every login this dealer has lives here —
    // their app sign-in and the IRAS/SDMS portal credentials — and reading a
    // stored portal password back is ordinary support work, not an engineer's
    // errand. The backend gates it to admins, caps it per person per hour and
    // audits every reveal before releasing the plaintext. A BPCL/HPCL outlet's one
    // company portal login is here too, drawn from the outlet's setup.
    icon: <KeyRound {...ICON} />,
    body: (dealer, ctx) => <DealerPasswordVaultTab dealer={dealer} setup={ctx.setup} />,
  },
  {
    id: 'provided',
    label: 'Services provided',
    placement: 'menu',
    icon: <ClipboardList {...ICON} />,
    body: (dealer) => <ServicesProvidedTab dealer={dealer} />,
  },
  {
    id: 'runs',
    label: 'Run history',
    placement: 'menu',
    // Deliberately NOT superAdminOnly: the backend allows any admin to list a
    // dealer's runs, and the standalone /runs page is super-admin-only, so this
    // tab is a plain admin's only way to see whether last night's automation
    // ran. Moving it into the menu is a layout call; taking it away is not.
    icon: <History {...ICON} />,
    body: (dealer) => <RunsListInline dealerId={dealer.id} />,
  },
  {
    id: 'custom',
    label: 'Custom requests',
    placement: 'menu',
    superAdminOnly: true,
    icon: <Send {...ICON} />,
    body: (dealer) => <CustomRequestTab dealer={dealer} />,
  },
];

// Deep links are validated against every tab, not just the offered ones, so a
// super-admin's `?tab=custom` link survives the /auth/me window and `?tab=dsr`
// survives the dealer-services fetch. Placement is applied below, and each
// gated tab guards its own body.
const TAB_IDS = TABS.map((t) => t.id);

function tabById(id: string): TabDef | undefined {
  return TABS.find((t) => t.id === id);
}

export function DealerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const isSuperAdmin = useIsSuperAdmin();
  const { data: dealer, isLoading, isError, error } = useDealerQuery(id);
  // Drives the service gating below. Shares its query key with the Services tab,
  // so on a warm cache this is a read rather than another round trip.
  const servicesQ = useDealerServicesQuery(id);
  // The outlet's onboarding v2 setup, or `null` for one from before it (the API
  // answers 404 and that is an answer): the Setup card and the header chip. An
  // outlet from before it keeps its old seven steps as a read-only record on Info.
  const setupQ = useOutletSetupQuery(id);
  const setup = setupQ.data ?? null;
  const [tab, setTab] = React.useState<string | null>(null);
  const [dangerAction, setDangerAction] =
    React.useState<DealerArchiveAction | null>(null);
  /**
   * Switch tabs AND record it in the URL.
   *
   * The tab used to live only in React state, so every reload threw it away and
   * dropped the reader back on the default — Info — however deep into another tab they were. Writing `?tab=`
   * on each switch means a refresh, a restored browser session and a pasted
   * link all come back to the same surface, using the deep-link path that the
   * mount effect below already reads.
   *
   * `replace` rather than a push: the strip switches a view, it does not
   * navigate, so Back still leaves the dealer instead of walking every tab the
   * reader glanced at on the way. Any other params (`vault=`, say) are carried
   * across untouched.
   */
  const selectTab = React.useCallback(
    (id: string) => {
      setTab(id);
      setSearchParams(
        (cur) => {
          const next = new URLSearchParams(cur);
          next.set('tab', id);
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // Stable while the query string is, so a tab body that memoises on it does not
  // re-render on every parent render. `setSearchParams` — and therefore
  // `selectTab` — only changes identity when the URL itself does, which is the
  // one moment the bodies are being swapped out anyway.
  const tabContext = React.useMemo<TabContext>(
    () => ({ goToTab: selectTab, setup, noSetup: setupQ.isSuccess && setup === null }),
    [selectTab, setup, setupQ.isSuccess],
  );

  React.useEffect(() => {
    if (!dealer || tab) return;
    const requested = searchParams.get('tab');
    // Credit & DOD and the Daily Sales Report moved from their own tabs into the
    // Data Vault rail. Keep old `?tab=credit-dod` / `?tab=dsr` links working by
    // landing on the Data Vault tab with that dataset selected.
    if (requested === 'credit-dod' || requested === 'dsr') {
      setTab('data-vault');
      setSearchParams(
        (cur) => {
          const next = new URLSearchParams(cur);
          next.set('tab', 'data-vault');
          next.set('vault', requested);
          return next;
        },
        { replace: true },
      );
      return;
    }
    // The Kavach tasks tab folded into the Kavach tab: a saved link lands there.
    if (requested === 'kavach-work-list') {
      setTab('kavach');
      return;
    }
    // The Onboarding tab is retired: a saved `?tab=onboarding` link lands on Info,
    // where the Setup card (or the old record) is.
    if (requested && TAB_IDS.includes(requested)) {
      setTab(requested);
      return;
    }
    setTab(isPlannerStatus(dealer.status) ? PLANNER_TAB.id : INFO_TAB.id);
  }, [dealer, tab, searchParams, setSearchParams]);

  if (isLoading) {
    return (
      <div>
        <Skeleton className="mb-4 h-8 w-48" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }
  if (isError || !dealer) {
    return (
      <EmptyState
        icon={<AlertCircle width={28} height={28} strokeWidth={1.75} />}
        title="Dealer not found"
        description={(error as Error | undefined)?.message ?? 'The requested dealer could not be loaded.'}
      />
    );
  }

  // The code is the title now, so it is not repeated here.
  const subtitleParts: string[] = [];
  // Phone is optional; pushing it unconditionally rendered a dangling " · ".
  if (dealer.phone) subtitleParts.push(dealer.phone);
  if (dealer.pumpLocation?.address) subtitleParts.push(dealer.pumpLocation.address);

  const isArchived = !!dealer.archivedAt;
  // A New Pump Guide account (ADR 0058): a person planning a pump, not an outlet.
  // Once they switch to Dealer Kavach the status moves on and this page becomes
  // the outlet's, on the next read.
  const isPlanner = isPlannerStatus(dealer.status);
  const homeTab = isPlanner ? PLANNER_TAB : INFO_TAB;

  /** Whether a surface belongs to this kind of account at all. */
  function fitsAccount(t: TabDef): boolean {
    return isPlanner ? PLANNER_TAB_IDS.has(t.id) : t.id !== PLANNER_TAB.id;
  }

  // `null` until the query has actually *succeeded* — deliberately keyed on
  // `isSuccess` rather than on `data`, because those two differ exactly where it
  // matters: on the error path. See the three-way branch in `placementOf`.
  const attachedServiceIds = servicesQ.isSuccess
    ? new Set(servicesQ.data.map((s) => s.serviceId))
    : null;

  function placementOf(t: TabDef): TabPlacement {
    if (!fitsAccount(t)) return 'hidden';
    // An archived dealer is read-only: every mutating endpoint 409s or 404s, and
    // its credential/onboarding sub-resources 404 outright, which would render
    // the other tabs as dead or, worse, as empty "not set up yet" states.
    // Collapse to Info, which is where Restore lives.
    if (isArchived) return t.id === homeTab.id ? 'strip' : 'hidden';
    if (t.superAdminOnly && !isSuperAdmin) return 'hidden';
    // Three states, and all three have to be told apart. Collapsing them to
    // "truthy data or not" is what let a failed GET /dealers/:id/services
    // silently delete the Credit & DOD tab — the only route to that surface in
    // the whole app — with no error, no empty state and no hint anything went
    // wrong.
    if (t.requiresService) {
      if (attachedServiceIds) {
        // Answered: no plugin, no tab. Super-admins keep it in the menu because
        // they are the ones who attach and debug services.
        if (!attachedServiceIds.has(t.requiresService)) {
          return isSuperAdmin ? 'menu' : 'hidden';
        }
      } else if (!servicesQ.isError) {
        // Still in flight: withhold, so a gated tab can only ever appear once
        // the answer is in and never gets pulled back out from under a tapping
        // finger.
        return 'hidden';
      }
      // Failed (queryClient retries once, so a 500 or a timeout gives up fast):
      // "we could not ask" is not "not attached". Fall through to the declared
      // placement — an offered tab whose body explains itself beats a capability
      // that vanishes without a word. The bodies already degrade gracefully: the
      // generate cards say the service isn't attached yet, and the history and
      // ledger they sit next to exist independently of the attachment anyway.
    }
    return t.placement;
  }

  const defaultTabId = homeTab.id;
  // Falling back rather than rendering nothing: an unknown id, or an id whose
  // def has gone away, resolves to Info instead of an empty page. A surface that
  // belongs to the other kind of account (an outlet's ?tab=services link opened
  // on a planner, or the planner tab left open as the account switches) lands on
  // this account's home tab the same way.
  const requestedDef = tabById(isArchived ? defaultTabId : (tab ?? defaultTabId));
  const activeDef = requestedDef && fitsAccount(requestedDef) ? requestedDef : homeTab;
  const activeTab = activeDef.id;
  const activePlacement = placementOf(activeDef);

  const stripTabs = TABS.filter((t) => placementOf(t) === 'strip');
  const menuTabs = TABS.filter((t) => placementOf(t) === 'menu');
  // Whatever is on screen has to be represented somewhere. A deep link into a
  // gated-off surface — or a service detached while its tab is open — would
  // otherwise leave the strip with nothing selected and the reader with no
  // signpost to what they are looking at.
  //
  // Except when the gate was the role gate. Promoting a `superAdminOnly` tab
  // here would advertise an internal surface in a plain admin's menu — and keep
  // advertising it for the rest of the session, since they could navigate away
  // and click straight back in — which is precisely what that flag exists to
  // prevent. A deep link still renders its body (which guards itself); it just
  // does not earn a permanent entry in the navigation.
  const activeIsRoleGated = !!activeDef.superAdminOnly && !isSuperAdmin;
  const menuEntries =
    activePlacement === 'hidden' && !activeIsRoleGated
      ? [...menuTabs, activeDef]
      : menuTabs;
  const hasMenu = menuEntries.length > 0 || isSuperAdmin;
  // Drives both the tint and the trigger's accessible name below. Derived from
  // the entries actually rendered rather than from `activePlacement`, so the
  // one case where the active tab is hidden *and* not promoted (above) does not
  // claim the menu holds it.
  const activeInMenu = menuEntries.includes(activeDef);

  return (
    <div>
      <PageHeader
        // One row, not four. This page is a shell around a tab strip, a dataset
        // rail and whatever the admin actually came to read; the title block
        // used to spend ~110px saying "Dealers › 15E", "15E", and the phone
        // number before any of that got a pixel.
        dense
        breadcrumbs={[
          { label: 'Dealers', to: '/dealers' },
          { label: dealerCodeLabel(dealer.code) },
        ]}
        title={dealerCodeLabel(dealer.code)}
        subtitle={subtitleParts.join(' · ')}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {dealer.archivedAt ? <Badge intent="danger">Deleted</Badge> : null}
            {/* The language each of the outlet's people reads (they may differ). */}
            <DealerReaderChips dealerId={dealer.id} />
            {isPlanner ? (
              // The badge says what the PLANNING status chip would, in the
              // words the rest of the app uses. No setup chip (a planner has no
              // outlet setup) and no Summon menu (it signs in to the oil
              // company's portals, which a planner has none of).
              <PlannerBadge />
            ) : (
              <>
                {/* "Onboarding · waiting for payment · 2 days" says everything the
                    ONBOARDING status chip would, so the two are not shown together. */}
                {isArchived ? null : <DealerSetupChip setup={setup} />}
                {setup && !isArchived && dealer.status === 'ONBOARDING' ? null : (
                  <StatusChip kind="dealer" value={dealer.status} />
                )}
                {/* Every admin; a deleted outlet's logins are locked. */}
                {isArchived ? null : <SummonMenu dealerId={dealer.id} company={setup?.company ?? null} />}
              </>
            )}
          </div>
        }
        // Icon: `dense` keeps the title, subtitle, actions and tools on one row.
        tools={<HowThisWorks surface="admin-dealer-detail" label="Dealer" variant="icon" />}
      />
      {isArchived ? (
        <Card className="mb-4 border-danger/40 bg-danger-soft/40">
          <CardContent className="flex items-start gap-3">
            <Archive
              width={18}
              height={18}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-danger"
            />
            <div>
              <p className="text-sm font-semibold text-text">This dealer is deleted</p>
              <p className="text-sm text-text-muted">
                Its services are paused and its team cannot sign in. Nothing was
                destroyed — restore it below to make changes again.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : null}
      {/* Sticky (mobile) so the tab strip stays reachable while a long tab body
          scrolls; static at ≥ md (desktop unchanged). The overflow menu rides
          along with it, which is why it is pinned to the strip rather than
          dropped into the page header — the header scrolls away.

          `sticky` is the primitive's own prop, not a wrapper: the strip has to
          be opaque, has to bleed past the page gutter, and has to use the
          `stick-top` offset rather than `top-0` — a sticky offset resolves
          against the scrollport inset by `main`'s gutter, so `top-0` parks the
          strip one gutter BELOW the header and lets the page scroll through the
          band between them, which is the reported "gap between the header and
          the navbar". Keeping all three in `Tabs` means no caller can get one
          of them wrong. */}
      <Tabs
        className="mb-3 md:mb-4"
        sticky
        items={stripTabs.map((t) => ({ id: t.id, label: t.label }))}
        value={activeTab}
        onChange={selectTab}
        // A tab opened from the ⋮ menu is named in the strip on a phone. The
        // tinted trigger alone said "you are somewhere in here" — not where —
        // and a phone keeps the most tabs in that menu. Phone-only, so the
        // desktop strip is the one it has always been.
        pinnedActive={
          activeInMenu ? { id: activeDef.id, label: activeDef.label } : undefined
        }
        pinnedActiveBelowMd
        trailing={
          <>
            {/* The fade hints that the strip scrolls to more tabs. `right-full`
                parks it immediately left of the menu button, so it sits at the
                edge of the scrolling area whether or not that button renders. */}
            <div className="pointer-events-none absolute inset-y-0 right-full w-6 bg-gradient-to-l from-bg md:hidden" />
            {hasMenu ? (
              <Menu
                // When the surface on screen lives in here the strip has no
                // selected tab, so the trigger has to say where you are. The
                // tint says it visually; the name says it to a screen reader
                // and to anyone the tint is invisible to. Inside the menu the
                // entry itself carries `aria-current` and a check glyph.
                label={
                  activeInMenu
                    ? `More dealer options — showing ${activeDef.label}`
                    : 'More dealer options'
                }
                title="More"
                triggerClassName={
                  activeInMenu
                    ? 'bg-brand-soft text-brand hover:bg-brand-soft hover:text-brand'
                    : undefined
                }
              >
                {menuEntries.map((t) => (
                  <MenuItem
                    key={t.id}
                    icon={t.icon}
                    selected={t.id === activeTab}
                    onSelect={() => selectTab(t.id)}
                  >
                    {t.label}
                  </MenuItem>
                ))}
                {isSuperAdmin ? (
                  <>
                    {menuEntries.length > 0 ? <MenuSeparator /> : null}
                    <MenuItem
                      danger={!isArchived}
                      icon={
                        isArchived ? (
                          <RotateCcw {...ICON} />
                        ) : (
                          <Trash2 {...ICON} />
                        )
                      }
                      onSelect={() =>
                        setDangerAction(isArchived ? 'restore' : 'archive')
                      }
                    >
                      {isArchived ? 'Restore dealer' : 'Delete dealer'}
                    </MenuItem>
                  </>
                ) : null}
              </Menu>
            ) : null}
          </>
        }
      />
      {/* The boundary for the lazily-loaded tab bodies above. `key`ed on the
          tab: when an already-revealed boundary suspends again, React keeps the
          previous children mounted and merely hides them, so switching tabs
          would leave the tab you just left running its queries and effects
          behind a skeleton. A new key retires it outright. Once a tab's chunk
          is in memory `React.lazy` resolves synchronously, so a second visit
          never flashes the skeleton at all. */}
      <React.Suspense key={activeTab} fallback={<TabBodySkeleton />}>
        {activeDef.body(dealer, tabContext)}
      </React.Suspense>
      {/* Delete/restore straight from the menu. The Info tab's danger-zone card
          drives the same component with its own state, so the archive flow has
          one implementation and the two entry points cannot disagree. */}
      {isSuperAdmin ? (
        <DealerArchiveDialogs
          dealer={dealer}
          action={dangerAction}
          onClose={() => setDangerAction(null)}
        />
      ) : null}
    </div>
  );
}

/**
 * Stands in while a tab body's chunk arrives.
 *
 * Shaped like a tab body — a heading bar over a card — rather than a spinner,
 * so the page keeps its height and the strip above it does not jump as the
 * chunk lands. Every tab opens onto something roughly this size.
 */
function TabBodySkeleton() {
  return (
    <div className="grid gap-3">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
