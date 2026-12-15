import {
  Activity,
  KeyRound,
  Bell,
  Building2,
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  Clapperboard,
  Database,
  FileBarChart2,
  FileClock,
  FileCog,
  Headset,
  IndianRupee,
  LayoutDashboard,
  ListChecks,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MessageSquareWarning,
  MonitorPlay,
  PartyPopper,
  PhoneCall,
  HardHat,
  Plug,
  Repeat,
  ScanLine,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Target,
  ToggleRight,
  Wallet,
  UserCog,
  Users,
  Wrench,
  Warehouse,
  Waypoints,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  /**
   * Visible only to super-admins (activity log, team management, and the
   * internal run/plugin surfaces). Every entry flagged here must also have its
   * route wrapped in `RequireSuperAdmin` in `App.tsx` — the flag only hides the
   * link, it does not guard the URL.
   */
  superAdminOnly?: boolean;
  /**
   * Which product's sidebar the link belongs to. Absent is Dealer Kavach. Khata Kavach links live under `/khata/...`
   * and are super-admin only for now (the switcher in `ProductSwitcher` is, too).
   */
  product?: Product;
}

export type Product = 'dk' | 'kk';

/** Where each product opens. */
export const PRODUCT_HOME: Record<Product, string> = { dk: '/inbox', kk: '/khata/payments' };

/**
 * The open product, from the address alone, so a pasted link never lands on the wrong sidebar. Only a super-admin can be
 * in Khata Kavach: for anyone else `/khata/...` is just an unknown address and the Dealer Kavach sidebar stays.
 */
export function activeProduct(pathname: string, isSuperAdmin: boolean): Product {
  return isSuperAdmin && (pathname === '/khata' || pathname.startsWith('/khata/')) ? 'kk' : 'dk';
}

/**
 * The full navigation set, shared by the desktop sidebar (`AppShell`) and the
 * mobile bottom tab bar (`MobileTabBar`). Extracted into its own module so both
 * can import it without a circular dependency.
 */
