import * as React from 'react';
import { Navigate, Route, Routes, useSearchParams } from 'react-router-dom';

import { AppShell } from '@/components/layout/AppShell';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { RequireSuperAdmin } from '@/components/layout/RequireSuperAdmin';
import { Skeleton } from '@/components/ui';
import { onboardingRedirectTarget } from '@/lib/onboardingRedirect';
import { retryImport } from '@/lib/retryImport';
import { InboxPage } from '@/pages/InboxPage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

/**
 * Three pages stay in the entry chunk, and every other one is fetched when it
 * is first opened.
 *
 * The three are the ones you cannot navigate *to*: `LoginPage` is where an
 * unauthenticated visit lands, `InboxPage` is where `/` redirects, and
 * `NotFoundPage` catches everything else. Splitting those would only add a
 * round trip to first paint on the slow connections this app is used on —
 * which is the one thing this change must not do.
 *
 * Everything else is behind a tap: the Assist console, the 36-column IRAS edit
 * grid, the DSR viewer, the dealer detail page and its JSON-schema form stack.
 * Previously all of it shipped as one 1.49 MB chunk, so signing in and reading
 * the Inbox paid for every screen in the product.
 *
 * Every factory goes through `retryImport`, which handles a dropped request and
 * a chunk that a redeploy has renamed out from under a live session — both only
 * possible once there are chunks at all. See its comment for the trap.
 */
const ActivityPage = React.lazy(
  retryImport(() =>
    import('@/pages/ActivityPage').then((m) => ({ default: m.ActivityPage })),
  ),
);
const AlertsPage = React.lazy(
  retryImport(() =>
    import('@/pages/alerts/AlertsPage').then((m) => ({ default: m.AlertsPage })),
  ),
);
const AiAnswersPage = React.lazy(
  retryImport(() =>
    import('@/pages/aiAnswers/AiAnswersPage').then((m) => ({
      default: m.AiAnswersPage,
    })),
  ),
);
const AdminsPage = React.lazy(
  retryImport(() =>
    import('@/pages/AdminsPage').then((m) => ({ default: m.AdminsPage })),
  ),
);
const AllUsersPage = React.lazy(
  retryImport(() =>
    import('@/pages/AllUsersPage').then((m) => ({ default: m.AllUsersPage })),
  ),
);
const AssistPage = React.lazy(
  retryImport(() =>
    import('@/pages/AssistPage').then((m) => ({ default: m.AssistPage })),
  ),
);
const AssuranceQueuePage = React.lazy(
  retryImport(() =>
    import('@/pages/assurance/AssuranceQueuePage').then((m) => ({
      default: m.AssuranceQueuePage,
    })),
  ),
);
const BankHolidaysPage = React.lazy(
  retryImport(() =>
    import('@/pages/BankHolidaysPage').then((m) => ({
      default: m.BankHolidaysPage,
    })),
  ),
);
const DataVaultPage = React.lazy(
  retryImport(() =>
    import('@/pages/DataVaultPage').then((m) => ({ default: m.DataVaultPage })),
  ),
);
const DepotHolidaysPage = React.lazy(
  retryImport(() =>
    import('@/pages/DepotHolidaysPage').then((m) => ({
      default: m.DepotHolidaysPage,
    })),
  ),
);
const DealerDetailPage = React.lazy(
  retryImport(() =>
    import('@/pages/DealerDetailPage').then((m) => ({
      default: m.DealerDetailPage,
    })),
  ),
);
const DealersPage = React.lazy(
  retryImport(() =>
    import('@/pages/DealersPage').then((m) => ({ default: m.DealersPage })),
  ),
);
const DocumentKindsPage = React.lazy(
  retryImport(() =>
    import('@/pages/DocumentKindsPage').then((m) => ({
      default: m.DocumentKindsPage,
    })),
  ),
);
const DocumentsPage = React.lazy(
  retryImport(() =>
    import('@/pages/DocumentsPage').then((m) => ({ default: m.DocumentsPage })),
  ),
);
const DsrReportView = React.lazy(
  retryImport(() =>
    import('@/pages/dsr/DsrReportView').then((m) => ({
      default: m.DsrReportView,
    })),
  ),
);
const DsrPnlView = React.lazy(
  retryImport(() =>
    import('@/pages/dsr/DsrPnlView').then((m) => ({
      default: m.DsrPnlView,
    })),
  ),
);
const DsrDayBookView = React.lazy(
  retryImport(() =>
    import('@/pages/dsr/DsrDayBookView').then((m) => ({
      default: m.DsrDayBookView,
    })),
  ),
);
const DsrVaultPage = React.lazy(
  retryImport(() =>
    import('@/pages/DsrVaultPage').then((m) => ({ default: m.DsrVaultPage })),
  ),
);
const WhatsAppInboxPage = React.lazy(
  retryImport(() =>
    import('@/pages/whatsapp/WhatsAppInboxPage').then((m) => ({
      default: m.WhatsAppInboxPage,
    })),
  ),
);
const WhatsAppResultsPage = React.lazy(
  retryImport(() =>
    import('@/pages/whatsapp/WhatsAppResultsPage').then((m) => ({
      default: m.WhatsAppResultsPage,
    })),
  ),
);
const GrievancesPage = React.lazy(
  retryImport(() =>
    import('@/pages/grievances/GrievancesPage').then((m) => ({
      default: m.GrievancesPage,
    })),
  ),
);
const CallbacksPage = React.lazy(
  retryImport(() =>
    import('@/pages/callbacks/CallbacksPage').then((m) => ({
      default: m.CallbacksPage,
    })),
  ),
);
const ComplaintsPage = React.lazy(
  retryImport(() =>
    import('@/pages/complaints/ComplaintsPage').then((m) => ({
      default: m.ComplaintsPage,
    })),
  ),
);
const WorkPermitsPage = React.lazy(
  retryImport(() =>
    import('@/pages/workPermits/WorkPermitsPage').then((m) => ({
      default: m.WorkPermitsPage,
    })),
  ),
);
const MockDrillsPage = React.lazy(
  retryImport(() =>
    import('@/pages/mockDrills/MockDrillsPage').then((m) => ({
      default: m.MockDrillsPage,
    })),
  ),
);
const KhataPaymentsPage = React.lazy(
  retryImport(() =>
    import('@/pages/khata/KhataPaymentsPage').then((m) => ({
      default: m.KhataPaymentsPage,
    })),
  ),
);
const KkSigninsPage = React.lazy(
  retryImport(() =>
    import('@/pages/kkSignins/KkSigninsPage').then((m) => ({
      default: m.KkSigninsPage,
    })),
  ),
);
const FilmsPage = React.lazy(
  retryImport(() =>
    import('@/pages/FilmsPage').then((m) => ({ default: m.FilmsPage })),
  ),
);
const VideoLibraryPage = React.lazy(
  retryImport(() =>
    import('@/pages/VideoLibraryPage').then((m) => ({ default: m.VideoLibraryPage })),
  ),
);
const LeadsPage = React.lazy(
  retryImport(() =>
    import('@/pages/leads/LeadsPage').then((m) => ({ default: m.LeadsPage })),
  ),
);
const FunnelPage = React.lazy(
  retryImport(() =>
    import('@/pages/funnel/FunnelPage').then((m) => ({ default: m.FunnelPage })),
  ),
);
const AnnouncementsPage = React.lazy(
  retryImport(() =>
    import('@/pages/AnnouncementsPage').then((m) => ({ default: m.AnnouncementsPage })),
  ),
);
const FestivalPage = React.lazy(
  retryImport(() =>
    import('@/pages/FestivalPage').then((m) => ({ default: m.FestivalPage })),
  ),
);
const KavachReviewPage = React.lazy(
  retryImport(() =>
    import('@/pages/KavachReviewPage').then((m) => ({
      default: m.KavachReviewPage,
    })),
  ),
);
const KavachReviewRunPage = React.lazy(
  retryImport(() =>
    import('@/pages/KavachReviewRunPage').then((m) => ({
      default: m.KavachReviewRunPage,
    })),
  ),
);
const KavachOutletsPage = React.lazy(
  retryImport(() =>
    import('@/pages/KavachOutletsPage').then((m) => ({
      default: m.KavachOutletsPage,
    })),
  ),
);
const KavachChecklistPage = React.lazy(
  retryImport(() =>
    import('@/pages/KavachChecklistPage').then((m) => ({
      default: m.KavachChecklistPage,
    })),
  ),
);
const LedgerWatchPage = React.lazy(
  retryImport(() =>
    import('@/pages/LedgerWatchPage').then((m) => ({
      default: m.LedgerWatchPage,
    })),
  ),
);
const PaymentsPage = React.lazy(
  retryImport(() =>
    import('@/pages/payments/PaymentsPage').then((m) => ({
      default: m.PaymentsPage,
    })),
  ),
);
const AutopayPage = React.lazy(
  retryImport(() =>
    import('@/pages/payments/AutopayPage').then((m) => ({
      default: m.AutopayPage,
    })),
  ),
);
const OverviewPage = React.lazy(
  retryImport(() =>
    import('@/pages/OverviewPage').then((m) => ({ default: m.OverviewPage })),
  ),
);
const RunHistoryPage = React.lazy(
  retryImport(() =>
    import('@/pages/RunHistoryPage').then((m) => ({ default: m.RunHistoryPage })),
  ),
);
const ServiceCatalogPage = React.lazy(
  retryImport(() =>
    import('@/pages/ServiceCatalogPage').then((m) => ({
      default: m.ServiceCatalogPage,
    })),
  ),
);
const ShiftDataEditorPage = React.lazy(
  retryImport(() =>
    import('@/pages/dataVault/dayEditor/ShiftDataEditorPage').then((m) => ({
      default: m.ShiftDataEditorPage,
    })),
  ),
);
const WorkListDefaultsPage = React.lazy(
  retryImport(() =>
    import('@/pages/WorkListDefaultsPage').then((m) => ({
      default: m.WorkListDefaultsPage,
    })),
  ),
);