export const NAV_ITEMS: NavItem[] = [
  // Khata Kavach (the second product on this site; decision D125 in its log). One link for now: what used to arrive
  // by email about its digital payments — a statement that would not read, a silent phone, a missing day of sales —
  // and each pump's payments health. Super-admin only, with the route in `App.tsx` wrapped to match.
  { to: '/khata/payments', label: 'Payments health', icon: Wallet, superAdminOnly: true, product: 'kk' },
  // Leads sits above everything, by the owner's request (24 Oct 2026): everyone
  // who wrote to us on WhatsApp, asked for a call or was added by the team,
  // kept on one list until they say no, ask us to
  // stop or become a client, and chased by the system until one of those
  // happens. Every admin, because the follow-up is the whole team's work and a
  // lead nobody opens a page for goes cold. Carries the "to do" count
  // (`useNavBadges`). Not in `BOTTOM_TAB_ROUTES` (the bar holds four), so on a
  // phone it is the first row of the More sheet and its count rides on the More
  // button.
  { to: '/leads', label: 'Leads', icon: Target },
  // Right under Leads (ADR 0059 §3): which website pages bring people into Kavach
  // Shuruaat — taps on "Ask in Kavach Shuruaat", sign-ups and payments per page. Every
  // admin, as the API is: counts and page names only.
  { to: '/website-funnel', label: 'Website → app', icon: Waypoints },
  // Films and the WhatsApp pair sit next, by request (23 Oct 2026).
  // The two Dealer Kavach films on mdgservices.in: views, how far people get,
  // where they stop, and the share links that send people there (ADR 0015).
  // Every admin since 22 Oct 2026.
  { to: '/films', label: 'Films', icon: Clapperboard },
  // Every chat on the WhatsApp numbers we run: the leads we have messaged and
  // everyone who has written back. There is no handset behind those numbers, so
  // this is the only place a message is read or answered. Carries an unread
  // chats badge (`useNavBadges`). Every admin since 22 Oct 2026: the whole team
  // reads and answers these chats.
  // `end`: `/whatsapp` is a prefix of `/whatsapp/results` below, and without it
  // both links light up on the results page.
  { to: '/whatsapp', label: 'WhatsApp', icon: MessageCircle, end: true },
  // What happened to the promotions we sent from those numbers: how many
  // reached a phone, were opened, had their link tapped, were answered or
  // stopped. Every admin since 3 Nov 2026, as the inbox is: the whole team
  // follows up on these sends.
  { to: '/whatsapp/results', label: 'Message results', icon: ChartColumn },
  // Two tabs: Tickets (what needs a person) and All chats. The badge on it is
  // the open tickets that are New, Waiting or Late (`useNavBadges`) — the Tickets
  // page that sat under it is the first tab now, and `/tickets` redirects here.
  { to: '/inbox', label: 'Inbox', icon: MessageSquare },
  // Every MDG video, searchable, with pictures: the Hindi guides a dealer gets in
  // the app, the public pump-knowledge explainers, and the team's walkthroughs of
  // this portal (31 Oct 2026; it replaced the guide website). Right under Inbox
  // because it is used while answering a dealer. Every admin. Not in
  // `BOTTOM_TAB_ROUTES`, so on a phone it is in the More sheet.
  { to: '/videos', label: 'Video library', icon: MonitorPlay },
  // Everything that needs a person, across every outlet — the list behind
  // every alert pushed to an admin's phone. Second, under Inbox, because the
  // two together are the whole of "what is waiting on me". On a phone it is
  // also the bell in the header, since the tab bar is full.
  { to: '/alerts', label: 'Alerts', icon: Bell },
  // The AI first line's turn log, and the whole safety case for it: every answer
  // the machine has given a dealer, with a verdict button on each. Deliberately
  // NOT `superAdminOnly` — the people who answer the tickets are the people who
  // can tell whether an answer was any good, and gating it would mean the
  // verdicts came from whoever had the rights rather than whoever had the
  // context. It carries an unreviewed count badge (`AppShell`), because a page
  // nobody is nudged to open is not a safety case.
  { to: '/ai-answers', label: 'AI answers', icon: Zap },
  { to: '/overview', label: 'Overview', icon: LayoutDashboard },
  // Every outlet, and the way in for a new one: its Onboarding view holds the registrations
  // waiting for a yes and every outlet on its way, with whose move it is. It replaced the
  // Onboarding page. The count is the registrations nobody has dealt with yet (`useNavBadges`).
  { to: '/dealers', label: 'Dealers', icon: Building2 },
  // The review desk (ADR 0057): every Kavach photo the outlets have sent and nobody at MDG has
  // checked yet, by point or by outlet. The badge is that count (`useNavBadges`).
  //
  // `end` matters here and for no other entry: `/kavach` is a PREFIX of
  // `/kavach/outlets` and `/kavach/checklist`, and a NavLink matches by prefix
  // unless told otherwise — without it the Kavach tab and the More tab both lit
  // up on the two child routes, and the desktop sidebar highlighted two rows at
  // once.
  { to: '/kavach', label: 'Kavach', icon: ShieldCheck, end: true },
  // One row per outlet: is Kavach on, how much is done, what is late. The way to switch it on
  // for one outlet or for all. Every admin. Not in `BOTTOM_TAB_ROUTES`, so on a phone it is in
  // the More sheet.
  { to: '/kavach/outlets', label: 'Kavach outlets', icon: ToggleRight },
  // The checklist every outlet shares. Every admin edits it (ADR 0057); each change is audited.
  // Not in `BOTTOM_TAB_ROUTES`, so on a phone it is in the More sheet.
  { to: '/kavach/checklist', label: 'Kavach checklist', icon: ClipboardCheck },
  // Every movement on every dealer's PAD ledger that is not the routine
  // buy-and-pay pair: interest, licence-fee recoveries, participation fees, a
  // card settlement clawed back. All of them silently move the outstanding, and
  // therefore the due amount and the due date, and until this screen existed
  // nobody was told. Deliberately NOT `superAdminOnly` — the person who answers
  // the dealer's call is the person who needs it. Not in `BOTTOM_TAB_ROUTES`
  // either: the bar holds four, so it falls into the More sheet.
  { to: '/ledger-watch', label: 'Ledger watch', icon: ScanLine },
  // What outlets owe MDG and what they have paid, through Razorpay (ADR 0022):
  // raise a payment, copy its link into WhatsApp, cancel it, and — a
  // super-admin only — refund it. Sits right under Ledger watch as the other
  // money screen: that one is the outlet's money with the oil company, this one
  // is the outlet's money with us. Deliberately NOT `superAdminOnly`: the API is
  // `requireRole('admin')` and raising a payment is everyday account work. Not
  // in `BOTTOM_TAB_ROUTES`, so on a phone it falls into the More sheet.
  { to: '/payments', label: 'Payments', icon: IndianRupee },
  // Every outlet's autopay in one list: what is on, what waits for the owner to
  // approve, what is failing, whose owner asked for the first month back, and what
  // ended. The per-outlet buttons stay on its Info tab. Deliberately NOT
  // `superAdminOnly` (the API is `requireRole('admin')`), and not in
  // `BOTTOM_TAB_ROUTES`, so on a phone it falls into the More sheet.
  { to: '/autopay', label: 'Autopay', icon: Repeat },
  // Every dealer's collected IRAS shift data in one place — an everyday admin
  // surface, so deliberately NOT `superAdminOnly`.
  { to: '/data-vault', label: 'Data Vault', icon: Database },
  // Every paper MDG holds for every outlet, and when each one stops being good.
  // Deliberately NOT `superAdminOnly`: the endpoints behind it are
  // `requireRole('admin')`, and a licence that lapses unnoticed is caught by
  // whoever manages the account, not by an engineer. Not in `BOTTOM_TAB_ROUTES`
  // either — the bar holds four and is already full, so this falls into the
  // mobile More sheet.
  { to: '/documents', label: 'Documents', icon: FileClock },
  // The generated day-book each dealer receives — an everyday admin outcome
  // surface, so deliberately NOT `superAdminOnly`.
  { to: '/dsr', label: 'Daily Sales Report', icon: FileBarChart2 },
  // Everything the pre-send correctness gate is refusing to send, across every
  // dealer. Deliberately NOT `superAdminOnly` — the endpoint behind it is
  // `requireRole('admin')`, and more to the point a withheld report on an
  // automatic path (an automatic report sends on its own schedule with nobody
  // watching) is discovered here or not at all. Not in `BOTTOM_TAB_ROUTES`: the
  // bar holds four, and this is a once-a-day check rather than a working
  // surface, so it falls into the More sheet.
  { to: '/assurance', label: 'Withheld reports', icon: ShieldAlert },
  // The landing-page assistant's console (ADR 0009). Super-admin only: these
  // are strangers' transcripts and, where they left one, their phone number.
  { to: '/assist', label: 'Assistant', icon: Headset, superAdminOnly: true },
  // What people have reported on the website's grievance page, or to the
  // assistant. Each one stays open until a person resolves it with a note, and
  // carries an open count badge (`useNavBadges`) because the person who wrote
  // in was promised an answer. Super-admin: strangers' words and numbers, and
  // a grievance may be about our own staff.
  { to: '/grievances', label: 'Grievances', icon: MessageSquareWarning, superAdminOnly: true },
  // Everyone who asked us to call them on the website: the film pages' form,
  // the home page, the Khata Kavach page, the assistant. Counts the ones nobody
  // has called yet. Super-admin, as above.
  { to: '/callbacks', label: 'Call-backs', icon: PhoneCall, superAdminOnly: true },
  // Maintenance complaints filed and followed on IndianOil's portals for every outlet
  // (ADR 0052). Deliberately NOT `superAdminOnly`; the badge counts the ones that need a
  // person plus those waiting on a dealer's "is it working now?". Falls into the More sheet.
  { to: '/complaints', label: 'Complaints', icon: Wrench },
  // Non-Critical work permits MDG issues on SDMS from the dealer's chat (ADR 0053), behind the
  // `work_permit_attention` alert. Not `superAdminOnly`; the badge counts the ones that need a person.
  { to: '/work-permits', label: 'Work permits', icon: HardHat },
  // Mock drill reports that wait on a person, across every outlet — above all an owner's photos
  // to approve (ADR 0034), behind the `mock_drill` alert. Not `superAdminOnly`; the badge counts
  // the outlets that need a person. Falls into the More sheet.
  { to: '/mock-drills', label: 'Mock drills', icon: Siren },
  // Every ask for a Khata Kavach WhatsApp code and what became of it: who, for what, whether
  // WhatsApp delivered it, whether they got in. Behind the `kk_code_not_delivered` alert.
  // Super-admin: it shows pump owners' numbers.
  { to: '/kk-signins', label: 'Khata Kavach sign-ins', icon: KeyRound, superAdminOnly: true },
  { to: '/services', label: 'Service Catalog', icon: Plug, superAdminOnly: true },
  { to: '/runs', label: 'Run History', icon: Activity, superAdminOnly: true },
  { to: '/users', label: 'All Users', icon: Users, superAdminOnly: true },
  { to: '/work-list', label: 'Work list', icon: ListChecks, superAdminOnly: true },
  // The document catalog: what MDG can ask any dealer for, and how far ahead
  // each expiring paper is chased. Editing a ladder here moves every outlet with
  // no override for that paper, so it sits with the other super-admin defaults —
  // and, as the comment on `superAdminOnly` says, the route in `App.tsx` is
  // wrapped in `RequireSuperAdmin` to match.
  { to: '/document-kinds', label: 'Document catalog', icon: FileCog, superAdminOnly: true },
  { to: '/bank-holidays', label: 'Bank holidays', icon: CalendarDays, superAdminOnly: true },
  // The depot (Barauni Terminal) closure calendar the Load Planner reads to
  // tell a dealer to order earlier before a closure. Same blast radius as
  // bank holidays, so it sits right beside it with the same gate.
  { to: '/depot-holidays', label: 'Depot holidays', icon: Warehouse, superAdminOnly: true },
  // One message to many pumps at once, drawn as a coloured card in each chat (ADR 0039).
  { to: '/announcements', label: 'Announcements', icon: Megaphone, superAdminOnly: true },
  { to: '/festival', label: 'Festival greeting', icon: PartyPopper, superAdminOnly: true },
  { to: '/activity', label: 'Activity', icon: ScrollText, superAdminOnly: true },
  { to: '/settings/team', label: 'Team', icon: UserCog, superAdminOnly: true },
];

/**
 * Routes pinned to the mobile bottom tab bar, in display order. Everything else
 * in `NAV_ITEMS` falls into the "More" sheet.
 */
export const BOTTOM_TAB_ROUTES = ['/inbox', '/overview', '/dealers', '/kavach'];

/**
 * Routes whose count the header already shows on a phone (the Alerts bell).
 * Left out of the closed More button's total, or the same number would sit on
 * two buttons at once and the More badge would be lit whenever anything at all
 * was open — hiding the AI answers and holidays it exists to point at.
 */
export const HEADER_BADGE_ROUTES = ['/alerts'];