/**
 * The boundary a lazily-loaded page waits behind.
 *
 * One per route element rather than one around `<Routes>`, and that is the
 * whole point: a boundary above the router would swap out `AppShell` too, so
 * every navigation on a slow connection would blink the sidebar, the header and
 * the mobile tab bar out of existence and back. Wrapped this far in, the
 * chrome never moves and only the page area shows a placeholder — which is what
 * a native app does.
 *
 * Inside `RequireSuperAdmin` where there is one, so a plain admin's chunk is
 * never fetched for a page they will be redirected away from.
 */
function LazyPage({ children }: { children: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <div className="grid gap-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-72 w-full" />
        </div>
      }
    >
      {children}
    </React.Suspense>
  );
}

/**
 * `/tickets` — the page that became the Inbox's Tickets tab (ADR 0026). Its one
 * option, `?view=resolved`, was the closed list; that is the Closed chip.
 */
function TicketsRedirect() {
  const [search] = useSearchParams();
  const lens = search.get('view') === 'resolved' ? 'resolved' : 'tickets';
  return <Navigate to={`/inbox?lens=${lens}`} replace />;
}

/**
 * `/onboarding` — the page that became the Dealers page's Onboarding view. Its one
 * option, `?view=live|lost`, is that view's Live / Closed switch.
 */
function OnboardingRedirect() {
  const [search] = useSearchParams();
  return <Navigate to={onboardingRedirectTarget(search)} replace />;
}

export default function App() {
  return (
    // The outer boundary: it catches a crash in the shell itself, or in a route
    // that renders outside it (login, 404). Everything under the shell is
    // covered by a SECOND boundary inside `AppShell`, around `<Outlet />`, so a
    // page that throws does not take the navigation chrome with it.
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/inbox" replace />} />
          <Route path="inbox" element={<InboxPage />} />
          {/* The Tickets page is the Inbox's first tab now. The route stays so an
              old bookmark, a push notification and a link in a message still
              land: `?view=resolved` was the closed list. */}
          <Route path="tickets" element={<TicketsRedirect />} />
          {/* Everything that needs a person, and the screen behind every alert
              pushed to an admin's phone. Every admin, not super-admin: the
              server already keeps its own health alerts to super-admins. */}
          <Route
            path="alerts"
            element={
              <LazyPage>
                <AlertsPage />
              </LazyPage>
            }
          />
          <Route
            path="overview"
            element={
              <LazyPage>
                <OverviewPage />
              </LazyPage>
            }
          />
          {/* Reading the turn log and passing judgement on it is everyday admin
              work — the people who answer the tickets are the people who can
              tell whether an answer was any good — so the ROUTE is not
              super-admin. Only the two switches inside the page are, and they
              are hidden and gated separately. */}
          <Route
            path="ai-answers"
            element={
              <LazyPage>
                <AiAnswersPage />
              </LazyPage>
            }
          />
          <Route
            path="dealers"
            element={
              <LazyPage>
                <DealersPage />
              </LazyPage>
            }
          />
          <Route
            path="dealers/:id"
            element={
              <LazyPage>
                <DealerDetailPage />
              </LazyPage>
            }
          />
          {/* Kavach (ADR 0057): the review desk, a run through one group's checks, the
              outlets and the checklist every outlet shares. All four are every admin's. */}
          <Route
            path="kavach"
            element={
              <LazyPage>
                <KavachReviewPage />
              </LazyPage>
            }
          />
          <Route
            path="kavach/review"
            element={
              <LazyPage>
                <KavachReviewRunPage />
              </LazyPage>
            }
          />
          <Route
            path="kavach/outlets"
            element={
              <LazyPage>
                <KavachOutletsPage />
              </LazyPage>
            }
          />
          <Route
            path="kavach/checklist"
            element={
              <LazyPage>
                <KavachChecklistPage />
              </LazyPage>
            }
          />
          {/* Every movement on every dealer's PAD ledger that is not the
              routine buy-and-pay pair. Deliberately NOT `superAdminOnly`: a fee
              or an interest posting nobody was told about is discovered by
              whoever answers the dealer's call, and gating it would mean the
              findings were read by whoever had the rights rather than by
              whoever had the context. The screen only ever reads and annotates
              — nothing on it can move a due amount or a due date. */}
          <Route
            path="ledger-watch"
            element={
              <LazyPage>
                <LedgerWatchPage />
              </LazyPage>
            }
          />
          {/* What outlets owe MDG and what they have paid, through Razorpay
              (ADR 0022). Every admin, as the API is (`requireRole('admin')`):
              raising and cancelling a payment is everyday account work. Only the
              refund button is a super-admin's, and the server refuses a refund
              from anyone else as well. The audit log and the `payment_problem`
              alert open a payment here with `?payment=`. Keep in step with
              navItems.ts. */}
          <Route
            path="payments"
            element={
              <LazyPage>
                <PaymentsPage />
              </LazyPage>
            }
          />
          {/* Every outlet's autopay on one list (ADR 0022 §13.3), the way /payments
              lists every bill. Every admin, as the API is (`requireRole('admin')`):
              the buttons are on each outlet's Info tab and keep their own rules.
              Keep in step with navItems.ts. */}
          <Route
            path="autopay"
            element={
              <LazyPage>
                <AutopayPage />
              </LazyPage>
            }
          />
          {/* Plain admins are the audience here — the Vault is where they read
              every dealer's collected IRAS data, so it is NOT super-admin only. */}
          <Route
            path="data-vault"
            element={
              <LazyPage>
                <DataVaultPage />
              </LazyPage>
            }
          />
          {/* Which papers across the estate are running out. Deliberately NOT
              `RequireSuperAdmin`: the endpoints behind it are
              `requireRole('admin')`, and chasing a licence before it lapses is
              the account manager's everyday job, not an engineer's errand — the
              same call as /data-vault, /dsr, /assurance and /ledger-watch.

              It does NOT duplicate the Vault's Documents shelf. That shelf ends
              at ACCEPTED and answers "whose move is it"; this starts there and
              answers "when does it stop being good". */}
          <Route
            path="documents"
            element={
              <LazyPage>
                <DocumentsPage />
              </LazyPage>
            }
          />
          {/* Correcting a day's collected figures. A full page, not a drawer:
              these reports run to 36 columns. Same audience as the Vault it
              hangs off — the audit trail on every correction is the control
              here, not a role gate. */}
          <Route
            path="data-vault/dealers/:dealerId/days/:businessDate"
            element={
              <LazyPage>
                <ShiftDataEditorPage />
              </LazyPage>
            }
          />
          {/* Daily Sales Report — a dealer-facing outcome surface, so like the
              Data Vault it is NOT super-admin only. */}
          <Route
            path="dsr"
            element={
              <LazyPage>
                <DsrVaultPage />
              </LazyPage>
            }
          />
          <Route
            path="dsr/dealers/:dealerId"
            element={
              <LazyPage>
                <DsrReportView />
              </LazyPage>
            }
          />
          {/* What the fuel earned, priced per delivery. Sits under the DSR
              because it is the same ledger read for money instead of litres —
              and, like the report, it never reaches a dealer token. */}
          <Route
            path="dsr/dealers/:dealerId/pnl"
            element={
              <LazyPage>
                <DsrPnlView />
              </LazyPage>
            }
          />
          {/* Every day between two dates for one outlet, on screen and as Excel —
              the longer view the daily report (last week only) cannot give. */}
          <Route
            path="dsr/dealers/:dealerId/day-book"
            element={
              <LazyPage>
                <DsrDayBookView />
              </LazyPage>
            }
          />
          {/* Everything the pre-send correctness gate is withholding, across
              every dealer, plus the per-dealer standing remarks. NOT
              super-admin: the endpoints behind it are `requireRole('admin')`,
              and a report withheld on an automatic path — a card
              sends on its own schedule with no admin involved — is seen here or
              nowhere. */}
          <Route
            path="assurance"
            element={
              <LazyPage>
                <AssuranceQueuePage />
              </LazyPage>
            }
          />
          {/* The landing-page assistant's console (ADR 0009): strangers'
              transcripts, their phone numbers, and the block list. Keep this in
              step with `superAdminOnly` in navItems.ts — the flag only hides
              the link, this is what guards the URL. */}
          <Route
            path="assist"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <AssistPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* Everyone who wrote to us on WhatsApp, asked for a call or was added by
              the team, and what to do about each one (docs/specs/leads.md). Behind the `lead_new`, `lead_due` and
              `lead_cold` alerts, whose links open one lead (`/leads?lead=`).
              Every admin, as the API is (`requireRole('admin')`). Keep in step
              with navItems.ts. */}
          <Route
            path="leads"
            element={
              <LazyPage>
                <LeadsPage />
              </LazyPage>
            }
          />
          {/* "Website → app" (ADR 0059 §3): taps, sign-ups and payments per website
              page. Every admin, as the API is (`requireRole('admin')`). Keep in step
              with navItems.ts. */}
          <Route
            path="website-funnel"
            element={
              <LazyPage>
                <FunnelPage />
              </LazyPage>
            }
          />
          {/* The two films on mdgservices.in and how they are watched (ADR
              0015). Every admin, as the API is (`requireRole('admin')`). Keep
              in step with navItems.ts. */}
          <Route
            path="films"
            element={
              <LazyPage>
                <FilmsPage />
              </LazyPage>
            }
          />
          {/* Every MDG video, searchable: the dealer guides, the public pump
              explainers and the team's walkthroughs (it replaced the guide
              website). Every admin, as the API is. Keep in step with navItems.ts. */}
          <Route
            path="videos"
            element={
              <LazyPage>
                <VideoLibraryPage />
              </LazyPage>
            }
          />
          {/* The WhatsApp inbox: every chat on our WhatsApp numbers, read and
              answered here. A reply raises the `whatsapp_reply` alert, whose
              link opens that person's chat (`/whatsapp?chat=`). Every admin,
              as the API is (`requireRole('admin')`). Keep in step with
              navItems.ts. */}
          <Route
            path="whatsapp"
            element={
              <LazyPage>
                <WhatsAppInboxPage />
              </LazyPage>
            }
          />
          {/* What happened to the promotions sent from those numbers. Every
              admin, as the inbox is and as the API is (`requireRole('admin')`).
              Keep in step with navItems.ts. */}
          <Route
            path="whatsapp/results"
            element={
              <LazyPage>
                <WhatsAppResultsPage />
              </LazyPage>
            }
          />
          {/* What people have reported on the website's grievance page, behind
              the `grievance_open` alert. Super-admin, as the API is
              (`requireSuperAdmin`): members of the public with their numbers
              and their words, and a grievance may be about one of our own
              staff. Keep in step with `superAdminOnly` in navItems.ts. */}
          <Route
            path="grievances"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <GrievancesPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* Onboarding lives on the Dealers page now (its Onboarding view): registrations,
              outlets on their way, held messages, password help, Live and Closed. Kept as
              a redirect because alerts, bookmarks and the phone's push links still carry
              /onboarding and /registrations. */}
          <Route path="onboarding" element={<OnboardingRedirect />} />
          <Route path="registrations" element={<OnboardingRedirect />} />
          {/* Everyone who asked us to call them on the website — the film pages'
              form above all — behind the `callback_new` alert. Super-admin for
              the same reason as the two pages above. Keep in step with
              `superAdminOnly` in navItems.ts. */}
          <Route
            path="callbacks"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <CallbacksPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* Maintenance complaints for every outlet (ADR 0052), behind the
              `complaint_attention` alert. Any admin: the endpoints are
              `requireRole('admin')`, and a complaint stuck on the portal is caught by
              whoever manages the account. Keep in step with navItems.ts. */}
          <Route
            path="complaints"
            element={
              <LazyPage>
                <ComplaintsPage />
              </LazyPage>
            }
          />
          {/* Non-Critical work permits for every outlet (ADR 0053), behind the
              `work_permit_attention` alert. Any admin, like complaints. Keep in step with navItems.ts. */}
          <Route
            path="work-permits"
            element={
              <LazyPage>
                <WorkPermitsPage />
              </LazyPage>
            }
          />
          {/* Mock drill reports that wait on a person, for every outlet (ADR 0034), behind the
              `mock_drill` alert. Any admin. Keep in step with navItems.ts. */}
          <Route
            path="mock-drills"
            element={
              <LazyPage>
                <MockDrillsPage />
              </LazyPage>
            }
          />
          {/* Every ask for a Khata Kavach WhatsApp code and what became of it, behind the
              `kk_code_not_delivered` alert. Super-admin: it shows pump owners' numbers.
              Keep in step with `superAdminOnly` in navItems.ts. */}
          {/* The second product on this site: Khata Kavach's digital-payments health (what used to be emailed).
              Super-admin only; keep in step with `superAdminOnly` and `product: 'kk'` in navItems.ts. */}
          <Route
            path="khata/payments"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <KhataPaymentsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="kk-signins"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <KkSigninsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* The plugin catalog and the raw run log are engineer surfaces —
              plain admins get outcomes on the dealer screens instead. Keep
              these in step with `superAdminOnly` in navItems.ts. */}
          <Route
            path="services"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <ServiceCatalogPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="runs"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <RunHistoryPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="activity"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <ActivityPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="users"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <AllUsersPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="work-list"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <WorkListDefaultsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* The document catalog and its reminder ladders. Super-admin, because
              a ladder edited here moves every outlet with no override for that
              paper — the same blast radius as the work-list defaults, and the same
              gate the route itself uses (`/v1/super-admin/document-kinds`). The
              flag in `navItems.ts` only hides the link; this wrapper is what
              guards the URL. */}
          <Route
            path="document-kinds"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <DocumentKindsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="bank-holidays"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <BankHolidaysPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          {/* The depot (Barauni Terminal) closure calendar the Load Planner
              reads. Same blast radius as bank holidays — it moves what every
              dealer is told about ordering ahead of a closure — so it gets
              the same super-admin gate. */}
          <Route
            path="depot-holidays"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <DepotHolidaysPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="announcements"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <AnnouncementsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="festival"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <FestivalPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
          <Route
            path="settings/team"
            element={
              <RequireSuperAdmin>
                <LazyPage>
                  <AdminsPage />
                </LazyPage>
              </RequireSuperAdmin>
            }
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}
